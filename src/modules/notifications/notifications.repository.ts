import { getSupabaseAdminClient } from '../../config/supabase';
import { AppError } from '../../core/errors';
import {
  Notification,
  NotificationPreferences,
  CreateNotificationInput,
  UpdateNotificationPreferencesInput,
} from './notifications.types';

export async function createNotification(
  input: CreateNotificationInput
): Promise<Notification> {
  const supabase = getSupabaseAdminClient();

  const { data, error } = await supabase
    .from('notifications')
    .insert({
      user_id: input.user_id,
      type: input.type,
      title: input.title,
      body: input.body ?? null,
      data: input.data ?? null,
    })
    .select('*')
    .single();

  if (error || !data) {
    throw AppError.internal(error?.message ?? 'Failed to create notification');
  }

  return data as Notification;
}

export async function createBulkNotifications(
  inputs: CreateNotificationInput[]
): Promise<Notification[]> {
  const supabase = getSupabaseAdminClient();

  const { data, error } = await supabase
    .from('notifications')
    .insert(inputs)
    .select('*');

  if (error) {
    throw AppError.internal(error.message);
  }

  return (data ?? []) as Notification[];
}

export async function getNotifications(
  userId: string,
  limit: number,
  before?: string,
  unreadOnly?: boolean
): Promise<Notification[]> {
  const supabase = getSupabaseAdminClient();

  let query = supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (before) {
    query = query.lt('created_at', before);
  }
  if (unreadOnly) {
    query = query.is('read_at', null);
  }

  const { data, error } = await query;
  if (error) throw AppError.internal(error.message);

  return (data ?? []) as Notification[];
}

export async function getUnreadCount(userId: string): Promise<number> {
  const supabase = getSupabaseAdminClient();

  const { count, error } = await supabase
    .from('notifications')
    .select('*', { count: 'exact', head: true })
    .eq('user_id', userId)
    .is('read_at', null);

  if (error) throw AppError.internal(error.message);

  return count ?? 0;
}

export async function markAsRead(
  notificationId: string,
  userId: string
): Promise<Notification> {
  const supabase = getSupabaseAdminClient();

  const { data, error } = await supabase
    .from('notifications')
    .update({ read_at: new Date().toISOString() })
    .eq('id', notificationId)
    .eq('user_id', userId)
    .select('*')
    .single();

  if (error) {
    if (error.code === 'PGRST116') throw AppError.notFound('Notification not found');
    throw AppError.internal(error.message);
  }

  return data as Notification;
}

export async function markAllAsRead(userId: string): Promise<number> {
  const supabase = getSupabaseAdminClient();

  const { data, error } = await supabase
    .from('notifications')
    .update({ read_at: new Date().toISOString() })
    .eq('user_id', userId)
    .is('read_at', null)
    .select('id');

  if (error) throw AppError.internal(error.message);

  return data?.length ?? 0;
}

export async function deleteNotification(
  notificationId: string,
  userId: string
): Promise<void> {
  const supabase = getSupabaseAdminClient();

  const { error } = await supabase
    .from('notifications')
    .delete()
    .eq('id', notificationId)
    .eq('user_id', userId);

  if (error) throw AppError.internal(error.message);
}

export async function getPreferences(
  userId: string
): Promise<NotificationPreferences | null> {
  const supabase = getSupabaseAdminClient();

  const { data, error } = await supabase
    .from('notification_preferences')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw AppError.internal(error.message);
  }

  return data as NotificationPreferences;
}

export async function updatePreferences(
  userId: string,
  input: UpdateNotificationPreferencesInput
): Promise<NotificationPreferences> {
  const supabase = getSupabaseAdminClient();

  const { data: existing } = await supabase
    .from('notification_preferences')
    .select('id')
    .eq('user_id', userId)
    .single();

  let result;

  if (existing) {
    const { data, error } = await supabase
      .from('notification_preferences')
      .update({ ...input, updated_at: new Date().toISOString() })
      .eq('user_id', userId)
      .select('*')
      .single();

    if (error) throw AppError.internal(error.message);
    result = data;
  } else {
    const { data, error } = await supabase
      .from('notification_preferences')
      .insert({ user_id: userId, ...input })
      .select('*')
      .single();

    if (error) throw AppError.internal(error.message);
    result = data;
  }

  return result as NotificationPreferences;
}