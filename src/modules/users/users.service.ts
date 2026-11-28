import { AppError } from '../../core/errors';
import * as repo from './users.repository';
import { Profile, UpdateProfileInput } from './users.types';

export async function getMe(userId: string): Promise<Profile> {
  const profile = await repo.getProfileById(userId);
  if (!profile) throw AppError.notFound('Profile not found');
  return profile;
}

export async function updateMe(userId: string, input: UpdateProfileInput): Promise<Profile> {
  const profile = await repo.getProfileById(userId);
  if (!profile) throw AppError.notFound('Profile not found');
  return repo.updateProfile(userId, input);
}

export async function getPublicProfile(id: string): Promise<Profile> {
  const profile = await repo.getProfileById(id);
  if (!profile) throw AppError.notFound('Profile not found');
  return profile;
}
