'use client';

import { useParams } from 'next/navigation';
import { Sparkles, Shield, Clock, ChevronRight, Activity, Calendar, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface ServiceDetail {
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  duration: string;
  priceRange: string;
  biocompatibility: string;
}

export default function ServiceSlugPage() {
  const params = useParams();
  const slug = params.slug as string;

  const serviceData: Record<string, ServiceDetail> = {
    'cosmetic-dentistry': {
      title: 'Cosmetic Dentistry',
      subtitle: 'Microscopic Porcelain Overlays & Restoration',
      description: 'Porcelain veneers and hand-sculpted bonding are engineered to replicate natural light absorption and optical depth. We eschew unnatural hyper-white plastic shells in favor of authentic tooth morphology and biological ivory layers.',
      benefits: [
        'Advanced microscopic tooth preservation (under 0.3mm prep)',
        'Custom hand-crafted laboratory porcelain overlays',
        'Natural light reflection matching original enamel structures',
        'Long-term stain resistance and material lifespan (>15 years)'
      ],
      duration: '2 appointments (90 mins each)',
      priceRange: 'PKR 15,000 - 35,000 per tooth',
      biocompatibility: 'High-density lithium disilicate (E-Max) ceramics'
    },
    'dental-implants': {
      title: 'Dental Implants',
      subtitle: 'Biocompatible Zirconia & Titanium Anchor Roots',
      description: 'Osseointegrated biological root structures designed to restore absolute physical stability. Using custom-guided surgical matrices, implants permanently anchor crown restorations directly into native bone with absolute precision.',
      benefits: [
        'Computer-guided surgical planning and placement',
        'Systemic biocompatibility testing to ensure root integration',
        'Complete restoration of jawbone health and density structures',
        'Lifelong oral stability with natural tooth aesthetic crowning'
      ],
      duration: '3 - 6 months (integrated healing)',
      priceRange: 'PKR 85,000 - 150,000 per root',
      biocompatibility: 'Surgical Grade 5 Titanium and Zirconia implants'
    },
    'teeth-whitening': {
      title: 'Teeth Whitening',
      subtitle: 'Clinically Supervised Laser Bleaching',
      description: 'Non-abrasive oxidation whitening systems designed to raise ivory shade guides without damaging native enamel crystals or triggering persistent dentin sensitivity.',
      benefits: [
        'Laser-activated professional whitening systems',
        'Custom-fitted chemical barriers to guard gums and margins',
        'Adjustable shade optimization (up to 8 shades lighter)',
        'Post-bleaching sensitivity reduction protocol'
      ],
      duration: '1 session (60 mins)',
      priceRange: 'PKR 15,000 - 25,000 full course',
      biocompatibility: 'pH-neutral carbamide peroxide oxygenation agents'
    },
    'emergency-care': {
      title: 'Emergency Care',
      subtitle: 'Microscope Trauma & Pain Intervention',
      description: 'Immediate clinical relief for severe pain, tooth fractures, or active dental trauma. We offer 24/7 priority triage systems, immediate digital radiology, and microscopic nerve interventions.',
      benefits: [
        'Same-day priority appointments and active pain relief',
        'Micro-endodontic treatment to salvage fractured structures',
        'Digital radiograph analysis with zero radiation leakage',
        'Gentle care protocols for anxious patients'
      ],
      duration: 'Immediate relief (30 - 60 mins)',
      priceRange: 'PKR 5,000 - 15,000 diagnosis',
      biocompatibility: 'Medical grade sterile isolation and temporary dressings'
    },
    'orthodontics': {
      title: 'Orthodontics & Aligners',
      subtitle: 'Staged Clear Aligner Systems & Geometry',
      description: 'Transparent computer-designed orthodontic aligners that apply micro-forces to resolve crowding, malocclusions, and structural jaw misalignments in an elegant and invisible way.',
      benefits: [
        'Custom 3D CAD/CAM clinical alignment sequencing',
        'Virtually invisible crystal-clear polyurethane aligner trays',
        'Easily removable trays to support complete dental hygiene',
        'Predictable, comfortable staged alignment movements'
      ],
      duration: '6 - 18 months',
      priceRange: 'PKR 120,000 - 250,000 course',
      biocompatibility: 'Medical-grade BPA-free elastic thermoform polymers'
    }
  };

  // Fallback if slug is not matched
  const currentService = serviceData[slug] || serviceData['cosmetic-dentistry'];

  return (
    <div className="min-h-screen bg-light-gray-bg relative z-10 py-16 px-6 md:px-12 select-none">
      <div className="max-w-4xl mx-auto flex flex-col gap-10 text-left">
        
        {/* Navigation back */}
        <Link
          href="/services"
          className="inline-flex items-center gap-2 font-sans font-semibold text-xs text-text-secondary hover:text-primary transition-colors self-start cursor-pointer"
        >
          <ArrowLeft size={13} />
          <span>Back to All Services</span>
        </Link>

        {/* Dynamic Display Header */}
        <div className="bg-white border border-card-border rounded-3xl p-8 sm:p-12 shadow-sm flex flex-col gap-4">
          <span className="text-[10px] font-sans font-bold text-primary uppercase tracking-[0.2em]">
            {currentService.subtitle}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl text-text-primary leading-tight font-normal">
            {currentService.title}
          </h1>
          <div className="h-[1px] bg-card-border/60 w-full my-4" />
          <p className="font-sans text-sm text-text-secondary leading-relaxed max-w-2xl">
            {currentService.description}
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Features Column */}
          <div className="bg-white border border-card-border rounded-3xl p-6 sm:p-8 flex flex-col gap-5 shadow-sm">
            <h2 className="font-sans font-bold text-sm text-text-primary border-b border-card-border/50 pb-3">
              Clinical Advantages
            </h2>
            <ul className="flex flex-col gap-3.5">
              {currentService.benefits.map((benefit, i) => (
                <li key={i} className="flex items-start gap-3 text-xs text-text-secondary leading-relaxed">
                  <span className="text-primary mt-0.5 shrink-0">✓</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Coordinates Details Column */}
          <div className="bg-bone border border-card-border rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm">
            <h2 className="font-sans font-bold text-sm text-text-primary border-b border-card-border/60 pb-3 select-none">
              Treatment Coordinates
            </h2>

            <div className="flex flex-col gap-4 py-4 text-xs font-sans">
              <div className="flex justify-between items-center py-2 border-b border-card-border/40">
                <span className="text-text-secondary">Modal Duration:</span>
                <span className="font-semibold text-text-primary">{currentService.duration}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-card-border/40">
                <span className="text-text-secondary">Fee Scale:</span>
                <span className="font-bold text-primary">{currentService.priceRange}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-text-secondary">Biocompatibility:</span>
                <span className="font-semibold text-text-primary text-right">{currentService.biocompatibility}</span>
              </div>
            </div>

            <Link
              href="/appointment"
              className="bg-primary hover:bg-primary/95 text-white font-sans font-bold text-[10px] uppercase tracking-wider py-3 px-6 rounded-full shadow-md transition-all text-center flex items-center justify-center gap-2 mt-4"
            >
              <Calendar size={12} />
              <span>Book Appointment Slot</span>
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}
