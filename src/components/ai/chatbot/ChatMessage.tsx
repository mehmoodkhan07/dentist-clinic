'use client';

import { useState } from 'react';
import { Star, Video, ShieldCheck, Calendar, Clock, Sparkles, Volume2 } from 'lucide-react';
import { ChatMessage as MessageType } from '@/store/chatStore';

interface ChatMessageProps {
  message: MessageType;
  onQuickReplyClick?: (text: string) => void;
  onActionSelect?: (action: string, payload: any) => void;
}

export default function ChatMessage({ message, onQuickReplyClick, onActionSelect }: ChatMessageProps) {
  const { role, content, timestamp, richCard } = message;
  const isUser = role === 'user';
  const isSystem = role === 'system';

  const timeStr = new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  if (isSystem) {
    return (
      <div className="flex justify-center my-3 select-none">
        <span className="bg-primary/10 text-primary border border-primary/20 text-[10px] font-sans font-bold py-1 px-3.5 rounded-full uppercase tracking-wider">
          {content}
        </span>
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-1.5 my-3 ${isUser ? 'items-end' : 'items-start'}`}>
      
      {/* Bubble Container */}
      <div className={`flex items-end gap-2 max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        
        {/* Assistant Avatar */}
        {!isUser && (
          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 shrink-0 flex items-center justify-center select-none shadow-sm">
            <span className="font-serif font-bold text-xs text-primary">A</span>
          </div>
        )}

        {/* Message bubble */}
        <div className="flex flex-col gap-2 relative group">
          <div
            className={`p-4 font-sans text-xs leading-relaxed ${
              isUser
                ? 'bg-primary text-white rounded-3xl rounded-br-sm shadow-sm'
                : 'bg-white border border-card-border text-text-primary rounded-3xl rounded-bl-sm shadow-sm'
            }`}
          >
            <p className="whitespace-pre-line">{content}</p>
          </div>

          {/* Individual TTS read button for assistant messages */}
          {!isUser && (
            <button
              onClick={() => {
                if (typeof window !== 'undefined') {
                  window.speechSynthesis.cancel();
                  const utterance = new SpeechSynthesisUtterance(content);
                  window.speechSynthesis.speak(utterance);
                }
              }}
              className="absolute -right-7 top-1/2 -translate-y-1/2 p-1 bg-white border border-card-border rounded-full hover:text-primary transition-all shadow-sm opacity-0 group-hover:opacity-100 cursor-pointer hidden md:flex items-center justify-center text-text-secondary"
              title="Speak message out loud"
            >
              <Volume2 size={11} />
            </button>
          )}

          {/* Timestamp */}
          <span className={`text-[9px] px-2 select-none ${isUser ? 'text-text-secondary/50 text-right' : 'text-text-secondary/50'}`}>
            {timeStr}
          </span>
        </div>

      </div>

      {/* Dynamic Inline Rich Cards */}
      {richCard && (
        <div className="ml-10 mt-1 max-w-[80%] text-left">
          
          {/* Rich Card Type: Doctor List */}
          {richCard.type === 'doctor' && (
            <div className="bg-white border border-card-border rounded-2xl overflow-hidden shadow-sm p-4 flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-card-border shrink-0">
                  <img
                    src={richCard.data.avatar || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400'}
                    alt={richCard.data.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-[9px] font-bold text-primary uppercase tracking-widest">{richCard.data.specialty}</span>
                  <span className="font-sans font-bold text-xs text-text-primary">{richCard.data.name}</span>
                  <div className="flex items-center gap-1 mt-0.5 select-none">
                    <Star size={10} fill="currentColor" className="text-warning" />
                    <span className="text-[9px] font-bold text-text-secondary">{richCard.data.rating?.toFixed(1) || '5.0'}</span>
                  </div>
                </div>
              </div>
              <p className="font-sans text-[10px] text-text-secondary leading-relaxed">
                Specialist in conservative biological preservation, smile restoration, and clinical micro-endodontics.
              </p>
              <div className="flex justify-between items-center border-t border-card-border/50 pt-2.5 mt-1">
                <span className="font-mono font-bold text-[10px] text-primary">PKR {richCard.data.consultationFee}</span>
                <button
                  onClick={() => onActionSelect?.('select_doctor', richCard.data)}
                  className="bg-primary hover:bg-primary/95 text-white font-sans font-bold text-[9px] uppercase tracking-wider py-1.5 px-4 rounded-full transition-all cursor-pointer shadow-sm"
                >
                  Book with Doctor
                </button>
              </div>
            </div>
          )}

          {/* Rich Card Type: Service Details */}
          {richCard.type === 'service' && (
            <div className="bg-white border-l-4 border-primary border border-card-border rounded-2xl p-4 flex flex-col gap-2.5 shadow-sm">
              <div className="flex items-center gap-2 text-primary font-bold text-xs select-none">
                <Sparkles size={13} />
                <span>{richCard.data.name}</span>
              </div>
              <p className="font-sans text-[10px] text-text-secondary leading-relaxed">
                {richCard.data.shortDescription}
              </p>
              <div className="flex items-center gap-4 text-[9px] font-sans text-text-secondary select-none">
                <span>⏱ {richCard.data.duration || '45-60 mins'}</span>
                <span className="border-l border-card-border pl-4">PKR {richCard.data.price?.from} - {richCard.data.price?.to}</span>
              </div>
              <button
                onClick={() => onActionSelect?.('select_service', richCard.data)}
                className="bg-primary hover:bg-primary/95 text-white font-sans font-bold text-[9px] uppercase tracking-wider py-2 rounded-full transition-all cursor-pointer text-center mt-2 shadow-sm"
              >
                Intake Consultation
              </button>
            </div>
          )}

          {/* Rich Card Type: Available Slots Grid */}
          {richCard.type === 'slots' && (
            <div className="bg-white border border-card-border rounded-2xl p-4 shadow-sm flex flex-col gap-3">
              <div className="flex items-center gap-1.5 text-text-primary font-bold text-xs pb-2 border-b border-card-border/50 select-none">
                <Clock size={13} className="text-primary" />
                <span>Select Available Coordinates ({richCard.data.date})</span>
              </div>

              <div className="grid grid-cols-2 gap-1.5 py-1">
                {richCard.data.slots && richCard.data.slots.length > 0 ? (
                  richCard.data.slots.map((slot: string) => (
                    <button
                      key={slot}
                      onClick={() => onActionSelect?.('select_slot', { date: richCard.data.date, time: slot })}
                      className="py-1.5 border border-card-border hover:border-primary hover:bg-primary/5 rounded-lg font-sans font-semibold text-[10px] text-text-secondary hover:text-primary transition-all cursor-pointer text-center"
                    >
                      {slot}
                    </button>
                  ))
                ) : (
                  <span className="col-span-2 text-[10px] text-text-secondary text-center select-none py-2">
                    No open slot directories for this doctor today.
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Rich Card Type: Booking checkout Receipt Summary */}
          {richCard.type === 'summary' && (
            <div className="bg-white border border-card-border rounded-2xl p-4 shadow-sm flex flex-col gap-3">
              <div className="flex items-center gap-1.5 text-primary font-bold text-xs pb-2 border-b border-card-border/50 select-none">
                <span>📋 Summary Receipt Details</span>
              </div>

              <div className="flex flex-col gap-2 font-sans text-[10px] text-text-secondary py-1">
                <div className="flex justify-between items-center">
                  <span>Specialist:</span>
                  <span className="font-bold text-text-primary">{richCard.data.doctorName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Service:</span>
                  <span className="font-bold text-text-primary">{richCard.data.serviceName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Date/Time:</span>
                  <span className="font-bold text-text-primary">{richCard.data.date} at {richCard.data.time}</span>
                </div>
                <div className="flex justify-between items-center border-t border-card-border/40 pt-2 mt-1 select-none">
                  <span>Consulting Fee:</span>
                  <span className="font-mono font-bold text-xs text-primary">PKR {richCard.data.fee}</span>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 mt-2">
                <button
                  onClick={() => onActionSelect?.('confirm_booking', richCard.data)}
                  className="w-full bg-primary hover:bg-primary/95 text-white font-sans font-bold text-[10px] uppercase tracking-wider py-2.5 rounded-full transition-all cursor-pointer shadow-sm"
                >
                  Confirm Slot Booking ✓
                </button>
                <button
                  onClick={() => onQuickReplyClick?.('Talk to Human')}
                  className="w-full border border-card-border hover:bg-light-gray-bg text-text-secondary font-sans font-bold text-[9px] uppercase tracking-wider py-2 rounded-full transition-all cursor-pointer"
                >
                  Human Assistance Escalation
                </button>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
}
