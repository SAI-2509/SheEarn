import { Request, Response } from 'express';
import { z } from 'zod';
import { Brand, IBrand } from '../models/Brand';
import { Campaign } from '../models/Campaign';
import { Application } from '../models/Application';
import { CreatorProfile } from '../models/CreatorProfile';
import { User } from '../models/User';
import { Transaction } from '../models/Transaction';
import { AffiliateLink } from '../models/AffiliateLink';
import { ContentPerformance } from '../models/ContentPerformance';
import { ApiError } from '../utils/ApiError';
import { ok, created } from '../utils/http';
import { notify } from '../services/notifications';
import { CATEGORIES, DIFFICULTIES, PAYMENT_TYPES } from '../types/domain';

export const updateBrandSchema = z.object({
  companyName: z.string().trim().min(2).max(120).optional(),
  description: z.string().max(1000).optional(),
  website: z.string().max(200).optional().or(z.literal('')),
  industry: z.string().max(80).optional(),
  location: z.string().max(120).optional(),
  logo: z.string().max(500).optional().or(z.literal('')),
});

export const campaignSchema = z.object({
  title: z.string().trim().min(5, 'Give your campaign a clear title.').max(140),
  description: z.string().trim().min(30, 'Describe what you need in a little more detail.').max(4000),
  objective: z.string().max(500).optional(),
  productName: z.string().trim().min(2).max(140),
  productImage: z.string().max(500).optional().or(z.literal('')),
  productUrl: z.string().max(500).optional().or(z.literal('')),
  category: z.enum(CATEGORIES),
  targetAudience: z.string().max(500).optional(),
  deliverables: z.array(z.string().max(200)).min(1, 'Add at least one deliverable.'),
  requiredSkills: z.array(z.string().max(60)).min(1, 'Add at least one required skill.'),
  referenceLinks: z.array(z.string().max(500)).optional(),
  difficulty: z.enum(DIFFICULTIES).default('Beginner'),
  beginnerFriendly: z.boolean().default(true),
  remote: z.boolean().default(true),
  deadline: z.coerce.date(),
  budget: z.coerce.number().min(0, 'Budget cannot be negative.'),
  slots: z.coerce.number().min(1).max(50).default(1),
  paymentType: z.enum(PAYMENT_TYPES).default('FIXED'),
  affiliateCommission: z.coerce.number().min(0).max(100).default(0),
  licensingTerms: z.string().max(1000).optional(),
  applicationRequirements: z.string().max(1000).optional(),
  status: z.enum(['DRAFT', 'OPEN']).default('OPEN'),
});

async function requireBrand(userId: string): Promise<IBrand> {
  const brand = await Brand.findOne({ userId });
  if (!brand) throw ApiError.notFound('Brand profile not found.');
  return brand;
}

export async function getBrandProfile(req: Request, res: Response) {
  const brand = await requireBrand(req.user!.id);
  const user = await User.findById(req.user!.id).lean();
  return ok(res, { user, brand: brand.toObject() });
}

export async function updateBrandProfile(req: Request, res: Response) {
  const body = req.body as z.infer<typeof updateBrandSchema>;
  const brand = await requireBrand(req.user!.id);

  for (const [key, value] of Object.entries(body)) {
    if (value !== undefined) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (brand as any)[key] = value;
    }
  }
  await brand.save();
  return ok(res, brand.toObject());
}

