import { Request, Response } from 'express';
import { asyncHandler } from '../../core/utils';
import * as service from './notifications.service';
import { CreateNotificationInput, UpdateNotificationPreferencesInput } from './notifications.types';

export const createNotificationHandler = asyncHandler(async (req: Request, res: Response) => {
  const input = req.body as CreateNotificationInput;
  const notification = await service.createNotification(input);
  res.status(201).json(notification);
});

export const getNotificationsHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const limit = parseInt(req.query.limit as string) ?? 50;
  const before = req.query.before as string | undefined;
  const unreadOnly = req.query.unread_only === 'true';
  const notifications = await service.getNotifications(userId, limit, before, unreadOnly);
  res.status(200).json(notifications);
});

export const getUnreadCountHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const count = await service.getUnreadCount(userId);
  res.status(200).json({ count });
});

export const markAsReadHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const notification = await service.markAsRead(req.params.id, userId);
  res.status(200).json(notification);
});

export const markAllAsReadHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const count = await service.markAllAsRead(userId);
  res.status(200).json({ count });
});

export const deleteNotificationHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  await service.deleteNotification(req.params.id, userId);
  res.status(204).send();
});

export const getPreferencesHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const preferences = await service.getPreferences(userId);
  res.status(200).json(preferences);
});

export const updatePreferencesHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const input = req.body as UpdateNotificationPreferencesInput;
  const preferences = await service.updatePreferences(userId, input);
  res.status(200).json(preferences);
});