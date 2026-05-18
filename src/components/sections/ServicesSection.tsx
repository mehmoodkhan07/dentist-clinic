'use client';

import Link from 'next/link';
import { 
  Sparkles, Smile, ShieldCheck, Activity, 
  Settings, Baby, AlertTriangle, ShieldAlert, ArrowRight 
} from 'lucide-react';

export default function ServicesSection() {
  const services = [
    {
      name: 'Cosmetic Dentistry',
      slug: 'cosmetic-dentistry',
      icon: <Sparkles size={22} className="text-primary" />,
      desc: 'Enhance your natural smile aesthetics with advanced porcelain veneers and bonding.',
    },
    {
      name: 'Teeth Whitening',
      slug: 'teeth-whitening',
      icon: <Smile size={22} className="text-accent" />,
      desc: 'Achieve quick brightness changes with our clinically supervised laser bleaching protocols.',
    },
    {
      name: 'Dental Implants',
      slug: 'dental-implants',
      icon: <ShieldCheck size={22} className="text-success" />,
      desc: 'Permanently restore missing teeth using premium Swiss titanium anchors and custom crowns.',
    },
    {
      name: 'Root Canal Therapy',
      slug: 'root-canal-therapy',
      icon: <Activity size={22} className="text-indigo-600" />,
      desc: 'Save severely damaged or infected teeth with microscopic, painless endodontic therapy.',
    },
    {
      name: 'Orthodontics',
      slug: 'orthodontics',
      icon: <Settings size={22} className="text-warning" />,
      desc: 'Align jaws and straighten teeth with modern Invisalign clear trays or ceramic braces.',
    },
    {
      name: 'Pediatric Dentistry',
      slug: 'pediatric-dentistry',
      icon: <Baby size={22} className="text-pink-500" />,
      desc: 'Ensure healthy oral developments in children with gentle dental examinations.',
    },
    {
      name: 'Emergency Dental Care',
      slug: 'emergency-care',
      icon: <ShieldAlert size={22} className="text-danger" />,
      desc: 'Get immediate attention for toothaches, structural fractures, and soft tissue damage.',
    },
    {
      name: 'Preventive Care',
      slug: 'preventive-care',
      icon: <ShieldCheck size={22} className="text-teal-600" />,
      desc: 'Preserve dental health with routine cleanings, plaque scalings, and fluoride apps.',
    },
  ];

  return (
    <section className="w-full bg-white py-20 lg:py-28 px-6 md:px-12 select-none border-b border-card-border">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Header Block */}
        <div className="text-center max-w-xl mb-16">
          <span className="inline-block bg-primary/10 text-primary text-[10px] font-bold tracking-[0.15em] uppercase px-4 py-1.5 rounded-full mb-4">
            Our Dental Services
          </span>
          <h2 className="font-sans font-bold text-3xl text-text-primary mb-4">
            Specialist Treatments For Complete Oral Health
          </h2>
          <p className="font-sans text-xs text-text-secondary leading-relaxed">
            Choose from a comprehensive directory of clinical treatments, handled with extreme biological care and surgical precision.
          </p>
        </div>

        {/* Services Grid (3 Columns desktop, 2 tablet, 1 mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-12">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="flex flex-col items-start text-left bg-light-gray-bg border border-card-border rounded-2xl p-6 transition-all duration-300 hover-lift relative group overflow-hidden border-b-3 border-b-transparent hover:border-b-primary"
            >
              {/* Icon Container */}
              <div className="w-11 h-11 rounded-full bg-white border border-card-border/50 flex items-center justify-center shadow-sm mb-5">
                {service.icon}
              </div>

              <h3 className="font-sans font-bold text-sm text-text-primary mb-3">
                {service.name}
              </h3>

              <p className="font-sans text-[11px] text-text-secondary leading-relaxed mb-6">
                {service.desc}
              </p>

              {/* Read More link */}
              <div className="flex items-center gap-1.5 font-sans font-semibold text-[10px] text-primary mt-auto group-hover:translate-x-1.5 transition-transform duration-300">
                <span>Learn More</span>
                <ArrowRight size={12} />
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <Link
          href="/services"
          className="bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs rounded-full py-3.5 px-8 hover:shadow-lg transition-all duration-300 cursor-pointer"
        >
          View All Services
        </Link>

      </div>
    </section>
  );
}
