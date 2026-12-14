import { z } from 'zod';

/**
 * The four AI features, each defined once: output schema, system prompt, and a
 * deterministic offline fallback.
 *
 * The fallbacks exist so the product still works with no API key configured.
 * They are always returned with `fallback: true` and the UI labels them - they
 * are never passed off as model output.
 */

export const creatorCoachSchema = z.object({
  summary: z.string(),
  earningPaths: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
      estimatedMonthlyIncome: z.string(),
      timeToFirstIncome: z.string(),
    })
  ),
  skillsToLearn: z.array(z.object({ skill: z.string(), why: z.string() })),
  contentIdeas: z.array(z.string()),
  nextSteps: z.array(z.string()),
});
export type CreatorCoachResult = z.infer<typeof creatorCoachSchema>;

export const contentIdeasSchema = z.object({
  ideas: z.array(
    z.object({
      title: z.string(),
      hook: z.string(),
      concept: z.string(),
      structure: z.array(z.string()),
      caption: z.string(),
      cta: z.string(),
    })
  ),
  tips: z.array(z.string()),
});
export type ContentIdeasResult = z.infer<typeof contentIdeasSchema>;

export const campaignMatchSchema = z.object({
  recommendations: z.array(
    z.object({
      campaignId: z.string(),
      title: z.string(),
      whyItFits: z.string(),
      pitchOpener: z.string(),
      priority: z.enum(['HIGH', 'MEDIUM', 'LOW']),
    })
  ),
  advice: z.string(),
});
export type CampaignMatchResult = z.infer<typeof campaignMatchSchema>;

export const brandAssistantSchema = z.object({
  campaignTitle: z.string(),
  brief: z.string(),
  targetAudience: z.string(),
  contentTypes: z.array(z.string()),
  creatorSkills: z.array(z.string()),
  deliverables: z.array(z.string()),
  suggestedCTA: z.string(),
  campaignIdeas: z.array(z.string()),
  budgetGuidance: z.string(),
});
export type BrandAssistantResult = z.infer<typeof brandAssistantSchema>;

const CREATOR_VOICE =
  'You are a practical mentor on SheEarn, a platform that helps women turn creative skills into income. ' +
  'You speak plainly and warmly, never in jargon. Your audience includes students, homemakers and women ' +
  'returning to work, many earning from their skills for the first time. Amounts are in Indian Rupees. ' +
  'Never assume a large follower count matters - skill and consistency do. Be specific and actionable, ' +
  'never generic encouragement.';

export const SYSTEM_PROMPTS = {
  creatorCoach: CREATOR_VOICE,
  contentIdeas:
    CREATOR_VOICE +
    ' You are writing short-form video and social content ideas that a beginner can actually shoot on a phone.',
  campaignMatch:
    CREATOR_VOICE +
    ' You are helping a creator choose which of the listed opportunities to apply to, and how to pitch herself.',
  brandAssistant:
    'You are a marketing strategist helping a small brand write a clear creator campaign brief on SheEarn. ' +
    'Be concrete and realistic for a small or emerging Indian brand. Amounts are in Indian Rupees. ' +
    'Recommend creators by skill and content quality rather than follower count.',
} as const;

/* ------------------------------------------------------------------ */
/* Offline fallbacks                                                    */
/* ------------------------------------------------------------------ */

export function fallbackCreatorCoach(input: {
  skills: string[];
  hoursPerDay?: number;
  experienceLevel?: string;
  goal?: string;
}): CreatorCoachResult {
  const primary = input.skills[0] ?? 'Content Creation';
  const hours = input.hoursPerDay ?? 2;

  return {
    summary: `With ${primary.toLowerCase()} and about ${hours} hour${hours === 1 ? '' : 's'} a day, you can realistically take on two to three small brand projects a month while you build a portfolio.`,
    earningPaths: [
      {
        title: 'UGC content for small brands',
        description: `Short product videos and photos brands use in their own ads. ${primary} is exactly the skill this needs, and no audience of your own is required.`,
        estimatedMonthlyIncome: 'Rs 4,000 - Rs 12,000',
        timeToFirstIncome: '2-4 weeks',
      },
      {
        title: 'Affiliate content',
        description:
          'Create content for a product and earn a percentage of every sale made through your link. Slower to start, but it keeps paying after the work is done.',
        estimatedMonthlyIncome: 'Rs 2,000 - Rs 15,000',
        timeToFirstIncome: '4-8 weeks',
      },
      {
        title: 'Repeat brand collaborations',
        description:
          'Once two or three brands have rated your work well, they tend to come back. This is where the income becomes predictable.',
        estimatedMonthlyIncome: 'Rs 10,000 - Rs 30,000',
        timeToFirstIncome: '3-4 months',
      },
    ],
    skillsToLearn: [
      { skill: 'Writing hooks', why: 'The first three seconds decide whether anyone watches the rest.' },
      { skill: 'Basic product lighting', why: 'A window and a white sheet visibly lift the quality of product shots.' },
      { skill: 'Pricing your work', why: 'Most beginners underprice. Knowing your rate is what turns this into income.' },
    ],
    contentIdeas: [
      'A 30-second "3 things I wish I knew before buying this" product video',
      'A before-and-after using the product, shot in natural light',
      'An honest first-impressions unboxing with one real drawback mentioned',
    ],
    nextSteps: [
      'Finish your profile so brands can see your skills.',
      'Complete the "How to Price Your Creative Work" course.',
      'Apply to two beginner-friendly opportunities this week.',
    ],
  };
}

