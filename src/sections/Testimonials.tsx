'use client';

const testimonials = [
  {
    id: 1,
    name: "Eleanor Pena",
    text: "The most comfortable dental experience I have ever had. The staff is incredibly professional, and the spatial design feels more like a quiet gallery than a clinical environment. Precision is felt in every detail.",
    verdict: "Highly recommended · 5 visits",
    offset: false
  },
  {
    id: 2,
    name: "Robert Fox",
    text: "Dr. Chen rebuilt my smile using custom zirconia implants. The digital cross-section planning was extremely detailed, and the result mirrors natural biology. The Swiss standard of care is real.",
    verdict: "Exceptional clinical care · 8 visits",
    offset: true
  },
  {
    id: 3,
    name: "Jane Cooper",
    text: "I have always suffered from severe clinical anxiety, but the silence and absolute calm of the Karachi clinic puts you completely at peace. The team treats dentistry as a high-end form of craft.",
    verdict: "Calm atmosphere · 4 visits",
    offset: false
  }
];

export default function Testimonials() {
  return (
    <section 
      id="testimonials" 
      className="relative py-36 bg-bone overflow-hidden flex flex-col items-center border-t border-b border-travertine/30"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="max-w-xl mb-24">
          <span className="font-mono text-[0.65rem] tracking-[0.25em] uppercase text-travertine mb-6 block">
            SECTION 04 // MARGINALIA
          </span>
          <h2 className="font-display text-[3.8rem] text-oxide leading-[1.05] mb-6">
            Patient Annotations
          </h2>
          <p className="font-body text-base text-oxide/80 leading-[1.8]">
            Verbatim notes documented in the margins of our clinical journal, illustrating our patient relations and clinical expertise.
          </p>
        </div>

        {/* Stacked Visual Zigzag Testimonial Grid */}
        <div className="flex flex-col gap-16 w-full relative">
          {testimonials.map((item) => (
            <div 
              key={item.id}
              className="w-full flex"
              style={{
                justifyContent: item.offset ? "flex-end" : "flex-start"
              }}
            >
              {/* Testimonial card styled as a margin annotation */}
              {/* Alternating left offsets create a visual zigzag */}
              <div 
                className="w-full md:w-[85%] border-l-2 border-clinic-red pl-6 py-2 flex flex-col items-start"
              >
                {/* Single sentence verdict in mono */}
                <span className="font-mono text-[0.68rem] text-steel uppercase tracking-[0.15em] mb-3 select-none">
                  {item.verdict}
                </span>

                {/* Annotation Text in Lora italic (Tiempos Text style) */}
                <p className="font-body italic text-lg text-oxide leading-[1.8] mb-4">
                  “{item.text}”
                </p>

                {/* Patient name in small caps grotesque */}
                <span className="font-sans text-[0.7rem] tracking-[0.25em] uppercase text-oxide font-medium">
                  — {item.name}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
