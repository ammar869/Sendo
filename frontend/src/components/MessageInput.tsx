import { useState } from 'react';

type MessageInputProps = {
  onSend: (content: string) => void;
  disabled?: boolean;
};

export function MessageInput({ onSend, disabled }: MessageInputProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim() || disabled) return;
    onSend(value);
    setValue('');
  };

  return (
    <div
      style={{
        padding: '8px 12px',
        background: '#f0f2f5',
        borderTop: '1px solid #f0f2f5',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}
    >
      <button
        type="button"
        disabled={disabled}
        style={{
          width: 44,
          height: 44,
          borderRadius: '50%',
          background: disabled ? '#cbd5e1' : '#075e54',
          color: '#fff',
          border: 'none',
          cursor: disabled ? 'not-allowed' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
        onClick={() => handleSubmit(new Event('submit') as unknown as React.FormEvent)}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      </button>
      <form onSubmit={handleSubmit} style={{ flex: 1, minWidth: 0 }}>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type a message"
          disabled={disabled}
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: 22,
            border: 'none',
            outline: 'none',
            fontSize: 14,
            color: '#111b21',
            background: '#fff',
            boxShadow: 'inset 0 0 0 1px #cbd5e1',
          }}
        />
      </form>
    </div>
  );
}
