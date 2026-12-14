import { Request, Response } from 'express';
import { z } from 'zod';
import { LearningCourse } from '../models/LearningCourse';
import { CreatorProgress } from '../models/CreatorProgress';
import { CreatorProfile } from '../models/CreatorProfile';
import { ApiError } from '../utils/ApiError';
import { ok } from '../utils/http';
import { notify } from '../services/notifications';
import { computeCreatorScore } from '../services/creatorScore';

export async function listCourses(req: Request, res: Response) {
  const courses = await LearningCourse.find({}).sort({ difficulty: 1, createdAt: 1 }).lean();

  let progressByCourse = new Map<string, { progressPercentage: number; completedLessons: string[] }>();
  if (req.user?.role === 'CREATOR') {
    const profile = await CreatorProfile.findOne({ userId: req.user.id }).lean();
    if (profile) {
      const progress = await CreatorProgress.find({ creatorId: profile._id }).lean();
      progressByCourse = new Map(
        progress.map((p) => [
          String(p.courseId),
          {
            progressPercentage: p.progressPercentage,
            completedLessons: p.completedLessons.map(String),
          },
        ])
      );
    }
  }

  return ok(
    res,
    courses.map((c) => ({
      ...c,
      progress: progressByCourse.get(String(c._id)) ?? { progressPercentage: 0, completedLessons: [] },
    }))
  );
}

export async function getCourse(req: Request, res: Response) {
  const course = await LearningCourse.findOne({
    $or: [{ slug: req.params.idOrSlug }, ...(req.params.idOrSlug.match(/^[0-9a-fA-F]{24}$/) ? [{ _id: req.params.idOrSlug }] : [])],
  }).lean();

  if (!course) throw ApiError.notFound('That course does not exist.');

  let progress = null;
  if (req.user?.role === 'CREATOR') {
    const profile = await CreatorProfile.findOne({ userId: req.user.id }).lean();
    if (profile) {
      progress = await CreatorProgress.findOne({ creatorId: profile._id, courseId: course._id }).lean();
    }
  }

  return ok(res, { ...course, progress });
}

export const completeLessonSchema = z.object({
  lessonId: z.string().min(1),
});

export async function completeLesson(req: Request, res: Response) {
  const { lessonId } = req.body as z.infer<typeof completeLessonSchema>;

  const profile = await CreatorProfile.findOne({ userId: req.user!.id });
  if (!profile) throw ApiError.notFound('Creator profile not found.');

  const course = await LearningCourse.findById(req.params.id);
  if (!course) throw ApiError.notFound('That course does not exist.');

  // The request field stays `lessonId` so the existing API contract is
  // unchanged; it carries the module's id.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const module = (course.modules as any[]).find((m) => String(m._id) === lessonId);
  if (!module) throw ApiError.notFound('That module does not exist.');

  let progress = await CreatorProgress.findOne({ creatorId: profile._id, courseId: course._id });
  if (!progress) {
    progress = await CreatorProgress.create({
      creatorId: profile._id,
      courseId: course._id,
      completedLessons: [],
    });
    await LearningCourse.findByIdAndUpdate(course._id, { $inc: { enrolledCount: 1 } });
  }

  if (!progress.completedLessons.some((id) => String(id) === lessonId)) {
    progress.completedLessons.push(module._id);
  }

  const wasComplete = progress.progressPercentage === 100;
  progress.progressPercentage = Math.round(
    (progress.completedLessons.length / Math.max(1, course.modules.length)) * 100
  );

  if (progress.progressPercentage === 100 && !wasComplete) {
    progress.completedAt = new Date();
    await notify({
      userId: req.user!.id,
      type: 'COURSE_COMPLETED',
      // Notifications are stored as plain strings, so use the English title.
      title: `You finished "${course.title.en}"`,
      message: 'New skill unlocked. It counts towards your creator score.',
      link: '/creator/learn',
    });
  }
  await progress.save();

  // Finished courses feed the creator score, so recompute it here.
  const coursesCompleted = await CreatorProgress.countDocuments({
    creatorId: profile._id,
    progressPercentage: 100,
  });
  profile.creatorScore = computeCreatorScore(profile, coursesCompleted).total;
  await profile.save();

  return ok(res, { progress: progress.toObject(), creatorScore: profile.creatorScore });
}

export async function myProgress(req: Request, res: Response) {
  const profile = await CreatorProfile.findOne({ userId: req.user!.id }).lean();
  if (!profile) throw ApiError.notFound('Creator profile not found.');

  const progress = await CreatorProgress.find({ creatorId: profile._id })
    .populate('courseId', 'title slug difficulty durationMinutes thumbnail category')
    .sort({ updatedAt: -1 })
    .lean();

  return ok(res, progress);
}
