import { Request, Response, NextFunction } from 'express';
import { getSupabaseClient } from '../../config/supabase';
import { AppError } from '../errors';

export async function authMiddleware(req: Request, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith('Bearer ')) return next(AppError.unauthorized());
  const token = header.slice(7);
  const { data, error } = await getSupabaseClient().auth.getUser(token);
  if (error || !data.user) return next(AppError.unauthorized());
  (req as any).user = data.user;
  (req as any).accessToken = token;
  next();
}
