'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    // Elegant percentage increment matching Swiss speed
    const duration = 1200; // 1.2 seconds total
    const interval = 12;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setPercent((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsLoading(false);
          }, 200);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-oxide"
          initial={{ x: 0 }}
          exit={{
            x: "100%", // Horizontal wipe sweep to the right
          }}
          transition={{
            duration: 0.5, // 500ms duration
            ease: [0.76, 0, 0.24, 1] // Scalpel-sharp Swiss ease
          }}
        >
          {/* Subtle paper grain overlay specifically for the loader to keep texture cohesive */}
          <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')]" />

          <div className="relative flex flex-col items-center max-w-xs text-center px-6">
            {/* Minimal SVG cross section drawing in white */}
            <motion.svg
              width="50"
              height="50"
              viewBox="0 0 100 100"
              fill="none"
              stroke="#FDFAF5"
              strokeWidth="4"
              className="mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ duration: 0.4 }}
            >
              <path d="M50,16 C26,16 21,36 26,60 C29,74 42,86 47,90" />
              <path d="M50,16 C74,16 79,36 74,60 C71,74 58,86 53,90" />
            </motion.svg>

            {/* Premium Typographic Load Indicator */}
            <motion.h2
              className="font-display text-2xl text-warm-white tracking-wide"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.4 }}
            >
              MarshClinic
            </motion.h2>

            <motion.p
              className="font-mono text-[0.6rem] text-travertine tracking-[0.3em] uppercase mt-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              PRECISION IS A FORM OF CARE
            </motion.p>

            {/* Ultra-fine horizontal progress bar */}
            <div className="w-32 h-[1px] bg-travertine/20 mt-8 relative overflow-hidden">
              <div
                className="absolute top-0 left-0 h-full bg-warm-white transition-all duration-75"
                style={{ width: `${percent}%` }}
              />
            </div>

            {/* Percentage indicator in mono */}
            <span className="font-mono text-[0.6rem] text-travertine mt-3 tracking-widest">
              {Math.round(percent)}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
