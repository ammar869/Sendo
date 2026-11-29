import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';

type Mode = 'login' | 'signup';

export function Auth() {
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  [email, password, fullName];
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      if (mode === 'login') {
        await api.login({ email, password });
        setSuccess('Login successful! Check console/Network tab for the session.');
      } else {
        await api.signup({ email, password, full_name: fullName || undefined });
        setSuccess('Account created! You can now log in.');
      }
    } catch (err: any) {
      setError(err.message ?? 'Request failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem 1.5rem', maxWidth: 440, margin: '2rem auto' }}>
      <div style={{ background: '#fff', borderRadius: 12, border: '1px solid #e2e8f0', padding: '2rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
        <h1 style={{ marginTop: 0, color: '#0f172a', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
          {mode === 'login' ? 'Log in' : 'Create account'}
        </h1>
        <p style={{ color: '#64748b', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
          {mode === 'login' ? 'Welcome back to Sendo' : 'Join Sendo today'}
        </p>

        {error && (
          <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.75rem', borderRadius: 6, marginBottom: '1rem', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}
        {success && (
          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#16a34a', padding: '0.75rem', borderRadius: 6, marginBottom: '1rem', fontSize: '0.9rem' }}>
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155' }}>Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: '0.6rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: 6, fontSize: '0.95rem', outline: 'none' }}
          />

          <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155' }}>Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: '0.6rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: 6, fontSize: '0.95rem', outline: 'none' }}
          />

          {mode === 'signup' && (
            <>
              <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 500, color: '#334155' }}>Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                style={{ padding: '0.6rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: 6, fontSize: '0.95rem', outline: 'none' }}
              />
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '0.7rem',
              background: '#0f172a',
              color: '#fff',
              border: 'none',
              borderRadius: 6,
              fontWeight: 600,
              fontSize: '0.95rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.6 : 1,
            }}
          >
            {loading ? 'Processing...' : mode === 'login' ? 'Log in' : 'Create account'}
          </button>
        </form>

        <p style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: '#475569' }}>
          Don't have an account?{' '}
          <button
            type="button"
            onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
            style={{ background: 'none', border: 'none', color: '#38bdf8', cursor: 'pointer', fontWeight: 600, padding: 0 }}
          >
            {mode === 'login' ? 'Sign up' : 'Log in'}
          </button>
        </p>
        <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.75rem' }}>
          <Link to="/" style={{ color: '#38bdf8', textDecoration: 'none' }}>← Back to home</Link>
        </p>
      </div>
    </div>
  );
}
