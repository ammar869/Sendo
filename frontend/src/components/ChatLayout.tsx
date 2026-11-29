import { createContext, useContext, useState, type ReactNode } from 'react';

type ChatLayoutContextType = {
  mobileView: 'conversations' | 'chat';
  setMobileView: (v: 'conversations' | 'chat') => void;
  isMobile: boolean;
};

const ChatLayoutContext = createContext<ChatLayoutContextType | null>(null);

export function ChatLayoutProvider({ children }: { children: ReactNode }) {
  const [mobileView, setMobileView] = useState<'conversations' | 'chat'>('conversations');
  const [isMobile, setIsMobile] = useState(false);

  useState(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <ChatLayoutContext.Provider value={{ mobileView, setMobileView, isMobile }}>
      {children}
    </ChatLayoutContext.Provider>
  );
}

export function useChatLayout() {
  const ctx = useContext(ChatLayoutContext);
  if (!ctx) throw new Error('useChatLayout must be used within ChatLayoutProvider');
  return ctx;
}

export function ChatLayout({ children }: { children: ReactNode }) {
  return <ChatLayoutProvider>{children}</ChatLayoutProvider>;
}
