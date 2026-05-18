'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section
      id="about"
      className="relative py-36 bg-warm-white overflow-hidden flex flex-col items-center"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full mb-28">

        {/* Golden Ratio Split Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-16 items-start">

          {/* Left Column — Museum Label Typography (40% / 4 columns) */}
          <div className="lg:col-span-4 flex flex-col items-start pr-0 lg:pr-8">
            <span className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-travertine mb-6">
              SECTION 01 // HISTORICAL ARCHIVE
            </span>

            {/* Founding year in large mono */}
            <div className="font-mono text-6xl font-medium text-oxide tracking-tight mb-8">
              EST. 2012
            </div>

            {/* 3-sentence clinic history in Lora reading serif */}
            <p className="font-body text-lg text-oxide leading-[1.85] mb-12">
              MarshClinic was established with a singular objective: to strip dental care of its clinical anxiety and replace it with organic architectural quietude. Over the last fourteen years, we have served as a sanctuary of oral restoration, blending Swiss diagnostic rigour with the tactile warmth of natural oakwood finishes. Every restoration we perform is an intimate dialogue between custom metallurgy, biological structure, and human empathy.
            </p>

            {/* Achievement data set as a typographic table — aligned numbers, labeled categories, no charts */}
            <span className="font-sans text-[0.65rem] tracking-[0.2em] uppercase text-travertine mb-4 w-full text-left">
              CLINICAL COORDINATES
            </span>
            <div className="w-full font-mono text-xs border-t border-b border-travertine/40 py-6 space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-travertine">PATIENTS REGISTERED</span>
                <span className="text-steel">5,142</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-travertine">TOTAL CLINICAL SPECIALISTS</span>
                <span className="text-steel">15</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-travertine">SUCCESSFUL IMPLANT RATE</span>
                <span className="text-steel">99.8%</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-travertine">FOUNDING FELLOWS</span>
                <span className="text-steel">03</span>
              </div>
            </div>
          </div>

          {/* Right Column — 2x3 Flush Image Mosaic (60% / 6 columns) */}
          {/* Gaps are 0px, border radius is 0px */}
          <div className="lg:col-span-6 w-full relative">
            <span className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-travertine mb-6 block lg:hidden">
              VISUAL RECORD
            </span>

            <div className="grid grid-cols-3 gap-0 border border-travertine/30 bg-bone">
              {/* Image 1: Top-Left Large (spans 2 columns, spans 2 rows) */}
              <div className="col-span-2 row-span-2 aspect-square relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop"
                  alt="Surgical tray and minimalist concrete walls, Scandinavian dental studio"
                  className="w-full h-full object-cover grayscale contrast-110 transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Image 2: Top-Right (1x1) */}
              <div className="aspect-square relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=400&auto=format&fit=crop"
                  alt="Precise orthodontic brackets"
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Image 3: Center-Right (1x1) */}
              <div className="aspect-square relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1579684389782-64d84b5e905d?q=80&w=400&auto=format&fit=crop"
                  alt="Microscopic details of ivory dental veneers"
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Image 4: Bottom-Left (1x1) */}
              <div className="aspect-square relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=400&auto=format&fit=crop"
                  alt="Warm ambient oakwood clinic lighting shadows"
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Image 5: Bottom-Center (1x1) */}
              <div className="aspect-square relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1512223792601-592a9809eed4?q=80&w=400&auto=format&fit=crop"
                  alt="Raw porcelain teeth model under warm studio lighting"
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Image 6: Bottom-Right (1x1) */}
              <div className="aspect-square relative overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1616886220360-a2b1b3d69e96?q=80&w=400&auto=format&fit=crop"
                  alt="Pure architectural shadows and travertine lines"
                  className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Counters appearing on scroll - Left-aligned, mono font, large, clean and cold */}
            <div className="grid grid-cols-3 gap-6 mt-12 w-full">
              <div>
                <span className="font-mono text-4xl font-light text-oxide block">14+</span>
                <span className="font-sans text-[0.6rem] tracking-[0.15em] uppercase text-travertine mt-1 block">Years Active</span>
              </div>
              <div>
                <span className="font-mono text-4xl font-light text-oxide block">0%</span>
                <span className="font-sans text-[0.6rem] tracking-[0.15em] uppercase text-travertine mt-1 block">General Anesthesia</span>
              </div>
              <div>
                <span className="font-mono text-4xl font-light text-oxide block">100%</span>
                <span className="font-sans text-[0.6rem] tracking-[0.15em] uppercase text-travertine mt-1 block">Biocompatible Metals</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Quote Separator: centering, travertine color, full-width, editorial display serif */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="w-full text-center px-6 py-12 border-t border-b border-travertine/30 mt-16 select-none bg-ivory/30"
      >
        <span className="font-display italic text-3xl md:text-[2.85rem] text-travertine leading-tight tracking-wide block max-w-4xl mx-auto">
          “Precision is a form of care.”
        </span>
      </motion.div>
    </section>
  );
}
