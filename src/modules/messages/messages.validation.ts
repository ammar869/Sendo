import { z } from 'zod';

export const createConversationSchema = z.object({
  participant_ids: z.array(z.string().uuid()).min(1).max(50),
  is_group: z.boolean().optional(),
  name: z.string().max(100).optional().nullable(),
  avatar_url: z.string().url().optional().nullable(),
});

export const sendMessageSchema = z.object({
  conversation_id: z.string().uuid(),
  content: z.string().min(1).max(5000),
  message_type: z.enum(['text', 'image', 'file', 'system']).optional(),
  metadata: z.record(z.unknown()).optional().nullable(),
});

export const updateMessageSchema = z.object({
  content: z.string().min(1).max(5000).optional(),
  metadata: z.record(z.unknown()).optional().nullable(),
});

export const getMessagesQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(50),
  before: z.string().uuid().optional(),
  after: z.string().uuid().optional(),
});

export const getConversationsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(50).default(20),
  before: z.string().uuid().optional(),
});