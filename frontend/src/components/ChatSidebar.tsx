import { useState } from 'react';
import { Link } from 'react-router-dom';
import { type Conversation, type User } from '../api';
import { UserAvatar } from './UserAvatar';
import { SearchBar } from './SearchBar';
import { ConversationList } from './ConversationList';

type ChatSidebarProps = {
  user: User | null;
  conversations: Conversation[];
  currentUserId: string;
  activeId: string | null;
  onSelect: (id: string) => void;
  onNewChat: () => void;
};

export function ChatSidebar({ user, conversations, currentUserId, activeId, onSelect, onNewChat }: ChatSidebarProps) {
  const [search, setSearch] = useState('');

  const filtered = conversations.filter((c) => {
    if (!search) return true;
    const term = search.toLowerCase();
    const other = c.participants.find((p) => p.user_id !== currentUserId);
    const name = c.is_group ? (c.name ?? '') : other?.user?.full_name ?? '';
    return name.toLowerCase().includes(term);
  });

  return (
    <aside
      style={{
        width: 'min(380px, 100%)',
        height: '100vh',
        background: '#f0f2f5',
        borderRight: '1px solid #f0f2f5',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div style={{ padding: '16px', borderBottom: '1px solid #f0f2f5', background: '#ffffff', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 30, height: 30, borderRadius: 6, background: '#075e54', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 16 }}>
          S
        </div>
        <span style={{ fontWeight: 700, fontSize: 18, color: '#111b21', letterSpacing: -0.5 }}>Sendo</span>
      </div>

      <div style={{ padding: '12px', borderBottom: '1px solid #f0f2f5', background: '#ffffff' }}>
        <button
          onClick={onNewChat}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '8px 12px',
            background: 'transparent',
            border: 'none',
            color: '#111b21',
            fontSize: 14,
            fontWeight: 500,
            cursor: 'pointer',
            borderRadius: 8,
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: '#075e54' }}>
            <path d="M12 5v14M5 12h14" />
          </svg>
          New chat
        </button>
      </div>

      <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" />

      <ConversationList conversations={filtered} currentUserId={currentUserId} activeId={activeId} onSelect={onSelect} />

      <div style={{ padding: '12px', borderTop: '1px solid #f0f2f5', background: '#ffffff', marginTop: 'auto' }}>
        <UserAvatar user={user ?? { id: '', full_name: null, avatar_url: null }} size={40} />
        <div style={{ marginTop: 8, fontSize: 13, color: '#667781', textAlign: 'center' }}>{user?.full_name ?? 'You'}</div>
      </div>
    </aside>
  );
}
