'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import Link from 'next/link';

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const rawHeadline = "Enamel meets precision.";
  
  // Split raw headline into characters for staggered loading animation
  const characters = rawHeadline.split("");

  useEffect(() => {
    // Staggered characters opacity fade-in on mount
    if (headlineRef.current) {
      const chars = headlineRef.current.querySelectorAll('.char');
      gsap.fromTo(chars, 
        { opacity: 0 },
        {
          opacity: 1,
          stagger: 0.02, // 20ms delay between characters
          duration: 0.4, // 400ms duration per character
          ease: "power2.out",
          delay: 0.5, // Allow page loader horizontal wipe to complete
        }
      );
    }
  }, []);

  return (
    <section 
      id="home" 
      className="relative min-h-screen w-full bg-warm-white overflow-hidden flex flex-col justify-end"
    >
      {/* 50vh Full-Width Horizontal Rule — The only decorative architectural rule */}
      <div 
        className="absolute top-[50vh] left-0 w-full h-[0.5px] bg-travertine/40 z-20 pointer-events-none" 
        aria-hidden="true"
      />

      {/* Main 40/60 Split Layout */}
      <div className="w-full grid grid-cols-1 md:grid-cols-10 gap-0 min-h-screen relative">
        
        {/* Left Column (40% / 4 Columns on desktop) */}
        <div className="col-span-1 md:col-span-4 flex flex-col justify-end pl-6 md:pl-16 pr-6 pb-16 pt-28 relative z-10">
          
          <div className="flex flex-col items-start max-w-md">
            {/* Eyebrow */}
            <span className="font-sans text-[0.65rem] tracking-[0.25em] uppercase text-travertine mb-6">
              THE PHILOSOPHY OF CARE
            </span>

            {/* H1: Editorial Serif Bottom-Anchored Headline */}
            {/* Headline starts at around 70vh and flows down */}
            <h1 
              ref={headlineRef}
              className="font-display text-[9vw] md:text-[6.8vw] text-oxide leading-[0.9] tracking-tight mb-8 mt-12 select-none"
            >
              {characters.map((char, index) => (
                <span 
                  key={index} 
                  className="char inline-block"
                  style={{ opacity: 0 }}
                >
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </h1>

            {/* Two lines of reading body text in Lora (Tiempos Text) */}
            <p className="font-body text-base text-oxide/85 leading-[1.8] mb-10 max-w-sm">
              We cultivate a serene medical space where biometric harmony intersects with meticulous dental science.
            </p>

            {/* One CTA - Text link with ruled underline animating on hover */}
            <Link
              href="#appointment"
              className="font-sans text-xs tracking-[0.2em] uppercase text-oxide relative group py-2"
              data-cursor="hover"
            >
              Request Consultation
              {/* Ruled underline animating left to right on hover */}
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-oxide transition-transform duration-300 origin-left scale-x-100 group-hover:scale-x-0" />
              <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-clinic-red transition-transform duration-300 origin-right scale-x-0 group-hover:scale-x-100" />
            </Link>
          </div>
        </div>

        {/* Right Column (60% / 6 Columns on desktop) */}
        <div className="col-span-1 md:col-span-6 relative h-[50vh] md:h-screen w-full flex items-stretch">
          
          {/* Duotone Editorial Photograph */}
          <div className="relative w-full h-full overflow-hidden select-none">
            {/* The duotone styling uses CSS multiply effect combining bone + oxide filters */}
            <div className="absolute inset-0 bg-bone mix-blend-multiply z-10 pointer-events-none" />
            <div className="absolute inset-0 bg-oxide/20 z-10 pointer-events-none" />
            
            {/* Large-format editorial image with sharp crop, bleeding to the right edge */}
            <img 
              src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1200&auto=format&fit=crop" 
              alt="Artistic close-up of healthy smile structure, fashion dental photography" 
              className="w-full h-full object-cover object-center grayscale contrast-125"
            />
          </div>

          {/* Rotated Scroll Indicator on the far right edge */}
          <div 
            className="absolute right-4 bottom-16 z-20 hidden md:flex items-center gap-3 origin-right rotate-90 select-none text-travertine"
            aria-hidden="true"
          >
            <span className="font-mono text-[0.65rem] tracking-[0.3em] uppercase">
              scroll
            </span>
            <span className="w-10 h-[0.5px] bg-travertine" />
          </div>
        </div>

      </div>
    </section>
  );
}
