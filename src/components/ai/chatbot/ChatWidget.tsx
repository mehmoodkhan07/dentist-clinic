'use client';

import { useState, useEffect } from 'react';
import { MessageSquare, X, Stethoscope } from 'lucide-react';
import { useChatStore } from '@/store/chatStore';
import ChatWindow from './ChatWindow';

export default function ChatWidget() {
  const { isOpen, unreadCount, toggleChat, setSessionId, sessionId } = useChatStore();
  const [showTooltip, setShowTooltip] = useState(false);

  // Initialize Session ID & Delayed Introductory Tooltip
  useEffect(() => {
    if (typeof window !== 'undefined') {
      let storedId = localStorage.getItem('marsh_clinic_chat_session');
      if (!storedId) {
        storedId = 'session_' + Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
        localStorage.setItem('marsh_clinic_chat_session', storedId);
      }
      setSessionId(storedId);

      // Tooltip delay entrance (8 seconds on first visit)
      const hasVisited = sessionStorage.getItem('marsh_chat_visited');
      if (!hasVisited) {
        const timer = setTimeout(() => {
          setShowTooltip(true);
          sessionStorage.setItem('marsh_chat_visited', 'true');
        }, 8000);
        return () => clearTimeout(timer);
      }
    }
  }, [setSessionId]);

  const handleOpenClick = () => {
    setShowTooltip(false);
    toggleChat();
  };

  return (
    <>
      {/* Floating Chat Bubble Toggle Button */}
      {!isOpen && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[9999] flex flex-col items-end gap-3 select-none">
          
          {/* Delayed Introductory Floating Tooltip */}
          {showTooltip && (
            <div className="bg-white border border-card-border p-4 rounded-2xl shadow-xl max-w-[260px] relative animate-bounce text-left flex flex-col gap-2.5">
              <button
                onClick={() => setShowTooltip(false)}
                className="absolute top-2.5 right-2.5 text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
              >
                <X size={12} />
              </button>
              <p className="font-sans text-xs font-semibold text-text-primary leading-relaxed pr-3">
                👋 Hi! I&apos;m Aria, your dental assistant. How can I help you today?
              </p>
              <button
                onClick={handleOpenClick}
                className="bg-primary hover:bg-primary/95 text-white font-sans font-bold text-[9px] uppercase tracking-wider py-1.5 px-4 rounded-full transition-all cursor-pointer self-start shadow-sm"
              >
                Chat Now
              </button>
              
              {/* Tooltip caret anchor */}
              <div className="absolute -bottom-1.5 right-6 w-3.5 h-3.5 bg-white border-r border-b border-card-border rotate-45" />
            </div>
          )}

          {/* Core circular Bubble trigger */}
          <button
            onClick={handleOpenClick}
            className="w-14 h-14 rounded-full bg-primary hover:bg-primary/95 text-white flex items-center justify-center cursor-pointer transition-all shadow-xl hover:scale-105 duration-200 relative"
            aria-label="Toggle AI Assistance Chatbot"
          >
            <Stethoscope size={22} className="animate-pulse" />
            
            {/* Unread Count Badge overlay */}
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-danger text-white text-[9px] font-sans font-bold w-5.5 h-5.5 rounded-full flex items-center justify-center shadow-md animate-ping-once border border-white">
                {unreadCount}
              </span>
            )}
          </button>

        </div>
      )}

      {/* Floating Chat Log Window Overlay */}
      {isOpen && <ChatWindow />}
    </>
  );
}
