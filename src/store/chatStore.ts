import { create } from 'zustand';

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  richCard?: {
    type: 'doctor' | 'service' | 'slots' | 'summary';
    data: unknown;
  };
}

interface ChatStoreState {
  isOpen: boolean;
  isFullscreen: boolean;
  messages: ChatMessage[];
  sessionId: string | null;
  isTyping: boolean;
  isHandedToHuman: boolean;
  unreadCount: number;
  openChat: () => void;
  closeChat: () => void;
  toggleChat: () => void;
  toggleFullscreen: () => void;
  setSessionId: (id: string) => void;
  addMessage: (msg: ChatMessage) => void;
  setMessages: (msgs: ChatMessage[]) => void;
  setTyping: (typing: boolean) => void;
  setHandedToHuman: (handed: boolean) => void;
  incrementUnread: () => void;
  clearUnread: () => void;
  clearChat: () => void;
}

export const useChatStore = create<ChatStoreState>((set) => ({
  isOpen: false,
  isFullscreen: false,
  messages: [],
  sessionId: null,
  isTyping: false,
  isHandedToHuman: false,
  unreadCount: 0,
  openChat: () => set({ isOpen: true, unreadCount: 0 }),
  closeChat: () => set({ isOpen: false }),
  toggleChat: () => set((state) => ({ isOpen: !state.isOpen, unreadCount: 0 })),
  toggleFullscreen: () => set((state) => ({ isFullscreen: !state.isFullscreen })),
  setSessionId: (id) => set({ sessionId: id }),
  addMessage: (msg) => set((state) => ({ 
    messages: [...state.messages, msg],
    unreadCount: !state.isOpen && msg.role !== 'user' ? state.unreadCount + 1 : state.unreadCount
  })),
  setMessages: (msgs) => set({ messages: msgs }),
  setTyping: (typing) => set({ isTyping: typing }),
  setHandedToHuman: (handed) => set({ isHandedToHuman: handed }),
  incrementUnread: () => set((state) => ({ unreadCount: state.unreadCount + 1 })),
  clearUnread: () => set({ unreadCount: 0 }),
  clearChat: () => set({ messages: [], isTyping: false, isHandedToHuman: false, unreadCount: 0 }),
}));
