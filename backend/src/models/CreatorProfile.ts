import mongoose, { Document, Schema, Types } from 'mongoose';
import { CREATOR_GOALS, CreatorGoal, EXPERIENCE_LEVELS, ExperienceLevel } from '../types/domain';

/**
 * A portfolio entry.
 *
 * Two kinds share this shape:
 *  - CAMPAIGN: added automatically when a brand approves delivered content.
 *  - PROOF_OF_WORK: added by the creator to show work done outside SheEarn,
 *    with the extra evidence fields a brand needs to evaluate it.
 */
export interface IPortfolioItem {
  _id?: Types.ObjectId;
  kind: 'CAMPAIGN' | 'PROOF_OF_WORK';
  title: string;
  description?: string;
  mediaUrl: string;
  mediaType: 'image' | 'video' | 'link';
  campaignId?: Types.ObjectId;
  brandName?: string;
  metrics?: { views?: number; conversions?: number; revenue?: number };
  /** Proof of Work fields. */
  skills: string[];
  projectUrl?: string;
  repoUrl?: string;
  outcome?: string;
  category?: string;
  images: string[];
  completedAt?: Date;
  createdAt: Date;
}

export interface ICreatorProfile extends Document {
  userId: Types.ObjectId;
  bio: string;
  skills: string[];
  experienceLevel: ExperienceLevel;
  goal?: CreatorGoal;
  followers: number;
  socialLinks: { instagram?: string; youtube?: string; linkedin?: string; website?: string };
  contactDetails?: {
    email?: string;
    phone?: string;
    location?: string;
    instagram?: string;
    linkedin?: string;
    youtube?: string;
    website?: string;
  };
  categories: string[];
  portfolioItems: IPortfolioItem[];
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
  isDemo: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const portfolioItemSchema = new Schema<IPortfolioItem>(
  {
    kind: { type: String, enum: ['CAMPAIGN', 'PROOF_OF_WORK'], default: 'CAMPAIGN' },
    title: { type: String, required: true },
    description: String,
    // Campaign entries always carry a delivered asset; proof-of-work entries
    // may be described by their links alone.
    mediaUrl: { type: String, default: '' },
    mediaType: { type: String, enum: ['image', 'video', 'link'], default: 'link' },
    campaignId: { type: Schema.Types.ObjectId, ref: 'Campaign' },
    brandName: String,
    metrics: {
      views: Number,
      conversions: Number,
      revenue: Number,
    },
    skills: { type: [String], default: [] },
    projectUrl: String,
    repoUrl: String,
    outcome: { type: String, maxlength: 600 },
    category: String,
    images: { type: [String], default: [] },
    completedAt: Date,
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const creatorProfileSchema = new Schema<ICreatorProfile>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    bio: { type: String, default: '', maxlength: 800 },
    skills: { type: [String], default: [], index: true },
    experienceLevel: { type: String, enum: EXPERIENCE_LEVELS, default: 'JUST_STARTING' },
    goal: { type: String, enum: CREATOR_GOALS },
    // Followers are stored for context but are deliberately never used for
    // ranking or campaign matching. Skills and performance decide who is shown.
    followers: { type: Number, default: 0, min: 0 },
    socialLinks: {
      instagram: String,
      youtube: String,
      linkedin: String,
      website: String,
    },
      contactDetails: {
        email: String,
        phone: String,
        location: String,
        instagram: String,
        linkedin: String,
        youtube: String,
        website: String,
      },
    categories: { type: [String], default: [], index: true },
    portfolioItems: { type: [portfolioItemSchema], default: [] },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    ratingCount: { type: Number, default: 0 },
    campaignsCompleted: { type: Number, default: 0 },
    onTimeDeliveries: { type: Number, default: 0 },
    totalEarnings: { type: Number, default: 0 },
    totalSalesGenerated: { type: Number, default: 0 },
    creatorScore: { type: Number, default: 0, min: 0, max: 100 },
    verified: { type: Boolean, default: false },
    availability: {
      type: String,
      enum: ['AVAILABLE', 'BUSY', 'UNAVAILABLE'],
      default: 'AVAILABLE',
    },
    hoursPerWeek: { type: Number, min: 0, max: 80 },
    isDemo: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const CreatorProfile = mongoose.model<ICreatorProfile>('CreatorProfile', creatorProfileSchema);
