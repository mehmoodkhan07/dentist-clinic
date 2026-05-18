'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Star, Calendar, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface DoctorType {
  _id: string;
  name: string;
  avatar: string;
  specialty: string;
  rating: number;
  totalReviews: number;
  consultationFee: number;
  isAvailable: boolean;
  availableDays: string[];
}

export default function DoctorsSection() {
  const [doctors, setDoctors] = useState<DoctorType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch('/api/doctors?limit=4');
        if (res.ok) {
          const data = await res.json();
          if (data.doctors && data.doctors.length > 0) {
            setDoctors(data.doctors);
          } else {
            // Set high quality fallback mocks if no DB data has been seeded yet
            setDoctors(fallbackMocks);
          }
        } else {
          setDoctors(fallbackMocks);
        }
      } catch (err) {
        setDoctors(fallbackMocks);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  const fallbackMocks: DoctorType[] = [
    {
      _id: 'doc1',
      name: 'Dr. Sarah Chiswick',
      avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400',
      specialty: 'Cosmetic Dentist',
      rating: 5.0,
      totalReviews: 142,
      consultationFee: 2000,
      isAvailable: true,
      availableDays: ['Monday', 'Tuesday', 'Wednesday'],
    },
    {
      _id: 'doc2',
      name: 'Dr. Aaron Vance',
      avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400',
      specialty: 'Orthodontics Specialist',
      rating: 4.9,
      totalReviews: 98,
      consultationFee: 2500,
      isAvailable: true,
      availableDays: ['Thursday', 'Friday'],
    },
    {
      _id: 'doc3',
      name: 'Dr. Michelle Sterling',
      avatar: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?w=400',
      specialty: 'Periodontist Specialist',
      rating: 5.0,
      totalReviews: 120,
      consultationFee: 3000,
      isAvailable: false,
      availableDays: ['Saturday', 'Sunday'],
    },
    {
      _id: 'doc4',
      name: 'Dr. Kyle Geller',
      avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400',
      specialty: 'Dental Implants Expert',
      rating: 4.8,
      totalReviews: 87,
      consultationFee: 2200,
      isAvailable: true,
      availableDays: ['Monday', 'Thursday'],
    },
  ];

  return (
    <section id="doctors" className="w-full bg-light-gray-bg py-20 lg:py-28 px-6 md:px-12 select-none border-b border-card-border">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Header Block */}
        <div className="text-center max-w-xl mb-16">
          <span className="inline-block bg-primary/10 text-primary text-[10px] font-bold tracking-[0.15em] uppercase px-4 py-1.5 rounded-full mb-4">
            Clinical Specialists
          </span>
          <h2 className="font-sans font-bold text-3xl text-text-primary mb-4">
            Connect With Our Certified Dental Doctors
          </h2>
          <p className="font-sans text-xs text-text-secondary leading-relaxed">
            All our medical personnel hold advanced postgraduate qualifications, maintaining microscopic accuracy and absolute clinical empathy.
          </p>
        </div>

        {/* Doctors Grid (4 columns desktop, 2 tablet, 1 mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mb-12">
          {loading ? (
            Array(4).fill(0).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-[380px] border border-card-border animate-pulse" />
            ))
          ) : (
            doctors.map((doc) => (
              <div
                key={doc._id}
                className="bg-white border border-card-border rounded-2xl overflow-hidden shadow-sm hover-lift flex flex-col"
              >
                {/* Doctor Portrait Image */}
                <div className="h-[200px] w-full overflow-hidden relative bg-light-gray-bg border-b border-card-border">
                  <img
                    src={doc.avatar || 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400'}
                    alt={doc.name}
                    className="w-full h-full object-cover object-top hover:scale-102 transition-transform duration-500"
                  />
                  
                  {/* Availability indicator badge */}
                  <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm rounded-full py-1 px-3 border border-white/20 flex items-center gap-1.5">
                    <div className={`w-2 h-2 rounded-full ${doc.isAvailable ? 'bg-success animate-pulse' : 'bg-text-secondary/40'}`} />
                    <span className="font-sans font-semibold text-[9px] text-text-primary">
                      {doc.isAvailable ? 'Available Today' : `Next: ${doc.availableDays[0] || 'Monday'}`}
                    </span>
                  </div>
                </div>

                {/* Info Content Panel */}
                <div className="p-5 text-left flex flex-col flex-grow">
                  <h3 className="font-sans font-bold text-sm text-text-primary truncate">
                    {doc.name}
                  </h3>
                  
                  <span className="inline-block bg-primary/5 text-primary text-[9px] font-bold uppercase tracking-wider rounded-md py-1 px-2.5 mt-1.5 self-start">
                    {doc.specialty}
                  </span>

                  {/* Stars Rating bar */}
                  <div className="flex items-center gap-1.5 mt-3.5">
                    <div className="flex items-center text-warning">
                      {Array(5).fill(0).map((_, i) => (
                        <Star key={i} size={11} fill={i < Math.floor(doc.rating) ? 'currentColor' : 'none'} className="stroke-[2.5]" />
                      ))}
                    </div>
                    <span className="font-mono text-[9px] font-bold text-text-primary">
                      {doc.rating.toFixed(1)}
                    </span>
                    <span className="text-[9px] text-text-secondary/60">
                      ({doc.totalReviews} reviews)
                    </span>
                  </div>

                  {/* Booking CTA Button */}
                  <Link
                    href={`/appointment?doctor=${doc._id}`}
                    className="w-full bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-[11px] rounded-full py-2.5 flex items-center justify-center gap-2 hover:shadow-md transition-all duration-300 mt-5 border border-primary select-none cursor-pointer"
                  >
                    <Calendar size={13} />
                    <span>Book Appointment</span>
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>

        {/* View All Button */}
        <Link
          href="/doctors"
          className="bg-white border border-card-border hover:border-primary text-text-primary font-sans font-semibold text-xs rounded-full py-3.5 px-8 flex items-center gap-2 hover:shadow-md transition-all duration-300 cursor-pointer"
        >
          <span>View All Doctors</span>
          <ArrowRight size={14} className="text-primary" />
        </Link>

      </div>
    </section>
  );
}
