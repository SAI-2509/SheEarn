import { ICreatorProfile } from '../models/CreatorProfile';

/**
 * Creator Score (0-100).
 *
 * Deliberately excludes follower count. A creator with 200 followers who
 * delivers well-rated, converting content outranks one with 50k followers who
 * does not. The weights are documented in docs/CREATOR_SCORE.md so brands and
 * creators can both see how the number is produced.
 */
export interface ScoreBreakdown {
  total: number;
  components: { label: string; points: number; max: number; hint: string }[];
}

const WEIGHTS = {
  quality: 30, // average brand rating
  reliability: 20, // on-time delivery rate
  experience: 20, // campaigns completed
  impact: 20, // sales generated through their content
  learning: 10, // profile completeness + courses finished
};

export function computeCreatorScore(
  profile: Pick<
    ICreatorProfile,
    | 'rating'
    | 'ratingCount'
    | 'campaignsCompleted'
    | 'onTimeDeliveries'
    | 'totalSalesGenerated'
    | 'bio'
    | 'skills'
    | 'portfolioItems'
  >,
  coursesCompleted = 0
): ScoreBreakdown {
  const quality =
    profile.ratingCount > 0 ? (profile.rating / 5) * WEIGHTS.quality : WEIGHTS.quality * 0.4;

  const reliability =
    profile.campaignsCompleted > 0
      ? Math.min(1, profile.onTimeDeliveries / profile.campaignsCompleted) * WEIGHTS.reliability
      : WEIGHTS.reliability * 0.5;

  // Saturates at 10 completed campaigns so newcomers are not locked out.
  const experience = Math.min(1, profile.campaignsCompleted / 10) * WEIGHTS.experience;

  // Saturates at Rs 1,00,000 of attributed sales.
  const impact = Math.min(1, profile.totalSalesGenerated / 100000) * WEIGHTS.impact;

  const profileCompleteness =
    (profile.bio.length > 40 ? 0.4 : 0) +
    (profile.skills.length >= 2 ? 0.3 : 0) +
    (profile.portfolioItems.length > 0 ? 0.3 : 0);
  const learning =
    (profileCompleteness * 0.6 + Math.min(1, coursesCompleted / 3) * 0.4) * WEIGHTS.learning;

  const components = [
    {
      label: 'Content quality',
      points: Math.round(quality),
      max: WEIGHTS.quality,
      hint: 'Average rating brands gave your work.',
    },
    {
      label: 'Reliability',
      points: Math.round(reliability),
      max: WEIGHTS.reliability,
      hint: 'How often you delivered on time.',
    },
    {
      label: 'Experience',
      points: Math.round(experience),
      max: WEIGHTS.experience,
      hint: 'Campaigns you have completed.',
    },
    {
      label: 'Sales impact',
      points: Math.round(impact),
      max: WEIGHTS.impact,
      hint: 'Sales your content helped create.',
    },
    {
      label: 'Profile & learning',
      points: Math.round(learning),
      max: WEIGHTS.learning,
      hint: 'A complete profile and finished courses.',
    },
  ];

  return {
    total: Math.min(100, components.reduce((sum, c) => sum + c.points, 0)),
    components,
  };
}
