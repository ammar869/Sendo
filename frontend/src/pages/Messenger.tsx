import { useCallback, useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api, type Conversation, type Message, type User } from '../api';
import { ChatLayout, useChatLayout } from '../components/ChatLayout';
import { ChatSidebar } from '../components/ChatSidebar';
import { ConversationList } from '../components/ConversationList';
import { ChatHeader } from '../components/ChatHeader';
import { MessageList } from '../components/MessageList';
import { MessageInput } from '../components/MessageInput';
import { EmptyChatState } from '../components/EmptyChatState';
import { UserAvatar } from '../components/UserAvatar';

const POLL_INTERVAL = 4000;

export function Messenger() {
  const { user, logout, isAuthenticated, isLoading } = useAuth();
  const { mobileView, setMobileView, isMobile } = useChatLayout();

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const currentUserId = user?.id ?? '';
  const activeConv = conversations.find((c) => c.id === activeId);
  const activeMessages = messages.filter((m) => m.conversation_id === activeId);

  const loadConversations = useCallback(async () => {
    try {
      const data = await api.getConversations();
      setConversations(data);
      if (data.length > 0 && !activeId) {
        setActiveId(data[0].id);
      }
    } catch (err: any) {
      setError(err.message ?? 'Failed to load conversations');
    }
  }, [activeId]);

  const loadMessages = useCallback(async (conversationId: string) => {
    setLoading(true);
    try {
      const data = await api.getMessages(conversationId);
      setMessages((prev) => {
        const existing = prev.filter((m) => m.conversation_id !== conversationId);
        return [...existing, ...data];
      });
      if (isMobile) setMobileView('chat');
    } catch (err: any) {
      setError(err.message ?? 'Failed to load messages');
    } finally {
      setLoading(false);
    }
  }, [isMobile, setMobileView]);

  const sendMessage = useCallback(
    async (content: string) => {
      if (!activeId) return;
      setSending(true);
      try {
        const msg = await api.sendMessage(activeId, content);
        setMessages((prev) => [...prev, msg]);
        setConversations((prev) =>
          prev.map((c) =>
            c.id === activeId
              ? { ...c, updated_at: msg.created_at, last_message: msg, unread_count: 0 }
              : c
          )
        );
      } catch (err: any) {
        setError(err.message ?? 'Failed to send message');
      } finally {
        setSending(false);
      }
    },
    [activeId]
  );

  // Load conversations on mount
  useEffect(() => {
    if (!isAuthenticated) return;
    loadConversations();
  }, [isAuthenticated, loadConversations]);

  // Poll for new conversations/messages
  useEffect(() => {
    if (!isAuthenticated) return;
    const iv = setInterval(() => {
      loadConversations();
      if (activeId) loadMessages(activeId);
    }, POLL_INTERVAL);
    return () => clearInterval(iv);
  }, [isAuthenticated, activeId, loadConversations, loadMessages]);

  if (isLoading) return null;
  if (!isAuthenticated) return null;

  const otherParticipant = activeConv
    ? activeConv.participants.find((p) => p.user_id !== currentUserId)?.user
    : null;

  return (
    <div style={{ height: '100vh', background: isMobile ? '#f0f2f5' : '#e5ddd5', display: 'flex', flexDirection: 'column' }}>
      {!isMobile ? (
        <>
          <div style={{ height: 52, background: '#075e54', display: 'flex', alignItems: 'center', padding: '0 16px', color: '#fff', fontSize: 18, fontWeight: 600, letterSpacing: -0.5 }}>
            <div style={{ width: 30, height: 30, borderRadius: 6, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#075e54', fontWeight: 700, marginRight: 10 }}>
              S
            </div>
            Sendo
          </div>
          <div style={{ flex: 1, display: 'flex', height: 'calc(100vh - 52px)', overflow: 'hidden' }}>
            <ChatSidebar
              user={user ?? { id: '', full_name: null, avatar_url: null }}
              conversations={conversations}
              currentUserId={currentUserId}
              activeId={activeId}
              onSelect={setActiveId}
              onNewChat={() => {}}
            />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, background: '#e5ddd5' }}>
              {activeConv ? (
                <>
                  <ChatHeader conversation={activeConv} currentUserId={currentUserId} />
                  {activeMessages.length === 0 && !loading ? (
                    <EmptyChatState />
                  ) : (
                    <>
                      <MessageList messages={activeMessages} currentUserId={currentUserId} />
                      <MessageInput onSend={sendMessage} disabled={sending || !activeId} />
                    </>
                  )}
                </>
              ) : (
                <EmptyChatState />
              )}
            </div>
          </div>
        </>
      ) : (
        mobileView === 'conversations' ? (
          <>
            <div style={{ height: 52, background: '#fff', borderBottom: '1px solid #f0f2f5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#111b21', fontSize: 18, fontWeight: 600, letterSpacing: -0.5 }}>
              <div style={{ width: 30, height: 30, borderRadius: 6, background: '#075e54', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, marginRight: 10 }}>
                S
              </div>
              Sendo
            </div>
            <div style={{ flex: 1, overflowY: 'auto', background: '#f0f2f5' }}>
              <div style={{ padding: '16px', borderBottom: '1px solid #f0f2f5', background: '#ffffff' }}>
                <button
                  onClick={() => {}}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 12px',
                    background: '#f0f2f5',
                    border: 'none',
                    color: '#111b21',
                    fontSize: 15,
                    fontWeight: 600,
                    cursor: 'pointer',
                    borderRadius: 10,
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, color: '#075e54' }}>
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                  New chat
                </button>
              </div>
              <ConversationList
                conversations={conversations}
                currentUserId={currentUserId}
                activeId={activeId}
                onSelect={(id) => {
                  setActiveId(id);
                  setMobileView('chat');
                  if (!messages.some((m) => m.conversation_id === id)) {
                    loadMessages(id);
                  }
                }}
              />
              <div style={{ padding: '12px', borderTop: '1px solid #f0f2f5', background: '#ffffff' }}>
                <UserAvatar user={user ?? { id: '', full_name: null, avatar_url: null }} size={40} />
                <div style={{ marginTop: 8, fontSize: 13, color: '#667781', textAlign: 'center' }}>{user?.full_name ?? 'You'}</div>
                <button
                  onClick={logout}
                  style={{
                    marginTop: 10,
                    width: '100%',
                    padding: '8px',
                    background: '#fdecea',
                    border: 'none',
                    borderRadius: 8,
                    color: '#c53030',
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: 'pointer',
                  }}
                >
                  Log out
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <div style={{ height: 52, background: '#fff', borderBottom: '1px solid #f0f2f5', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px' }}>
              <button
                onClick={() => setMobileView('conversations')}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, borderRadius: '50%', color: '#667781', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 16, color: '#111b21', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {otherParticipant?.full_name ?? activeConv?.name ?? 'Conversation'}
                </div>
                <div style={{ fontSize: 12.5, color: '#667781' }}>{activeConv?.is_group ? 'Group' : 'Online'}</div>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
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
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 12px 80px 12px', background: '#e5ddd5', display: 'flex', flexDirection: 'column' }}>
              {activeMessages.length === 0 && !loading ? (
                <EmptyChatState />
              ) : (
                <MessageList messages={activeMessages} currentUserId={currentUserId} />
              )}
            </div>
            <MessageInput onSend={sendMessage} disabled={sending || !activeId} />
          </>
        )
      )}
      {error && (
        <div
          style={{
            position: 'fixed',
            top: '16px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#fdecea',
            border: '1px solid #fcc2c2',
            color: '#c53030',
            padding: '10px 16px',
            borderRadius: 8,
            fontSize: 13,
            zIndex: 100,
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          }}
        >
          {error}
        </div>
      )}
    </div>
  );
}
