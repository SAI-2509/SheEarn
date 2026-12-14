import mongoose, { Document, Schema, Types } from 'mongoose';
import { APPLICATION_STATUSES, ApplicationStatus } from '../types/domain';

export interface ISubmission {
  contentUrl?: string;
  fileUrl?: string;
  fileType?: 'image' | 'video' | 'other';
  creativeConcept?: string;
  submittedAt: Date;
}

export interface IApplication extends Document {
  _id: Types.ObjectId;
  campaignId: Types.ObjectId;
  creatorId: Types.ObjectId;
  proposal: string;
  status: ApplicationStatus;
  submission?: ISubmission;
  brandFeedback?: string;
  rating?: number;
  agreedAmount?: number;
  submittedAt: Date;
  reviewedAt?: Date;
  isDemo: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const submissionSchema = new Schema<ISubmission>(
  {
    contentUrl: String,
    fileUrl: String,
    fileType: { type: String, enum: ['image', 'video', 'other'] },
    creativeConcept: { type: String, maxlength: 2000 },
    submittedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const applicationSchema = new Schema<IApplication>(
  {
    campaignId: { type: Schema.Types.ObjectId, ref: 'Campaign', required: true, index: true },
    creatorId: { type: Schema.Types.ObjectId, ref: 'CreatorProfile', required: true, index: true },
    proposal: { type: String, required: true, maxlength: 2000 },
    status: { type: String, enum: APPLICATION_STATUSES, default: 'PENDING', index: true },
    submission: submissionSchema,
    brandFeedback: { type: String, maxlength: 1000 },
    rating: { type: Number, min: 1, max: 5 },
    agreedAmount: { type: Number, min: 0 },
    submittedAt: { type: Date, default: Date.now },
    reviewedAt: Date,
    isDemo: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// A creator can only apply to a given campaign once.
applicationSchema.index({ campaignId: 1, creatorId: 1 }, { unique: true });

export const Application = mongoose.model<IApplication>('Application', applicationSchema);
