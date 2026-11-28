import { getSupabaseAdminClient } from '../../config/supabase';
import { AppError } from '../../core/errors';
import { Profile, UpdateProfileInput } from './users.types';

export async function getProfileById(id: string): Promise<Profile | null> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase.from('profiles').select('*').eq('id', id).single();
  if (error) {
    if (error.code === 'PGRST116') return null;
    throw AppError.internal(error.message);
  }
  return (data ?? null) as Profile | null;
}

export async function updateProfile(id: string, input: UpdateProfileInput): Promise<Profile> {
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase.from('profiles').update(input).eq('id', id).select('*').single();
  if (error) {
    if (error.code === 'PGRST116') throw AppError.notFound('Profile not found');
    throw AppError.internal(error.message);
  }
  return data as Profile;
}
