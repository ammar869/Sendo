import { z } from 'zod';

export const createNotificationSchema = z.object({
  user_id: z.string().uuid(),
  type: z.enum(['message', 'mention', 'like', 'follow', 'system', 'friend_request']),
  title: z.string().min(1).max(200),
  body: z.string().max(500).optional().nullable(),
  data: z.record(z.unknown()).optional().nullable(),
});

export const updateNotificationPreferencesSchema = z.object({
  push_enabled: z.boolean().optional(),
  email_enabled: z.boolean().optional(),
  message_notifications: z.boolean().optional(),
  mention_notifications: z.boolean().optional(),
  like_notifications: z.boolean().optional(),
  follow_notifications: z.boolean().optional(),
  system_notifications: z.boolean().optional(),
});

export const getNotificationsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(50),
  before: z.string().uuid().optional(),
  unread_only: z.coerce.boolean().optional(),
});