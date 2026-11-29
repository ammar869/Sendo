import { type Conversation, type User } from '../api';
import { Link } from 'react-router-dom';
import { UserAvatar } from './UserAvatar';

type ConversationItemProps = {
  conversation: Conversation;
  currentUserId: string;
  active: boolean;
  onSelect: (id: string) => void;
};

export function ConversationItem({ conversation, currentUserId, active, onSelect }: ConversationItemProps) {
  const other = conversation.participants.find((p) => p.user_id !== currentUserId);
  const isGroup = conversation.is_group;
  const name = isGroup ? (conversation.name ?? 'Group') : other?.user?.full_name ?? 'Unknown';
  const avatar = isGroup ? { avatar_url: conversation.avatar_url } : other?.user ?? { avatar_url: null };
  const time = conversation.last_message ? new Date(conversation.last_message.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
  const lastMsg = conversation.last_message?.content ?? 'Start conversation';
  const lastMsgSender = conversation.last_message?.sender_id;
  const isOwnLastMsg = lastMsgSender === currentUserId;
  const unread = conversation.unread_count > 0;

  return (
    <button
      onClick={() => onSelect(conversation.id)}
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 12px',
        background: active ? '#e8eaf6' : 'transparent',
        border: 'none',
        cursor: 'pointer',
        transition: 'background 0.15s',
        borderBottom: '1px solid #f0f2f5',
      }}
      onMouseEnter={(e) => {
        if (!active) (e.currentTarget as HTMLElement).style.background = '#f0f2f5';
      }}
      onMouseLeave={(e) => {
        if (!active) (e.currentTarget as HTMLElement).style.background = 'transparent';
      }}
    >
      <UserAvatar user={avatar as { id: string; full_name?: string | null; avatar_url?: string | null }} size={44} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 2 }}>
          <div style={{ fontWeight: 600, fontSize: 15, color: '#111b21', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {name}
          </div>
          {time && <span style={{ fontSize: 12, color: unread ? '#075e54' : '#86919a', whiteSpace: 'nowrap' }}>{time}</span>}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div
            style={{
              color: '#667781',
              fontSize: 13,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '75%',
            }}
          >
            {isOwnLastMsg ? 'You: ' : ''}{lastMsg}
          </div>
          {unread && (
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#25d366', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 700 }}>
              {conversation.unread_count > 9 ? '9+' : conversation.unread_count}
            </div>
          )}
        </div>
      </div>
    </button>
  );
}
