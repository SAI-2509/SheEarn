import mongoose, { Document, Schema, Types } from 'mongoose';

/**
 * Per-piece-of-content metrics powering "My Content Performance".
 *
 * Views and engagement are reported numbers (in production these would sync
 * from the platform the content was published on). Clicks and conversions
 * mirror the affiliate link so the two views of the same campaign agree.
 */
export interface IContentPerformance extends Document {
  creatorId: Types.ObjectId;
  campaignId: Types.ObjectId;
  applicationId: Types.ObjectId;
  title: string;
  thumbnail?: string;
  contentUrl?: string;
  views: number;
  clicks: number;
  engagement: number;
  conversions: number;
  revenue: number;
  affiliateEarnings: number;
  contentRating: number;
  publishedAt: Date;
  simulated: boolean;
  isDemo: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const contentPerformanceSchema = new Schema<IContentPerformance>(
  {
    creatorId: { type: Schema.Types.ObjectId, ref: 'CreatorProfile', required: true, index: true },
    campaignId: { type: Schema.Types.ObjectId, ref: 'Campaign', required: true },
    applicationId: { type: Schema.Types.ObjectId, ref: 'Application', required: true },
    title: { type: String, required: true },
    thumbnail: String,
    contentUrl: String,
    views: { type: Number, default: 0 },
    clicks: { type: Number, default: 0 },
    engagement: { type: Number, default: 0 },
    conversions: { type: Number, default: 0 },
    revenue: { type: Number, default: 0 },
    affiliateEarnings: { type: Number, default: 0 },
    contentRating: { type: Number, default: 0, min: 0, max: 5 },
    publishedAt: { type: Date, default: Date.now },
    simulated: { type: Boolean, default: true },
    isDemo: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const ContentPerformance = mongoose.model<IContentPerformance>(
  'ContentPerformance',
  contentPerformanceSchema
);
