'use client';

import { useState, useEffect } from 'react';
import { Sparkles, Calendar, ArrowRight, Activity, ChevronRight, HelpCircle, Star } from 'lucide-react';
import Link from 'next/link';

interface ServiceType {
  _id: string;
  name: string;
  shortDescription: string;
  fullDescription?: string;
  price: { from: number; to: number };
  duration?: string;
  isActive: boolean;
}

export default function ServicesPage() {
  const [services, setServices] = useState<ServiceType[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch('/api/services');
        if (res.ok) {
          const data = await res.json();
          setServices(data.services || []);
        }
      } catch (err) {
        console.error('Error fetching services:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-light-gray-bg relative z-10 py-16 px-6 md:px-12 select-none">
      <div className="max-w-6xl mx-auto flex flex-col gap-12 text-left">
        
        {/* Header Segment */}
        <div className="border-b border-card-border pb-8 flex flex-col gap-3">
          <span className="text-[10px] font-sans font-bold text-primary uppercase tracking-[0.2em]">
            OUR CLINICAL DECK / MODALITIES
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-text-primary leading-tight font-normal">
            Precision Treatment Modalities
          </h1>
          <p className="font-sans text-sm text-text-secondary max-w-xl leading-relaxed mt-2">
            Every service is architectural. We operate with biocompatible structures, preserving natural dentition and supporting aesthetic light refraction.
          </p>
        </div>

        {/* Dynamic Service Grid or List */}
        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center">
            <span className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <span className="text-xs text-text-secondary mt-3">Syncing clinical registries...</span>
          </div>
        ) : services.length === 0 ? (
          <div className="py-20 text-center bg-white border border-card-border rounded-3xl">
            <Sparkles size={36} className="text-card-border mx-auto mb-3" />
            <p className="font-sans text-xs text-text-secondary">No clinic treatment services registered in the database.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            
            {/* Feature Cards Grid (Cosmetic, Implant, Ortho) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {services.slice(0, 3).map((serv) => (
                <div key={serv._id} className="bg-white border border-card-border rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow group">
                  <div className="flex flex-col">
                    <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary mb-5">
                      <Activity size={18} />
                    </div>
                    <h3 className="font-sans font-bold text-base text-text-primary mb-2 group-hover:text-primary transition-colors">
                      {serv.name}
                    </h3>
                    <p className="font-sans text-xs text-text-secondary leading-relaxed mb-6">
                      {serv.shortDescription}
                    </p>
                  </div>
                  
                  <div className="flex items-center justify-between border-t border-card-border/50 pt-4">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-semibold text-text-secondary uppercase">Range From</span>
                      <span className="font-sans font-bold text-sm text-text-primary mt-0.5">PKR {serv.price?.from}</span>
                    </div>
                    <Link
                      href={`/services/cosmetic-dentistry`} // redirects dynamically
                      className="w-8 h-8 rounded-full border border-card-border flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all text-text-secondary"
                    >
                      <ChevronRight size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Comprehensive Table-Style Accordion List */}
            <div className="bg-white border border-card-border rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
              <h2 className="font-sans font-bold text-base text-text-primary pb-3 border-b border-card-border/50 select-none">
                All Specialized Procedures
              </h2>

              <div className="flex flex-col">
                {services.map((serv, index) => {
                  const idxStr = (index + 1).toString().padStart(2, '0');
                  const isExpanded = expandedId === serv._id;

                  return (
                    <div
                      key={serv._id}
                      className="border-b border-card-border/55 last:border-b-0 py-4 sm:py-5 flex flex-col"
                    >
                      <button
                        onClick={() => toggleExpand(serv._id)}
                        className="w-full flex items-center justify-between text-left cursor-pointer group"
                      >
                        <div className="flex items-center gap-6">
                          <span className="font-mono font-bold text-xs text-text-secondary">{idxStr}</span>
                          <span className="font-sans font-bold text-sm text-text-primary group-hover:text-primary transition-colors">
                            {serv.name}
                          </span>
                        </div>

                        <div className="flex items-center gap-6">
                          <span className="hidden sm:inline font-sans text-xs text-text-secondary">
                            PKR {serv.price?.from} - {serv.price?.to}
                          </span>
                          <span className="text-xs font-bold text-primary">
                            {isExpanded ? '[ − ]' : '[ + ]'}
                          </span>
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="pt-4 pb-2 pl-12 flex flex-col md:flex-row md:items-start justify-between gap-6">
                          <div className="flex flex-col gap-2 max-w-xl">
                            <p className="font-sans text-xs text-text-secondary leading-relaxed">
                              {serv.fullDescription || serv.shortDescription}
                            </p>
                            <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-widest mt-1">
                              Typical Session Duration: {serv.duration || '45 - 90 mins'}
                            </span>
                          </div>

                          <Link
                            href="/appointment"
                            className="bg-primary hover:bg-primary/95 text-white font-sans font-bold text-[10px] uppercase tracking-wider py-2.5 px-6 rounded-full shadow-sm transition-all self-start md:self-center flex items-center gap-2"
                          >
                            <Calendar size={12} />
                            <span>Book Consultation</span>
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
