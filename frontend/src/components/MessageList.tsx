import { useEffect, useRef, useState } from 'react';
import { type Message } from '../api';
import { MessageBubble } from './MessageBubble';

type MessageListProps = {
  messages: Message[];
  currentUserId: string;
};

export function MessageList({ messages, currentUserId }: MessageListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const [scrollAnchor, setScrollAnchor] = useState<number>(0);

  useEffect(() => {
    if (listRef.current) {
      if (scrollAnchor === 0) {
        listRef.current.scrollTop = listRef.current.scrollHeight;
      } else {
        listRef.current.scrollTop = scrollAnchor;
      }
    }
  }, [messages.length, scrollAnchor]);

  const handleScroll = () => {
    if (listRef.current) {
      const nearBottom = listRef.current.scrollTop + listRef.current.clientHeight >= listRef.current.scrollHeight - 50;
      setScrollAnchor(nearBottom ? 0 : listRef.current.scrollTop);
    }
  };

  return (
    <div
      ref={listRef}
      style={{
        flex: 1,
        overflowY: 'auto',
        padding: '16px 12px 80px 12px',
        background: '#e5ddd5',
        backgroundImage:
          "url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22100%25%22 height=%22100%25%22><defs><pattern id=%22smallGrid%22 width=%2210%22 height=%2210%22 patternUnits=%22userSpaceOnUse%22><path stroke=%22%23d1cbbc%22 d=%22M 10 0 L 0 10 0 11 11 11%22 /></pattern><pattern id=%22grid%22 width=%22100%22 height=%22100%22 patternUnits=%22userSpaceOnUse%22><rect width=%22100%22 height=%22100%22 fill=%22url(%23smallGrid)%22 /><path stroke=%22%23b3ad9e%22 d=%22M 100 0 L 0 100 0 101 101 101%22 /></pattern></defs><rect width=%22100%22 height=%22100%22 fill=%22url(%23grid)%22 /></svg>')",
        backgroundSize: '20px 20px',
        scrollBehavior: 'smooth',
      }}
      onScroll={handleScroll}
    >
      {messages.map((m) => (
        <MessageBubble key={m.id} message={m} currentUserId={currentUserId} />
      ))}
    </div>
  );
}
