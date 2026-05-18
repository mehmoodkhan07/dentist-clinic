'use client';

import { useRouter } from 'next/navigation';
import { 
  Flame, HeartPulse, Sparkles, Activity, Baby, Brain, 
  UserRound, Eye, Headphones, HelpCircle, ShieldAlert, Thermometer 
} from 'lucide-react';

export default function SpecialtyIcons() {
  const router = useRouter();

  const specialties = [
    { name: 'Dentist', icon: <Sparkles size={22} className="text-primary" />, slug: 'Dentist' },
    { name: 'Cardiologist', icon: <HeartPulse size={22} className="text-danger" />, slug: 'Cardiologist' },
    { name: 'Dermatologist', icon: <Flame size={22} className="text-warning" />, slug: 'Dermatologist' },
    { name: 'Orthopedic', icon: <Activity size={22} className="text-success" />, slug: 'Orthopedic' },
    { name: 'Pediatrics', icon: <Baby size={22} className="text-accent" />, slug: 'Pediatrics' },
    { name: 'Neurologist', icon: <Brain size={22} className="text-indigo-600" />, slug: 'Neurologist' },
    { name: 'Gynecologist', icon: <UserRound size={22} className="text-pink-500" />, slug: 'Gynecologist' },
    { name: 'Ophthalmologist', icon: <Eye size={22} className="text-teal-600" />, slug: 'Ophthalmologist' },
    { name: 'ENT Specialist', icon: <Headphones size={22} className="text-orange-500" />, slug: 'ENT' },
    { name: 'Psychiatrist', icon: <HelpCircle size={22} className="text-purple-600" />, slug: 'Psychiatrist' },
    { name: 'General Practice', icon: <Thermometer size={22} className="text-blue-500" />, slug: 'General' },
    { name: 'Emergency Care', icon: <ShieldAlert size={22} className="text-danger" />, slug: 'Emergency' },
  ];

  const handleSpecialtyClick = (slug: string) => {
    router.push(`/doctors?specialty=${encodeURIComponent(slug)}`);
  };

  return (
    <section className="w-full bg-white py-12 px-6 md:px-12 select-none border-b border-card-border">
      <div className="max-w-7xl mx-auto">
        <h3 className="font-sans font-bold text-sm text-text-secondary uppercase tracking-widest text-center mb-10">
          Browse Doctors By Specialty
        </h3>

        {/* Horizontal scrollable row */}
        <div className="flex items-center gap-6 overflow-x-auto pb-4 no-scrollbar scroll-smooth">
          {specialties.map((spec) => (
            <button
              key={spec.name}
              onClick={() => handleSpecialtyClick(spec.slug)}
              className="flex-col items-center justify-center shrink-0 w-28 h-32 bg-light-gray-bg border border-card-border hover:border-primary hover:bg-white rounded-2xl cursor-pointer hover-lift flex"
            >
              {/* Circular icon container */}
              <div className="w-12 h-12 rounded-full bg-white border border-card-border/50 flex items-center justify-center shadow-sm mb-3">
                {spec.icon}
              </div>
              <span className="font-sans font-semibold text-[11px] text-text-primary text-center px-2 truncate w-full">
                {spec.name}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
