import { Link, useLocation, useNavigate } from 'react-router-dom';

export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/users', label: 'Users' },
    { to: '/auth', label: 'Auth' },
    { to: '/messages', label: 'Messages' },
    { to: '/notifications', label: 'Notifications' },
    { to: '/devices', label: 'Devices' },
  ];

  const active = (to: string) => location.pathname === to;

  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: '#0f172a', padding: '0.75rem 1.5rem', boxShadow: '0 2px 4px -1px rgba(0,0,0,0.1)' }}>
      <div style={{ maxWidth: 1024, margin: '0 auto', display: 'flex', alignItems: 'center', gap: '2rem' }}>
        <Link to="/" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#38bdf8', textDecoration: 'none' }}>
          Sendo
        </Link>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => navigate(l.to)}
              style={{
                color: active(l.to) ? '#38bdf8' : '#cbd5e1',
                textDecoration: 'none',
                fontSize: '0.95rem',
                fontWeight: 500,
                padding: '0.4rem 0.75rem',
                borderRadius: '6px',
                background: active(l.to) ? 'rgba(56,189,248,0.15)' : 'transparent',
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
