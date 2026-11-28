import { Request, Response } from 'express';
import { asyncHandler } from '../../core/utils';
import * as service from './users.service';

export const getMeHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user?.id as string;
  const profile = await service.getMe(userId);
  res.status(200).json(profile);
});

export const updateMeHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user?.id as string;
  const profile = await service.updateMe(userId, req.body);
  res.status(200).json(profile);
});

export const getPublicProfileHandler = asyncHandler(async (req: Request, res: Response) => {
  const profile = await service.getPublicProfile(req.params.id);
  res.status(200).json(profile);
});
