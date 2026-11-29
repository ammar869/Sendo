import { useEffect, useState } from 'react';
import { api, type Conversation, type Message } from '../api';

export function Messages() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConv, setActiveConv] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newContent, setNewContent] = useState('');

  useEffect(() => {
    api.getConversations()
      .then(setConversations)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const openConv = (conv: Conversation) => {
    setActiveConv(conv);
    api.getMessages(conv.id)
      .then(setMessages)
      .catch((e) => setError(e.message));
  };

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim() || !activeConv) return;
    try {
      const msg = await api.sendMessage(activeConv.id, newContent);
      setMessages((prev) => [...prev, msg]);
      setNewContent('');
    } catch (err: any) {
      setError(err.message ?? 'Failed to send');
    }
  };

  if (loading) return <div style={{ padding: '2rem', color: '#64748b' }}>Loading conversations...</div>;
  if (error) return <div style={{ padding: '2rem', color: '#dc2626' }}>Error: {error}</div>;

  return (
    <div style={{ padding: '1.5rem', maxWidth: 1024, margin: '0 auto', display: 'flex', gap: '1rem', height: 'calc(100vh - 120px)' }}>
      <aside style={{ width: 340, borderRight: '1px solid #e2e8f0', background: '#fff', borderRadius: 8, overflow: 'hidden', border: '1px solid #e2e8f0' }}>
        <h2 style={{ margin: 0, padding: '1rem', fontSize: '1.1rem', color: '#0f172a', borderBottom: '1px solid #e2e8f0' }}>Conversations</h2>
        {conversations.length === 0 ? (
          <p style={{ padding: '1rem', color: '#64748b', fontSize: '0.9rem' }}>No conversations.</p>
        ) : (
          <div style={{ padding: '0.5rem' }}>
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => openConv(c)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '0.75rem 1rem',
                  background: activeConv?.id === c.id ? '#dbeafe' : 'transparent',
                  border: 'none',
                  borderBottom: '1px solid #f1f5f9',
                  color: '#0f172a',
                  fontSize: '0.9rem',
                  cursor: 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontWeight: 500, fontSize: '0.85rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  Conversation {c.id.slice(0, 8)}...
                </span>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{c.participant_ids.length} participants</span>
              </button>
            ))}
          </div>
        )}
      </aside>

      <main style={{ flex: 1, background: '#f8fafc', borderRadius: 8, border: '1px solid #e2e8f0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {!activeConv ? (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
            <p style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>Select a conversation to view messages</p>
          </div>
        ) : (
          <>
            <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid #e2e8f0', background: '#fff' }}>
              <h2 style={{ margin: 0, fontSize: '1.1rem', color: '#0f172a' }}>Conversation {activeConv.id.slice(0, 8)}...</h2>
              <p style={{ margin: '0.25rem 0 0', fontSize: '0.85rem', color: '#64748b' }}>{activeConv.participant_ids.length} participants</p>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column-reverse' }}>
              {messages.length === 0 ? (
                <p style={{ color: '#94a3b8', fontSize: '0.9rem', alignSelf: 'center' }}>No messages yet.</p>
              ) : (
                messages.slice().reverse().map((m) => (
                  <div key={m.id} style={{ marginBottom: '0.75rem', padding: '0.6rem 0.9rem', borderRadius: 8, background: '#e2e8f0', maxWidth: '70%', alignSelf: 'flex-start', fontSize: '0.9rem', color: '#0f172a' }}>
                    <div style={{ fontSize: '0.7rem', color: '#64748b', marginBottom: '0.2rem' }}>{m.sender_id.slice(0, 6)}…</div>
                    {m.content}
                  </div>
                ))
              )}
            </div>
            <form onSubmit={send} style={{ padding: '0.75rem 1rem', background: '#fff', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Type a message…"
                style={{ flex: 1, padding: '0.55rem 0.8rem', border: '1px solid #cbd5e1', borderRadius: 6, fontSize: '0.9rem', outline: 'none' }}
              />
              <button
                type="submit"
                disabled={!newContent.trim()}
                style={{ padding: '0.55rem 1rem', background: '#0f172a', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 500, cursor: !newContent.trim() ? 'not-allowed' : 'pointer' }}
              >
                Send
              </button>
            </form>
          </>
        )}
      </main>
    </div>
  );
}
