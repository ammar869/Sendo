import { Request, Response } from 'express';
import { asyncHandler } from '../../core/utils';
import * as service from './auth.service';

export const signupHandler = asyncHandler(async (req: Request, res: Response) => {
  const result = await service.signup(req.body.email, req.body.password);
  res.status(201).json(result);
});

export const loginHandler = asyncHandler(async (req: Request, res: Response) => {
  const result = await service.login(req.body.email, req.body.password);
  res.status(200).json(result);
});

export const logoutHandler = asyncHandler(async (req: Request, res: Response) => {
  const token = req.headers.authorization?.replace('Bearer ', '') ?? '';
  await service.logout(token);
  res.status(204).send();
});

export const meHandler = asyncHandler(async (req: Request, res: Response) => {
  const token = req.headers.authorization?.replace('Bearer ', '') ?? '';
  const result = await service.me(token);
  res.status(200).json(result);
});
