'use client';

import { Shield, Lock, Eye, FileText } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
  const sections = [
    {
      icon: <Lock className="text-primary" size={20} />,
      title: '1. Patient Data Security',
      content: 'We implement robust biological and technological safeguards to protect your personal and clinical health records. All data, including diagnostic images, appointment details, and patient credentials, are encrypted using state-of-the-art AES-256 protocols both in transit and at rest.',
    },
    {
      icon: <Eye className="text-primary" size={20} />,
      title: '2. Information Gathering & Usage',
      content: 'Marsh Clinic collects details such as your name, telephone coordinates, email, and dental symptoms solely to book appointments and provide telemedicine sessions. We never trade, sell, or rent your personal coordinates to third-party marketing firms.',
    },
    {
      icon: <Shield className="text-primary" size={20} />,
      title: '3. Clinical Image Management',
      content: 'Images uploaded for profile settings, clinical consultations, or diagnostic reviews are stored securely on our private local networks. Only verified clinical practitioners assigned to your therapy plan have access to these files.',
    },
    {
      icon: <FileText className="text-primary" size={20} />,
      title: '4. Legal Rights & Compliance',
      content: 'Under systemic medical privacy laws, you maintain the right to view, download, or permanently purge your patient profile information from our directory logs. Please contact our support desk at privacy@marshclinic.com to exercise these rights.',
    },
  ];

  return (
    <div className="min-h-screen bg-light-gray-bg relative z-10 py-16 px-6 md:px-12 select-none">
      <div className="max-w-4xl mx-auto flex flex-col gap-12 text-left">
        
        {/* Header Block */}
        <div className="border-b border-card-border pb-8 flex flex-col gap-3">
          <span className="text-[10px] font-sans font-bold text-primary uppercase tracking-[0.2em]">
            LEGAL COMPLIANCE / PRIVACY PROTECTION
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-text-primary leading-tight font-normal">
            Patient Privacy Policy
          </h1>
          <p className="font-sans text-sm text-text-secondary max-w-xl leading-relaxed mt-2">
            Last Updated: May 18, 2026. This policy outlines how Marsh Clinic manages your physical records, virtual consult coordinates, and diagnostic digital media.
          </p>
        </div>

        {/* Core content grid */}
        <div className="flex flex-col gap-6">
          {sections.map((sec, i) => (
            <div key={i} className="bg-white border border-card-border rounded-3xl p-8 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                  {sec.icon}
                </div>
                <h3 className="font-sans font-bold text-base text-text-primary">{sec.title}</h3>
              </div>
              <p className="font-sans text-xs text-text-secondary leading-relaxed pl-13">
                {sec.content}
              </p>
            </div>
          ))}
        </div>

        {/* Footer legal note */}
        <div className="border-t border-card-border pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="font-sans text-xs text-text-secondary">
            Have any queries regarding our physical or digital security protocols?
          </p>
          <Link
            href="/contact"
            className="bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs py-3 px-8 rounded-full shadow-md transition-colors cursor-pointer"
          >
            Contact Privacy Officer
          </Link>
        </div>

      </div>
    </div>
  );
}
