import { useEffect, useState } from 'react';
import { api, type User } from '../api';

export function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api.getUsers()
      .then(setUsers)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ padding: '2rem', color: '#64748b' }}>Loading users...</div>;
  if (error) return <div style={{ padding: '2rem', color: '#dc2626' }}>Error: {error}</div>;

  return (
    <div style={{ padding: '2rem 1.5rem', maxWidth: 1024, margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.75rem', color: '#0f172a', marginBottom: '1rem' }}>Users</h1>
      {users.length === 0 && <p style={{ color: '#64748b' }}>No users found.</p>}
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: 8, overflow: 'hidden', border: '1px solid #e2e8f0' }}>
        <thead>
          <tr style={{ background: '#f8fafc', textAlign: 'left' }}>
            <th style={{ padding: '0.75rem 1rem', fontWeight: 600, color: '#475569', borderBottom: '1px solid #e2e8f0' }}>ID</th>
            <th style={{ padding: '0.75rem 1rem', fontWeight: 600, color: '#475569', borderBottom: '1px solid #e2e8f0' }}>Email</th>
            <th style={{ padding: '0.75rem 1rem', fontWeight: 600, color: '#475569', borderBottom: '1px solid #e2e8f0' }}>Full Name</th>
            <th style={{ padding: '0.75rem 1rem', fontWeight: 600, color: '#475569', borderBottom: '1px solid #e2e8f0' }}>Created</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
              <td style={{ padding: '0.75rem 1rem', fontFamily: 'monospace', fontSize: '0.85rem', color: '#64748b' }}>{u.id}</td>
              <td style={{ padding: '0.75rem 1rem', color: '#334155' }}>{u.email}</td>
              <td style={{ padding: '0.75rem 1rem', color: '#334155', fontWeight: 500 }}>{u.full_name}</td>
              <td style={{ padding: '0.75rem 1rem', fontSize: '0.85rem', color: '#64748b' }}>{new Date(u.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
