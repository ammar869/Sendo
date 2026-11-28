export interface Device {
  id: string;
  user_id: string;
  device_token: string;
  platform: 'ios' | 'android' | 'web';
  device_name: string | null;
  device_model: string | null;
  os_version: string | null;
  app_version: string | null,
  is_active: boolean;
  last_used_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface RegisterDeviceInput {
  device_token: string;
  platform: 'ios' | 'android' | 'web';
  device_name?: string | null;
  device_model?: string | null;
  os_version?: string | null;
  app_version?: string | null;
}

export interface UpdateDeviceInput {
  device_name?: string | null;
  device_model?: string | null;
  os_version?: string | null;
  app_version?: string | null;
  is_active?: boolean;
}