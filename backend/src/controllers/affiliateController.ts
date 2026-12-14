import { Request, Response } from 'express';
import { z } from 'zod';
import { AffiliateLink } from '../models/AffiliateLink';
import { AffiliateOrder } from '../models/AffiliateOrder';
import { Campaign } from '../models/Campaign';
import { Application } from '../models/Application';
import { CreatorProfile } from '../models/CreatorProfile';
import { Transaction } from '../models/Transaction';
import { ContentPerformance } from '../models/ContentPerformance';
import { User } from '../models/User';
import { ApiError } from '../utils/ApiError';
import { ok, created } from '../utils/http';
import { notify } from '../services/notifications';
import { requireCreatorProfile } from './creatorController';
import { env } from '../config/env';

/**
 * Affiliate tracking.
 *
 * Clicks are real: /r/:code is a genuine redirect endpoint that increments the
 * counter before forwarding the visitor. Conversions in this prototype are
 * either seeded or produced by the labelled simulator below. A merchant
 * integration would post to /api/affiliate/webhook instead - that handler is
 * already written and is the only place conversion logic lives.
 */

function buildCode(name: string, seed: number): string {
  const base = name.replace(/[^a-zA-Z]/g, '').slice(0, 6).toUpperCase() || 'KALAA';
  return `${base}${String(seed).padStart(2, '0')}`;
}

export const generateLinkSchema = z.object({
  campaignId: z.string().min(1),
});

export async function generateLink(req: Request, res: Response) {
  const { campaignId } = req.body as z.infer<typeof generateLinkSchema>;
  const profile = await requireCreatorProfile(req.user!.id);

  const campaign = await Campaign.findById(campaignId).lean();
  if (!campaign) throw ApiError.notFound('Campaign not found.');
  if (campaign.isDemo) throw ApiError.notFound('Campaign not found.');
  if (campaign.affiliateCommission <= 0) {
    throw ApiError.badRequest('This campaign does not offer affiliate commission.');
  }

  // Only creators the brand actually selected can earn commission on it.
  const application = await Application.findOne({
    campaignId: campaign._id,
    creatorId: profile._id,
    status: { $in: ['APPROVED', 'SUBMITTED', 'CONTENT_APPROVED'] },
  }).lean();
  if (!application) {
    throw ApiError.forbidden('You can generate a link once the brand has selected you for this campaign.');
  }

  const existing = await AffiliateLink.findOne({ creatorId: profile._id, campaignId: campaign._id });
  if (existing) return ok(res, existing.toObject());

  const user = await User.findById(req.user!.id).lean();
  let code = buildCode(user?.name ?? 'KALAA', Math.floor(Math.random() * 90) + 10);
  // Codes are user-facing, so keep retrying until we find a free one.
  for (let attempt = 0; attempt < 5; attempt++) {
    const clash = await AffiliateLink.findOne({ uniqueCode: code }).lean();
    if (!clash) break;
    code = buildCode(user?.name ?? 'KALAA', Math.floor(Math.random() * 900) + 100);
  }

  if (!campaign.productUrl) {
    throw ApiError.badRequest('This campaign does not have a destination URL yet.');
  }
  let destination: URL;
  try {
    destination = new URL(campaign.productUrl);
    if (!['http:', 'https:'].includes(destination.protocol)) throw new Error('Unsupported protocol');
  } catch {
    throw ApiError.badRequest('This campaign has an invalid destination URL.');
  }

  const link = await AffiliateLink.create({
    creatorId: profile._id,
    campaignId: campaign._id,
    productName: campaign.productName,
    destinationUrl: destination.toString(),
    uniqueCode: code,
    commissionRate: campaign.affiliateCommission,
    simulated: false,
  });

  return created(res, link.toObject());
}

export async function listMyLinks(req: Request, res: Response) {
  const profile = await requireCreatorProfile(req.user!.id);
  const links = await AffiliateLink.find({ creatorId: profile._id, isDemo: false })
    .sort({ createdAt: -1 })
    .populate({ path: 'campaignId', select: 'title productName productImage', populate: { path: 'brandId', select: 'companyName logo' } })
    .lean();

  const totals = links.reduce(
    (acc, l) => ({
      clicks: acc.clicks + l.clicks,
      conversions: acc.conversions + l.conversions,
      revenue: acc.revenue + l.revenueGenerated,
      commission: acc.commission + l.commissionEarned,
    }),
    { clicks: 0, conversions: 0, revenue: 0, commission: 0 }
  );

  return ok(res, {
    links,
    totals,
    conversionRate: totals.clicks > 0 ? (totals.conversions / totals.clicks) * 100 : 0,
    simulated: links.some((l) => l.simulated),
  });
}

