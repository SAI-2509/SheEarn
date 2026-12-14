import { Request, Response } from 'express';
import { z } from 'zod';
import { Application } from '../models/Application';
import { Campaign } from '../models/Campaign';
import { Brand } from '../models/Brand';
import { CreatorProfile } from '../models/CreatorProfile';
import { Transaction } from '../models/Transaction';
import { ContentPerformance } from '../models/ContentPerformance';
import { User } from '../models/User';
import { ApiError } from '../utils/ApiError';
import { ok, created } from '../utils/http';
import { notify } from '../services/notifications';
import { computeCreatorScore } from '../services/creatorScore';
import { requireCreatorProfile } from './creatorController';

/** Platform take on UGC payments. Kept low on purpose - see docs/BUSINESS_MODEL.md. */
const PLATFORM_FEE_RATE = 0.1;

export const applySchema = z.object({
  proposal: z
    .string()
    .trim()
    .min(30, 'Tell the brand a little more - at least 30 characters.')
    .max(2000),
});

export const submitContentSchema = z.object({
  contentUrl: z.string().trim().max(500).optional().or(z.literal('')),
  fileUrl: z.string().trim().max(500).optional().or(z.literal('')),
  fileType: z.enum(['image', 'video', 'other']).optional(),
  creativeConcept: z.string().trim().max(2000).optional(),
});

export const reviewSchema = z.object({
  status: z.enum(['SHORTLISTED', 'APPROVED', 'REJECTED']),
  feedback: z.string().max(1000).optional(),
});

export const approveContentSchema = z.object({
  rating: z.number().min(1).max(5),
  feedback: z.string().max(1000).optional(),
});

export async function applyToCampaign(req: Request, res: Response) {
  const { proposal } = req.body as z.infer<typeof applySchema>;
  const profile = await requireCreatorProfile(req.user!.id);

  const campaign = await Campaign.findById(req.params.id);
  if (!campaign) throw ApiError.notFound('That opportunity is no longer available.');
  if (campaign.status !== 'OPEN') {
    throw ApiError.badRequest('This opportunity is no longer accepting applications.');
  }
  if (campaign.deadline < new Date()) {
    throw ApiError.badRequest('The deadline for this opportunity has passed.');
  }

  const existing = await Application.findOne({ campaignId: campaign._id, creatorId: profile._id });
  if (existing) throw ApiError.conflict('You have already applied to this opportunity.');

  const application = await Application.create({
    campaignId: campaign._id,
    creatorId: profile._id,
    proposal,
    status: 'PENDING',
  });

  campaign.applicationCount += 1;
  await campaign.save();

  const brand = await Brand.findById(campaign.brandId).lean();
  if (brand) {
    await notify({
      userId: brand.userId,
      type: 'APPLICATION_RECEIVED',
      title: 'New application received',
      message: `${req.user!.name} applied to "${campaign.title}".`,
      link: `/brand/campaigns/${campaign._id}`,
    });
  }

  return created(res, application.toObject());
}

export async function submitContent(req: Request, res: Response) {
  const body = req.body as z.infer<typeof submitContentSchema>;
  if (!body.contentUrl && !body.fileUrl) {
    throw ApiError.badRequest('Add a link to your content or upload a file.');
  }

  const profile = await requireCreatorProfile(req.user!.id);
  const application = await Application.findById(req.params.id);
  if (!application) throw ApiError.notFound('Application not found.');
  if (String(application.creatorId) !== String(profile._id)) {
    throw ApiError.forbidden('This application is not yours.');
  }
  if (!['APPROVED', 'SUBMITTED'].includes(application.status)) {
    throw ApiError.badRequest('You can submit content once the brand has selected you.');
  }

  application.submission = {
    contentUrl: body.contentUrl || undefined,
    fileUrl: body.fileUrl || undefined,
    fileType: body.fileType,
    creativeConcept: body.creativeConcept,
    submittedAt: new Date(),
  };
  application.status = 'SUBMITTED';
  await application.save();

  const campaign = await Campaign.findById(application.campaignId).lean();
  const brand = campaign ? await Brand.findById(campaign.brandId).lean() : null;
  if (brand && campaign) {
    await notify({
      userId: brand.userId,
      type: 'CONTENT_SUBMITTED',
      title: 'Content submitted for review',
      message: `${req.user!.name} submitted content for "${campaign.title}".`,
      link: `/brand/campaigns/${campaign._id}`,
    });
  }

  return ok(res, application.toObject());
}

