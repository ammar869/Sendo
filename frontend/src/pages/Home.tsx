import { Link } from 'react-router-dom';

export function Home() {
  return (
    <div style={{ padding: '2rem 1.5rem', maxWidth: 1024, margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', color: '#0f172a', marginBottom: '1rem' }}>Sendo Backend</h1>
      <p style={{ color: '#475569', marginBottom: '2rem', lineHeight: 1.6 }}>
        The backend API is running at <code style={{ background: '#f1f5f9', padding: '0.2rem 0.4rem', borderRadius: 4 }}>http://localhost:3000</code>.
        Use the navigation above to explore each module.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
        {[
          { to: '/users', label: 'Users', desc: 'Browse registered users' },
          { to: '/auth', label: 'Auth', desc: 'Login / signup' },
          { to: '/messages', label: 'Messages', desc: 'Conversations & messages' },
          { to: '/notifications', label: 'Notifications', desc: 'User notifications' },
          { to: '/devices', label: 'Devices', desc: 'Registered devices' },
        ].map((m) => (
          <div
            key={m.to}
            style={{
              border: '1px solid #e2e8f0',
              borderRadius: 10,
              padding: '1.25rem',
              background: '#ffffff',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#38bdf8'; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#e2e8f0'; }}
          >
            <Link to={m.to} style={{ textDecoration: 'none', color: '#0f172a', display: 'block' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.25rem' }}>{m.label}</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{m.desc}</div>
            </Link>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '3rem', border: '1px solid #e2e8f0', borderRadius: 10, padding: '1.5rem', background: '#f8fafc' }}>
        <h3 style={{ marginTop: 0, color: '#0f172a' }}>Quick Test</h3>
        <p style={{ color: '#475569' }}>
          Visit the <a href="http://localhost:3000/api-docs" target="_blank" rel="noopener noreferrer" style={{ color: '#38bdf8', textDecoration: 'underline', fontWeight: 500 }}>Swagger API docs</a> to test all endpoints directly in the browser.
        </p>
      </div>
    </div>
  );
}
