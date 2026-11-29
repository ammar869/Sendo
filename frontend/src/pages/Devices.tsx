import { useEffect, useState } from 'react';
import { api, type Device } from '../api';

export function Devices() {
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [type, setType] = useState('mobile');
  const [token, setToken] = useState('');

  useEffect(() => {
    api.getDevices()
      .then(setDevices)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const register = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const d = await api.registerDevice({ device_name: name, device_type: type, fcm_token: token || undefined });
      setDevices((prev) => [...prev, d]);
      setName('');
      setToken('');
    } catch (err: any) {
      setError(err.message ?? 'Failed to register device');
    }
  };

  if (loading) return <div style={{ padding: '2rem', color: '#64748b' }}>Loading devices...</div>;
  if (error) return <div style={{ padding: '2rem', color: '#dc2626' }}>Error: {error}</div>;

  return (
    <div style={{ padding: '2rem 1.5rem', maxWidth: 1024, margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.75rem', color: '#0f172a', marginBottom: '1rem' }}>Devices</h1>

      <div style={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, padding: '1.5rem', marginBottom: '2rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'flex-end' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: 150 }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 500, color: '#334155' }}>Device name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. iPhone 14"
            style={{ padding: '0.55rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: 6, fontSize: '0.9rem', outline: 'none' }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: 140 }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 500, color: '#334155' }}>Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            style={{ padding: '0.55rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: 6, fontSize: '0.9rem', outline: 'none' }}
          >
            <option value="mobile">Mobile</option>
            <option value="desktop">Desktop</option>
            <option value="tablet">Tablet</option>
            <option value="web">Web</option>
          </select>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', minWidth: 200 }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 500, color: '#334155' }}>FCM token (optional)</label>
          <input
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="fcm token"
            style={{ padding: '0.55rem 0.75rem', border: '1px solid #cbd5e1', borderRadius: 6, fontSize: '0.9rem', outline: 'none' }}
          />
        </div>
        <button
          onClick={register}
          style={{ padding: '0.55rem 1.25rem', background: '#0f172a', color: '#fff', border: 'none', borderRadius: 6, fontWeight: 500, fontSize: '0.9rem', cursor: 'pointer' }}
        >
          Register
        </button>
      </div>

      {devices.length === 0 && <p style={{ color: '#64748b' }}>No devices registered.</p>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {devices.map((d) => (
          <div
            key={d.id}
            style={{ padding: '1rem 1.25rem', border: '1px solid #e2e8f0', borderRadius: 8, background: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
          >
            <div>
              <div style={{ fontWeight: 600, color: '#0f172a' }}>{d.device_name}</div>
              <div style={{ fontSize: '0.85rem', color: '#475569' }}>{d.device_type}</div>
              <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '0.25rem' }}>{d.fcm_token ? 'FCM: ' + d.fcm_token.slice(0, 12) + '…' : 'No FCM token'}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.25rem' }}>
              <span style={{ fontSize: '0.75rem', color: '#38bdf8' }}>Active</span>
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>{new Date(d.last_active_at || d.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