/** Brand-side shortlist / select / reject. */
export async function reviewApplication(req: Request, res: Response) {
  const { status, feedback } = req.body as z.infer<typeof reviewSchema>;

  const application = await Application.findById(req.params.id);
  if (!application) throw ApiError.notFound('Application not found.');

  const campaign = await Campaign.findById(application.campaignId);
  if (!campaign) throw ApiError.notFound('Campaign not found.');

  const brand = await Brand.findOne({ userId: req.user!.id });
  if (!brand || String(campaign.brandId) !== String(brand._id)) {
    throw ApiError.forbidden('This campaign is not yours.');
  }

  application.status = status;
  application.brandFeedback = feedback;
  application.reviewedAt = new Date();
  await application.save();

  if (status === 'APPROVED') {
    if (!campaign.selectedCreators.some((id) => String(id) === String(application.creatorId))) {
      campaign.selectedCreators.push(application.creatorId);
    }
    // A multi-slot campaign stays open until every slot is filled - selecting
    // one creator must not hide it from everyone still applying.
    if (campaign.status === 'OPEN' && campaign.selectedCreators.length >= campaign.slots) {
      campaign.status = 'IN_PROGRESS';
    }
    application.agreedAmount = Math.round(campaign.budget / Math.max(1, campaign.slots));
    await application.save();
    await campaign.save();
  }

  const profile = await CreatorProfile.findById(application.creatorId).lean();
  if (profile) {
    const messages: Record<string, { type: 'APPLICATION_SHORTLISTED' | 'APPLICATION_APPROVED' | 'APPLICATION_REJECTED'; title: string; message: string }> = {
      SHORTLISTED: {
        type: 'APPLICATION_SHORTLISTED',
        title: 'You have been shortlisted',
        message: `${brand.companyName} shortlisted you for "${campaign.title}".`,
      },
      APPROVED: {
        type: 'APPLICATION_APPROVED',
        title: 'You got the opportunity',
        message: `${brand.companyName} selected you for "${campaign.title}". Time to create.`,
      },
      REJECTED: {
        type: 'APPLICATION_REJECTED',
        title: 'Application update',
        message: `${brand.companyName} went with another creator for "${campaign.title}". Keep going - more opportunities are waiting.`,
      },
    };
    const n = messages[status];
    await notify({
      userId: profile.userId,
      type: n.type,
      title: n.title,
      message: n.message,
      link: `/creator/applications`,
    });
  }

  return ok(res, application.toObject());
}

/**
 * Brand approves the delivered content. This is the moment income is recorded:
 * a payout transaction, a platform fee, updated creator stats, a portfolio
 * entry and a performance record are all written together.
 */
