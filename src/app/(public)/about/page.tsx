'use client';

import { useState } from 'react';
import { Shield, Award, Sparkles, Clock, ChevronDown, ChevronUp } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const stats = [
    { label: 'Clinical Specialists', value: '12+' },
    { label: 'Successful Restorations', value: '14,800+' },
    { label: 'Years of Precision', value: '14+' },
    { label: 'Patient Satisfaction', value: '99.4%' },
  ];

  const coreValues = [
    {
      icon: <Sparkles className="text-primary" size={24} />,
      title: 'Microscopic Precision',
      description: 'We believe dental health is architectural. Our specialists work with advanced high-magnification microscopy for ultra-conservative preservation.',
    },
    {
      icon: <Shield className="text-primary" size={24} />,
      title: 'Biocompatible Architecture',
      description: 'All materials used—from ceramic veneers to titanium implants—are selected for total systemic harmony and cellular compatibility.',
    },
    {
      icon: <Award className="text-primary" size={24} />,
      title: 'Japanese Aesthetics',
      description: 'Inspired by Japanese minimalism (Nendo) and Swiss typographic restraint, our clinical environments feel warm, intentional, and alive.',
    },
    {
      icon: <Clock className="text-primary" size={24} />,
      title: 'Conservative Medicine',
      description: 'Our primary clinical objective is to defend and conserve natural tooth tissue, avoiding over-treatment or premature drilling.',
    },
  ];

  const faqs = [
    {
      question: 'What is the "Organic Precision" philosophy?',
      answer: 'It represents the intersection of biological preservation and medical micro-precision. We reject artificial, overly bleached cosmetic templates, focusing instead on structural dental geometry, ivory layers, and life-like light absorption.',
    },
    {
      question: 'Do you offer virtual consultations?',
      answer: 'Yes. Through our patient portal, you can schedule and conduct fully secure video consultations with leading aesthetic and orthodontic specialists.',
    },
    {
      question: 'Are dental implants biocompatible?',
      answer: 'Absolutely. We utilize high-grade surgical titanium and zirconia implants designed for seamless osseointegration, ensuring lifelong physical integration with zero systemic inflammation.',
    },
    {
      question: 'What measures are taken for dental anxiety?',
      answer: 'Our luxury Scandinavian environments, warm natural oak textures, ambient acoustics, and custom relaxation protocols ensure a profoundly calming patient journey.',
    },
  ];

  return (
    <div className="min-h-screen bg-light-gray-bg relative z-10 py-16 px-6 md:px-12 select-none">
      <div className="max-w-6xl mx-auto flex flex-col gap-20 text-left">
        
        {/* Segment 1: Display Header */}
        <div className="border-b border-card-border pb-10 flex flex-col gap-4">
          <span className="text-[10px] font-sans font-bold text-primary uppercase tracking-[0.2em]">
            EST. 2012 / GENUINE DENTAL CARE
          </span>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-text-primary leading-tight font-normal">
            Precision is a form <br className="hidden md:block" />
            of deep clinical care.
          </h1>
          <p className="font-sans text-sm text-text-secondary max-w-2xl leading-relaxed mt-4">
            At Marsh Clinic, we reject standard templates. We build oral architecture designed for lifelong systemic compatibility, operating under microscopic precision and beautiful Swiss design restraint.
          </p>
        </div>

        {/* Segment 2: Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white border border-card-border rounded-2xl p-6 flex flex-col justify-between">
              <span className="font-mono font-bold text-3xl text-primary">{stat.value}</span>
              <span className="font-sans text-xs text-text-secondary mt-6 font-semibold uppercase tracking-wider">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Segment 3: Core Values Grid */}
        <div className="flex flex-col gap-12">
          <h2 className="font-serif text-2xl text-text-primary font-normal">Our Core Clinical Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {coreValues.map((val, i) => (
              <div key={i} className="bg-white border border-card-border rounded-3xl p-8 flex flex-col gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                  {val.icon}
                </div>
                <h3 className="font-sans font-bold text-base text-text-primary mt-2">{val.title}</h3>
                <p className="font-sans text-xs text-text-secondary leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Segment 4: Biological Preservation Quote */}
        <div className="bg-bone border border-card-border rounded-3xl py-12 px-8 md:px-16 text-center flex flex-col items-center justify-center gap-6">
          <p className="font-serif italic text-lg md:text-2xl text-text-primary max-w-3xl leading-relaxed">
            {"\"We view dental anatomy under a microscope—not just to treat, but to honor the natural layered beauty of ivory, enamel, and biological symmetry.\""}
          </p>
          <span className="text-[10px] font-sans font-semibold text-text-secondary uppercase tracking-widest">
            — Dr. Sarah Chiswick, Clinical Director
          </span>
        </div>

        {/* Segment 5: FAQ Accordion */}
        <div className="flex flex-col gap-8">
          <h2 className="font-serif text-2xl text-text-primary font-normal">Frequently Asked Questions</h2>
          <div className="flex flex-col gap-3">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white border border-card-border rounded-2xl overflow-hidden transition-all duration-300">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left font-sans font-bold text-xs text-text-primary cursor-pointer hover:bg-light-gray-bg/50 transition-colors"
                >
                  <span>{faq.question}</span>
                  {openFaq === idx ? <ChevronUp size={16} className="text-primary" /> : <ChevronDown size={16} className="text-text-secondary" />}
                </button>
                {openFaq === idx && (
                  <div className="p-5 pt-0 border-t border-card-border/40 bg-light-gray-bg/20">
                    <p className="font-sans text-xs text-text-secondary leading-relaxed pt-4">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="border-t border-card-border pt-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col text-left">
            <h3 className="font-sans font-bold text-base text-text-primary">Ready to experience precision care?</h3>
            <p className="font-sans text-xs text-text-secondary mt-1">Book your comprehensive oral architectural analysis today.</p>
          </div>
          <Link
            href="/appointment"
            className="bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs py-3 px-8 rounded-full shadow-md transition-colors cursor-pointer"
          >
            Book Appointment Slot
          </Link>
        </div>

      </div>
    </div>
  );
}
