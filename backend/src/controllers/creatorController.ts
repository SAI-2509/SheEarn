import { Request, Response } from 'express';
import { z } from 'zod';
import { Types } from 'mongoose';
import { CreatorProfile, ICreatorProfile } from '../models/CreatorProfile';
import { User } from '../models/User';
import { Campaign, ICampaign } from '../models/Campaign';
import { Application } from '../models/Application';
import { AffiliateLink } from '../models/AffiliateLink';
import { Transaction } from '../models/Transaction';
import { ContentPerformance } from '../models/ContentPerformance';
import { CreatorProgress } from '../models/CreatorProgress';
import { ApiError } from '../utils/ApiError';
import { ok } from '../utils/http';
import { computeCreatorScore } from '../services/creatorScore';
import { scoreMatch } from '../services/matching';
import { SKILLS, EXPERIENCE_LEVELS, CREATOR_GOALS, CATEGORIES } from '../types/domain';

export const onboardingSchema = z.object({
  skills: z.array(z.enum(SKILLS)).min(1, 'Pick at least one thing you are good at.'),
  experienceLevel: z.enum(EXPERIENCE_LEVELS),
  goal: z.enum(CREATOR_GOALS),
  categories: z.array(z.enum(CATEGORIES)).optional(),
  hoursPerWeek: z.number().min(0).max(80).optional(),
});

export const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  bio: z.string().max(800).optional(),
  location: z.string().max(120).optional(),
  // Set from the URL returned by POST /api/uploads. Empty string removes it.
  profileImage: z.string().max(500).optional().or(z.literal('')),
  skills: z.array(z.string()).max(12).optional(),
  categories: z.array(z.string()).max(10).optional(),
  experienceLevel: z.enum(EXPERIENCE_LEVELS).optional(),
  followers: z.number().min(0).optional(),
  availability: z.enum(['AVAILABLE', 'BUSY', 'UNAVAILABLE']).optional(),
  hoursPerWeek: z.number().min(0).max(80).optional(),
  socialLinks: z
    .object({
      instagram: z.string().max(200).optional().or(z.literal('')),
      youtube: z.string().max(200).optional().or(z.literal('')),
      linkedin: z.string().max(200).optional().or(z.literal('')),
      website: z.string().max(200).optional().or(z.literal('')),
    })
    .optional(),
    contactDetails: z
      .object({
        email: z.string().email().max(200).optional().or(z.literal('')),
        phone: z.string().regex(/^[+()\d\s.-]{7,25}$/).optional().or(z.literal('')),
        location: z.string().max(120).optional().or(z.literal('')),
        instagram: z.string().url().max(300).optional().or(z.literal('')),
        linkedin: z.string().url().max(300).optional().or(z.literal('')),
        youtube: z.string().url().max(300).optional().or(z.literal('')),
        website: z.string().url().max(300).optional().or(z.literal('')),
      })
      .optional(),
});

/**
 * Proof of Work: a piece of work the creator did anywhere, with the evidence
 * a brand needs to judge it. Only the title is mandatory - a creator should
 * never be blocked from recording work because she lacks a link.
 */
export const portfolioItemSchema = z.object({
  title: z.string().trim().min(2, 'Give this work a title.').max(140),
  description: z.string().max(600).optional(),
  mediaUrl: z.string().trim().max(500).optional().or(z.literal('')),
  mediaType: z.enum(['image', 'video', 'link']).default('link'),
  brandName: z.string().max(120).optional(),
  skills: z.array(z.string().max(60)).max(12).default([]),
  projectUrl: z.string().max(500).optional().or(z.literal('')),
  repoUrl: z.string().max(500).optional().or(z.literal('')),
  outcome: z.string().max(600).optional(),
  category: z.string().max(80).optional(),
  images: z.array(z.string().max(500)).max(6).default([]),
  completedAt: z.coerce.date().optional(),
});

/** Resolves the signed-in creator's profile, or fails loudly. */
export async function requireCreatorProfile(userId: string): Promise<ICreatorProfile> {
  const profile = await CreatorProfile.findOne({ userId });
  if (!profile) throw ApiError.notFound('Creator profile not found.');
  return profile;
}

