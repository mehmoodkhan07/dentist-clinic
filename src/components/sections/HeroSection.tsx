'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Video, Phone, ShieldCheck, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const router = useRouter();
  const [specialty, setSpecialty] = useState('');
  const [keyword, setKeyword] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/doctors?specialty=${encodeURIComponent(specialty)}&query=${encodeURIComponent(keyword)}`);
  };

  const specialties = [
    'Cosmetic Dentistry',
    'Orthodontics',
    'Dental Implants',
    'Teeth Whitening',
    'Preventive Care',
    'Emergency Care',
  ];

  return (
    <section className="w-full bg-hero-gradient relative py-20 lg:py-28 px-6 md:px-12 overflow-hidden flex flex-col justify-center">
      {/* Dynamic graphic backgrounds */}
      <div className="absolute top-0 right-0 w-[45vw] h-[45vw] bg-white/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-10 left-10 w-[30vw] h-[30vw] bg-white/10 rounded-full blur-3xl" />

      {/* Subtle cutting bottom shape */}
      <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[80px] border-b-light-gray-bg border-l-[80vw] border-l-transparent pointer-events-none z-10" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-20">
        
        {/* Left Column (55% width on large screens) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          
          {/* Floating Avatar Cluster Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-full py-1.5 pl-2.5 pr-4 border border-white/20 mb-6 select-none"
          >
            <div className="flex -space-x-2">
              {[
                'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80',
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80',
                'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80',
              ].map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`patient-${index}`}
                  className="w-7 h-7 rounded-full border-2 border-primary object-cover shrink-0"
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5 font-sans font-semibold text-[10px] text-white tracking-wide">
              <span>5K+ Appointments</span>
              <span className="text-white/40">•</span>
              <div className="flex items-center gap-0.5 text-warning">
                <Star size={11} fill="currentColor" />
                <span>5.0 Rating</span>
              </div>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-sans font-bold text-4xl sm:text-5xl lg:text-[3.50rem] text-white leading-[1.10] tracking-tight mb-6"
          >
            Discover Health: Find Your{' '}
            <span className="relative inline-block text-warning px-1.5 py-0.5 bg-white/10 rounded-2xl border border-white/15">
              Trusted
            </span>{' '}
            Doctors Today
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-sans text-base sm:text-lg text-white/85 max-w-xl leading-relaxed mb-8"
          >
            Book verified clinical visits or schedule real-time video consults with certified specialists. Fast, secure, and Swiss-standard dental care.
          </motion.p>

          {/* Pill-shaped Search Form */}
          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="w-full bg-white rounded-3xl sm:rounded-full p-2 shadow-2xl border border-card-border flex flex-col sm:flex-row items-center gap-2 max-w-2xl"
          >
            {/* Specialty dropdown */}
            <div className="flex items-center gap-2 px-4 py-2 sm:py-0 w-full sm:w-1/3 border-b sm:border-b-0 sm:border-r border-card-border">
              <Search size={16} className="text-primary shrink-0" />
              <select
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full bg-transparent font-sans text-xs text-text-primary placeholder:text-text-secondary/50 outline-none cursor-pointer py-1.5"
              >
                <option value="">All Specialties</option>
                {specialties.map((spec) => (
                  <option key={spec} value={spec}>
                    {spec}
                  </option>
                ))}
              </select>
            </div>

            {/* Keyword input */}
            <input
              type="text"
              placeholder="Search for procedures, doctors..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full px-4 py-3 sm:py-0 font-sans text-xs text-text-primary placeholder:text-text-secondary/50 outline-none"
            />

            {/* Search Submit Button */}
            <button
              type="submit"
              className="w-full sm:w-auto bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs rounded-full py-3.5 px-7 flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 shadow-md"
            >
              <Search size={14} />
              <span>Search</span>
            </button>
          </motion.form>

        </div>

        {/* Right Column (45% width on large screens) */}
        <div className="lg:col-span-5 flex justify-center relative select-none mt-8 lg:mt-0">
          
          {/* Outer circle layout */}
          <div className="w-[260px] h-[260px] xs:w-[320px] xs:h-[320px] sm:w-[400px] sm:h-[400px] rounded-full bg-white/5 border border-white/10 flex items-center justify-center relative">
            
            {/* Rotating border rings */}
            <div className="absolute inset-4 rounded-full border border-dashed border-white/10 animate-spin" style={{ animationDuration: '60s' }} />
 
            {/* Main doctor crop cutout circle */}
            <div className="w-[220px] h-[220px] xs:w-[280px] xs:h-[280px] sm:w-[350px] sm:h-[350px] rounded-full overflow-hidden bg-gradient-to-tr from-accent/30 to-white/10 border border-white/20 relative shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600"
                alt="Dental Specialist"
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Floating button: Video Consultation (Top-Left) */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
              className="absolute -top-4 -left-4 bg-danger text-white rounded-2xl py-2 px-3.5 shadow-lg flex items-center gap-2.5 border border-white/10"
            >
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                <Video size={12} />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-medium opacity-80 leading-none">VIDEO CONSULT</span>
                <span className="text-[10px] font-bold mt-0.5 leading-none">Schedule Now</span>
              </div>
            </motion.div>

            {/* Floating button: Call Consultation (Right) */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut', delay: 0.5 }}
              className="absolute top-1/3 -right-6 bg-primary text-white rounded-2xl py-2 px-3.5 shadow-lg flex items-center gap-2.5 border border-white/10"
            >
              <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                <Phone size={12} />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-medium opacity-80 leading-none">RECEPTION</span>
                <span className="text-[10px] font-bold mt-0.5 leading-none">Call Support</span>
              </div>
            </motion.div>

            {/* Floating Card: Satisfaction stats (Bottom-Left) */}
            <motion.div
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 1 }}
              className="absolute -bottom-6 -left-6 bg-white border border-card-border rounded-2xl p-4 shadow-xl flex items-center gap-3.5 text-text-primary"
            >
              <div className="w-9 h-9 rounded-full bg-success/15 flex items-center justify-center text-success">
                <ShieldCheck size={18} />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-sans font-bold text-sm text-primary leading-none">98%</span>
                <span className="text-[9px] font-medium text-text-secondary mt-1 leading-none">Satisfaction Rate</span>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}
