import mongoose, { Document, Schema, Types } from 'mongoose';

export interface ICreatorProgress extends Document {
  creatorId: Types.ObjectId;
  courseId: Types.ObjectId;
  completedLessons: Types.ObjectId[];
  progressPercentage: number;
  startedAt: Date;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const creatorProgressSchema = new Schema<ICreatorProgress>(
  {
    creatorId: { type: Schema.Types.ObjectId, ref: 'CreatorProfile', required: true, index: true },
    courseId: { type: Schema.Types.ObjectId, ref: 'LearningCourse', required: true, index: true },
    completedLessons: [{ type: Schema.Types.ObjectId }],
    progressPercentage: { type: Number, default: 0, min: 0, max: 100 },
    startedAt: { type: Date, default: Date.now },
    completedAt: Date,
  },
  { timestamps: true }
);

creatorProgressSchema.index({ creatorId: 1, courseId: 1 }, { unique: true });

export const CreatorProgress = mongoose.model<ICreatorProgress>('CreatorProgress', creatorProgressSchema);