export async function createCampaign(req: Request, res: Response) {
  const body = req.body as z.infer<typeof campaignSchema>;
  const brand = await requireBrand(req.user!.id);

  if (body.deadline < new Date()) {
    throw ApiError.badRequest('The deadline needs to be in the future.', [
      { field: 'deadline', message: 'Pick a date after today.' },
    ]);
  }
  if (
    (body.paymentType === 'AFFILIATE' || body.paymentType === 'FIXED_PLUS_AFFILIATE') &&
    body.affiliateCommission <= 0
  ) {
    throw ApiError.badRequest('Set a commission percentage for affiliate campaigns.', [
      { field: 'affiliateCommission', message: 'Commission must be greater than 0.' },
    ]);
  }

  const campaign = await Campaign.create({ ...body, brandId: brand._id });
  brand.totalCampaigns += 1;
  await brand.save();

  if (campaign.status === 'OPEN') {
    await notify({
      userId: req.user!.id,
      type: 'CAMPAIGN_PUBLISHED',
      title: 'Campaign published',
      message: `"${campaign.title}" is live. Creators can now apply.`,
      link: `/brand/campaigns/${campaign._id}`,
    });
  }

  return created(res, campaign.toObject());
}

export async function listBrandCampaigns(req: Request, res: Response) {
  const brand = await requireBrand(req.user!.id);
  const campaigns = await Campaign.find({ brandId: brand._id, isDemo: false }).sort({ createdAt: -1 }).lean();

  const counts = await Application.aggregate([
    { $match: { campaignId: { $in: campaigns.map((c) => c._id) } } },
    { $group: { _id: { campaignId: '$campaignId', status: '$status' }, count: { $sum: 1 } } },
  ]);

  const byCampaign = new Map<string, Record<string, number>>();
  for (const row of counts) {
    const key = String(row._id.campaignId);
    const entry = byCampaign.get(key) ?? {};
    entry[row._id.status] = row.count;
    byCampaign.set(key, entry);
  }

  return ok(
    res,
    campaigns.map((c) => ({ ...c, applicationsByStatus: byCampaign.get(String(c._id)) ?? {} }))
  );
}

export async function getBrandCampaign(req: Request, res: Response) {
  const brand = await requireBrand(req.user!.id);
  const campaign = await Campaign.findOne({ _id: req.params.id, brandId: brand._id }).lean();
  if (!campaign) throw ApiError.notFound('Campaign not found.');

  const applications = await Application.find({ campaignId: campaign._id, isDemo: false })
    .sort({ createdAt: -1 })
    .populate('creatorId')
    .lean();

  // Attach the creator's display name and photo without a second round-trip.
  const userIds = applications
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    .map((a: any) => a.creatorId?.userId)
    .filter(Boolean);
  const users = await User.find({ _id: { $in: userIds } })
    .select('name profileImage location')
    .lean();
  const userMap = new Map(users.map((u) => [String(u._id), u]));

  const enriched = applications.map((a) => ({
    ...a,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    creatorUser: userMap.get(String((a.creatorId as any)?.userId)) ?? null,
  }));

  const performance = await ContentPerformance.find({ campaignId: campaign._id, isDemo: false }).lean();

  return ok(res, { campaign, applications: enriched, performance });
}

export async function updateCampaignStatus(req: Request, res: Response) {
  const schema = z.object({ status: z.enum(['DRAFT', 'OPEN', 'IN_PROGRESS', 'COMPLETED', 'CLOSED']) });
  const { status } = schema.parse(req.body);

  const brand = await requireBrand(req.user!.id);
  const campaign = await Campaign.findOneAndUpdate(
    { _id: req.params.id, brandId: brand._id },
    { status },
    { new: true }
  );
  if (!campaign) throw ApiError.notFound('Campaign not found.');

  return ok(res, campaign.toObject());
}

export async function listBrandApplications(req: Request, res: Response) {
  const brand = await requireBrand(req.user!.id);
  const campaignIds = await Campaign.find({ brandId: brand._id, isDemo: false }).distinct('_id');

  const filter: Record<string, unknown> = { campaignId: { $in: campaignIds } };
  if (typeof req.query.status === 'string') filter.status = req.query.status;

  const applications = await Application.find(filter)
    .sort({ createdAt: -1 })
    .populate('campaignId', 'title productName deadline budget')
    .populate('creatorId')
    .lean();

  const users = await User.find({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    _id: { $in: applications.map((a: any) => a.creatorId?.userId).filter(Boolean) },
  })
    .select('name profileImage location')
    .lean();
  const userMap = new Map(users.map((u) => [String(u._id), u]));

  return ok(
    res,
    applications.map((a) => ({
      ...a,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      creatorUser: userMap.get(String((a.creatorId as any)?.userId)) ?? null,
    }))
  );
}

