import { Request, Response } from 'express';
import { asyncHandler } from '../../core/utils';
import * as service from './messages.service';
import {
  CreateConversationInput,
  SendMessageInput,
  UpdateMessageInput,
} from './messages.types';

export const createConversationHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const input = req.body as CreateConversationInput;
  const conversation = await service.createConversation(userId, input);
  res.status(201).json(conversation);
});

export const getConversationsHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const limit = parseInt(req.query.limit as string) ?? 20;
  const before = req.query.before as string | undefined;
  const conversations = await service.getConversations(userId, limit, before);
  res.status(200).json(conversations);
});

export const getConversationHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const conversation = await service.getConversation(req.params.id, userId);
  res.status(200).json(conversation);
});

export const sendMessageHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const input = req.body as SendMessageInput;
  const message = await service.sendMessage(userId, input);
  res.status(201).json(message);
});

export const getMessagesHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const conversationId = req.params.id;
  const limit = parseInt(req.query.limit as string) ?? 50;
  const before = req.query.before as string | undefined;
  const after = req.query.after as string | undefined;
  const messages = await service.getMessages(conversationId, userId, limit, before, after);
  res.status(200).json(messages);
});

export const updateMessageHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const input = req.body as UpdateMessageInput;
  const message = await service.updateMessage(req.params.id, userId, input);
  res.status(200).json(message);
});

export const deleteMessageHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  await service.deleteMessage(req.params.id, userId);
  res.status(204).send();
});

export const leaveConversationHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  await service.leaveConversation(req.params.id, userId);
  res.status(204).send();
});

export const addParticipantsHandler = asyncHandler(async (req: Request, res: Response) => {
  const userId = (req as any).user.id as string;
  const { participant_ids } = req.body as { participant_ids: string[] };
  await service.addParticipants(req.params.id, userId, participant_ids);
  res.status(204).send();
});