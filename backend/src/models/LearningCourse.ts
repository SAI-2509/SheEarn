import mongoose, { Document, Schema, Types } from 'mongoose';
import { DIFFICULTIES, Difficulty } from '../types/domain';
import {
  ILocalizedText,
  IFlowChart,
  localizedTextSchema,
  flowChartSchema,
} from '../types/localized';

/**
 * A module inside a course.
 *
 * Every piece of learner-facing text is localized so English, Tamil and Hindi
 * are maintained in one place rather than in three parallel documents.
 */
export interface IModule {
  _id?: Types.ObjectId;
  title: ILocalizedText;
  durationMinutes: number;
  /** Short explanation - one or two sentences. */
  summary: ILocalizedText;
  /** Detailed explanation. Paragraphs are separated by a blank line. */
  content: ILocalizedText;
  keyConcepts: ILocalizedText[];
  examples: ILocalizedText[];
  steps: ILocalizedText[];
  keyTakeaways: ILocalizedText[];
  /** Optional visual explanation of the process described in the module. */
  flow?: IFlowChart;
}

export interface ILearningCourse extends Document {
  _id: Types.ObjectId;
  slug: string;
  title: ILocalizedText;
  description: ILocalizedText;
  category: string;
  difficulty: Difficulty;
  durationMinutes: number;
  modules: IModule[];
  thumbnail?: string;
  skillsTaught: string[];
  enrolledCount: number;
  isDemo: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const moduleSchema = new Schema<IModule>(
  {
    title: { type: localizedTextSchema, required: true },
    durationMinutes: { type: Number, default: 5 },
    summary: { type: localizedTextSchema, required: true },
    content: { type: localizedTextSchema, required: true },
    keyConcepts: { type: [localizedTextSchema], default: [] },
    examples: { type: [localizedTextSchema], default: [] },
    steps: { type: [localizedTextSchema], default: [] },
    keyTakeaways: { type: [localizedTextSchema], default: [] },
    flow: { type: flowChartSchema },
  },
  { _id: true }
);

const learningCourseSchema = new Schema<ILearningCourse>(
  {
    slug: { type: String, required: true, unique: true, lowercase: true },
    title: { type: localizedTextSchema, required: true },
    description: { type: localizedTextSchema, required: true },
    category: { type: String, default: 'General', index: true },
    difficulty: { type: String, enum: DIFFICULTIES, default: 'Beginner' },
    durationMinutes: { type: Number, default: 15 },
    modules: { type: [moduleSchema], default: [] },
    thumbnail: String,
    skillsTaught: { type: [String], default: [] },
    enrolledCount: { type: Number, default: 0 },
    isDemo: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const LearningCourse = mongoose.model<ILearningCourse>('LearningCourse', learningCourseSchema);
