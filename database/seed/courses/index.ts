import { CourseSeed } from './types';
import { digitalMarketingBasics } from './digital-marketing-basics';
import { highConvertingReels } from './high-converting-reels';
import { affiliateMarketing101 } from './affiliate-marketing-101';
import { pricingYourCreativeWork } from './pricing-your-creative-work';
import { ugcContentCreation } from './ugc-content-creation';
import { personalBrand } from './personal-brand';

/**
 * All courses, in the order they are shown.
 *
 * Content lives here rather than in UI components so it can be seeded into
 * MongoDB, served by the API, and translated without touching the frontend.
 */
export const courses: CourseSeed[] = [
  digitalMarketingBasics,
  ugcContentCreation,
  affiliateMarketing101,
  pricingYourCreativeWork,
  highConvertingReels,
  personalBrand,
];

export type { CourseSeed, ModuleSeed, L, FlowSeed } from './types';
