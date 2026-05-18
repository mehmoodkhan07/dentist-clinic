'use client';

export default function Contact() {

  // High-fidelity Custom Line-Drawn Neighborhood Site Map SVG
  const ArchitectureSiteMap = () => (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-travertine"
      aria-label="Clinic neighborhood site plan map schematic"
    >
      {/* Outer Border Frame */}
      <rect x="10" y="10" width="380" height="380" stroke="currentColor" strokeWidth="0.75" />

      {/* Subtle Coordinate Grid Lines */}
      <line x1="10" y1="100" x2="390" y2="100" stroke="currentColor" strokeWidth="0.3" strokeDasharray="3 6" />
      <line x1="10" y1="200" x2="390" y2="200" stroke="currentColor" strokeWidth="0.3" strokeDasharray="3 6" />
      <line x1="10" y1="300" x2="390" y2="300" stroke="currentColor" strokeWidth="0.3" strokeDasharray="3 6" />

      <line x1="100" y1="10" x2="100" y2="390" stroke="currentColor" strokeWidth="0.3" strokeDasharray="3 6" />
      <line x1="200" y1="10" x2="200" y2="390" stroke="currentColor" strokeWidth="0.3" strokeDasharray="3 6" />
      <line x1="300" y1="10" x2="300" y2="390" stroke="currentColor" strokeWidth="0.3" strokeDasharray="3 6" />

      {/* Neighborhood Street Blocks */}
      {/* Avenue A / Clifton Road */}
      <line x1="10" y1="250" x2="390" y2="250" stroke="currentColor" strokeWidth="2.5" />
      <line x1="10" y1="275" x2="390" y2="275" stroke="currentColor" strokeWidth="0.75" />

      {/* Street 5 / Block 5 Crossway */}
      <line x1="150" y1="10" x2="150" y2="390" stroke="currentColor" strokeWidth="2" />
      <line x1="170" y1="10" x2="170" y2="390" stroke="currentColor" strokeWidth="0.75" />

      {/* Secondary Diagonal Pathway */}
      <line x1="10" y1="80" x2="280" y2="390" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />

      {/* Buildings & Physical Parcels */}
      {/* Parcel A */}
      <rect x="40" y="60" width="70" height="90" stroke="currentColor" strokeWidth="0.75" fill="none" />
      <line x1="40" y1="60" x2="110" y2="150" stroke="currentColor" strokeWidth="0.3" />

      {/* Parcel B */}
      <rect x="220" y="40" width="120" height="80" stroke="currentColor" strokeWidth="0.75" fill="none" />

      {/* Parcel C (The Clinic Block) */}
      <rect x="200" y="160" width="90" height="60" stroke="currentColor" strokeWidth="1.25" fill="rgba(201, 190, 168, 0.05)" />

      {/* Parcel D */}
      <rect x="40" y="300" width="90" height="60" stroke="currentColor" strokeWidth="0.75" fill="none" />

      {/* Architectural Text Labels in Mono font */}
      <text x="20" y="240" fill="currentColor" fontFamily="var(--font-mono)" fontSize="6" letterSpacing="0.1em">CLIFTON ROAD</text>
      <text x="110" y="50" fill="currentColor" fontFamily="var(--font-mono)" fontSize="6" letterSpacing="0.15em">BLOCK 5</text>
      <text x="210" y="150" fill="currentColor" fontFamily="var(--font-mono)" fontSize="5.5" letterSpacing="0.05em">FACULTY PLOT // C-12</text>
      <text x="20" y="28" fill="currentColor" fontFamily="var(--font-mono)" fontSize="6" letterSpacing="0.05em">24° 51' 36\" N  /  67° 00' 36\" E</text>
      <text x="310" y="375" fill="currentColor" fontFamily="var(--font-mono)" fontSize="5.5" letterSpacing="0.1em">SCALE 1 : 500</text>

      {/* Target Crosshairs for Clinic Location */}
      <circle cx="245" cy="190" r="14" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
      <line x1="245" y1="170" x2="245" y2="210" stroke="currentColor" strokeWidth="0.5" />
      <line x1="225" y1="190" x2="265" y2="190" stroke="currentColor" strokeWidth="0.5" />

      {/* Glowing Clinic Location Marker Dot - Saturated Red or Oxide Accent */}
      <circle cx="245" cy="190" r="4.5" fill="#C44B3A" />

      {/* Indicator Line pointing to Clinic */}
      <path d="M245,190 L290,140 L340,140" stroke="#C44B3A" strokeWidth="0.75" strokeLinecap="round" />
      <text x="295" y="134" fill="#C44B3A" fontFamily="var(--font-mono)" fontSize="6.5" fontWeight="bold" letterSpacing="0.15em">THE CLINIC</text>
    </svg>
  );

  return (
    <section
      id="contact"
      className="relative py-36 bg-warm-white overflow-hidden flex flex-col items-center border-t border-travertine/30"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">

        {/* Section Header */}
        <div className="max-w-xl mb-24">
          <span className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-travertine mb-6 block">
            SECTION 06 // SITE COORDINATES
          </span>
          <h2 className="font-display text-[3.8rem] text-oxide leading-[1.05] mb-6">
            Physical Coordinates
          </h2>
          <p className="font-body text-base text-oxide/80 leading-[1.8]">
            Reference our geographic neighborhood schematic and spatial details below to facilitate navigation.
          </p>
        </div>

        {/* Site Map & Coordinates Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-10 gap-16 items-center">

          {/* Left Column: Line-drawn neighborhood schematic SVG map (40% / 4 columns) */}
          <div className="lg:col-span-4 w-full aspect-square bg-ivory/20 border border-travertine/40 relative p-4 flex items-center justify-center">
            <ArchitectureSiteMap />
          </div>

          {/* Right Column: Tabbed coordinate data tables in Fira Mono (60% / 6 columns) */}
          <div className="lg:col-span-6 w-full flex flex-col pl-0 lg:pl-10">
            <div className="w-full space-y-12">

              {/* Address */}
              <div className="flex flex-col items-stretch">
                <span className="font-sans text-[0.68rem] tracking-[0.25em] uppercase text-oxide font-semibold mb-4">
                  ADDRESS ——————————————————————————————————————
                </span>
                <div className="font-mono text-sm text-steel leading-[1.8] pl-2">
                  <p>12 Clifton Road, Karachi</p>
                  <p>Block 5, Clifton</p>
                  <p>Sindh, Pakistan</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex flex-col items-stretch">
                <span className="font-sans text-[0.68rem] tracking-[0.25em] uppercase text-oxide font-semibold mb-4">
                  HOURS ————————————————————————————————————————
                </span>
                <div className="font-mono text-sm text-steel leading-[1.8] pl-2 space-y-1 max-w-sm">
                  <div className="flex justify-between">
                    <span>Mon – Thu</span>
                    <span>09:00 – 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Fri</span>
                    <span>09:00 – 13:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sat</span>
                    <span>10:00 – 15:00</span>
                  </div>
                  <div className="flex justify-between text-clinic-red">
                    <span>Sun</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>

              {/* Connect */}
              <div className="flex flex-col items-stretch">
                <span className="font-sans text-[0.68rem] tracking-[0.25em] uppercase text-oxide font-semibold mb-4">
                  CONNECT ——————————————————————————————————————
                </span>
                <div className="font-mono text-sm text-steel leading-[1.8] pl-2">
                  <p>Phone:    +92 21 000 0000</p>
                  <p>Direct:   +92 21 000 0001</p>
                  <p>Email:    hello@MarshClinic.com</p>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
