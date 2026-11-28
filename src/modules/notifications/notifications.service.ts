import * as repo from './notifications.repository';
import {
  Notification,
  NotificationPreferences,
  CreateNotificationInput,
  UpdateNotificationPreferencesInput,
} from './notifications.types';

export async function createNotification(
  input: CreateNotificationInput
): Promise<Notification> {
  return repo.createNotification(input);
}

export async function createBulkNotifications(
  inputs: CreateNotificationInput[]
): Promise<Notification[]> {
  return repo.createBulkNotifications(inputs);
}

export async function getNotifications(
  userId: string,
  limit: number,
  before?: string,
  unreadOnly?: boolean
): Promise<Notification[]> {
  return repo.getNotifications(userId, limit, before, unreadOnly);
}

export async function getUnreadCount(userId: string): Promise<number> {
  return repo.getUnreadCount(userId);
}

export async function markAsRead(
  notificationId: string,
  userId: string
): Promise<Notification> {
  return repo.markAsRead(notificationId, userId);
}

export async function markAllAsRead(userId: string): Promise<number> {
  return repo.markAllAsRead(userId);
}

export async function deleteNotification(
  notificationId: string,
  userId: string
): Promise<void> {
  return repo.deleteNotification(notificationId, userId);
}

export async function getPreferences(
  userId: string
): Promise<NotificationPreferences | null> {
  return repo.getPreferences(userId);
}

export async function updatePreferences(
  userId: string,
  input: UpdateNotificationPreferencesInput
): Promise<NotificationPreferences> {
  return repo.updatePreferences(userId, input);
}