/** Real click tracking. Public endpoint - no auth, counts, then redirects. */
export async function trackClick(req: Request, res: Response) {
  const code = String(req.params.code).toUpperCase();
  const link = await AffiliateLink.findOneAndUpdate(
    { uniqueCode: code },
    { $inc: { clicks: 1 }, $set: { lastClickAt: new Date() } },
    { new: true }
  );

  if (!link) throw ApiError.notFound('That link is not valid.');

  await ContentPerformance.updateOne(
    { creatorId: link.creatorId, campaignId: link.campaignId },
    { $inc: { clicks: 1 } }
  );

  const url = new URL(link.destinationUrl);
  url.searchParams.set('ref', link.uniqueCode);
  return res.redirect(302, url.toString());
}

/**
 * Records a conversion against an affiliate code.
 *
 * Shared by the merchant webhook and the demo simulator so there is exactly one
 * implementation of "a sale happened".
 */
async function recordConversion(code: string, orderValue: number, simulated: boolean, orderId?: string) {
  const link = await AffiliateLink.findOne({ uniqueCode: code.toUpperCase() });
  if (!link) throw ApiError.notFound('Unknown affiliate code.');

  const commission = Math.round((orderValue * link.commissionRate) / 100);

  if (orderId) {
    const existing = await AffiliateOrder.findOne({ orderId }).lean();
    if (existing) {
      return { link: link.toObject(), commission: existing.commission, orderValue: existing.orderValue, duplicate: true };
    }
    try {
      await AffiliateOrder.create({
        orderId,
        code: link.uniqueCode,
        linkId: link._id,
        orderValue,
        commission,
      });
    } catch (error) {
      if ((error as { code?: number }).code === 11000) {
        const duplicate = await AffiliateOrder.findOne({ orderId }).lean();
        if (duplicate) {
          return { link: link.toObject(), commission: duplicate.commission, orderValue: duplicate.orderValue, duplicate: true };
        }
      }
      throw error;
    }
  }

  link.conversions += 1;
  link.revenueGenerated += orderValue;
  link.commissionEarned += commission;
  await link.save();

  const profile = await CreatorProfile.findById(link.creatorId);
  if (profile) {
    profile.totalSalesGenerated += orderValue;
    profile.totalEarnings += commission;
    await profile.save();

    await Transaction.create({
      creatorId: profile._id,
      campaignId: link.campaignId,
      type: 'AFFILIATE_COMMISSION',
      amount: commission,
      status: 'PAID',
      description: `${link.commissionRate}% commission on ${link.productName} (Rs ${orderValue.toLocaleString('en-IN')} sale)`,
      simulated,
    });

    await ContentPerformance.updateOne(
      { creatorId: link.creatorId, campaignId: link.campaignId },
      { $inc: { conversions: 1, revenue: orderValue, affiliateEarnings: commission } }
    );

    await notify({
      userId: profile.userId,
      type: 'AFFILIATE_SALE',
      title: 'You made a sale',
      message: `Someone bought ${link.productName} through your link. You earned Rs ${commission.toLocaleString('en-IN')}.`,
      link: '/creator/affiliate',
    });
  }

  return { link: link.toObject(), commission, orderValue };
}

export const webhookSchema = z.object({
  code: z.string().min(3),
  orderValue: z.coerce.number().min(1),
  orderId: z.string().trim().min(1),
});

/**
 * Merchant webhook. In production this is where a real store posts confirmed
 * orders, and it must be signature-verified before recordConversion runs.
 */
export async function conversionWebhook(req: Request, res: Response) {
  if (env.isProd) {
    const signature = req.header('x-affiliate-signature');
    if (!env.affiliateWebhookSecret || signature !== env.affiliateWebhookSecret) {
      throw ApiError.unauthorized('Affiliate webhook signature is invalid.');
    }
  }
  const body = req.body as z.infer<typeof webhookSchema>;
  const result = await recordConversion(body.code, body.orderValue, false, body.orderId);
  return created(res, result);
}

export const simulateSchema = z.object({
  code: z.string().min(3),
  orderValue: z.coerce.number().min(1).max(500000).optional(),
});

/**
 * Demo-only conversion simulator, used to show the earning loop end to end
 * during a walkthrough. Everything it writes is flagged simulated: true.
 */
export async function simulateConversion(req: Request, res: Response) {
  if (env.isProd) throw ApiError.notFound('That endpoint is not available.');
  const body = req.body as z.infer<typeof simulateSchema>;
  const profile = await requireCreatorProfile(req.user!.id);

  const link = await AffiliateLink.findOne({ uniqueCode: body.code.toUpperCase() }).lean();
  if (!link) throw ApiError.notFound('Unknown affiliate code.');
  if (String(link.creatorId) !== String(profile._id)) {
    throw ApiError.forbidden('That link is not yours.');
  }

  const orderValue = body.orderValue ?? [899, 1199, 1499, 1999, 2499][Math.floor(Math.random() * 5)];
  const result = await recordConversion(body.code, orderValue, true);

  return created(res, { ...result, simulated: true });
}
