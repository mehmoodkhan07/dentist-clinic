'use client';

import { useState, useEffect, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, MessageSquare, Send, ShieldAlert, Sparkles, User, ArrowLeft, RefreshCw } from 'lucide-react';
import Link from 'next/link';

interface SessionType {
  _id: string;
  sessionId: string;
  messageCount: number;
  intent: 'booking' | 'inquiry' | 'emergency' | 'complaint' | 'unknown';
  outcome: 'booked' | 'lead_captured' | 'escalated' | 'abandoned' | 'ongoing';
  wasHandedToHuman: boolean;
  rating: number;
  messages: Array<{
    role: 'user' | 'assistant' | 'system';
    content: string;
    timestamp: string;
  }>;
  updatedAt: string;
}

export default function LiveChatDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [sessions, setSessions] = useState<SessionType[]>([]);
  const [selectedSession, setSelectedSession] = useState<SessionType | null>(null);
  const [adminInput, setAdminInput] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Load chat sessions from backend
  const loadSessions = async () => {
    try {
      const res = await fetch('/api/messages');
      if (res.ok) {
        const data = await res.json();
        setSessions(data.sessions || []);
        
        // Refresh selected session references if open
        if (selectedSession) {
          const fresh = data.sessions.find((s: any) => s._id === selectedSession._id);
          if (fresh) setSelectedSession(fresh);
        }
      }
    } catch (err) {
      console.error('Error fetching sessions:', err);
    } finally {
      setLoading(false);
    }
  };

  // Authenticate admin access
  useEffect(() => {
    if (status === 'authenticated') {
      if ((session.user as any).role !== 'admin') {
        router.push('/dashboard');
      } else {
        loadSessions();
      }
    } else if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status]);

  // Poll for new messages every 5 seconds for real-time synchronization
  useEffect(() => {
    const interval = setInterval(() => {
      if (status === 'authenticated' && (session?.user as any).role === 'admin') {
        loadSessions();
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [status, selectedSession]);

  // Scroll to bottom on message updates or when a session is loaded
  useEffect(() => {
    if (scrollRef.current) {
      const timer = setTimeout(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [selectedSession?.messages, selectedSession?._id]);

  // Take Over Conversation
  const handleTakeover = async () => {
    if (!selectedSession) return;
    try {
      const res = await fetch(`/api/messages/${selectedSession._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wasHandedToHuman: true })
      });
      if (res.ok) {
        loadSessions();
      }
    } catch (err) {
      console.error('Takeover error:', err);
    }
  };

  // Return control back to AI
  const handleReturnToAI = async () => {
    if (!selectedSession) return;
    try {
      const res = await fetch(`/api/messages/${selectedSession._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ wasHandedToHuman: false })
      });
      if (res.ok) {
        loadSessions();
      }
    } catch (err) {
      console.error('Return to AI error:', err);
    }
  };

  // Send admin message
  const handleSendAdminMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminInput.trim() || !selectedSession || sending) return;
    setSending(true);

    try {
      const res = await fetch(`/api/messages/${selectedSession._id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: adminInput })
      });

      if (res.ok) {
        setAdminInput('');
        loadSessions();
      }
    } catch (err) {
      console.error('Send message error:', err);
    } finally {
      setSending(false);
    }
  };

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-light-gray-bg flex items-center justify-center py-20 select-none">
        <div className="flex flex-col items-center">
          <span className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <span className="text-xs text-text-secondary mt-3">Accessing secure live chat logs...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light-gray-bg py-12 px-6 md:px-12 relative z-10 text-left font-sans select-none">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        
        {/* Header Breadcrumb */}
        <div className="flex items-center gap-3.5 pb-4 border-b border-card-border">
          <Link
            href="/admin"
            className="w-9 h-9 rounded-full bg-white border border-card-border flex items-center justify-center text-text-secondary hover:text-primary transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
          </Link>
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">ADMIN PORTAL / LIVE HANDOFF</span>
            <h1 className="font-serif text-2xl md:text-3xl text-text-primary mt-0.5">Live Receptionist Console</h1>
          </div>
        </div>

        {/* Console split Panel workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-card-border rounded-3xl overflow-hidden shadow-sm h-[650px]">
          
          {/* LEFT: Conversation logs index (4/12 width) */}
          <div className="lg:col-span-4 border-r border-card-border flex flex-col h-full bg-white">
            <div className="p-5 border-b border-card-border flex justify-between items-center select-none bg-light-gray-bg/20">
              <span className="font-sans font-bold text-sm text-text-primary">Chat Sessions Log</span>
              <button
                onClick={loadSessions}
                className="p-1.5 text-text-secondary hover:text-primary transition-colors cursor-pointer"
                title="Refresh logs"
              >
                <RefreshCw size={14} />
              </button>
            </div>

            <div className="flex-grow overflow-y-auto divide-y divide-card-border/40">
              {sessions.length === 0 ? (
                <div className="p-10 text-center flex flex-col items-center justify-center my-auto">
                  <MessageSquare size={32} className="text-card-border mb-3" />
                  <span className="font-sans text-xs text-text-secondary">No active chat sessions found.</span>
                </div>
              ) : (
                sessions.map((s) => (
                  <button
                    key={s._id}
                    onClick={() => setSelectedSession(s)}
                    className={`w-full text-left p-5 transition-all flex flex-col gap-2 hover:bg-light-gray-bg/40 cursor-pointer ${
                      selectedSession?._id === s._id ? 'bg-light-gray-bg border-l-4 border-primary' : 'bg-transparent'
                    }`}
                  >
                    <div className="flex justify-between items-center w-full">
                      <span className="font-mono font-bold text-[10px] text-text-secondary">
                        {s.sessionId.substring(8, 18)}
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${
                        s.wasHandedToHuman ? 'bg-danger/15 text-danger animate-pulse' : 'bg-primary/10 text-primary'
                      }`}>
                        {s.wasHandedToHuman ? 'Escalated' : 'Aria Active'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 mt-1 select-none">
                      <span className="text-[10px] font-sans font-semibold text-text-primary capitalize bg-card-border/30 px-2 py-0.5 rounded">
                        {s.intent}
                      </span>
                      <span className="text-[9px] font-sans text-text-secondary">
                        {s.messages.length} messages
                      </span>
                    </div>

                    {s.messages.length > 0 && (
                      <p className="font-sans text-[11px] text-text-secondary line-clamp-1 leading-relaxed mt-1">
                        {s.messages[s.messages.length - 1].content}
                      </p>
                    )}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* RIGHT: Active logs timeline details (8/12 width) */}
          <div className="lg:col-span-8 flex flex-col h-full bg-light-gray-bg/10">
            {selectedSession ? (
              <>
                {/* Active chat title banner header */}
                <div className="p-4 border-b border-card-border bg-white flex justify-between items-center select-none shrink-0">
                  <div className="flex flex-col text-left">
                    <span className="font-sans font-bold text-xs text-text-primary">
                      Session ID: {selectedSession.sessionId}
                    </span>
                    <span className="text-[9px] text-text-secondary mt-0.5">
                      Updated at: {new Date(selectedSession.updatedAt).toLocaleTimeString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {selectedSession.wasHandedToHuman ? (
                      <button
                        onClick={handleReturnToAI}
                        className="bg-primary/10 hover:bg-primary/20 text-primary font-sans font-bold text-[10px] uppercase tracking-wider py-1.5 px-4 rounded-full transition-all cursor-pointer"
                      >
                        Return to AI Assist
                      </button>
                    ) : (
                      <button
                        onClick={handleTakeover}
                        className="bg-danger hover:bg-danger/95 text-white font-sans font-bold text-[10px] uppercase tracking-wider py-1.5 px-4 rounded-full transition-all cursor-pointer shadow-sm"
                      >
                        Takeover Conversation
                      </button>
                    )}
                  </div>
                </div>

                {/* Messages Log flow list */}
                <div 
                  ref={scrollRef}
                  className="flex-grow p-6 overflow-y-auto flex flex-col gap-4 scrollbar-thin scrollbar-thumb-card-border scrollbar-track-transparent"
                >
                  {selectedSession.messages.map((msg, i) => {
                    const isUser = msg.role === 'user';
                    const isSys = msg.role === 'system';
                    if (isSys) {
                      return (
                        <div key={i} className="flex justify-center select-none">
                          <span className="bg-primary/15 text-primary border border-primary/20 text-[9px] font-sans font-bold py-1 px-3 rounded-full uppercase tracking-widest">
                            {msg.content}
                          </span>
                        </div>
                      );
                    }

                    return (
                      <div key={i} className={`flex flex-col gap-1.5 ${isUser ? 'items-end' : 'items-start'}`}>
                        <div className={`flex items-end gap-2 max-w-[75%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                          <div className="w-7 h-7 rounded-full bg-card-border/20 border border-card-border shrink-0 flex items-center justify-center text-text-primary text-[10px] font-bold select-none">
                            {isUser ? 'P' : 'A'}
                          </div>
                          <div className={`p-3.5 font-sans text-xs leading-relaxed rounded-2xl ${
                            isUser ? 'bg-primary text-white rounded-br-sm shadow-sm' : 'bg-white border border-card-border text-text-primary rounded-bl-sm shadow-sm'
                          }`}>
                            <p className="whitespace-pre-line">{msg.content}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Admin Message Typing submit bar */}
                <div className="p-4 bg-white border-t border-card-border shrink-0 select-none">
                  {selectedSession.wasHandedToHuman ? (
                    <form onSubmit={handleSendAdminMessage} className="flex items-center gap-3">
                      <input
                        type="text"
                        placeholder="Type standard response as clinical host..."
                        value={adminInput}
                        onChange={(e) => setAdminInput(e.target.value)}
                        className="flex-grow bg-light-gray-bg border border-card-border rounded-full py-3 px-5 text-xs text-text-primary outline-none focus:border-primary transition-colors"
                      />
                      <button
                        type="submit"
                        disabled={!adminInput.trim() || sending}
                        className="w-10 h-10 bg-primary disabled:bg-primary/50 hover:bg-primary/95 text-white rounded-full flex items-center justify-center transition-all cursor-pointer shadow-sm shrink-0"
                      >
                        <Send size={15} />
                      </button>
                    </form>
                  ) : (
                    <div className="bg-primary/5 border border-primary/20 rounded-2xl p-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-2.5 text-xs text-text-primary">
                        <ShieldAlert size={16} className="text-primary shrink-0 animate-pulse" />
                        <span>{"Aria is actively managing this session. Click \"Takeover\" to send manual replies."}</span>
                      </div>
                      <button
                        onClick={handleTakeover}
                        className="bg-primary hover:bg-primary/95 text-white font-sans font-bold text-[9px] uppercase tracking-wider py-1.5 px-4 rounded-full transition-all cursor-pointer shadow-sm shrink-0"
                      >
                        Takeover Now
                      </button>
                    </div>
                  )}
                </div>

              </>
            ) : (
              <div className="my-auto flex flex-col items-center justify-center text-center p-8 select-none">
                <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center text-primary mb-4">
                  <MessageSquare size={24} />
                </div>
                <h3 className="font-sans font-bold text-sm text-text-primary">Select a Conversation</h3>
                <p className="font-sans text-xs text-text-secondary mt-1 max-w-xs leading-relaxed">
                  Click on an active chat log on the left panel to review conversational transcripts, intent classifications, and activate clinical live takeovers.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