export async function getBrandDashboard(req: Request, res: Response) {
  const brand = await requireBrand(req.user!.id);
  const campaigns = await Campaign.find({ brandId: brand._id, isDemo: false }).lean();
  const campaignIds = campaigns.map((c) => c._id);

  const [applications, spendAgg, affiliateAgg, performance] = await Promise.all([
    Application.find({ campaignId: { $in: campaignIds }, isDemo: false }).lean(),
    Transaction.aggregate([
      { $match: { brandId: brand._id } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]),
    AffiliateLink.aggregate([
      { $match: { campaignId: { $in: campaignIds } } },
      {
        $group: {
          _id: null,
          clicks: { $sum: '$clicks' },
          conversions: { $sum: '$conversions' },
          revenue: { $sum: '$revenueGenerated' },
        },
      },
    ]),
    ContentPerformance.find({ campaignId: { $in: campaignIds }, isDemo: false }).lean(),
  ]);

  const affiliate = affiliateAgg[0] ?? { clicks: 0, conversions: 0, revenue: 0 };
  const activeCampaigns = campaigns.filter((c) => ['OPEN', 'IN_PROGRESS'].includes(c.status));
  const budgetCommitted = campaigns.reduce((sum, c) => sum + c.budget, 0);

  const recentApplications = await Application.find({ campaignId: { $in: campaignIds }, isDemo: false })
    .sort({ createdAt: -1 })
    .limit(5)
    .populate('campaignId', 'title')
    .populate('creatorId')
    .lean();

  const users = await User.find({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    _id: { $in: recentApplications.map((a: any) => a.creatorId?.userId).filter(Boolean) },
  })
    .select('name profileImage')
    .lean();
  const userMap = new Map(users.map((u) => [String(u._id), u]));

  return ok(res, {
    brand: brand.toObject(),
    stats: {
      activeCampaigns: activeCampaigns.length,
      totalCampaigns: campaigns.length,
      applications: applications.length,
      pendingApplications: applications.filter((a) => a.status === 'PENDING').length,
      creatorsWorkingWith: new Set(
        applications.filter((a) => ['APPROVED', 'SUBMITTED', 'CONTENT_APPROVED'].includes(a.status)).map((a) => String(a.creatorId))
      ).size,
      contentDelivered: applications.filter((a) =>
        ['SUBMITTED', 'CONTENT_APPROVED'].includes(a.status)
      ).length,
      spent: spendAgg[0]?.total ?? 0,
      budgetCommitted,
      clicks: affiliate.clicks,
      conversions: affiliate.conversions,
      salesGenerated: affiliate.revenue,
      views: performance.reduce((s, p) => s + p.views, 0),
    },
    campaigns: campaigns.slice(0, 5),
    recentApplications: recentApplications.map((a) => ({
      ...a,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      creatorUser: userMap.get(String((a.creatorId as any)?.userId)) ?? null,
    })),
  });
}

/** Creator directory for brands, ranked by score and skills - never by followers. */
export async function discoverCreators(req: Request, res: Response) {
  const skill = typeof req.query.skill === 'string' ? req.query.skill : undefined;
  const category = typeof req.query.category === 'string' ? req.query.category : undefined;

  const filter: Record<string, unknown> = {};
  if (skill) filter.skills = skill;
  if (category) filter.categories = category;

  const creators = await CreatorProfile.find(filter).sort({ creatorScore: -1 }).limit(24).lean();
  const users = await User.find({ _id: { $in: creators.map((c) => c.userId) } })
    .select('name profileImage location')
    .lean();
  const userMap = new Map(users.map((u) => [String(u._id), u]));

  return ok(
    res,
    creators.map((c) => ({ ...c, user: userMap.get(String(c.userId)) ?? null }))
  );
}
