import { BASE_URL } from './config';

export type User = {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string | null;
  created_at: string;
};

export type Message = {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  message_type: 'text' | 'image' | 'file' | 'system';
  metadata: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  sender?: {
    id: string;
    email: string | null;
    full_name: string | null;
    avatar_url: string | null;
  };
};

export type Conversation = {
  id: string;
  is_group: boolean;
  name: string | null;
  avatar_url: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
  participants: Array<{
    id: string;
    user_id: string;
    user: {
      id: string;
      email: string | null;
      full_name: string | null;
      avatar_url: string | null;
    };
  }>;
  last_message: Message | null;
  unread_count: number;
};

export type Notification = {
  id: string;
  user_id: string;
  title: string;
  body: string;
  type: string;
  read: boolean;
  created_at: string;
};

export type Device = {
  id: string;
  user_id: string;
  device_name: string;
  device_type: string;
  fcm_token?: string | null;
  last_active_at: string;
  created_at: string;
};

export type ApiError = {
  error?: { code?: string; message?: string };
  message?: string;
  status?: number;
};

type AuthHeaders = {
  Authorization: string;
};

class ApiClient {
  private base: string;
  private token: string | null = null;

  constructor(base: string) {
    this.base = base;
  }

  setToken(token: string | null) {
    this.token = token;
  }

  private headers(extra?: Record<string, string>): Record<string, string> {
    const h: Record<string, string> = { 'Content-Type': 'application/json', ...(extra ?? {}) };
    if (this.token) h['Authorization'] = `Bearer ${this.token}`;
    return h;
  }

  private async request<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
    const url = typeof input === 'string' ? this.base + input : input.toString();
    const res = await fetch(url, {
      headers: this.headers(init?.headers as Record<string, string>),
      ...init,
    });
    const body = (await res.json()) as any;
    if (!res.ok) {
      const err: ApiError = body ?? { message: `Request failed (${res.status})` };
      throw new Error(err.message ?? err.error?.message ?? `Request failed (${res.status})`);
    }
    return body as T;
  }

  get<T>(path: string, init?: RequestInit) {
    return this.request<T>(path, { ...init, method: 'GET' });
  }

  post<T>(path: string, body?: unknown, init?: RequestInit) {
    return this.request<T>(path, {
      ...init,
      method: 'POST',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  put<T>(path: string, body?: unknown, init?: RequestInit) {
    return this.request<T>(path, {
      ...init,
      method: 'PUT',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  patch<T>(path: string, body?: unknown, init?: RequestInit) {
    return this.request<T>(path, {
      ...init,
      method: 'PATCH',
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  delete<T>(path: string, init?: RequestInit) {
    return this.request<T>(path, { ...init, method: 'DELETE' });
  }

  // Users
  getUsers() {
    return this.get<User[]>('/api/users');
  }

  getUser(id: string) {
    return this.get<User>(`/api/users/${id}`);
  }

  // Auth
  signup(data: { email: string; password: string; full_name?: string }) {
    return this.post<{ user: User; accessToken: string | null; refreshToken: string | null }>('/api/auth/signup', data);
  }

  login(data: { email: string; password: string }) {
    return this.post<{ user: User; accessToken: string | null; refreshToken: string | null }>('/api/auth/login', data);
  }

  logout() {
    return this.post('/api/auth/logout');
  }

  me() {
    return this.get<User>('/api/auth/me');
  }

  // Messages
  getConversations() {
    return this.get<Conversation[]>('/api/messages/conversations');
  }

  getConversation(id: string) {
    return this.get<Conversation>(`/api/messages/conversations/${id}`);
  }

  createConversation(data: { participant_ids: string[]; is_group?: boolean; name?: string | null; avatar_url?: string | null }) {
    return this.post<Conversation>('/api/messages/conversations', data);
  }

  addParticipants(conversationId: string, participant_ids: string[]) {
    return this.post(`/api/messages/conversations/${conversationId}/participants`, { participant_ids });
  }

  leaveConversation(conversationId: string) {
    return this.post(`/api/messages/conversations/${conversationId}/leave`);
  }

  getMessages(conversationId: string) {
    return this.get<Message[]>(`/api/messages/conversations/${conversationId}/messages`);
  }

  sendMessage(conversationId: string, content: string) {
    return this.post<Message>(`/api/messages/conversations/${conversationId}/messages`, {
      conversation_id: conversationId,
      content,
    });
  }

  updateMessage(messageId: string, content: string) {
    return this.patch<Message>(`/api/messages/messages/${messageId}`, { content });
  }

  deleteMessage(messageId: string) {
    return this.delete<void>(`/api/messages/messages/${messageId}`);
  }

  // Notifications
  getNotifications() {
    return this.get<Notification[]>('/api/notifications');
  }

  markNotificationRead(id: string) {
    return this.put<Notification>(`/api/notifications/${id}/read`);
  }

  // Devices
  getDevices() {
    return this.get<Device[]>('/api/devices');
  }

  registerDevice(data: { device_name: string; device_type: string; fcm_token?: string }) {
    return this.post<Device>('/api/devices', data);
  }
}

export const api = new ApiClient(BASE_URL);