/** Recomputes and persists the creator score from current stats. */
async function refreshCreatorScore(profile: ICreatorProfile) {
  const coursesCompleted = await CreatorProgress.countDocuments({
    creatorId: profile._id,
    progressPercentage: 100,
  });
  const breakdown = computeCreatorScore(profile, coursesCompleted);
  profile.creatorScore = breakdown.total;
  await profile.save();
  return breakdown;
}

export async function completeOnboarding(req: Request, res: Response) {
  const body = req.body as z.infer<typeof onboardingSchema>;
  const profile = await requireCreatorProfile(req.user!.id);

  profile.skills = body.skills;
  profile.experienceLevel = body.experienceLevel;
  profile.goal = body.goal;
  if (body.categories?.length) profile.categories = body.categories;
  if (body.hoursPerWeek !== undefined) profile.hoursPerWeek = body.hoursPerWeek;
  await profile.save();
  await refreshCreatorScore(profile);

  await User.findByIdAndUpdate(req.user!.id, { onboardingComplete: true });

  return ok(res, { profile: profile.toObject() });
}

export async function getProfile(req: Request, res: Response) {
  const profile = await requireCreatorProfile(req.user!.id);
  const user = await User.findById(req.user!.id).lean();
  const coursesCompleted = await CreatorProgress.countDocuments({
    creatorId: profile._id,
    progressPercentage: 100,
  });

  return ok(res, {
    user,
    profile: profile.toObject(),
    scoreBreakdown: computeCreatorScore(profile, coursesCompleted),
  });
}

export async function updateProfile(req: Request, res: Response) {
  const body = req.body as z.infer<typeof updateProfileSchema>;
  const profile = await requireCreatorProfile(req.user!.id);

  // Name, location and profile image live on the User document.
  if (body.name || body.location !== undefined || body.profileImage !== undefined) {
    await User.findByIdAndUpdate(req.user!.id, {
      ...(body.name ? { name: body.name } : {}),
      ...(body.location !== undefined ? { location: body.location } : {}),
      ...(body.profileImage !== undefined ? { profileImage: body.profileImage } : {}),
    });
  }

  const assignable = [
    'bio',
    'skills',
    'categories',
    'experienceLevel',
    'followers',
    'availability',
    'hoursPerWeek',
  ] as const;
  for (const key of assignable) {
    if (body[key] !== undefined) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (profile as any)[key] = body[key];
    }
  }
  if (body.socialLinks) {
    profile.socialLinks = { ...profile.socialLinks, ...body.socialLinks };
  }
  if (body.contactDetails) {
    profile.contactDetails = { ...profile.contactDetails, ...body.contactDetails };
  }

  await profile.save();
  const scoreBreakdown = await refreshCreatorScore(profile);

  return ok(res, { profile: profile.toObject(), scoreBreakdown });
}

export async function addPortfolioItem(req: Request, res: Response) {
  const body = req.body as z.infer<typeof portfolioItemSchema>;
  const profile = await requireCreatorProfile(req.user!.id);

  // Anything a creator adds by hand is Proof of Work. Campaign entries are
  // only ever created by the platform when a brand approves delivered content.
  profile.portfolioItems.push({
    ...body,
    mediaUrl: body.mediaUrl || body.projectUrl || '',
    kind: 'PROOF_OF_WORK',
    createdAt: new Date(),
  });
  await profile.save();
  await refreshCreatorScore(profile);

  return ok(res, { portfolioItems: profile.portfolioItems });
}

export async function updatePortfolioItem(req: Request, res: Response) {
  const body = req.body as z.infer<typeof portfolioItemSchema>;
  const profile = await requireCreatorProfile(req.user!.id);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const item = (profile.portfolioItems as any[]).find(
    (entry) => String(entry._id) === req.params.itemId
  );
  if (!item) throw ApiError.notFound('Portfolio item not found.');
  if (item.kind === 'CAMPAIGN') {
    throw ApiError.badRequest('Campaign work is recorded automatically and cannot be edited.');
  }

  Object.assign(item, body, { mediaUrl: body.mediaUrl || body.projectUrl || '' });
  await profile.save();
  await refreshCreatorScore(profile);

  return ok(res, { portfolioItems: profile.portfolioItems });
}

