import mongoose, { Document, Schema, Types } from 'mongoose';
import {
  TRANSACTION_STATUSES,
  TRANSACTION_TYPES,
  TransactionStatus,
  TransactionType,
} from '../types/domain';

export interface ITransaction extends Document {
  creatorId?: Types.ObjectId;
  brandId?: Types.ObjectId;
  campaignId?: Types.ObjectId;
  type: TransactionType;
  amount: number;
  currency: string;
  status: TransactionStatus;
  description: string;
  /**
   * Prototype flag. No real money moves in this build - payouts are recorded
   * so the ledger and dashboards are genuine, but they are settled by the
   * platform simulator rather than a payment provider.
   */
  simulated: boolean;
  isDemo: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const transactionSchema = new Schema<ITransaction>(
  {
    creatorId: { type: Schema.Types.ObjectId, ref: 'CreatorProfile', index: true },
    brandId: { type: Schema.Types.ObjectId, ref: 'Brand', index: true },
    campaignId: { type: Schema.Types.ObjectId, ref: 'Campaign', index: true },
    type: { type: String, enum: TRANSACTION_TYPES, required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
    status: { type: String, enum: TRANSACTION_STATUSES, default: 'PAID' },
    description: { type: String, default: '' },
    simulated: { type: Boolean, default: true },
    isDemo: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Transaction = mongoose.model<ITransaction>('Transaction', transactionSchema);
