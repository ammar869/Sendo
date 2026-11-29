export function SearchBar({ placeholder = 'Search', value, onChange }: { placeholder?: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
  return (
    <div style={{ padding: '8px 12px', borderBottom: '1px solid #f0f2f5', background: '#ffffff' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          background: '#f0f2f5',
          borderRadius: 22,
          padding: '6px 12px',
          fontSize: 14,
          color: '#111b21',
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8, color: '#667781', flexShrink: 0 }}>
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21 -4.3-4.3" />
        </svg>
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#111b21', fontSize: 14, padding: '4px 0' }}
        />
      </div>
    </div>
  );
}
