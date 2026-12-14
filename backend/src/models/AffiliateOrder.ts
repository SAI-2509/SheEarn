import mongoose, { Document, Schema, Types } from 'mongoose';

export interface IAffiliateOrder extends Document {
  orderId: string;
  code: string;
  linkId: Types.ObjectId;
  orderValue: number;
  commission: number;
  createdAt: Date;
}

const affiliateOrderSchema = new Schema<IAffiliateOrder>(
  {
    orderId: { type: String, required: true, unique: true, index: true },
    code: { type: String, required: true, uppercase: true, index: true },
    linkId: { type: Schema.Types.ObjectId, ref: 'AffiliateLink', required: true },
    orderValue: { type: Number, required: true, min: 0 },
    commission: { type: Number, required: true, min: 0 },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export const AffiliateOrder = mongoose.model<IAffiliateOrder>('AffiliateOrder', affiliateOrderSchema);
