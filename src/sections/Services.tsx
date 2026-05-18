'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const services = [
  {
    index: "01",
    name: "Cosmetic Dentistry",
    description: "Our cosmetic services span porcelain veneers, bonding, and custom smile makeovers. We meticulously measure biological facial symmetry to craft raw porcelain restorations that mimic structural enamel layers.",
    image: "https://images.unsplash.com/photo-1579684389782-64d84b5e905d?q=80&w=400&auto=format&fit=crop"
  },
  {
    index: "02",
    name: "Dental Implants",
    description: "Providing high-grade titanium replacements and ceramic crowns. Our micro-guided surgical techniques guarantee exact placement, maximizing structural compatibility and accelerating bone integration.",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=400&auto=format&fit=crop"
  },
  {
    index: "03",
    name: "Orthodontics & Aligners",
    description: "Align your smile discreetly using precision-molded clear thermoplastic aligners. Every set is computed to sub-millimeter tolerances to ensure comfortable, mathematically perfect adjustments.",
    image: "https://images.unsplash.com/photo-1594824432258-299f1fa1c9bd?q=80&w=400&auto=format&fit=crop"
  },
  {
    index: "04",
    name: "Surgical Endodontics",
    description: "Microscopic endodontic therapies designed to save your natural tooth root structure. Operated exclusively under heavy magnification utilizing specialized rotary titanium instruments.",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=400&auto=format&fit=crop"
  }
];

export default function Services() {
  const [expandedIndex, setExpandedIndex] = useState<string | null>(null);

  const toggleRow = (index: string) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section 
      id="services" 
      className="relative py-36 bg-warm-white overflow-hidden flex flex-col items-center"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="max-w-xl mb-24">
          <span className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-travertine mb-6 block">
            SECTION 02 // THE INDEX
          </span>
          <h2 className="font-display text-[3.8rem] text-oxide leading-[1.05] mb-6">
            Surgical Index & Procedures
          </h2>
          <p className="font-body text-base text-oxide/80 leading-[1.8]">
            An archive of our dental offerings, aligned by procedural focus. Click on any discipline to expand detailed specifications.
          </p>
        </div>

        {/* Vertical Indexed Accordion List */}
        <div className="w-full flex flex-col">
          {services.map((service) => {
            const isOpen = expandedIndex === service.index;
            
            return (
              <div 
                key={service.index}
                className="w-full border-b border-travertine/40 relative"
              >
                {/* Thin 0.5px upper line for the first item */}
                {service.index === "01" && (
                  <div className="absolute top-0 left-0 w-full h-[0.5px] bg-travertine/40" />
                )}

                {/* Clickable Row Wrapper */}
                <div
                  onClick={() => toggleRow(service.index)}
                  className="w-full py-8 px-2 flex items-center justify-between cursor-pointer transition-colors duration-200 hover:bg-bone group select-none"
                  data-cursor="hover"
                >
                  {/* Left Column: Number + Decorative Dashes + Service Name */}
                  <div className="flex items-center gap-4 md:gap-8 flex-1">
                    {/* Index Number in mono steel */}
                    <span className="font-mono text-xs md:text-sm text-steel tracking-widest shrink-0">
                      {service.index}
                    </span>

                    {/* Dotted lines filling the space - styled in travertine */}
                    <span className="hidden sm:block flex-1 border-b border-dashed border-travertine/30" />

                    {/* Name in Swiss Grotesque font-sans */}
                    <span className="font-sans text-lg md:text-xl text-oxide tracking-normal shrink-0">
                      {service.name}
                    </span>
                  </div>

                  {/* Right Column: Dash Spacer + Action Trigger [+] in clinic-red */}
                  <div className="flex items-center gap-4 md:gap-8 justify-end ml-4 md:ml-12 shrink-0">
                    <span className="hidden md:block w-36 border-b border-dashed border-travertine/30" />
                    
                    <motion.span 
                      className="font-mono text-base md:text-lg text-clinic-red font-medium"
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {isOpen ? "[×]" : "[+]"}
                    </motion.span>
                  </div>
                </div>

                {/* Expanded Height in-place Accordion */}
                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className="overflow-hidden bg-ivory/20"
                >
                  <div className="px-6 md:px-14 pb-10 pt-4 grid grid-cols-1 md:grid-cols-10 gap-8 items-center border-t border-dashed border-travertine/20">
                    
                    {/* Description Text (6 Columns) */}
                    <div className="col-span-1 md:col-span-6 flex flex-col items-start pr-0 md:pr-10">
                      <span className="font-mono text-[0.6rem] text-travertine tracking-[0.2em] uppercase mb-4">
                        TECHNICAL SPECIFICATIONS
                      </span>
                      <p className="font-body text-base text-oxide leading-[1.8]">
                        {service.description}
                      </p>
                    </div>

                    {/* Right-aligned Inline Image (4 Columns) with scale-sharp crop */}
                    <div className="col-span-1 md:col-span-4 h-56 relative w-full border border-travertine/40 bg-bone">
                      <img 
                        src={service.image} 
                        alt={`${service.name} clinical application`} 
                        className="w-full h-full object-cover grayscale contrast-115"
                      />
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
