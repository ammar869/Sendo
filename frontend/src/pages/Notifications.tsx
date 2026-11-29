import { useEffect, useState } from 'react';
import { api, type Notification } from '../api';

export function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.getNotifications()
      .then(setNotifications)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const markRead = async (id: string) => {
    try {
      await api.markNotificationRead(id);
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
    } catch (err: any) {
      setError(err.message ?? 'Failed to mark read');
    }
  };

  if (loading) return <div style={{ padding: '2rem', color: '#64748b' }}>Loading notifications...</div>;
  if (error) return <div style={{ padding: '2rem', color: '#dc2626' }}>Error: {error}</div>;

  return (
    <div style={{ padding: '2rem 1.5rem', maxWidth: 1024, margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.75rem', color: '#0f172a', marginBottom: '1rem' }}>Notifications</h1>
      {notifications.length === 0 && <p style={{ color: '#64748b' }}>No notifications.</p>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {notifications.map((n) => (
          <div
            key={n.id}
            style={{
              padding: '1rem 1.25rem',
              border: '1px solid #e2e8f0',
              borderRadius: 8,
              background: n.read ? '#f8fafc' : '#fff',
              borderLeft: n.read ? '1px solid #e2e8f0' : '4px solid #38bdf8',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onClick={() => markRead(n.id)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', gap: '1rem' }}>
              <div>
                <div style={{ fontWeight: 600, color: '#0f172a', fontSize: '1rem' }}>{n.title}</div>
                <div style={{ color: '#475569', fontSize: '0.9rem', marginTop: '0.2rem' }}>{n.body}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
                <span style={{ fontSize: '0.75rem', color: n.type ? '#38bdf8' : '#94a3b8' }}>{n.type}</span>
                <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{n.read ? 'Read' : 'Unread'}</span>
              </div>
            </div>
            <div style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: '#64748b' }}>
              {new Date(n.created_at).toLocaleString()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
