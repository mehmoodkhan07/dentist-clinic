'use client';

import { motion } from 'framer-motion';

export default function StatsSection() {
  const stats = [
    { value: '5,000+', label: 'Happy Patients', desc: 'Verified clinical recoveries' },
    { value: '15+', label: 'Expert Doctors', desc: 'Certified medical board specialists' },
    { value: '12+', label: 'Years Experience', desc: 'Providing luxury oral care' },
    { value: '4.9', label: 'Average Rating', desc: 'From over 3,000 user reviews' },
  ];

  return (
    <section className="w-full bg-hero-gradient py-16 px-6 md:px-12 select-none relative overflow-hidden">
      {/* Dynamic light shapes */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-2xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-2xl" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 relative z-10">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="flex flex-col items-center text-center text-white"
          >
            {/* Massive numerical indicator */}
            <span className="font-sans font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight mb-2 select-none">
              {stat.value}
            </span>
            <span className="font-sans font-bold text-xs sm:text-sm text-white/90">
              {stat.label}
            </span>
            <span className="font-sans text-[10px] text-white/60 mt-1 select-none">
              {stat.desc}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
