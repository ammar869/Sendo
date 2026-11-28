import { AppError } from '../../core/errors';
import * as repo from './messages.repository';
import {
  Conversation,
  ConversationWithParticipants,
  Message,
  MessageWithSender,
  CreateConversationInput,
  SendMessageInput,
  UpdateMessageInput,
} from './messages.types';

export async function createConversation(
  userId: string,
  input: CreateConversationInput
): Promise<ConversationWithParticipants> {
  const conversation = await repo.createConversation(userId, input);
  const full = await repo.getConversationById(conversation.id, userId);
  if (!full) throw AppError.internal('Failed to retrieve created conversation');
  return full;
}

export async function getConversations(
  userId: string,
  limit: number,
  before?: string
): Promise<ConversationWithParticipants[]> {
  return repo.getConversationsForUser(userId, limit, before);
}

export async function getConversation(
  conversationId: string,
  userId: string
): Promise<ConversationWithParticipants> {
  const conversation = await repo.getConversationById(conversationId, userId);
  if (!conversation) throw AppError.notFound('Conversation not found');
  return conversation;
}

export async function sendMessage(
  senderId: string,
  input: SendMessageInput
): Promise<MessageWithSender> {
  return repo.sendMessage(senderId, input);
}

export async function getMessages(
  conversationId: string,
  userId: string,
  limit: number,
  before?: string,
  after?: string
): Promise<MessageWithSender[]> {
  return repo.getMessages(conversationId, userId, limit, before, after);
}

export async function updateMessage(
  messageId: string,
  userId: string,
  input: UpdateMessageInput
): Promise<MessageWithSender> {
  return repo.updateMessage(messageId, userId, input);
}

export async function deleteMessage(messageId: string, userId: string): Promise<void> {
  return repo.deleteMessage(messageId, userId);
}

export async function leaveConversation(conversationId: string, userId: string): Promise<void> {
  return repo.leaveConversation(conversationId, userId);
}

export async function addParticipants(
  conversationId: string,
  userId: string,
  participantIds: string[]
): Promise<void> {
  return repo.addParticipants(conversationId, userId, participantIds);
}