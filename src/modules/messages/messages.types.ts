export interface Conversation {
  id: string;
  is_group: boolean;
  name: string | null;
  avatar_url: string | null;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface ConversationParticipant {
  id: string;
  conversation_id: string;
  user_id: string;
  joined_at: string;
  left_at: string | null;
}

export interface Message {
  id: string;
  conversation_id: string;
  sender_id: string;
  content: string;
  message_type: 'text' | 'image' | 'file' | 'system';
  metadata: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface MessageWithSender extends Message {
  sender: {
    id: string;
    email: string | null;
    full_name: string | null;
    avatar_url: string | null;
  };
}

export interface CreateConversationInput {
  participant_ids: string[];
  is_group?: boolean;
  name?: string | null;
  avatar_url?: string | null;
}

export interface SendMessageInput {
  conversation_id: string;
  content: string;
  message_type?: 'text' | 'image' | 'file' | 'system';
  metadata?: Record<string, unknown> | null;
}

export interface UpdateMessageInput {
  content?: string;
  metadata?: Record<string, unknown> | null;
}

export interface ConversationWithParticipants extends Conversation {
  participants: Array<{
    id: string;
    user_id: string;
    user: {
      id: string;
      email: string | null;
      full_name: string | null;
      avatar_url: string | null;
    };
  }>;
  last_message: MessageWithSender | null;
  unread_count: number;
}