import { Request, Response } from 'express';
import { z } from 'zod';
import { CreatorProfile } from '../models/CreatorProfile';
import { Campaign, ICampaign } from '../models/Campaign';
import { Application } from '../models/Application';
import { ok } from '../utils/http';
import { ApiError } from '../utils/ApiError';
import { generate, isAiConfigured } from '../services/ai';
import { scoreMatch } from '../services/matching';
import {
  SYSTEM_PROMPTS,
  creatorCoachSchema,
  contentIdeasSchema,
  campaignMatchSchema,
  brandAssistantSchema,
  fallbackCreatorCoach,
  fallbackContentIdeas,
  fallbackCampaignMatch,
  fallbackBrandAssistant,
} from '../services/ai/features';

export async function aiStatus(_req: Request, res: Response) {
  return ok(res, {
    configured: isAiConfigured(),
    message: isAiConfigured()
      ? 'AI features are live.'
      : 'AI is not configured. Add a server-side AI_API_KEY and restart the API.',
  });
}

/* ---------------------------- Creator coach ---------------------------- */

export const coachSchema = z.object({
  message: z.string().trim().min(5, 'Tell us a little about what you can do.').max(1000),
  hoursPerDay: z.coerce.number().min(0).max(24).optional(),
});

export async function creatorCoach(req: Request, res: Response) {
  const body = req.body as z.infer<typeof coachSchema>;
  const profile = await CreatorProfile.findOne({ userId: req.user!.id }).lean();

  const skills = profile?.skills?.length ? profile.skills : ['Content Creation'];
  const context = [
    `Her skills on file: ${skills.join(', ')}.`,
    `Experience level: ${profile?.experienceLevel ?? 'JUST_STARTING'}.`,
    profile?.goal ? `Her stated goal: ${profile.goal}.` : '',
    `Campaigns completed so far: ${profile?.campaignsCompleted ?? 0}.`,
    body.hoursPerDay ? `She has about ${body.hoursPerDay} hours a day available.` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const result = await generate(
    {
      system: SYSTEM_PROMPTS.creatorCoach,
      prompt:
        `A creator says: "${body.message}"\n\n${context}\n\n` +
        'Give her a realistic plan: 2-4 earning paths with honest income ranges in Rupees, ' +
        'skills worth learning next and why, a few content ideas she could shoot this week, ' +
        'and concrete next steps. Do not promise unrealistic income.',
      schema: creatorCoachSchema,
      maxTokens: 3000,
    },
    () =>
      fallbackCreatorCoach({
        skills,
        hoursPerDay: body.hoursPerDay,
        experienceLevel: profile?.experienceLevel,
        goal: profile?.goal,
      })
  );

  return ok(res, result);
}

/* --------------------------- Content ideas ---------------------------- */

export const contentIdeaSchema = z.object({
  product: z.string().trim().min(2, 'What product is this for?').max(200),
  audience: z.string().trim().min(2, 'Who is the audience?').max(200),
  contentType: z.string().trim().max(100).optional(),
  extraContext: z.string().trim().max(500).optional(),
});

export async function contentIdeas(req: Request, res: Response) {
  const body = req.body as z.infer<typeof contentIdeaSchema>;

  const result = await generate(
    {
      system: SYSTEM_PROMPTS.contentIdeas,
      prompt:
        `Product: ${body.product}\nAudience: ${body.audience}\n` +
        `Content type: ${body.contentType ?? 'short-form vertical video'}\n` +
        (body.extraContext ? `Extra context: ${body.extraContext}\n` : '') +
        '\nGive exactly 5 content ideas. For each: a title, a spoken hook for the first 3 seconds, ' +
        'the concept, a shot-by-shot structure, a caption, and a call to action. ' +
        'Then add 3 practical filming tips a beginner with only a phone can use.',
      schema: contentIdeasSchema,
      maxTokens: 4000,
    },
    () => fallbackContentIdeas(body)
  );

  return ok(res, result);
}

/* -------------------------- Campaign matching -------------------------- */

export async function campaignMatch(req: Request, res: Response) {
  const profile = await CreatorProfile.findOne({ userId: req.user!.id }).lean();
  if (!profile) throw ApiError.notFound('Creator profile not found.');

  const appliedIds = await Application.find({ creatorId: profile._id }).distinct('campaignId');
  const campaigns = await Campaign.find({ status: 'OPEN', _id: { $nin: appliedIds } })
    .populate('brandId', 'companyName')
    .limit(20)
    .lean();

  if (campaigns.length === 0) {
    return ok(res, {
      data: { recommendations: [], advice: 'There are no open opportunities right now. Check back soon.' },
      fallback: false,
      provider: 'none',
    });
  }

  // Pre-rank in code so the model reasons over the strongest candidates only.
  const ranked = campaigns
    .map((c) => ({ campaign: c, match: scoreMatch(profile, c as unknown as ICampaign) }))
    .sort((a, b) => b.match.score - a.match.score)
    .slice(0, 8);

  const listing = ranked
    .map(
      ({ campaign: c }, i) =>
        `${i + 1}. id=${String(c._id)} | "${c.title}" | category: ${c.category} | ` +
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        `brand: ${(c.brandId as any)?.companyName ?? 'Unknown'} | skills: ${c.requiredSkills.join(', ')} | ` +
        `pays: Rs ${c.budget}${c.affiliateCommission > 0 ? ` + ${c.affiliateCommission}% commission` : ''} | ` +
        `difficulty: ${c.difficulty}${c.beginnerFriendly ? ' | beginner friendly' : ''}`
    )
    .join('\n');

  const result = await generate(
    {
      system: SYSTEM_PROMPTS.campaignMatch,
      prompt:
        `Creator skills: ${profile.skills.join(', ') || 'not set'}\n` +
        `Experience: ${profile.experienceLevel}\n` +
        `Goal: ${profile.goal ?? 'not set'}\n` +
        `Campaigns completed: ${profile.campaignsCompleted}\n` +
        `Average rating: ${profile.ratingCount > 0 ? profile.rating.toFixed(1) : 'no ratings yet'}\n\n` +
        `Open opportunities:\n${listing}\n\n` +
        'Recommend the best 3 to 5 for her. Use the exact id string for campaignId. ' +
        'For each, explain in one sentence why it fits her specifically, and write an opening line ' +
        'she could use in her application. Then give one piece of overall advice.',
      schema: campaignMatchSchema,
      maxTokens: 3000,
    },
    () =>
      fallbackCampaignMatch({
        campaigns: ranked.map(({ campaign: c }) => ({
          id: String(c._id),
          title: c.title,
          category: c.category,
          skills: c.requiredSkills,
          beginnerFriendly: c.beginnerFriendly,
        })),
        skills: profile.skills,
      })
  );

  // Attach the full campaign objects so the UI can render real cards.
  const byId = new Map(ranked.map(({ campaign: c }) => [String(c._id), c]));
  return ok(res, {
    ...result,
    data: {
      ...result.data,
      recommendations: result.data.recommendations.map((r) => ({
        ...r,
        campaign: byId.get(r.campaignId) ?? null,
      })),
    },
  });
}

/* -------------------------- Brand assistant --------------------------- */

export const brandAssistantInputSchema = z.object({
  product: z.string().trim().min(2, 'What are you promoting?').max(200),
  audience: z.string().trim().min(2, 'Who is it for?').max(300),
  objective: z.string().trim().min(2, 'What do you want the campaign to achieve?').max(300),
  budget: z.coerce.number().min(0).optional(),
});

export async function brandAssistant(req: Request, res: Response) {
  const body = req.body as z.infer<typeof brandAssistantInputSchema>;

  const result = await generate(
    {
      system: SYSTEM_PROMPTS.brandAssistant,
      prompt:
        `Product: ${body.product}\nTarget audience: ${body.audience}\n` +
        `Campaign objective: ${body.objective}\n` +
        (body.budget ? `Total budget: Rs ${body.budget}\n` : '') +
        '\nWrite a complete creator campaign brief: a title, the brief itself, a sharpened audience ' +
        'description, the content types to ask for, the creator skills required, concrete deliverables, ' +
        'a suggested call to action, several campaign ideas, and realistic budget guidance in Rupees.',
      schema: brandAssistantSchema,
      maxTokens: 3000,
    },
    () => fallbackBrandAssistant(body)
  );

  return ok(res, result);
}
