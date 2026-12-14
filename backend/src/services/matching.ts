import { ICampaign } from '../models/Campaign';
import { ICreatorProfile } from '../models/CreatorProfile';

/**
 * Scores how well a campaign fits a creator.
 *
 * Follower count is not an input. What counts is whether she has the skills,
 * whether the difficulty matches where she is today, and whether the category
 * is one she already works in.
 */
export interface MatchResult {
  score: number; // 0-100
  reasons: string[];
}

const LEVEL_RANK: Record<string, number> = {
  JUST_STARTING: 0,
  BEGINNER: 1,
  INTERMEDIATE: 2,
  EXPERIENCED: 3,
};

const DIFFICULTY_RANK: Record<string, number> = {
  Beginner: 0,
  Intermediate: 2,
  Advanced: 3,
};

export function scoreMatch(
  creator: Pick<ICreatorProfile, 'skills' | 'categories' | 'experienceLevel' | 'goal'>,
  campaign: Pick<
    ICampaign,
    'requiredSkills' | 'category' | 'difficulty' | 'beginnerFriendly' | 'paymentType' | 'affiliateCommission'
  >
): MatchResult {
  const reasons: string[] = [];
  let score = 0;

  const creatorSkills = new Set(creator.skills.map((s) => s.toLowerCase()));
  const required = campaign.requiredSkills.map((s) => s.toLowerCase());
  const overlap = required.filter((s) => creatorSkills.has(s));

  // Skill overlap is the dominant signal (up to 50 points).
  if (required.length > 0) {
    const ratio = overlap.length / required.length;
    score += ratio * 50;
    if (overlap.length > 0) {
      reasons.push(
        `Matches your ${campaign.requiredSkills
          .filter((s) => creatorSkills.has(s.toLowerCase()))
          .slice(0, 2)
          .join(' and ')} skills`
      );
    }
  } else {
    score += 25;
  }

  // Category familiarity (up to 20).
  if (creator.categories.includes(campaign.category)) {
    score += 20;
    reasons.push(`You already work in ${campaign.category}`);
  } else {
    score += 6;
  }

  // Difficulty fit (up to 20). Slightly-above-level work still scores well -
  // the platform is meant to help creators grow, not keep them where they are.
  const creatorRank = LEVEL_RANK[creator.experienceLevel] ?? 0;
  const campaignRank = DIFFICULTY_RANK[campaign.difficulty] ?? 0;
  const gap = campaignRank - creatorRank;
  if (gap <= 0) score += 20;
  else if (gap === 1) score += 14;
  else score += 4;

  if (campaign.beginnerFriendly && creatorRank <= 1) {
    reasons.push('Beginner friendly');
  }

  // Goal alignment (up to 10).
  if (creator.goal === 'AFFILIATE_EARNINGS' && campaign.affiliateCommission > 0) {
    score += 10;
    reasons.push('Pays affiliate commission on every sale');
  } else if (creator.goal === 'FIRST_INCOME' && campaign.paymentType !== 'AFFILIATE') {
    score += 10;
    reasons.push('Guaranteed payment, good for a first project');
  } else if (creator.goal === 'BUILD_PORTFOLIO') {
    score += 6;
    reasons.push('Adds a real brand project to your portfolio');
  } else {
    score += 4;
  }

  return { score: Math.round(Math.min(100, score)), reasons: reasons.slice(0, 3) };
}
