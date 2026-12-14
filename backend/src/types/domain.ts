/** Shared domain vocabulary. Kept in one place so the API, models and seed agree. */

export const ROLES = ['CREATOR', 'BRAND', 'ADMIN'] as const;
export type Role = (typeof ROLES)[number];

export const SKILLS = [
  'Video Editing',
  'Graphic Design',
  'Photography',
  'Writing',
  'Social Media',
  'Marketing',
  'Illustration',
  'Animation',
  'Voiceover',
  'Content Creation',
  'Other',
] as const;
export type Skill = (typeof SKILLS)[number];

export const EXPERIENCE_LEVELS = ['JUST_STARTING', 'BEGINNER', 'INTERMEDIATE', 'EXPERIENCED'] as const;
export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number];

export const CREATOR_GOALS = [
  'FIRST_INCOME',
  'BUILD_PORTFOLIO',
  'LEARN_MARKETING',
  'WORK_WITH_BRANDS',
  'BUILD_BUSINESS',
  'AFFILIATE_EARNINGS',
] as const;
export type CreatorGoal = (typeof CREATOR_GOALS)[number];

export const CATEGORIES = [
  'Beauty & Skincare',
  'Fashion',
  'Food & Beverage',
  'Education',
  'Sustainable Living',
  'Technology',
  'Health & Wellness',
  'Home & Living',
  'Finance',
  'Travel',
] as const;
export type Category = (typeof CATEGORIES)[number];

export const PAYMENT_TYPES = [
  'FIXED',
  'AFFILIATE',
  'PERFORMANCE',
  'FIXED_PLUS_AFFILIATE',
  'LICENSING',
] as const;
export type PaymentType = (typeof PAYMENT_TYPES)[number];

export const CAMPAIGN_STATUSES = ['DRAFT', 'OPEN', 'IN_PROGRESS', 'COMPLETED', 'CLOSED'] as const;
export type CampaignStatus = (typeof CAMPAIGN_STATUSES)[number];

export const APPLICATION_STATUSES = [
  'PENDING',
  'SHORTLISTED',
  'APPROVED',
  'REJECTED',
  'SUBMITTED',
  'CONTENT_APPROVED',
] as const;
export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export const TRANSACTION_TYPES = [
  'UGC_PAYMENT',
  'AFFILIATE_COMMISSION',
  'PERFORMANCE_BONUS',
  'LICENSING_PAYMENT',
  'PLATFORM_FEE',
] as const;
export type TransactionType = (typeof TRANSACTION_TYPES)[number];

export const TRANSACTION_STATUSES = ['PENDING', 'PROCESSING', 'PAID', 'FAILED'] as const;
export type TransactionStatus = (typeof TRANSACTION_STATUSES)[number];

export const DIFFICULTIES = ['Beginner', 'Intermediate', 'Advanced'] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

export const NOTIFICATION_TYPES = [
  'APPLICATION_RECEIVED',
  'APPLICATION_SHORTLISTED',
  'APPLICATION_APPROVED',
  'APPLICATION_REJECTED',
  'CONTENT_SUBMITTED',
  'CONTENT_APPROVED',
  'PAYMENT_RELEASED',
  'AFFILIATE_SALE',
  'COURSE_COMPLETED',
  'CAMPAIGN_PUBLISHED',
  'MESSAGE_RECEIVED',
  'SYSTEM',
] as const;
export type NotificationType = (typeof NOTIFICATION_TYPES)[number];
