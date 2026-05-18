'use client';

import Link from 'next/link';
import { Check, Shield } from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="w-full bg-light-gray-bg py-20 lg:py-28 px-6 md:px-12 select-none">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        {/* Left Column: Image Collage & Statistics badge */}
        <div className="relative flex items-center justify-center lg:justify-start">
          
          {/* Main Large Image (Rear) */}
          <div className="w-[240px] h-[300px] xs:w-[280px] xs:h-[350px] sm:w-[350px] sm:h-[420px] rounded-3xl overflow-hidden shadow-xl border-4 border-white relative z-10">
            <img
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=500"
              alt="Dental Technology"
              className="w-full h-full object-cover"
            />
          </div>
 
          {/* Overlapping Secondary Image (Front with blue frame) */}
          <div className="absolute right-2 -bottom-6 sm:-bottom-10 sm:right-6 w-[140px] h-[180px] xs:w-[180px] xs:h-[220px] sm:w-[220px] sm:h-[280px] rounded-3xl overflow-hidden shadow-2xl border-4 border-primary z-20">
            <img
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400"
              alt="Patient Care Consultation"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Floating statistics card */}
          <div className="absolute -top-6 left-2 sm:left-6 bg-white border border-card-border shadow-xl rounded-2xl p-4 flex items-center gap-3.5 z-30">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Shield size={20} />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-sans font-bold text-sm text-primary">12+ Years</span>
              <span className="text-[10px] font-semibold text-text-secondary mt-0.5">5,000+ Happy Patients</span>
            </div>
          </div>

        </div>

        {/* Right Column: Copy & Checklist */}
        <div className="flex flex-col items-start text-left">
          
          {/* Eyebrow badge */}
          <span className="inline-block bg-primary/10 text-primary text-[10px] font-bold tracking-[0.15em] uppercase px-4 py-1.5 rounded-full mb-6">
            About Our Clinic
          </span>

          <h2 className="font-sans font-bold text-3xl sm:text-4xl text-text-primary leading-tight tracking-tight mb-6">
            We Provide Best Dental Care For Your Better Health
          </h2>

          <p className="font-sans text-sm text-text-secondary leading-relaxed mb-6">
            At MarshClinic, we believe in patient-centric oral healthcare. Our team combines advanced microscopic precision with state-of-the-art biological architecture. Every patient receives a comprehensive, custom treatment blueprint designed for lifelong health and natural aesthetics.
          </p>

          {/* Checklist */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 w-full">
            {[
              'State-of-the-art equipment',
              'Certified specialist doctors',
              'Flexible appointment scheduling',
              'Emergency care available',
            ].map((item) => (
              <div key={item} className="flex items-center gap-2.5">
                <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Check size={12} className="stroke-[3]" />
                </div>
                <span className="font-sans font-medium text-xs text-text-primary">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Action button */}
          <Link
            href="/about"
            className="bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs rounded-full py-3.5 px-8 hover:shadow-lg transition-all duration-300 cursor-pointer"
          >
            Learn More About Us
          </Link>

        </div>

      </div>
    </section>
  );
}
