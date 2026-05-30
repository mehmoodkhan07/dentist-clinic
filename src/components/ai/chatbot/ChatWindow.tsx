'use client';

import { useState, useEffect, useRef } from 'react';
import { Send, Mic, MicOff, X, Minimize2, Maximize2, AlertCircle, Volume2, VolumeX } from 'lucide-react';
import { useChatStore, ChatMessage as MessageType } from '@/store/chatStore';
import ChatMessage from './ChatMessage';

export default function ChatWindow() {
  const { 
    messages, 
    isTyping, 
    isHandedToHuman, 
    isFullscreen, 
    sessionId, 
    closeChat, 
    toggleFullscreen, 
    addMessage, 
    setTyping, 
    setHandedToHuman 
  } = useChatStore();

  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Initialize Voice Readout setting from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('marsh_clinic_chat_voice_enabled');
      if (stored === 'true') {
        setIsVoiceEnabled(true);
      }
    }
  }, []);

  const toggleVoice = () => {
    const nextVal = !isVoiceEnabled;
    setIsVoiceEnabled(nextVal);
    if (typeof window !== 'undefined') {
      localStorage.setItem('marsh_clinic_chat_voice_enabled', nextVal ? 'true' : 'false');
      if (!nextVal) {
        window.speechSynthesis.cancel();
      }
    }
  };

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      const timer = setTimeout(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [messages, isTyping]);

  // Initialize Web Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.interimResults = false;
        rec.lang = 'en-US';

        rec.onresult = (e: any) => {
          const transcript = e.results[0][0].transcript;
          if (transcript) {
            setInput((prev) => (prev + ' ' + transcript).trim());
          }
          setIsListening(false);
        };

        rec.onerror = () => {
          setIsListening(false);
        };

        rec.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = rec;
      }
    }
  }, []);

  const handleMicClick = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const sendMessage = async (text: string, richActionPayload?: { type: string; data: any }) => {
    if (!text.trim() && !richActionPayload) return;

    // User message
    const userMsg: MessageType = {
      role: 'user',
      content: text,
      timestamp: new Date()
    };
    addMessage(userMsg);
    setInput('');
    setTyping(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          sessionId,
          richAction: richActionPayload
        })
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      
      // Add Aria response
      const assistantMsg: MessageType = {
        role: 'assistant',
        content: data.reply,
        timestamp: new Date(),
        richCard: data.richCard || null
      };

      if (data.wasHandedToHuman) {
        setHandedToHuman(true);
      }

      addMessage(assistantMsg);

      // Trigger automatic TTS if Voice Mode is active
      if (typeof window !== 'undefined' && isVoiceEnabled && data.reply) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(data.reply);
        window.speechSynthesis.speak(utterance);
      }
    } catch (err) {
      addMessage({
        role: 'system',
        content: 'Connection issue. Please retry in a few seconds.',
        timestamp: new Date()
      });
    } finally {
      setTyping(false);
    }
  };

  const handleQuickReply = (reply: string) => {
    sendMessage(reply);
  };

  const handleRichActionSelect = (action: string, payload: any) => {
    if (action === 'select_doctor') {
      sendMessage(`Book an appointment with ${payload.name}`, { type: 'select_doctor', data: payload });
    } else if (action === 'select_service') {
      sendMessage(`Intake session details for ${payload.name}`, { type: 'select_service', data: payload });
    } else if (action === 'select_slot') {
      sendMessage(`I choose the timeslot ${payload.time} on ${payload.date}`, { type: 'select_slot', data: payload });
    } else if (action === 'confirm_booking') {
      sendMessage(`Please confirm and finalize this appointment booking`, { type: 'confirm_booking', data: payload });
    }
  };

  // Standard Initial Quick Replies options
  const defaultQuickReplies = [
    'Book Appointment',
    'View Services',
    'Find a Doctor',
    'Talk to Human',
    'Emergency?'
  ];

  return (
    <div
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-white border border-card-border shadow-2xl flex flex-col transition-all duration-300 ${
        isFullscreen
          ? 'w-[calc(100vw-32px)] h-[80vh] sm:w-[75vw] sm:h-[80vh] md:w-[60vw] md:h-[75vh] rounded-2xl sm:rounded-3xl overflow-hidden'
          : 'w-[calc(100vw-32px)] sm:w-[380px] h-[480px] sm:h-[580px] rounded-2xl sm:rounded-3xl overflow-hidden'
      }`}
    >
      
      {/* Header Deck */}
      <div className="bg-primary text-white p-4 flex items-center justify-between select-none shadow-md shrink-0">
        <div className="flex items-center gap-3">
          {/* Pulsing Avatar */}
          <div className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center border border-white/20 relative">
            <span className="font-serif font-bold text-sm text-white">A</span>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success rounded-full border border-primary animate-pulse" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-sans font-bold text-xs">Aria</span>
            <span className="text-[10px] text-white/70">
              {isHandedToHuman ? 'Connecting with clinical host...' : '24/7 Dental AI Assistant'}
            </span>
          </div>
        </div>

        {/* Windows Size Control Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={toggleVoice}
            className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isVoiceEnabled ? 'bg-white text-primary hover:bg-white/95' : 'bg-white/10 hover:bg-white/20'
            }`}
            title={isVoiceEnabled ? 'Mute Voice Readout' : 'Enable Voice Readout'}
          >
            {isVoiceEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
          </button>
          <button
            onClick={toggleFullscreen}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            title={isFullscreen ? 'Compress Widget' : 'Expand Widget'}
          >
            {isFullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
          </button>
          <button
            onClick={closeChat}
            className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            title="Minimize Chat"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      {/* Human Handoff Banner Overlay */}
      {isHandedToHuman && (
        <div className="bg-primary/5 border-b border-card-border/60 py-2.5 px-4 flex items-center gap-2.5 text-xs text-text-primary select-none animate-pulse shrink-0">
          <AlertCircle size={15} className="text-primary" />
          <span>A human receptionist will takeover this chat window shortly.</span>
        </div>
      )}

      {/* Chat Messages Log list */}
      <div 
        ref={scrollRef}
        className="flex-grow p-4 bg-light-gray-bg overflow-y-auto flex flex-col scrollbar-thin scrollbar-thumb-card-border scrollbar-track-transparent"
      >
        {messages.length === 0 ? (
          <div className="my-auto flex flex-col items-center justify-center text-center p-6 select-none">
            <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center text-primary mb-4 animate-bounce">
              <span>👋</span>
            </div>
            <h3 className="font-sans font-bold text-xs text-text-primary">Welcome to Marsh Clinic!</h3>
            <p className="font-sans text-[10px] text-text-secondary mt-1 leading-relaxed max-w-[200px]">
              I&apos;m Aria. I can answer inquiries, schedule treatments, and help you find the right doctor.
            </p>
          </div>
        ) : (
          messages.map((msg, i) => (
            <ChatMessage
              key={i}
              message={msg}
              onQuickReplyClick={handleQuickReply}
              onActionSelect={handleRichActionSelect}
            />
          ))
        )}

        {/* Aria Typing dots */}
        {isTyping && (
          <div className="flex items-center gap-2 my-2 select-none self-start">
            <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 shrink-0 flex items-center justify-center">
              <span className="font-serif font-bold text-xs text-primary">A</span>
            </div>
            <div className="bg-white border border-card-border p-3 rounded-2xl rounded-bl-sm flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce delay-0" />
              <span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce delay-150" />
              <span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce delay-300" />
            </div>
          </div>
        )}
      </div>

      {/* Quick Replies Options Bar */}
      {messages.length > 0 && !isTyping && (
        <div className="bg-white px-4 py-2 flex items-center gap-1.5 overflow-x-auto select-none border-t border-card-border/45 shrink-0 scrollbar-none">
          {defaultQuickReplies.map((reply) => (
            <button
              key={reply}
              onClick={() => handleQuickReply(reply)}
              className="py-1 px-3 border border-primary hover:bg-primary hover:text-white rounded-full font-sans font-bold text-[9px] text-primary uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap"
            >
              {reply}
            </button>
          ))}
        </div>
      )}

      {/* Input Submit Bar Section */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="p-3 bg-white border-t border-card-border flex items-center gap-2 select-none shrink-0"
      >
        {/* Voice Speech Microphone button */}
        <button
          type="button"
          onClick={handleMicClick}
          className={`w-9 h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            isListening
              ? 'bg-danger text-white animate-pulse'
              : 'bg-light-gray-bg hover:bg-card-border/10 text-text-secondary'
          }`}
          title={isListening ? 'Stop Listening' : 'Dictate Message'}
        >
          {isListening ? <MicOff size={15} /> : <Mic size={15} />}
        </button>

        {/* Text Area Input */}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Aria anything..."
          className="flex-grow bg-light-gray-bg border border-card-border rounded-full py-2.5 px-4 text-xs text-text-primary outline-none focus:border-primary transition-colors"
        />

        {/* Send Button */}
        <button
          type="submit"
          disabled={!input.trim()}
          className="w-9 h-9 bg-primary disabled:bg-primary/40 hover:bg-primary/95 text-white rounded-full flex items-center justify-center transition-all cursor-pointer shadow-sm shrink-0"
        >
          <Send size={14} className="ml-0.5" />
        </button>
      </form>

    </div>
  );
}
