import mongoose, { Document, Schema, Types } from 'mongoose';
import {
  CAMPAIGN_STATUSES,
  CampaignStatus,
  PAYMENT_TYPES,
  PaymentType,
  DIFFICULTIES,
  Difficulty,
} from '../types/domain';

export interface ICampaign extends Document {
  _id: Types.ObjectId;
  brandId: Types.ObjectId;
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
  difficulty: Difficulty;
  beginnerFriendly: boolean;
  remote: boolean;
  deadline: Date;
  budget: number;
  slots: number;
  paymentType: PaymentType;
  affiliateCommission: number;
  licensingTerms?: string;
  applicationRequirements?: string;
  status: CampaignStatus;
  selectedCreators: Types.ObjectId[];
  applicationCount: number;
  isDemo: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const campaignSchema = new Schema<ICampaign>(
  {
    brandId: { type: Schema.Types.ObjectId, ref: 'Brand', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 140 },
    description: { type: String, required: true, maxlength: 4000 },
    objective: { type: String, maxlength: 500 },
    productName: { type: String, required: true, trim: true },
    productImage: String,
    productUrl: String,
    category: { type: String, required: true, index: true },
    targetAudience: { type: String, default: '' },
    deliverables: { type: [String], default: [] },
    requiredSkills: { type: [String], default: [], index: true },
    referenceLinks: { type: [String], default: [] },
    difficulty: { type: String, enum: DIFFICULTIES, default: 'Beginner' },
    beginnerFriendly: { type: Boolean, default: true, index: true },
    remote: { type: Boolean, default: true },
    deadline: { type: Date, required: true, index: true },
    budget: { type: Number, required: true, min: 0 },
    slots: { type: Number, default: 1, min: 1 },
    paymentType: { type: String, enum: PAYMENT_TYPES, default: 'FIXED', index: true },
    affiliateCommission: { type: Number, default: 0, min: 0, max: 100 },
    licensingTerms: { type: String, maxlength: 1000 },
    applicationRequirements: { type: String, maxlength: 1000 },
    status: { type: String, enum: CAMPAIGN_STATUSES, default: 'OPEN', index: true },
    selectedCreators: [{ type: Schema.Types.ObjectId, ref: 'CreatorProfile' }],
    applicationCount: { type: Number, default: 0 },
    isDemo: { type: Boolean, default: false },
  },
  { timestamps: true }
);

campaignSchema.index({ title: 'text', description: 'text', productName: 'text' });

/** True when this campaign pays any kind of per-sale commission. */
campaignSchema.virtual('hasAffiliate').get(function (this: ICampaign) {
  return this.affiliateCommission > 0;
});

campaignSchema.set('toJSON', { virtuals: true });
campaignSchema.set('toObject', { virtuals: true });

export const Campaign = mongoose.model<ICampaign>('Campaign', campaignSchema);
