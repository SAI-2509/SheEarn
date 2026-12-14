export type Role = 'CREATOR' | 'BRAND' | 'ADMIN';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  profileImage?: string;
  location?: string;
  onboardingComplete: boolean;
  isDemo?: boolean;
}

export interface SocialLinks {
  instagram?: string;
  youtube?: string;
  linkedin?: string;
  website?: string;
}

export interface ContactDetails {
  email?: string;
  phone?: string;
  location?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
  website?: string;
}

export interface PortfolioItem {
  _id?: string;
  /** CAMPAIGN entries are created by the platform; PROOF_OF_WORK by the creator. */
  kind: 'CAMPAIGN' | 'PROOF_OF_WORK';
  title: string;
  description?: string;
  mediaUrl: string;
  mediaType: 'image' | 'video' | 'link';
  brandName?: string;
  campaignId?: string;
  metrics?: { views?: number; conversions?: number; revenue?: number };
  skills: string[];
  projectUrl?: string;
  repoUrl?: string;
  outcome?: string;
  category?: string;
  images: string[];
  completedAt?: string;
  createdAt?: string;
}

export interface CreatorProfile {
  _id: string;
  userId: string;
  bio: string;
  skills: string[];
  categories: string[];
  experienceLevel: 'JUST_STARTING' | 'BEGINNER' | 'INTERMEDIATE' | 'EXPERIENCED';
  goal?: string;
  followers: number;
  socialLinks: SocialLinks;
  contactDetails?: ContactDetails;
  portfolioItems: PortfolioItem[];
  rating: number;
  ratingCount: number;
  campaignsCompleted: number;
  onTimeDeliveries: number;
  totalEarnings: number;
  totalSalesGenerated: number;
  creatorScore: number;
  verified: boolean;
  availability: 'AVAILABLE' | 'BUSY' | 'UNAVAILABLE';
  hoursPerWeek?: number;
  isDemo?: boolean;
}

export interface BrandProfile {
  _id: string;
  userId: string;
  companyName: string;
  description: string;
  website?: string;
  industry: string;
  logo?: string;
  location?: string;
  verified: boolean;
  totalCampaigns: number;
  totalSpend: number;
}

export interface MatchResult {
  score: number;
  reasons: string[];
}

export interface Campaign {
  _id: string;
  brandId: BrandProfile | string;
  title: string;
  description: string;
  objective?: string;
  productName: string;
  productImage?: string;
  productUrl?: string;
  category: string;
  targetAudience: string;
  deliverables: string[];
  requiredSkills: string[];
  referenceLinks: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  beginnerFriendly: boolean;
  remote: boolean;
  deadline: string;
  budget: number;
  slots: number;
  paymentType: 'FIXED' | 'AFFILIATE' | 'PERFORMANCE' | 'FIXED_PLUS_AFFILIATE' | 'LICENSING';
  affiliateCommission: number;
  licensingTerms?: string;
  applicationRequirements?: string;
  status: 'DRAFT' | 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CLOSED';
  applicationCount: number;
  selectedCreators: string[];
  createdAt: string;
  match?: MatchResult | null;
  applicationsByStatus?: Record<string, number>;
  isDemo?: boolean;
}

export type ApplicationStatus =
  | 'PENDING'
  | 'SHORTLISTED'
  | 'APPROVED'
  | 'REJECTED'
  | 'SUBMITTED'
  | 'CONTENT_APPROVED';

export interface Application {
  _id: string;
  campaignId: Campaign | string;
  creatorId: CreatorProfile | string;
  creatorUser?: { _id: string; name: string; profileImage?: string; location?: string } | null;
  proposal: string;
  status: ApplicationStatus;
  submission?: {
    contentUrl?: string;
    fileUrl?: string;
    fileType?: string;
    creativeConcept?: string;
    submittedAt: string;
  };
  brandFeedback?: string;
  rating?: number;
  agreedAmount?: number;
  submittedAt: string;
  reviewedAt?: string;
  createdAt: string;
}

export interface AffiliateLink {
  _id: string;
  creatorId: string;
  campaignId: Campaign | string;
  productName: string;
  destinationUrl: string;
  uniqueCode: string;
  clicks: number;
  conversions: number;
  revenueGenerated: number;
  commissionRate: number;
  commissionEarned: number;
  simulated: boolean;
  createdAt: string;
}

export interface Transaction {
  _id: string;
  type: 'UGC_PAYMENT' | 'AFFILIATE_COMMISSION' | 'PERFORMANCE_BONUS' | 'LICENSING_PAYMENT' | 'PLATFORM_FEE';
  amount: number;
  currency: string;
  status: 'PENDING' | 'PROCESSING' | 'PAID' | 'FAILED';
  description: string;
  simulated: boolean;
  creatorId?: {
    _id: string;
    userId?: { _id: string; name: string; profileImage?: string } | string;
  } | string;
  campaignId?: { _id: string; title: string; productName: string } | string;
  brandId?: { _id: string; companyName: string; logo?: string } | string;
  createdAt: string;
}

export interface Lesson {
  _id: string;
  title: string;
  durationMinutes: number;
  summary: string;
  content: string;
  keyTakeaways: string[];
}

export interface Course {
  _id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  durationMinutes: number;
  lessons: Lesson[];
  skillsTaught: string[];
  enrolledCount: number;
  progress?: { progressPercentage: number; completedLessons: string[] };
}

export interface Notification {
  _id: string;
  type: string;
  title: string;
  message: string;
  link?: string;
  read: boolean;
  createdAt: string;
}

export interface ScoreBreakdown {
  total: number;
  components: { label: string; points: number; max: number; hint: string }[];
}

export interface ContentPerformance {
  _id: string;
  title: string;
  contentUrl?: string;
  views: number;
  clicks: number;
  engagement: number;
  conversions: number;
  revenue: number;
  affiliateEarnings: number;
  contentRating: number;
  publishedAt: string;
  simulated: boolean;
  campaignId?: { _id: string; title: string; brandId?: { companyName: string } };
}

export interface CreatorDashboard {
  creator: {
    name: string;
    profileImage?: string;
    experienceLevel: string;
    goal?: string;
    skills: string[];
    verified: boolean;
  };
  stats: {
    totalEarnings: number;
    affiliateEarnings: number;
    campaignsCompleted: number;
    salesGenerated: number;
    creatorScore: number;
    activeApplications: number;
    coursesCompleted: number;
    clicks: number;
    conversions: number;
  };
  scoreBreakdown: ScoreBreakdown;
  recommended: Campaign[];
  recentApplications: Application[];
  recentTransactions: Transaction[];
}

export interface BrandDashboard {
  brand: BrandProfile;
  stats: {
    activeCampaigns: number;
    totalCampaigns: number;
    applications: number;
    pendingApplications: number;
    creatorsWorkingWith: number;
    contentDelivered: number;
    spent: number;
    budgetCommitted: number;
    clicks: number;
    conversions: number;
    salesGenerated: number;
    views: number;
  };
  campaigns: Campaign[];
  recentApplications: Application[];
}

/** Every AI response is wrapped so the UI can label fallback output honestly. */
export interface AIResponse<T> {
  data: T;
  fallback: boolean;
  provider: string;
  model?: string;
}
