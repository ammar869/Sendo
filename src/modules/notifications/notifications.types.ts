export interface Notification {
  id: string;
  user_id: string;
  type: 'message' | 'mention' | 'like' | 'follow' | 'system' | 'friend_request';
  title: string;
  body: string | null;
  data: Record<string, unknown> | null;
  read_at: string | null;
  created_at: string;
}

export interface CreateNotificationInput {
  user_id: string;
  type: Notification['type'];
  title: string;
  body?: string | null;
  data?: Record<string, unknown> | null;
}

export interface NotificationPreferences {
  id: string;
  user_id: string;
  push_enabled: boolean;
  email_enabled: boolean;
  message_notifications: boolean;
  mention_notifications: boolean;
  like_notifications: boolean;
  follow_notifications: boolean;
  system_notifications: boolean;
  created_at: string;
  updated_at: string;
}

export interface UpdateNotificationPreferencesInput {
  push_enabled?: boolean;
  email_enabled?: boolean;
  message_notifications?: boolean;
  mention_notifications?: boolean;
  like_notifications?: boolean;
  follow_notifications?: boolean;
  system_notifications?: boolean;
}