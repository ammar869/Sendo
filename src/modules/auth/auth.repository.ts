import { getSupabaseClient, getSupabaseAdminClient } from '../../config/supabase';
import { AppError } from '../../core/errors';

export async function signUp(email: string, password: string) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error || !data.user) throw AppError.badRequest(error?.message ?? 'Signup failed');
  // profile insert via service role
  const admin = getSupabaseAdminClient();
  const { error: pErr } = await admin.from('profiles').insert({ id: data.user.id, email });
  if (pErr) throw AppError.internal(pErr.message);
  return { user: data.user, session: data.session };
}

export async function signIn(email: string, password: string) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) throw AppError.unauthorized(error?.message ?? 'Login failed');
  return { user: data.user, session: data.session };
}

export async function signOut(accessToken: string) {
  const supabase = getSupabaseClient();
  await supabase.auth.setSession({ access_token: accessToken, refresh_token: '' });
  const { error } = await supabase.auth.signOut();
  if (error) throw AppError.internal(error.message);
}

export async function getUser(accessToken: string) {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.auth.getUser(accessToken);
  if (error || !data.user) throw AppError.unauthorized(error?.message ?? 'Invalid token');
  return data.user;
}
