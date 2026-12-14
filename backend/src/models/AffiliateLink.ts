import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IAffiliateLink extends Document {
  _id: Types.ObjectId;
  creatorId: Types.ObjectId;
  campaignId: Types.ObjectId;
  productName: string;
  destinationUrl: string;
  uniqueCode: string;
  clicks: number;
  conversions: number;
  revenueGenerated: number;
  commissionRate: number;
  commissionEarned: number;
  /**
   * Prototype flag. Conversions and revenue on demo links are simulated so the
   * dashboards have something to show. Real conversions arrive through the
   * /api/affiliate/webhook endpoint from a merchant integration.
   */
  simulated: boolean;
  lastClickAt?: Date;
  isDemo: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const affiliateLinkSchema = new Schema<IAffiliateLink>(
  {
    creatorId: { type: Schema.Types.ObjectId, ref: 'CreatorProfile', required: true, index: true },
    campaignId: { type: Schema.Types.ObjectId, ref: 'Campaign', required: true, index: true },
    productName: { type: String, required: true },
    destinationUrl: { type: String, required: true },
    uniqueCode: { type: String, required: true, unique: true, uppercase: true },
    clicks: { type: Number, default: 0, min: 0 },
    conversions: { type: Number, default: 0, min: 0 },
    revenueGenerated: { type: Number, default: 0, min: 0 },
    commissionRate: { type: Number, default: 0, min: 0, max: 100 },
    commissionEarned: { type: Number, default: 0, min: 0 },
    simulated: { type: Boolean, default: true },
    lastClickAt: Date,
    isDemo: { type: Boolean, default: false },
  },
  { timestamps: true }
);

affiliateLinkSchema.index({ creatorId: 1, campaignId: 1 }, { unique: true });

export const AffiliateLink = mongoose.model<IAffiliateLink>('AffiliateLink', affiliateLinkSchema);
