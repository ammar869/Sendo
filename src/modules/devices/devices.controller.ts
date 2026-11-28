import { Request, Response } from 'express';
import { asyncHandler } from '../../core/utils';
import * as service from './devices.service';
import { RegisterDeviceInput, UpdateDeviceInput } from './devices.types';

export const registerDeviceHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const input = req.body as RegisterDeviceInput;
  const device = await service.registerDevice(userId, input);
  res.status(201).json(device);
});

export const getDevicesHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const devices = await service.getDevices(userId);
  res.status(200).json(devices);
});

export const updateDeviceHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const input = req.body as UpdateDeviceInput;
  const device = await service.updateDevice(req.params.id, userId, input);
  res.status(200).json(device);
});

export const deactivateDeviceHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  await service.deactivateDevice(req.params.id, userId);
  res.status(204).send();
});

export const deleteDeviceHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  await service.deleteDevice(req.params.id, userId);
  res.status(204).send();
});