export async function removePortfolioItem(req: Request, res: Response) {
  const profile = await requireCreatorProfile(req.user!.id);
  const before = profile.portfolioItems.length;
  profile.portfolioItems = profile.portfolioItems.filter(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (item: any) => String(item._id) !== req.params.itemId
  );
  if (profile.portfolioItems.length === before) throw ApiError.notFound('Portfolio item not found.');
  await profile.save();
  return ok(res, { portfolioItems: profile.portfolioItems });
}

/** Everything the creator dashboard needs, in one request. */
export async function getDashboard(req: Request, res: Response) {
  const profile = await requireCreatorProfile(req.user!.id);
  const user = await User.findById(req.user!.id).lean();

  const [affiliateAgg, applications, activeCount, coursesCompleted, recentTransactions] =
    await Promise.all([
      AffiliateLink.aggregate([
        { $match: { creatorId: profile._id } },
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
      Application.find({ creatorId: profile._id, isDemo: false })
        .sort({ createdAt: -1 })
        .limit(5)
        .populate({ path: 'campaignId', select: 'title productName deadline budget', populate: { path: 'brandId', select: 'companyName logo' } })
        .lean(),
      Application.countDocuments({
        creatorId: profile._id,
        status: { $in: ['APPROVED', 'SUBMITTED', 'SHORTLISTED'] },
      }),
      CreatorProgress.countDocuments({ creatorId: profile._id, progressPercentage: 100 }),
      Transaction.find({ creatorId: profile._id, type: { $ne: 'PLATFORM_FEE' }, isDemo: false })
        .sort({ createdAt: -1 })
        .limit(5)
        .lean(),
    ]);

  const affiliate = affiliateAgg[0] ?? { clicks: 0, conversions: 0, revenue: 0, commission: 0 };
  const scoreBreakdown = computeCreatorScore(profile, coursesCompleted);

  // Recommended opportunities: match-scored, excluding anything already applied to.
  const appliedIds = await Application.find({ creatorId: profile._id, isDemo: false }).distinct('campaignId');
  const openCampaigns = await Campaign.find({ status: 'OPEN', isDemo: false, _id: { $nin: appliedIds } })
    .populate('brandId', 'companyName logo verified')
    .limit(40)
    .lean();

  const recommended = openCampaigns
    .map((c) => ({ ...c, match: scoreMatch(profile, c as unknown as ICampaign) }))
    .sort((a, b) => b.match.score - a.match.score)
    .slice(0, 6);

  return ok(res, {
    creator: {
      name: user?.name,
      profileImage: user?.profileImage,
      experienceLevel: profile.experienceLevel,
      goal: profile.goal,
      skills: profile.skills,
      verified: profile.verified,
    },
    stats: {
      totalEarnings: profile.totalEarnings,
      affiliateEarnings: affiliate.commission,
      campaignsCompleted: profile.campaignsCompleted,
      salesGenerated: profile.totalSalesGenerated,
      creatorScore: profile.creatorScore,
      activeApplications: activeCount,
      coursesCompleted,
      clicks: affiliate.clicks,
      conversions: affiliate.conversions,
    },
    scoreBreakdown,
    recommended,
    recentApplications: applications,
    recentTransactions,
  });
}

export async function getOpportunities(req: Request, res: Response) {
  const profile = await requireCreatorProfile(req.user!.id);
  const appliedIds = await Application.find({ creatorId: profile._id, isDemo: false }).distinct('campaignId');

  const campaigns = await Campaign.find({ status: 'OPEN', isDemo: false, _id: { $nin: appliedIds } })
    .populate('brandId', 'companyName logo verified industry')
    .lean();

  const items = campaigns
    .map((c) => ({ ...c, match: scoreMatch(profile, c as unknown as ICampaign) }))
    .sort((a, b) => b.match.score - a.match.score);

  return ok(res, items);
}

export async function getApplications(req: Request, res: Response) {
  const profile = await requireCreatorProfile(req.user!.id);
  const applications = await Application.find({ creatorId: profile._id, isDemo: false })
    .sort({ createdAt: -1 })
    .populate({
      path: 'campaignId',
      select: 'title productName deadline budget paymentType affiliateCommission category status',
      populate: { path: 'brandId', select: 'companyName logo verified' },
    })
    .lean();

  return ok(res, applications);
}

export async function getEarnings(req: Request, res: Response) {
  const profile = await requireCreatorProfile(req.user!.id);

  const [transactions, byType, affiliateLinks] = await Promise.all([
    Transaction.find({ creatorId: profile._id, isDemo: false })
      .sort({ createdAt: -1 })
      .populate('campaignId', 'title productName')
      .populate('brandId', 'companyName logo')
      .lean(),
    Transaction.aggregate([
      { $match: { creatorId: profile._id, type: { $ne: 'PLATFORM_FEE' } } },
      { $group: { _id: '$type', total: { $sum: '$amount' }, count: { $sum: 1 } } },
    ]),
    AffiliateLink.find({ creatorId: profile._id, isDemo: false }).lean(),
  ]);

  // Monthly series for the earnings chart.
  const monthly = new Map<string, number>();
  for (const t of transactions) {
    if (t.type === 'PLATFORM_FEE') continue;
    const key = new Date(t.createdAt).toISOString().slice(0, 7);
    monthly.set(key, (monthly.get(key) ?? 0) + t.amount);
  }
  const series = [...monthly.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, amount]) => ({ month, amount }));

  const pending = transactions
    .filter((t) => t.status === 'PENDING' || t.status === 'PROCESSING')
    .reduce((sum, t) => sum + t.amount, 0);

  return ok(res, {
    totalEarnings: profile.totalEarnings,
    pending,
    salesGenerated: profile.totalSalesGenerated,
    affiliateEarnings: affiliateLinks.reduce((s, l) => s + l.commissionEarned, 0),
    byType,
    series,
    transactions,
    // Surfaced so the UI can label the ledger honestly.
    simulatedPayouts: transactions.some((t) => t.simulated),
  });
}

