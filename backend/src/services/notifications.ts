import { Types } from 'mongoose';
import { Notification } from '../models/Notification';
import { NotificationType } from '../types/domain';

/** Fire-and-forget notification creation. Never blocks the caller's response. */
export async function notify(params: {
  userId: Types.ObjectId | string;
  type: NotificationType;
  title: string;
  message?: string;
  link?: string;
}): Promise<void> {
  try {
    await Notification.create({
      userId: params.userId,
      type: params.type,
      title: params.title,
      message: params.message ?? '',
      link: params.link,
    });
  } catch (err) {
    console.error('[notifications] failed to create notification', err);
  }
}
