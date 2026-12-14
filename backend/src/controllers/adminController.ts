import { Request, Response } from 'express';
import { z } from 'zod';
import { User } from '../models/User';
import { CreatorProfile } from '../models/CreatorProfile';
import { Brand } from '../models/Brand';
import { Campaign } from '../models/Campaign';
import { Application } from '../models/Application';
import { Transaction } from '../models/Transaction';
import { AffiliateLink } from '../models/AffiliateLink';
import { ok } from '../utils/http';
import { ApiError } from '../utils/ApiError';

export async function getStats(_req: Request, res: Response) {
  const [
    totalUsers,
    totalCreators,
    totalBrands,
    activeCampaigns,
    totalCampaigns,
    totalApplications,
    transactions,
    platformRevenueAgg,
    pendingCreatorVerification,
    pendingBrandVerification,
    affiliateAgg,
  ] = await Promise.all([
    User.countDocuments({}),
    User.countDocuments({ role: 'CREATOR' }),
    User.countDocuments({ role: 'BRAND' }),
    Campaign.countDocuments({ status: { $in: ['OPEN', 'IN_PROGRESS'] } }),
    Campaign.countDocuments({}),
    Application.countDocuments({}),
    Transaction.countDocuments({}),
    Transaction.aggregate([
      { $match: { type: 'PLATFORM_FEE' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]),
    CreatorProfile.countDocuments({ verified: false }),
    Brand.countDocuments({ verified: false }),
    AffiliateLink.aggregate([
      {
        $group: {
          _id: null,
          clicks: { $sum: '$clicks' },
          conversions: { $sum: '$conversions' },
          revenue: { $sum: '$revenueGenerated' },
          commission: { $sum: '$commissionEarned' },
        },
      },
    ]),
  ]);

  const creatorEarningsAgg = await Transaction.aggregate([
    { $match: { type: { $ne: 'PLATFORM_FEE' } } },
    { $group: { _id: null, total: { $sum: '$amount' } } },
  ]);

  return ok(res, {
    totalUsers,
    totalCreators,
    totalBrands,
    activeCampaigns,
    totalCampaigns,
    totalApplications,
    totalTransactions: transactions,
    platformRevenue: platformRevenueAgg[0]?.total ?? 0,
    creatorEarningsPaid: creatorEarningsAgg[0]?.total ?? 0,
    pendingVerification: pendingCreatorVerification + pendingBrandVerification,
    pendingCreatorVerification,
    pendingBrandVerification,
    // No moderation reports exist in the prototype; the queue is wired but empty.
    flaggedContent: 0,
    affiliate: affiliateAgg[0] ?? { clicks: 0, conversions: 0, revenue: 0, commission: 0 },
  });
}

export async function listUsers(req: Request, res: Response) {
  const role = typeof req.query.role === 'string' ? req.query.role : undefined;
  const filter = role ? { role } : {};
  const users = await User.find(filter).sort({ createdAt: -1 }).limit(100).lean();

  const creatorProfiles = await CreatorProfile.find({ userId: { $in: users.map((u) => u._id) } }).lean();
  const brands = await Brand.find({ userId: { $in: users.map((u) => u._id) } }).lean();
  const creatorMap = new Map(creatorProfiles.map((p) => [String(p.userId), p]));
  const brandMap = new Map(brands.map((b) => [String(b.userId), b]));

  return ok(
    res,
    users.map((u) => ({
      ...u,
      creatorProfile: creatorMap.get(String(u._id)) ?? null,
      brand: brandMap.get(String(u._id)) ?? null,
    }))
  );
}

export const verifySchema = z.object({
  kind: z.enum(['creator', 'brand']),
  verified: z.boolean(),
});

export async function setVerification(req: Request, res: Response) {
  const { kind, verified } = req.body as z.infer<typeof verifySchema>;

  const doc =
    kind === 'creator'
      ? await CreatorProfile.findByIdAndUpdate(req.params.id, { verified }, { new: true })
      : await Brand.findByIdAndUpdate(req.params.id, { verified }, { new: true });

  if (!doc) throw ApiError.notFound('Record not found.');
  return ok(res, doc.toObject());
}

export async function listTransactions(req: Request, res: Response) {
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
  const type = typeof req.query.type === 'string' ? req.query.type : undefined;
  const transactions = await Transaction.find(type ? { type } : {})
    .sort({ createdAt: -1 })
    .limit(100)
    .populate({
      path: 'creatorId',
      select: 'userId',
      populate: { path: 'userId', select: 'name profileImage' },
    })
    .populate('brandId', 'companyName')
    .populate('campaignId', 'title')
    .lean();
  const filtered = q
    ? transactions.filter((transaction: any) =>
        [
          transaction.description,
          transaction.creatorId?.userId?.name,
          transaction.brandId?.companyName,
          transaction.campaignId?.title,
        ]
          .filter(Boolean)
          .some((value) => String(value).toLowerCase().includes(q))
      )
    : transactions;
  return ok(res, filtered);
}

export async function listAdminCampaigns(req: Request, res: Response) {
  const brandId = typeof req.query.brandId === 'string' ? req.query.brandId : undefined;
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  const filter: Record<string, unknown> = {};
  if (brandId) filter.brandId = brandId;
  if (q) filter.$text = { $search: q };
  const campaigns = await Campaign.find(filter)
    .sort({ createdAt: -1 })
    .limit(100)
    .populate('brandId', 'companyName verified')
    .lean();
  return ok(res, campaigns);
}
