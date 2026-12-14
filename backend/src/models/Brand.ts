import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IBrand extends Document {
  userId: Types.ObjectId;
  companyName: string;
  description: string;
  website?: string;
  industry: string;
  logo?: string;
  location?: string;
  verified: boolean;
  totalCampaigns: number;
  totalSpend: number;
  isDemo: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const brandSchema = new Schema<IBrand>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    companyName: { type: String, required: true, trim: true },
    description: { type: String, default: '', maxlength: 1000 },
    website: String,
    industry: { type: String, default: 'Other', index: true },
    logo: String,
    location: String,
    verified: { type: Boolean, default: false },
    totalCampaigns: { type: Number, default: 0 },
    totalSpend: { type: Number, default: 0 },
    isDemo: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Brand = mongoose.model<IBrand>('Brand', brandSchema);
