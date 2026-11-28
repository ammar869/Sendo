import { getSupabaseAdminClient } from '../../config/supabase';
import { AppError } from '../../core/errors';
import {
  Conversation,
  ConversationParticipant,
  Message,
  MessageWithSender,
  CreateConversationInput,
  SendMessageInput,
  ConversationWithParticipants,
} from './messages.types';

interface ConversationWithProfiles {
  id: string;
  is_group: boolean;
  name: string | null;
  avatar_url: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

interface ParticipantWithProfile {
  id: string;
  conversation_id: string;
  user_id: string;
  profiles: {
    id: string;
    email: string | null;
    full_name: string | null;
    avatar_url: string | null;
  };
}

interface MessageWithProfile {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  message_type: string;
  metadata: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  profiles: {
    id: string;
    email: string | null;
    full_name: string | null;
    avatar_url: string | null;
  };
}

interface ConversationParticipantWithConv {
  conversation_id: string;
  conversations: ConversationWithProfiles;
  user_id: string;
}

export async function createConversation(
  userId: string,
  input: CreateConversationInput
): Promise<Conversation> {
  const supabase = getSupabaseAdminClient();
  const { is_group = false, name, avatar_url } = input;
  const participantIds = [...new Set([userId, ...input.participant_ids])];

  const { data: conversation, error: convError } = await supabase
    .from('conversations')
    .insert({ is_group, name, avatar_url, created_by: userId })
    .select('*')
    .single();

  if (convError || !conversation) {
    throw AppError.internal(convError?.message ?? 'Failed to create conversation');
  }

  const participants = participantIds.map((uid) => ({
    conversation_id: conversation.id,
    user_id: uid,
  }));

  const { error: partError } = await supabase
    .from('conversation_participants')
    .insert(participants);

  if (partError) {
    await supabase.from('conversations').delete().eq('id', conversation.id);
    throw AppError.internal(partError.message);
  }

  return conversation as Conversation;
}

export async function getConversationsForUser(
  userId: string,
  limit: number,
  before?: string
): Promise<ConversationWithParticipants[]> {
  const supabase = getSupabaseAdminClient();

  let query = supabase
    .from('conversation_participants')
    .select(
      `
      conversation_id,
      conversations!inner (
        id,
        is_group,
        name,
        avatar_url,
        created_by,
        created_at,
        updated_at
      ),
      user_id
    `
    )
    .eq('user_id', userId)
    .is('left_at', null)
    .order('conversations.updated_at', { ascending: false })
    .limit(limit);

  if (before) {
    query = query.lt('conversations.updated_at', before);
  }

  const { data, error } = await query;

  if (error) throw AppError.internal(error.message);

  const typedData = data as unknown as ConversationParticipantWithConv[] | null;
  const convIds = [...new Set(typedData?.map((d) => d.conversations.id) ?? [])];
  if (convIds.length === 0) return [];

  const [participantsRes, messagesRes] = await Promise.all([
    supabase
      .from('conversation_participants')
      .select(
        `
        conversation_id,
        user_id,
        profiles!inner (id, email, full_name, avatar_url)
      `
      )
      .in('conversation_id', convIds)
      .is('left_at', null),
    supabase
      .from('messages')
      .select(
        `
        id,
        conversation_id,
        sender_id,
        content,
        message_type,
        metadata,
        created_at,
        updated_at,
        deleted_at,
        profiles!inner (id, email, full_name, avatar_url)
      `
      )
      .in('conversation_id', convIds)
      .is('deleted_at', null)
      .order('created_at', { ascending: false })
      .limit(1),
  ]);

  if (participantsRes.error) throw AppError.internal(participantsRes.error.message);
  if (messagesRes.error) throw AppError.internal(messagesRes.error.message);

  const participantsMap = new Map<string, ConversationWithParticipants['participants']>();
  const typedParticipants = participantsRes.data as unknown as ParticipantWithProfile[] | null;
  typedParticipants?.forEach((p) => {
    const list = participantsMap.get(p.conversation_id) ?? [];
    list.push({
      id: p.id,
      user_id: p.user_id,
      user: {
        id: p.profiles.id,
        email: p.profiles.email,
        full_name: p.profiles.full_name,
        avatar_url: p.profiles.avatar_url,
      },
    });
    participantsMap.set(p.conversation_id, list);
  });

  const lastMessageMap = new Map<string, MessageWithSender>();
  const typedMessages = messagesRes.data as unknown as MessageWithProfile[] | null;
  typedMessages?.forEach((m) => {
    lastMessageMap.set(m.conversation_id, {
      id: m.id,
      conversation_id: m.conversation_id,
      sender_id: m.sender_id,
      content: m.content,
      message_type: m.message_type as MessageWithSender['message_type'],
      metadata: m.metadata,
      created_at: m.created_at,
      updated_at: m.updated_at,
      deleted_at: m.deleted_at,
      sender: {
        id: m.profiles.id,
        email: m.profiles.email,
        full_name: m.profiles.full_name,
        avatar_url: m.profiles.avatar_url,
      },
    });
  });

  return convIds.map((id) => {
    const conv = typedData?.find((d) => d.conversations.id === id)?.conversations;
    return {
      id: conv!.id,
      is_group: conv!.is_group,
      name: conv!.name,
      avatar_url: conv!.avatar_url,
      created_by: conv!.created_by,
      created_at: conv!.created_at,
      updated_at: conv!.updated_at,
      participants: participantsMap.get(id) ?? [],
      last_message: lastMessageMap.get(id) ?? null,
      unread_count: 0,
    };
  });
}

export async function getConversationById(
  conversationId: string,
  userId: string
): Promise<ConversationWithParticipants | null> {
  const supabase = getSupabaseAdminClient();

  const { data: participant, error: partError } = await supabase
    .from('conversation_participants')
    .select('conversation_id')
    .eq('conversation_id', conversationId)
    .eq('user_id', userId)
    .is('left_at', null)
    .single();

  if (partError || !participant) return null;

  const [convRes, participantsRes, messagesRes] = await Promise.all([
    supabase.from('conversations').select('*').eq('id', conversationId).single(),
    supabase
      .from('conversation_participants')
      .select(
        `
        id,
        user_id,
        profiles!inner (id, email, full_name, avatar_url)
      `
      )
      .eq('conversation_id', conversationId)
      .is('left_at', null),
    supabase
      .from('messages')
      .select(
        `
        id,
        conversation_id,
        sender_id,
        content,
        message_type,
        metadata,
        created_at,
        updated_at,
        deleted_at,
        profiles!inner (id, email, full_name, avatar_url)
      `
      )
      .eq('conversation_id', conversationId)
      .is('deleted_at', null)
      .order('created_at', { ascending: false })
      .limit(1),
  ]);

  if (convRes.error) throw AppError.internal(convRes.error.message);
  if (participantsRes.error) throw AppError.internal(participantsRes.error.message);
  if (messagesRes.error) throw AppError.internal(messagesRes.error.message);

  const conv = convRes.data as Conversation;
  const typedParticipants = participantsRes.data as unknown as ParticipantWithProfile[] | null;
  const participants = (typedParticipants ?? []).map((p) => ({
    id: p.id,
    user_id: p.user_id,
    user: {
      id: p.profiles.id,
      email: p.profiles.email,
      full_name: p.profiles.full_name,
      avatar_url: p.profiles.avatar_url,
    },
  }));

  const typedMessages = messagesRes.data as unknown as MessageWithProfile[] | null;
  const lastMessage = typedMessages?.[0]
    ? {
        id: typedMessages[0].id,
        conversation_id: typedMessages[0].conversation_id,
        sender_id: typedMessages[0].sender_id,
        content: typedMessages[0].content,
        message_type: typedMessages[0].message_type as MessageWithSender['message_type'],
        metadata: typedMessages[0].metadata,
        created_at: typedMessages[0].created_at,
        updated_at: typedMessages[0].updated_at,
        deleted_at: typedMessages[0].deleted_at,
        sender: {
          id: typedMessages[0].profiles.id,
          email: typedMessages[0].profiles.email,
          full_name: typedMessages[0].profiles.full_name,
          avatar_url: typedMessages[0].profiles.avatar_url,
        },
      }
    : null;

  return {
    ...conv,
    participants,
    last_message: lastMessage,
    unread_count: 0,
  };
}

export async function sendMessage(
  senderId: string,
  input: SendMessageInput
): Promise<MessageWithSender> {
  const supabase = getSupabaseAdminClient();

  const { data: participant, error: partError } = await supabase
    .from('conversation_participants')
    .select('conversation_id')
    .eq('conversation_id', input.conversation_id)
    .eq('user_id', senderId)
    .is('left_at', null)
    .single();

  if (partError || !participant) {
    throw AppError.forbidden('Not a participant of this conversation');
  }

  const { data: message, error: msgError } = await supabase
    .from('messages')
    .insert({
      conversation_id: input.conversation_id,
      sender_id: senderId,
      content: input.content,
      message_type: input.message_type ?? 'text',
      metadata: input.metadata ?? null,
    })
    .select(
      `
      id,
      conversation_id,
      sender_id,
      content,
      message_type,
      metadata,
      created_at,
      updated_at,
      deleted_at,
      profiles!inner (id, email, full_name, avatar_url)
    `
    )
    .single();

  if (msgError || !message) {
    throw AppError.internal(msgError?.message ?? 'Failed to send message');
  }

  await supabase
    .from('conversations')
    .update({ updated_at: new Date().toISOString() })
    .eq('id', input.conversation_id);

  const typedMessage = message as unknown as MessageWithProfile;

  return {
    id: typedMessage.id,
    conversation_id: typedMessage.conversation_id,
    sender_id: typedMessage.sender_id,
    content: typedMessage.content,
    message_type: typedMessage.message_type as MessageWithSender['message_type'],
    metadata: typedMessage.metadata,
    created_at: typedMessage.created_at,
    updated_at: typedMessage.updated_at,
    deleted_at: typedMessage.deleted_at,
    sender: {
      id: typedMessage.profiles.id,
      email: typedMessage.profiles.email,
      full_name: typedMessage.profiles.full_name,
      avatar_url: typedMessage.profiles.avatar_url,
    },
  };
}

export async function getMessages(
  conversationId: string,
  userId: string,
  limit: number,
  before?: string,
  after?: string
): Promise<MessageWithSender[]> {
  const supabase = getSupabaseAdminClient();

  const { data: participant, error: partError } = await supabase
    .from('conversation_participants')
    .select('conversation_id')
    .eq('conversation_id', conversationId)
    .eq('user_id', userId)
    .is('left_at', null)
    .single();

  if (partError || !participant) {
    throw AppError.forbidden('Not a participant of this conversation');
  }

  let query = supabase
    .from('messages')
    .select(
      `
      id,
      conversation_id,
      sender_id,
      content,
      message_type,
      metadata,
      created_at,
      updated_at,
      deleted_at,
      profiles!inner (id, email, full_name, avatar_url)
    `
    )
    .eq('conversation_id', conversationId)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (before) {
    query = query.lt('created_at', before);
  }
  if (after) {
    query = query.gt('created_at', after);
  }

  const { data, error } = await query;
  if (error) throw AppError.internal(error.message);

  const typedData = data as unknown as MessageWithProfile[] | null;

  return (typedData ?? []).map((m) => ({
    id: m.id,
    conversation_id: m.conversation_id,
    sender_id: m.sender_id,
    content: m.content,
    message_type: m.message_type as MessageWithSender['message_type'],
    metadata: m.metadata,
    created_at: m.created_at,
    updated_at: m.updated_at,
    deleted_at: m.deleted_at,
    sender: {
      id: m.profiles.id,
      email: m.profiles.email,
      full_name: m.profiles.full_name,
      avatar_url: m.profiles.avatar_url,
    },
  }));
}

export async function updateMessage(
  messageId: string,
  userId: string,
  input: { content?: string; metadata?: Record<string, unknown> | null }
): Promise<MessageWithSender> {
  const supabase = getSupabaseAdminClient();

  const { data: existing, error: findError } = await supabase
    .from('messages')
    .select('sender_id')
    .eq('id', messageId)
    .single();

  if (findError || !existing) {
    throw AppError.notFound('Message not found');
  }
  if (existing.sender_id !== userId) {
    throw AppError.forbidden('Can only edit own messages');
  }

  const { data: message, error } = await supabase
    .from('messages')
    .update({ content: input.content, metadata: input.metadata, updated_at: new Date().toISOString() })
    .eq('id', messageId)
    .select(
      `
      id,
      conversation_id,
      sender_id,
      content,
      message_type,
      metadata,
      created_at,
      updated_at,
      deleted_at,
      profiles!inner (id, email, full_name, avatar_url)
    `
    )
    .single();

  if (error || !message) {
    throw AppError.internal(error?.message ?? 'Failed to update message');
  }

  const typedMessage = message as unknown as MessageWithProfile;

  return {
    id: typedMessage.id,
    conversation_id: typedMessage.conversation_id,
    sender_id: typedMessage.sender_id,
    content: typedMessage.content,
    message_type: typedMessage.message_type as MessageWithSender['message_type'],
    metadata: typedMessage.metadata,
    created_at: typedMessage.created_at,
    updated_at: typedMessage.updated_at,
    deleted_at: typedMessage.deleted_at,
    sender: {
      id: typedMessage.profiles.id,
      email: typedMessage.profiles.email,
      full_name: typedMessage.profiles.full_name,
      avatar_url: typedMessage.profiles.avatar_url,
    },
  };
}

export async function deleteMessage(messageId: string, userId: string): Promise<void> {
  const supabase = getSupabaseAdminClient();

  const { data: existing, error: findError } = await supabase
    .from('messages')
    .select('sender_id')
    .eq('id', messageId)
    .single();

  if (findError || !existing) {
    throw AppError.notFound('Message not found');
  }
  if (existing.sender_id !== userId) {
    throw AppError.forbidden('Can only delete own messages');
  }

  const { error } = await supabase
    .from('messages')
    .update({ deleted_at: new Date().toISOString() })
    .eq('id', messageId);

  if (error) throw AppError.internal(error.message);
}

export async function leaveConversation(conversationId: string, userId: string): Promise<void> {
  const supabase = getSupabaseAdminClient();

  const { error } = await supabase
    .from('conversation_participants')
    .update({ left_at: new Date().toISOString() })
    .eq('conversation_id', conversationId)
    .eq('user_id', userId)
    .is('left_at', null);

  if (error) throw AppError.internal(error.message);
}

export async function addParticipants(
  conversationId: string,
  userId: string,
  newParticipantIds: string[]
): Promise<void> {
  const supabase = getSupabaseAdminClient();

  const { data: requester, error: reqError } = await supabase
    .from('conversation_participants')
    .select('conversation_id')
    .eq('conversation_id', conversationId)
    .eq('user_id', userId)
    .is('left_at', null)
    .single();

  if (reqError || !requester) {
    throw AppError.forbidden('Not a participant of this conversation');
  }

  const uniqueIds = [...new Set(newParticipantIds.filter((id) => id !== userId))];
  if (uniqueIds.length === 0) return;

  const participants = uniqueIds.map((uid) => ({
    conversation_id: conversationId,
    user_id: uid,
  }));

  const { error } = await supabase.from('conversation_participants').insert(participants);
  if (error) throw AppError.internal(error.message);
}