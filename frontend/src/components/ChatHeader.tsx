import { type Conversation } from '../api';
import { Link } from 'react-router-dom';
import { UserAvatar } from './UserAvatar';

type ChatHeaderProps = {
  conversation: Conversation | null;
  currentUserId: string;
  onBack?: () => void;
};

export function ChatHeader({ conversation, currentUserId, onBack }: ChatHeaderProps) {
  if (!conversation) return null;

  const isGroup = conversation.is_group;
  const other = conversation.participants.find((p) => p.user_id !== currentUserId);
  const name = isGroup ? (conversation.name ?? 'Group chat') : other?.user?.full_name ?? 'Unknown';
  const avatar = isGroup ? { avatar_url: conversation.avatar_url } : other?.user ?? { avatar_url: null };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', borderBottom: '1px solid #f0f2f5', background: '#ffffff', position: 'sticky', top: 0, zIndex: 10 }}>
      {onBack && (
        <button
          onClick={onBack}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, borderRadius: '50%', color: '#667781', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
      )}
      <UserAvatar user={avatar as { id: string; full_name?: string | null; avatar_url?: string | null }} size={40} />
      <div style={{ minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: 16, color: '#111b21', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {name}
        </div>
        <div style={{ fontSize: 12.5, color: '#667781' }}>
          {conversation.participants.length} participants &bull; {isGroup ? 'Group' : 'Online'}
        </div>
      </div>
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 8, alignItems: 'center' }}>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, borderRadius: '50%', color: '#667781' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0 9-9" />
            <path d="M18 3v6m0 0v6m0-6h6m-6 0H3" />
          </svg>
        </button>
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, borderRadius: '50%', color: '#667781' }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="1" />
            <path d="M12 1a6 6 0 0 1 6 6 6 6 0 0 1-6 6 6 6 0 0 1-6-6 6 6 0 0 1 6-6z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
