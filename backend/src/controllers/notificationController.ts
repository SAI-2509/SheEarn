import { Request, Response } from 'express';
import { Notification } from '../models/Notification';
import { ok } from '../utils/http';
import { ApiError } from '../utils/ApiError';

export async function listNotifications(req: Request, res: Response) {
  const notifications = await Notification.find({ userId: req.user!.id })
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();

  const unread = notifications.filter((n) => !n.read).length;
  return ok(res, { notifications, unread });
}

export async function markRead(req: Request, res: Response) {
  const result = await Notification.findOneAndUpdate(
    { _id: req.params.id, userId: req.user!.id },
    { read: true },
    { new: true }
  );
  if (!result) throw ApiError.notFound('Notification not found.');
  return ok(res, result.toObject());
}

export async function markAllRead(req: Request, res: Response) {
  await Notification.updateMany({ userId: req.user!.id, read: false }, { read: true });
  return ok(res, { message: 'All caught up.' });
}
