import { Request, Response } from 'express';
import { z } from 'zod';
import { FilterQuery } from 'mongoose';
import { Campaign, ICampaign } from '../models/Campaign';
import { Brand } from '../models/Brand';
import { CreatorProfile } from '../models/CreatorProfile';
import { Application } from '../models/Application';
import { ApiError } from '../utils/ApiError';
import { ok, paginated } from '../utils/http';
import { scoreMatch } from '../services/matching';
import { PAYMENT_TYPES } from '../types/domain';

export const listCampaignsQuery = z.object({
  q: z.string().trim().optional(),
  category: z.string().trim().optional(),
  skill: z.string().trim().optional(),
  paymentType: z.enum(PAYMENT_TYPES).optional(),
  minBudget: z.coerce.number().min(0).optional(),
  maxBudget: z.coerce.number().min(0).optional(),
  deadlineWithinDays: z.coerce.number().min(1).max(365).optional(),
  beginnerFriendly: z.enum(['true', 'false']).optional(),
  remote: z.enum(['true', 'false']).optional(),
  affiliateAvailable: z.enum(['true', 'false']).optional(),
  performanceBased: z.enum(['true', 'false']).optional(),
  sort: z.enum(['match', 'newest', 'budget', 'deadline']).default('match'),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(48).default(12),
});

type ListQuery = z.infer<typeof listCampaignsQuery>;

function buildFilter(query: ListQuery): FilterQuery<ICampaign> {
  const filter: FilterQuery<ICampaign> = { status: 'OPEN', isDemo: false };

  if (query.q) filter.$text = { $search: query.q };
  if (query.category) filter.category = query.category;
  if (query.skill) filter.requiredSkills = query.skill;
  if (query.paymentType) filter.paymentType = query.paymentType;
  if (query.beginnerFriendly === 'true') filter.beginnerFriendly = true;
  if (query.remote === 'true') filter.remote = true;
  if (query.affiliateAvailable === 'true') filter.affiliateCommission = { $gt: 0 };
  if (query.performanceBased === 'true') {
    filter.paymentType = { $in: ['PERFORMANCE', 'AFFILIATE', 'FIXED_PLUS_AFFILIATE'] };
  }

  if (query.minBudget !== undefined || query.maxBudget !== undefined) {
    filter.budget = {};
    if (query.minBudget !== undefined) filter.budget.$gte = query.minBudget;
    if (query.maxBudget !== undefined) filter.budget.$lte = query.maxBudget;
  }

  if (query.deadlineWithinDays !== undefined) {
    const limitDate = new Date();
    limitDate.setDate(limitDate.getDate() + query.deadlineWithinDays);
    filter.deadline = { $gte: new Date(), $lte: limitDate };
  }

  return filter;
}

/** Public campaign discovery. Adds a personal match score when a creator is signed in. */
export async function listCampaigns(req: Request, res: Response) {
  const query = req.query as unknown as ListQuery;
  const filter = buildFilter(query);

  const sortMap: Record<string, Record<string, 1 | -1>> = {
    newest: { createdAt: -1 },
    budget: { budget: -1 },
    deadline: { deadline: 1 },
    match: { createdAt: -1 },
  };

  const total = await Campaign.countDocuments(filter);
  const campaigns = await Campaign.find(filter)
    .sort(sortMap[query.sort])
    .skip((query.page - 1) * query.limit)
    .limit(query.limit)
    .populate('brandId', 'companyName logo industry verified location')
    .lean();

  let creator = null;
  if (req.user?.role === 'CREATOR') {
    creator = await CreatorProfile.findOne({ userId: req.user.id }).lean();
  }

  let items = campaigns.map((c) => {
    const match = creator ? scoreMatch(creator, c as unknown as ICampaign) : null;
    return { ...c, match };
  });

  // "Best match" ordering only makes sense once we know who is asking.
  if (query.sort === 'match' && creator) {
    items = items.sort((a, b) => (b.match?.score ?? 0) - (a.match?.score ?? 0));
  }

  return paginated(res, items, { page: query.page, limit: query.limit, total });
}

export async function getCampaign(req: Request, res: Response) {
  const campaign = await Campaign.findById(req.params.id)
    .populate('brandId', 'companyName logo industry verified location website description totalCampaigns')
    .lean();

  if (!campaign) throw ApiError.notFound('That opportunity is no longer available.');

  let match = null;
  let existingApplication = null;

  if (req.user?.role === 'CREATOR') {
    const creator = await CreatorProfile.findOne({ userId: req.user.id }).lean();
    if (creator) {
      match = scoreMatch(creator, campaign as unknown as ICampaign);
      existingApplication = await Application.findOne({
        campaignId: campaign._id,
        creatorId: creator._id,
      })
        .select('status submittedAt submission')
        .lean();
    }
  }

  return ok(res, { ...campaign, match, existingApplication });
}

/** Filter metadata so the UI never hard-codes its own option lists. */
export async function getCampaignFacets(_req: Request, res: Response) {
  const [categories, skills, brands] = await Promise.all([
    Campaign.distinct('category', { status: 'OPEN', isDemo: false }),
    Campaign.distinct('requiredSkills', { status: 'OPEN', isDemo: false }),
    Brand.countDocuments({}),
  ]);

  return ok(res, {
    categories: categories.sort(),
    skills: skills.sort(),
    paymentTypes: PAYMENT_TYPES,
    totalBrands: brands,
  });
}
