'use client';

import Link from 'next/link';
import { CalendarCheck, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AppointmentCTA() {
  return (
    <section className="w-full bg-hero-gradient py-14 px-6 md:px-12 select-none relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full blur-2xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-2xl" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        
        {/* Left text */}
        <div className="flex flex-col text-left max-w-xl text-white">
          <div className="flex items-center gap-2 mb-3">
            <CalendarCheck size={20} className="text-warning stroke-[2.5]" />
            <span className="font-sans font-bold text-[10px] uppercase tracking-[0.2em] text-warning">
              Real-time scheduling
            </span>
          </div>
          <h2 className="font-sans font-bold text-2xl sm:text-3xl leading-tight tracking-tight mb-2">
            Schedule Your Clinical Visit In Under 2 Minutes
          </h2>
          <p className="font-sans text-xs text-white/80 max-w-lg">
            Choose your preferred specialized service, select from our certified doctors schedules list, and lock in your coordinates today.
          </p>
        </div>

        {/* Right CTA pill button */}
        <Link
          href="/appointment"
          className="bg-white hover:bg-light-gray-bg text-primary font-sans font-bold text-xs rounded-full py-4 px-9 shadow-xl hover:shadow-2xl transition-all duration-300 shrink-0 cursor-pointer"
        >
          Book Appointment Now
        </Link>

      </div>
    </section>
  );
}
