import { type Conversation } from '../api';
import { ConversationItem } from './ConversationItem';

type ConversationListProps = {
  conversations: Conversation[];
  currentUserId: string;
  activeId: string | null;
  onSelect: (id: string) => void;
};

export function ConversationList({ conversations, currentUserId, activeId, onSelect }: ConversationListProps) {
  if (conversations.length === 0) {
    return (
      <div style={{ padding: '20px 12px', color: '#667781', fontSize: 14, textAlign: 'center' }}>
        No conversations yet. Start a new chat to begin messaging.
      </div>
    );
  }
  return (
    <div style={{ flex: 1, overflowY: 'auto' }}>
      {conversations.map((c) => (
        <ConversationItem
          key={c.id}
          conversation={c}
          currentUserId={currentUserId}
          active={activeId === c.id}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
