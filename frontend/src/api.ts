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
  created_at: string;
  sender?: User;
};

export type Conversation = {
  id: string;
  participant_ids: string[];
  created_at: string;
  updated_at: string;
  last_message?: Message;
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

class ApiClient {
  private base: string;

  constructor(base: string) {
    this.base = base;
  }

  private async request<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
    const res = await fetch(typeof input === 'string' ? this.base + input : input.toString(), {
      headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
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
    return this.post<{ user: User; session: any }>('/api/auth/signup', data);
  }

  login(data: { email: string; password: string }) {
    return this.post<{ user: User; session: any }>('/api/auth/login', data);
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

  getMessages(conversationId: string) {
    return this.get<Message[]>(`/api/messages/conversations/${conversationId}/messages`);
  }

  sendMessage(conversationId: string, content: string) {
    return this.post<Message>(`/api/messages/conversations/${conversationId}/messages`, {
      conversation_id: conversationId,
      content,
    });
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
