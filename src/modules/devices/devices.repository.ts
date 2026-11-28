import { getSupabaseAdminClient } from '../../config/supabase';
import { AppError } from '../../core/errors';
import { Device, RegisterDeviceInput, UpdateDeviceInput } from './devices.types';

export async function registerDevice(
  userId: string,
  input: RegisterDeviceInput
): Promise<Device> {
  const supabase = getSupabaseAdminClient();

  const { data: existing } = await supabase
    .from('devices')
    .select('id')
    .eq('user_id', userId)
    .eq('device_token', input.device_token)
    .single();

  if (existing) {
    const { data, error } = await supabase
      .from('devices')
      .update({
        platform: input.platform,
        device_name: input.device_name ?? null,
        device_model: input.device_model ?? null,
        os_version: input.os_version ?? null,
        app_version: input.app_version ?? null,
        is_active: true,
        last_used_at: new Date().toISOString(),
      })
      .eq('id', existing.id)
      .select('*')
      .single();

    if (error || !data) {
      throw AppError.internal(error?.message ?? 'Failed to update device');
    }
    return data as Device;
  }

  const { data, error } = await supabase
    .from('devices')
    .insert({
      user_id: userId,
      device_token: input.device_token,
      platform: input.platform,
      device_name: input.device_name ?? null,
      device_model: input.device_model ?? null,
      os_version: input.os_version ?? null,
      app_version: input.app_version ?? null,
      is_active: true,
      last_used_at: new Date().toISOString(),
    })
    .select('*')
    .single();

  if (error || !data) {
    throw AppError.internal(error?.message ?? 'Failed to register device');
  }

  return data as Device;
}

export async function getDevices(userId: string): Promise<Device[]> {
  const supabase = getSupabaseAdminClient();

  const { data, error } = await supabase
    .from('devices')
    .select('*')
    .eq('user_id', userId)
    .order('last_used_at', { ascending: false, nullsFirst: false });

  if (error) throw AppError.internal(error.message);

  return (data ?? []) as Device[];
}

export async function getActiveDevices(userId: string): Promise<Device[]> {
  const supabase = getSupabaseAdminClient();

  const { data, error } = await supabase
    .from('devices')
    .select('*')
    .eq('user_id', userId)
    .eq('is_active', true);

  if (error) throw AppError.internal(error.message);

  return (data ?? []) as Device[];
}

export async function updateDevice(
  deviceId: string,
  userId: string,
  input: UpdateDeviceInput
): Promise<Device> {
  const supabase = getSupabaseAdminClient();

  const { data, error } = await supabase
    .from('devices')
    .update({ ...input, updated_at: new Date().toISOString() })
    .eq('id', deviceId)
    .eq('user_id', userId)
    .select('*')
    .single();

  if (error) {
    if (error.code === 'PGRST116') throw AppError.notFound('Device not found');
    throw AppError.internal(error.message);
  }

  return data as Device;
}

export async function deactivateDevice(deviceId: string, userId: string): Promise<void> {
  const supabase = getSupabaseAdminClient();

  const { error } = await supabase
    .from('devices')
    .update({ is_active: false, updated_at: new Date().toISOString() })
    .eq('id', deviceId)
    .eq('user_id', userId);

  if (error) throw AppError.internal(error.message);
}

export async function deleteDevice(deviceId: string, userId: string): Promise<void> {
  const supabase = getSupabaseAdminClient();

  const { error } = await supabase
    .from('devices')
    .delete()
    .eq('id', deviceId)
    .eq('user_id', userId);

  if (error) throw AppError.internal(error.message);
}

export async function updateLastUsed(deviceToken: string): Promise<void> {
  const supabase = getSupabaseAdminClient();

  const { error } = await supabase
    .from('devices')
    .update({ last_used_at: new Date().toISOString() })
    .eq('device_token', deviceToken);

  if (error) throw AppError.internal(error.message);
}

export async function getDeviceTokensForUser(userId: string): Promise<string[]> {
  const supabase = getSupabaseAdminClient();

  const { data, error } = await supabase
    .from('devices')
    .select('device_token')
    .eq('user_id', userId)
    .eq('is_active', true);

  if (error) throw AppError.internal(error.message);

  return (data ?? []).map((d) => d.device_token);
}