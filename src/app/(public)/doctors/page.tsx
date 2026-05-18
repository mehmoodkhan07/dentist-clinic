'use client';

import { useState, useEffect } from 'react';
import { Star, Search, Filter, ShieldCheck, Video, Calendar, Sparkles } from 'lucide-react';
import Link from 'next/link';

interface DoctorType {
  _id: string;
  name: string;
  specialty: string;
  avatar: string;
  rating: number;
  consultationFee: number;
  isActive: boolean;
}

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState<DoctorType[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch('/api/doctors');
        if (res.ok) {
          const data = await res.json();
          setDoctors(data.doctors || []);
        }
      } catch (err) {
        console.error('Error fetching doctors:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const specialties = ['All', 'Cosmetic Dentist', 'Orthodontics Specialist', 'Periodontist', 'Prosthodontist', 'Dental Surgeon'];

  // Filter logic
  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty && doc.isActive;
  });

  return (
    <div className="min-h-screen bg-light-gray-bg relative z-10 py-16 px-6 md:px-12 select-none">
      <div className="max-w-6xl mx-auto flex flex-col gap-12 text-left">
        
        {/* Header Segment */}
        <div className="border-b border-card-border pb-8 flex flex-col gap-3">
          <span className="text-[10px] font-sans font-bold text-primary uppercase tracking-[0.2em]">
            OUR SPECIALISTS / FACULTY DIRECTORY
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-text-primary leading-tight font-normal">
            Oral Architects & Dentists
          </h1>
          <p className="font-sans text-sm text-text-secondary max-w-xl leading-relaxed mt-2">
            Our medical specialists work with advanced microscopy systems, biological preservation methodologies, and curated Swiss clinical excellence.
          </p>
        </div>

        {/* Filters Controls Panel */}
        <div className="bg-white border border-card-border rounded-3xl p-6 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-sm">
          {/* Search bar */}
          <div className="relative w-full lg:max-w-md">
            <input
              type="text"
              placeholder="Search by specialist name or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-light-gray-bg border border-card-border rounded-full py-3 pl-11 pr-5 text-xs text-text-primary outline-none focus:border-primary transition-colors"
            />
            <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary/60" />
          </div>

          {/* Specialty Categories */}
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            {specialties.map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpecialty(spec)}
                className={`py-2 px-4 rounded-full text-[10px] font-bold uppercase transition-all duration-200 cursor-pointer ${
                  selectedSpecialty === spec
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-light-gray-bg text-text-secondary hover:bg-card-border/10'
                }`}
              >
                {spec === 'All' ? 'All Specialists' : spec}
              </button>
            ))}
          </div>
        </div>

        {/* Doctors Grid */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center">
            <span className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <span className="text-xs text-text-secondary mt-3">Syncing medical directories...</span>
          </div>
        ) : filteredDoctors.length === 0 ? (
          <div className="py-20 text-center bg-white border border-card-border rounded-3xl">
            <Search size={36} className="text-card-border mx-auto mb-3" />
            <p className="font-sans text-xs text-text-secondary">No clinic specialists matching this search query found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doc) => (
              <div
                key={doc._id}
                className="bg-white border border-card-border rounded-3xl overflow-hidden shadow-sm flex flex-col transition-all duration-300 hover:shadow-md group"
              >
                {/* Doctor Portrait Header */}
                <div className="w-full h-64 bg-light-gray-bg relative overflow-hidden">
                  <img
                    src={doc.avatar}
                    alt={doc.name}
                    className="w-full h-full object-cover object-top filter transition-all duration-500 group-hover:scale-[1.03] select-none"
                  />
                  {/* Rating tag overlay */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm border border-card-border rounded-full py-1.5 px-3 flex items-center gap-1.5 select-none shadow-sm">
                    <Star size={11} fill="currentColor" className="text-warning" />
                    <span className="font-sans font-bold text-[10px] text-text-primary mt-0.5">{doc.rating.toFixed(1)}</span>
                  </div>
                </div>

                {/* Doctor info Body */}
                <div className="p-6 flex flex-col gap-4 text-left flex-grow">
                  <div className="flex flex-col gap-1">
                    <span className="text-[9px] font-bold text-primary uppercase tracking-widest">{doc.specialty}</span>
                    <h3 className="font-sans font-bold text-base text-text-primary">{doc.name}</h3>
                  </div>

                  <p className="font-sans text-xs text-text-secondary leading-relaxed">
                    Highly experienced oral health consultant specializing in precise diagnostics, microscope treatments, and systemic aesthetic biocompatibility.
                  </p>

                  <div className="flex items-center gap-4 text-[10px] font-sans font-bold text-text-secondary mt-auto pt-4 border-t border-card-border/50">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck size={14} className="text-success" />
                      <span>Certified</span>
                    </div>
                    <div className="flex items-center gap-1.5 border-l border-card-border pl-4">
                      <Video size={14} className="text-primary" />
                      <span>Video Available</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-semibold text-text-secondary uppercase">Consultation Fee</span>
                      <span className="font-sans font-bold text-sm text-text-primary mt-0.5">PKR {doc.consultationFee}</span>
                    </div>
                    
                    <Link
                      href={`/appointment?doctor=${doc._id}`}
                      className="bg-primary hover:bg-primary/95 text-white font-sans font-bold text-[10px] uppercase tracking-wider py-2.5 px-5 rounded-full shadow-sm transition-all"
                    >
                      Book Visit
                    </Link>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
