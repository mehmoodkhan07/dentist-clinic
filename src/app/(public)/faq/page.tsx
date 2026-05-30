'use client';

import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, BookOpen, Clock, Activity, Heart } from 'lucide-react';
import Link from 'next/link';

export default function FAQPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const categories = [
    { name: 'General', icon: <HelpCircle size={14} /> },
    { name: 'Treatments', icon: <Activity size={14} /> },
    { name: 'Scheduling', icon: <Clock size={14} /> },
    { name: 'Comfort & Safety', icon: <Heart size={14} /> },
  ];

  const faqs = [
    {
      category: 'General',
      question: 'What is the "Organic Precision" philosophy?',
      answer: 'It represents the intersection of biological preservation and medical micro-precision. We reject artificial, overly bleached cosmetic templates, focusing instead on structural dental geometry, ivory layers, and life-like light absorption.',
    },
    {
      category: 'General',
      question: 'Do you offer virtual consultations?',
      answer: 'Yes. Through our patient portal, you can schedule and conduct fully secure video consultations with leading aesthetic and orthodontic specialists.',
    },
    {
      category: 'Treatments',
      question: 'Are dental implants biocompatible?',
      answer: 'Absolutely. We utilize high-grade surgical titanium and zirconia implants designed for seamless osseointegration, ensuring lifelong physical integration with zero systemic inflammation.',
    },
    {
      category: 'Comfort & Safety',
      question: 'What measures are taken for dental anxiety?',
      answer: 'Our luxury Scandinavian environments, warm natural oak textures, ambient acoustics, and custom relaxation protocols ensure a profoundly calming patient journey.',
    },
    {
      category: 'Scheduling',
      question: 'How do I modify my appointment slot?',
      answer: 'You can instantly reschedule or modify your bookings directly via the Patient Dashboard settings menu, or call our direct clinical hotline at least 24 hours prior to your scheduled time.',
    },
    {
      category: 'Treatments',
      question: 'What is Guided Biofilm Therapy (GBT)?',
      answer: 'GBT is an advanced biological plaque removal protocol that preserves tissue structure using dynamically regulated micro-powder warm water air streams. It is entirely pain-free and highly conservative.',
    },
  ];

  const [selectedCat, setSelectedCat] = useState('All');

  const filteredFaqs = selectedCat === 'All' 
    ? faqs 
    : faqs.filter(f => f.category === selectedCat);

  return (
    <div className="min-h-screen bg-light-gray-bg relative z-10 py-16 px-6 md:px-12 select-none">
      <div className="max-w-4xl mx-auto flex flex-col gap-12 text-left">
        
        {/* Header Segment */}
        <div className="border-b border-card-border pb-8 flex flex-col gap-3">
          <span className="text-[10px] font-sans font-bold text-primary uppercase tracking-[0.2em]">
            PATIENT SERVICES / KNOWLEDGE DISCOVERY
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-text-primary leading-tight font-normal">
            Frequently Asked Questions
          </h1>
          <p className="font-sans text-sm text-text-secondary max-w-xl leading-relaxed mt-2">
            Explore detailed queries regarding biological restoration, implant compatibility, and booking structures compiled by our dental coordinators.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setSelectedCat('All')}
            className={`py-2 px-4 rounded-full text-[10px] font-bold uppercase transition-all duration-200 cursor-pointer ${
              selectedCat === 'All'
                ? 'bg-primary text-white shadow-md'
                : 'bg-white border border-card-border text-text-secondary hover:bg-card-border/10'
            }`}
          >
            All Questions
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setSelectedCat(cat.name)}
              className={`py-2 px-4 rounded-full text-[10px] font-bold uppercase flex items-center gap-1.5 transition-all duration-200 cursor-pointer ${
                selectedCat === cat.name
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white border border-card-border text-text-secondary hover:bg-card-border/10'
              }`}
            >
              {cat.icon}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* FAQs Accordion */}
        <div className="flex flex-col gap-3">
          {filteredFaqs.map((faq, idx) => (
            <div key={idx} className="bg-white border border-card-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left font-sans font-bold text-xs text-text-primary cursor-pointer hover:bg-light-gray-bg/30 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[9px] font-bold uppercase tracking-widest text-primary bg-primary/5 px-2 py-0.5 rounded">
                    {faq.category}
                  </span>
                  <span>{faq.question}</span>
                </div>
                {openFaq === idx ? <ChevronUp size={16} className="text-primary" /> : <ChevronDown size={16} className="text-text-secondary" />}
              </button>
              {openFaq === idx && (
                <div className="p-5 pt-0 border-t border-card-border/40 bg-light-gray-bg/10">
                  <p className="font-sans text-xs text-text-secondary leading-relaxed pt-4 select-text">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="border-t border-card-border pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col">
            <h3 className="font-sans font-bold text-base text-text-primary">{"Can't find the answers you are looking for?"}</h3>
            <p className="font-sans text-xs text-text-secondary mt-1">Talk to our live AI Assistant Receptionist, Aria, or send us a message.</p>
          </div>
          <Link
            href="/contact"
            className="bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs py-3 px-8 rounded-full shadow-md transition-colors cursor-pointer"
          >
            Open Ticket Desk
          </Link>
        </div>

      </div>
    </div>
  );
}
