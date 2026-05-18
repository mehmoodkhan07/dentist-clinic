'use client';

import { useEffect, useState, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface TestimonialType {
  _id: string;
  patientName: string;
  patientAvatar: string;
  treatment: string;
  rating: number;
  review: string;
}

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<TestimonialType[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await fetch('/api/testimonials');
        if (res.ok) {
          const data = await res.json();
          if (data.testimonials && data.testimonials.length > 0) {
            setTestimonials(data.testimonials);
          } else {
            setTestimonials(fallbackMocks);
          }
        } else {
          setTestimonials(fallbackMocks);
        }
      } catch (err) {
        setTestimonials(fallbackMocks);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  const fallbackMocks: TestimonialType[] = [
    {
      _id: 't1',
      patientName: 'Ayesha Malik',
      patientAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100',
      treatment: 'Teeth Whitening',
      rating: 5,
      review: 'I had an absolutely amazing laser whitening session at MarshClinic. The results are incredibly bright, and the procedure was completely pain-free. The clinic design feels like a luxury resort!',
    },
    {
      _id: 't2',
      patientName: 'Zainab Siddiqui',
      patientAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
      treatment: 'Invisalign Alignment',
      rating: 5,
      review: 'Their clear alignment mapping is extremely advanced! The 3D printing simulation of my jaw alignment was fascinating. The clinic is highly modern, and the doctors are exceptionally professional.',
    },
    {
      _id: 't3',
      patientName: 'Omar Farooq',
      patientAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
      treatment: 'Dental Implants Restoration',
      rating: 5,
      review: 'Recovering a broken tooth with a premium titanium implant was handled with supreme care. The microscopic alignment and crowns mapping match my natural enamel perfectly.',
    },
  ];

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    if (testimonials.length > 0) {
      timeoutRef.current = setTimeout(
        () =>
          setActiveIndex((prevIndex) =>
            prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
          ),
        5000
      );
    }
    return () => {
      resetTimeout();
    };
  }, [activeIndex, testimonials.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  if (loading) {
    return (
      <div className="w-full h-80 bg-white border-b border-card-border animate-pulse flex items-center justify-center text-xs text-text-secondary">
        Loading clinical testimonials...
      </div>
    );
  }

  const current = testimonials[activeIndex];

  return (
    <section className="w-full bg-white py-20 lg:py-28 px-6 md:px-12 select-none border-b border-card-border">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Header Block */}
        <div className="text-center mb-12">
          <span className="inline-block bg-primary/10 text-primary text-[10px] font-bold tracking-[0.15em] uppercase px-4 py-1.5 rounded-full mb-4">
            Patient Testimonials
          </span>
          <h2 className="font-sans font-bold text-3xl text-text-primary">
            Loved By Over 5,000 Happy Recoveries
          </h2>
        </div>

        {/* Carousel Container */}
        {current && (
          <div className="w-full bg-light-gray-bg border border-card-border rounded-3xl p-8 sm:p-10 relative shadow-md">
            
            {/* Top-Right Decorative Quote Icon */}
            <div className="absolute top-6 right-6 text-primary/10">
              <Quote size={60} className="stroke-[1.5]" />
            </div>

            <div className="flex flex-col text-left">
              {/* Star Indicators */}
              <div className="flex items-center text-warning mb-6">
                {Array(5).fill(0).map((_, i) => (
                  <Star key={i} size={15} fill={i < current.rating ? 'currentColor' : 'none'} className="stroke-[2.5]" />
                ))}
              </div>

              {/* Review Text */}
              <p className="font-sans text-sm sm:text-base text-text-primary leading-relaxed italic mb-8 select-text">
                &ldquo;{current.review}&rdquo;
              </p>

              {/* Patient Bio details */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-card-border shrink-0">
                  <img
                    src={current.patientAvatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100'}
                    alt={current.patientName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans font-bold text-xs text-text-primary">
                    {current.patientName}
                  </span>
                  <span className="text-[10px] font-semibold text-text-secondary uppercase tracking-wider mt-0.5">
                    Recovered via {current.treatment}
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Navigation arrow buttons */}
        <div className="flex items-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            aria-label="Previous Testimonial"
            className="w-10 h-10 rounded-full border border-card-border bg-white flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-colors cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          
          {/* Index Dots */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to Testimonial ${index + 1}`}
                className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  index === activeIndex ? 'w-5 bg-primary' : 'bg-card-border hover:bg-text-secondary/35'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            aria-label="Next Testimonial"
            className="w-10 h-10 rounded-full border border-card-border bg-white flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary transition-colors cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>

      </div>
    </section>
  );
}
