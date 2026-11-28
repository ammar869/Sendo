import { z } from 'zod';

export const registerDeviceSchema = z.object({
  device_token: z.string().min(1),
  platform: z.enum(['ios', 'android', 'web']),
  device_name: z.string().max(100).optional().nullable(),
  device_model: z.string().max(100).optional().nullable(),
  os_version: z.string().max(50).optional().nullable(),
  app_version: z.string().max(50).optional().nullable(),
});

export const updateDeviceSchema = z.object({
  device_name: z.string().max(100).optional().nullable(),
  device_model: z.string().max(100).optional().nullable(),
  os_version: z.string().max(50).optional().nullable(),
  app_version: z.string().max(50).optional().nullable(),
  is_active: z.boolean().optional(),
});