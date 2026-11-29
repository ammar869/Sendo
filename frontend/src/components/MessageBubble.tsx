import { type Message } from '../api';
import { UserAvatar } from './UserAvatar';

type MessageBubbleProps = {
  message: Message;
  currentUserId: string;
};

export function MessageBubble({ message, currentUserId }: MessageBubbleProps) {
  const isOutgoing = message.sender_id === currentUserId;
  const time = new Date(message.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const sender = message.sender;

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: isOutgoing ? 'flex-end' : 'flex-start',
        margin: '4px 0',
        ...(isOutgoing && { marginLeft: '10%', paddingRight: 4 }),
        ...(!isOutgoing && { marginRight: '10%', paddingLeft: 4 }),
      }}
    >
      {!isOutgoing && sender && (
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, marginBottom: 2 }}>
          <UserAvatar user={sender} size={26} />
        </div>
      )}
      <div
        style={{
          maxWidth: '65%',
          padding: '8px 12px',
          borderRadius: isOutgoing ? '12px 12px 4px 12px' : '12px 12px 12px 4px',
          background: isOutgoing ? '#dcf8c6' : '#ffffff',
          color: '#111b21',
          fontSize: 14,
          lineHeight: 1.4,
          boxShadow: isOutgoing ? '0 1px 2px rgba(0,0,0,0.1)' : '0 1px 1px rgba(0,0,0,0.08)',
          border: !isOutgoing ? '1px solid #efe8e8' : 'none',
          position: 'relative',
        }}
      >
        {message.content}
        <div
          style={{
            position: 'absolute',
            bottom: -16,
            right: isOutgoing ? 4 : 'auto',
            left: !isOutgoing ? 4 : 'auto',
            display: 'flex',
            alignItems: 'baseline',
            gap: 2,
            fontSize: 11,
            color: '#86919a',
          }}
        >
          <span>{time}</span>
          {isOutgoing && (
            <span style={{ color: '#4fce63', fontSize: 14 }}>&hellip;</span>
          )}
        </div>
      </div>
    </div>
  );
}
