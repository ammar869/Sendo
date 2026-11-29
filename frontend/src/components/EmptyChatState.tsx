import { Link } from 'react-router-dom';

export function EmptyChatState() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 1, padding: '2rem', color: '#667781', textAlign: 'center' }}>
      <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#cbd5e1', marginBottom: 16 }}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
      <h2 style={{ margin: 0 0 8px 0, color: '#111b21', fontSize: 20, fontWeight: 600 }}>Select a conversation</h2>
      <p style={{ margin: 0 0 16px 0, fontSize: 14 }}>Start a new chat or pick an existing one to begin messaging.</p>
      <Link to="/users" style={{ color: '#075e54', textDecoration: 'none', fontWeight: 500, fontSize: 14 }}>
        Browse users →
      </Link>
    </div>
  );
}