export function fallbackContentIdeas(input: {
  product: string;
  audience: string;
  contentType?: string;
}): ContentIdeasResult {
  const p = input.product;
  const a = input.audience;

  return {
    ideas: [
      {
        title: 'The honest 7-day test',
        hook: `I used ${p} every day for a week. Here is what actually happened.`,
        concept: `A day-counter reel showing real, unedited progress with ${p}. Honesty outperforms polish with ${a}.`,
        structure: ['Day 1 close-up shot', 'Quick daily clips with a day counter', 'Day 7 result side by side', 'One-line verdict'],
        caption: `7 days with ${p}. No filter, no edits on the result. Would you try it?`,
        cta: 'Link in bio if you want to try it yourself.',
      },
      {
        title: 'The problem-first hook',
        hook: `If you are ${a.toLowerCase()} and tired of the same problem, watch this.`,
        concept: `Open on the frustration, not the product. Introduce ${p} only at the halfway point.`,
        structure: ['Name the problem in 3 seconds', 'Show the failed approach', 'Introduce the product', 'Show the result'],
        caption: `The thing nobody tells ${a.toLowerCase()} about this. ${p} genuinely helped.`,
        cta: 'Comment "info" and I will send you the details.',
      },
      {
        title: 'What is inside and why it matters',
        hook: `Here is what is actually inside ${p} and what each thing does.`,
        concept: 'A calm, informative breakdown. Builds trust and works well for saves and shares.',
        structure: ['Product in hand', 'Point to each key ingredient or feature', 'Explain in plain words', 'Who it suits'],
        caption: `Reading labels so you do not have to. ${p} broken down simply.`,
        cta: 'Save this for your next purchase.',
      },
      {
        title: 'The routine placement',
        hook: `My realistic routine as ${a.toLowerCase()}, including the part I always skip.`,
        concept: `Show ${p} inside a real routine instead of as a standalone advertisement.`,
        structure: ['Morning start', 'Routine steps in quick cuts', 'Product used naturally', 'Honest closing thought'],
        caption: `My actual routine. ${p} earned its spot in it.`,
        cta: 'Full routine and links in my bio.',
      },
      {
        title: 'Answering the real objection',
        hook: `"Is ${p} worth the money?" Let me actually answer that.`,
        concept: `Address the price objection directly. ${a} respond to creators who acknowledge cost.`,
        structure: ['State the price openly', 'Cost per use breakdown', 'Who it is worth it for', 'Who should skip it'],
        caption: `An honest value breakdown of ${p}. Not for everyone, and that is fine.`,
        cta: 'Ask me anything in the comments.',
      },
    ],
    tips: [
      'Shoot near a window between 9 and 11 in the morning for the most flattering free light.',
      'Say your hook out loud before filming. If it sounds like an advertisement, rewrite it.',
      'Keep the product visible in the first and last three seconds.',
    ],
  };
}

export function fallbackCampaignMatch(input: {
  campaigns: { id: string; title: string; category: string; skills: string[]; beginnerFriendly: boolean }[];
  skills: string[];
}): CampaignMatchResult {
  const creatorSkills = new Set(input.skills.map((s) => s.toLowerCase()));

  const recommendations = input.campaigns.slice(0, 5).map((c) => {
    const shared = c.skills.filter((s) => creatorSkills.has(s.toLowerCase()));
    const priority: 'HIGH' | 'MEDIUM' | 'LOW' =
      shared.length >= 2 ? 'HIGH' : shared.length === 1 || c.beginnerFriendly ? 'MEDIUM' : 'LOW';

    return {
      campaignId: c.id,
      title: c.title,
      whyItFits: shared.length
        ? `It asks for ${shared.join(' and ')}, which you already list on your profile.`
        : `It is in ${c.category}${c.beginnerFriendly ? ' and is marked beginner friendly' : ''}, so it is a reasonable way to widen your range.`,
      pitchOpener: `I work in ${input.skills.slice(0, 2).join(' and ') || 'content creation'} and I have a specific idea for ${c.title.toLowerCase()} that I would love to show you.`,
      priority,
    };
  });

  return {
    recommendations,
    advice:
      'Apply to two or three that genuinely match your skills rather than everything at once. A specific, short proposal that names one concrete idea beats a long generic one.',
  };
}

export function fallbackBrandAssistant(input: {
  product: string;
  audience: string;
  objective: string;
}): BrandAssistantResult {
  return {
    campaignTitle: `${input.product} - creator content campaign`,
    brief: `We are looking for creators to produce authentic short-form content for ${input.product}, aimed at ${input.audience}. The goal is ${input.objective.toLowerCase()}. We want content that feels like a genuine recommendation rather than an advertisement, and we are happy to work with creators who are early in their journey but produce good, honest work.`,
    targetAudience: input.audience,
    contentTypes: [
      '30-second vertical product reel',
      'Static photos for the brand feed',
      'An honest first-impressions video',
      'A short testimonial clip',
    ],
    creatorSkills: ['Video Editing', 'Content Creation', 'Photography', 'Social Media'],
    deliverables: [
      '1 vertical video, 30 seconds, 9:16',
      '3 high-resolution product photos',
      'Raw footage handed over with the final cut',
      'Usage rights for paid advertising for 6 months',
    ],
    suggestedCTA: `Try ${input.product} - link in bio`,
    campaignIdeas: [
      `A 7-day honest test of ${input.product} shared as a series`,
      `A "what is actually inside" breakdown for ${input.audience.toLowerCase()}`,
      `A routine video where ${input.product} appears naturally rather than as the subject`,
      'A direct, respectful answer to the "is it worth the price" objection',
    ],
    budgetGuidance:
      'For a first campaign, Rs 1,500 to Rs 3,000 per creator for a single reel is a fair market rate, or a lower fixed fee plus 8 to 12 percent affiliate commission if you want creators invested in sales.',
  };
}