export async function approveContent(req: Request, res: Response) {
  const { rating, feedback } = req.body as z.infer<typeof approveContentSchema>;

  const application = await Application.findById(req.params.id);
  if (!application) throw ApiError.notFound('Application not found.');
  if (application.status !== 'SUBMITTED') {
    throw ApiError.badRequest('There is no submitted content to approve yet.');
  }

  const campaign = await Campaign.findById(application.campaignId);
  if (!campaign) throw ApiError.notFound('Campaign not found.');

  const brand = await Brand.findOne({ userId: req.user!.id });
  if (!brand || String(campaign.brandId) !== String(brand._id)) {
    throw ApiError.forbidden('This campaign is not yours.');
  }

  const profile = await CreatorProfile.findById(application.creatorId);
  if (!profile) throw ApiError.notFound('Creator not found.');

  const payout = application.agreedAmount ?? Math.round(campaign.budget / Math.max(1, campaign.slots));
  const platformFee = Math.round(payout * PLATFORM_FEE_RATE);

  application.status = 'CONTENT_APPROVED';
  application.rating = rating;
  if (feedback) application.brandFeedback = feedback;
  application.reviewedAt = new Date();
  await application.save();

  const paysFixed = campaign.paymentType !== 'AFFILIATE';
  if (paysFixed) {
    await Transaction.create({
      creatorId: profile._id,
      brandId: brand._id,
      campaignId: campaign._id,
      type: campaign.paymentType === 'LICENSING' ? 'LICENSING_PAYMENT' : 'UGC_PAYMENT',
      amount: payout - platformFee,
      status: 'PAID',
      description: `${campaign.title} - content approved`,
      simulated: true,
    });
    await Transaction.create({
      brandId: brand._id,
      campaignId: campaign._id,
      type: 'PLATFORM_FEE',
      amount: platformFee,
      status: 'PAID',
      description: `Platform fee (${PLATFORM_FEE_RATE * 100}%) - ${campaign.title}`,
      simulated: true,
    });

    profile.totalEarnings += payout - platformFee;
    brand.totalSpend += payout;
  }

  // Rolling average rating.
  profile.rating = (profile.rating * profile.ratingCount + rating) / (profile.ratingCount + 1);
  profile.ratingCount += 1;
  profile.campaignsCompleted += 1;
  if (application.submission && application.submission.submittedAt <= campaign.deadline) {
    profile.onTimeDeliveries += 1;
  }

  profile.portfolioItems.push({
    kind: 'CAMPAIGN',
    skills: campaign.requiredSkills,
    images: [],
    category: campaign.category,
    completedAt: new Date(),
    title: campaign.title,
    description: application.submission?.creativeConcept,
    mediaUrl: application.submission?.fileUrl || application.submission?.contentUrl || '',
    mediaType: application.submission?.fileType === 'video' ? 'video' : application.submission?.fileUrl ? 'image' : 'link',
    campaignId: campaign._id,
    brandName: brand.companyName,
    createdAt: new Date(),
  });

  profile.creatorScore = computeCreatorScore(profile).total;
  await profile.save();
  await brand.save();

  await ContentPerformance.create({
    creatorId: profile._id,
    campaignId: campaign._id,
    applicationId: application._id,
    title: campaign.title,
    thumbnail: campaign.productImage,
    contentUrl: application.submission?.contentUrl || application.submission?.fileUrl,
    views: 0,
    clicks: 0,
    engagement: 0,
    conversions: 0,
    revenue: 0,
    affiliateEarnings: 0,
    contentRating: rating,
    publishedAt: new Date(),
    simulated: false,
  });

  await notify({
    userId: profile.userId,
    type: 'CONTENT_APPROVED',
    title: 'Your content was approved',
    message: paysFixed
      ? `${brand.companyName} approved your content. Rs ${(payout - platformFee).toLocaleString('en-IN')} has been added to your earnings.`
      : `${brand.companyName} approved your content. Start sharing your affiliate link to earn.`,
    link: '/creator/earnings',
  });

  return ok(res, {
    application: application.toObject(),
    payout: paysFixed ? payout - platformFee : 0,
    platformFee: paysFixed ? platformFee : 0,
  });
}

export async function getApplicationById(req: Request, res: Response) {
  const application = await Application.findById(req.params.id)
    .populate({
      path: 'campaignId',
      populate: { path: 'brandId', select: 'companyName logo verified' },
    })
    .populate('creatorId')
    .lean();

  if (!application) throw ApiError.notFound('Application not found.');

  // Only the creator who applied, the owning brand, or an admin may read it.
  const user = req.user!;
  if (user.role === 'CREATOR') {
    const profile = await CreatorProfile.findOne({ userId: user.id }).lean();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (!profile || String((application.creatorId as any)._id) !== String(profile._id)) {
      throw ApiError.forbidden('This application is not yours.');
    }
  } else if (user.role === 'BRAND') {
    const brand = await Brand.findOne({ userId: user.id }).lean();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (!brand || String((application.campaignId as any).brandId._id) !== String(brand._id)) {
      throw ApiError.forbidden('This application is not yours.');
    }
  }

  const creatorUser = await User.findById(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (application.creatorId as any).userId
  )
    .select('name profileImage location')
    .lean();

  return ok(res, { ...application, creatorUser });
}