export async function getPerformance(req: Request, res: Response) {
  const profile = await requireCreatorProfile(req.user!.id);
  const content = await ContentPerformance.find({ creatorId: profile._id, isDemo: false })
    .sort({ publishedAt: -1 })
    .populate({ path: 'campaignId', select: 'title productName', populate: { path: 'brandId', select: 'companyName logo' } })
    .lean();

  const totals = content.reduce(
    (acc, c) => ({
      views: acc.views + c.views,
      clicks: acc.clicks + c.clicks,
      conversions: acc.conversions + c.conversions,
      revenue: acc.revenue + c.revenue,
      earnings: acc.earnings + c.affiliateEarnings,
    }),
    { views: 0, clicks: 0, conversions: 0, revenue: 0, earnings: 0 }
  );

  return ok(res, { content, totals, simulated: content.some((c) => c.simulated) });
}

/** Public portfolio - readable without signing in so brands can be sent a link. */
export async function getPublicPortfolio(req: Request, res: Response) {
  const id = req.params.id;
  if (!Types.ObjectId.isValid(id)) throw ApiError.notFound('Creator not found.');

  const profile = await CreatorProfile.findById(id).lean();
  if (!profile) throw ApiError.notFound('Creator not found.');

  const user = await User.findById(profile.userId).select('name profileImage location createdAt').lean();

  const completed = await Application.find({
    creatorId: profile._id,
    isDemo: false,
    status: 'CONTENT_APPROVED',
  })
    .populate({
      path: 'campaignId',
      select: 'title productName category productImage',
      populate: { path: 'brandId', select: 'companyName logo' },
    })
    .sort({ updatedAt: -1 })
    .lean();

  const performance = await ContentPerformance.find({ creatorId: profile._id, isDemo: false })
    .sort({ revenue: -1 })
    .limit(6)
    .lean();

  const coursesCompleted = await CreatorProgress.countDocuments({
    creatorId: profile._id,
    progressPercentage: 100,
  });

  const brandsWorkedWith = [
    ...new Map(
      completed
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((a: any) => a.campaignId?.brandId)
        .filter(Boolean)
        .map((b: { _id: unknown; companyName: string; logo?: string }) => [String(b._id), b])
    ).values(),
  ];

  return ok(res, {
    user,
    profile,
    scoreBreakdown: computeCreatorScore(profile as unknown as ICreatorProfile, coursesCompleted),
    completedWork: completed,
    topContent: performance,
    brandsWorkedWith,
    coursesCompleted,
  });
}

export async function getMyPortfolio(req: Request, res: Response) {
  const profile = await requireCreatorProfile(req.user!.id);
  req.params.id = String(profile._id);
  return getPublicPortfolio(req, res);
}
