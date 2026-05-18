'use client';

import { motion } from 'framer-motion';

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Jenkins",
    specialty: "Chief Orthodontist",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop",
    details: [
      { label: "EXPERIENCE", value: "15 YEARS" },
      { label: "DEGREES", value: "DDS, ORTHODONTICS, COLUMBIA" },
      { label: "ROLE", value: "CLINICAL FOUNDING FELLOW" }
    ]
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialty: "Implantologist",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop",
    details: [
      { label: "EXPERIENCE", value: "12 YEARS" },
      { label: "DEGREES", value: "DDS, SURGERY, ZURICH" },
      { label: "ROLE", value: "CHIEF IMPLANTOLOGIST" }
    ]
  },
  {
    id: 3,
    name: "Dr. Emily Carter",
    specialty: "Cosmetic Specialist",
    image: "https://images.unsplash.com/photo-1594824432258-299f1fa1c9bd?q=80&w=600&auto=format&fit=crop",
    details: [
      { label: "EXPERIENCE", value: "08 YEARS" },
      { label: "DEGREES", value: "DDS, AESTHETICS, TOKYO" },
      { label: "ROLE", value: "SURGICAL COSMETOLOGIST" }
    ]
  }
];

export default function Doctors() {
  return (
    <section 
      id="doctors" 
      className="relative py-36 bg-warm-white overflow-hidden flex flex-col items-center"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="max-w-xl mb-24">
          <span className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-travertine mb-6 block">
            SECTION 03 // THE SPECIALISTS
          </span>
          <h2 className="font-display text-[3.8rem] text-oxide leading-[1.05] mb-6">
            Medical Faculty Portfolio
          </h2>
          <p className="font-body text-base text-oxide/80 leading-[1.8]">
            An overview of our surgical leadership, dedicated to clinical precision and modern dental aesthetics.
          </p>
        </div>

        {/* Horizontal Band Masthead List */}
        <div className="w-full flex flex-col">
          {doctors.map((doctor) => (
            <div 
              key={doctor.id}
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 py-10 items-center border-b border-travertine/40 relative group hover:bg-ivory/10 transition-colors"
            >
              {/* Left Column: Name & Specialty (5/12 grid columns) */}
              <div className="col-span-1 lg:col-span-5 flex flex-col items-start transition-transform duration-300 transform group-hover:-translate-x-1 pl-2">
                {/* Large Editorial Serif Name */}
                <h3 className="font-display text-3xl md:text-[2.75rem] text-oxide leading-none tracking-tight mb-3">
                  {doctor.name}
                </h3>
                {/* Small Caps Grotesque Specialty */}
                <span className="font-sans text-[0.7rem] tracking-[0.25em] uppercase text-clinic-red">
                  {doctor.specialty}
                </span>
              </div>

              {/* Center Column: Long-exposure artistic eye crop portrait (3/12 grid columns) */}
              <div className="col-span-1 lg:col-span-3 flex justify-start lg:justify-center items-center">
                {/* Cropped strictly to eyes/forehead, blurred by default, sharpens on hover */}
                <div className="w-full max-w-[240px] aspect-[2.8/1] relative overflow-hidden bg-bone border border-travertine/30 transition-all duration-500">
                  <img 
                    src={doctor.image} 
                    alt={`${doctor.name} close-up portrait`} 
                    className="w-full h-full object-cover object-top grayscale filter blur-[3.5px] transition-all duration-500 group-hover:blur-0 group-hover:scale-105"
                  />
                </div>
              </div>

              {/* Right Column: Mono Data Table (4/12 grid columns) */}
              <div className="col-span-1 lg:col-span-4 flex flex-col items-stretch pr-2">
                <div className="w-full font-mono text-[0.68rem] tracking-wide space-y-2.5">
                  {doctor.details.map((detail, idx) => (
                    <div 
                      key={idx}
                      className="flex justify-between items-baseline border-b border-dashed border-travertine/20 pb-1.5"
                    >
                      <span className="text-travertine">{detail.label}</span>
                      <span className="text-steel font-medium text-right ml-4">
                        {detail.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
