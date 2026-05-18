'use client';

import { Scale, AlertCircle, FileText, Ban } from 'lucide-react';
import Link from 'next/link';

export default function TermsOfUsePage() {
  const rules = [
    {
      icon: <Scale className="text-primary" size={20} />,
      title: '1. Clinic Booking Conditions',
      content: 'By securing a scheduled slot through our digital scheduling tool, you confirm the accuracy of your patient details (name, email, phone). Booking slots are held strictly for 15 minutes past the scheduled start time. Late arrivals may require clinical rescheduling.',
    },
    {
      icon: <AlertCircle className="text-primary" size={20} />,
      title: '2. Telehealth & Consultation Protocols',
      content: 'Virtual video appointments conducted via the clinic dashboard are strictly confidential. Recording of virtual sessions by either party without explicit written clinical consent is strictly prohibited.',
    },
    {
      icon: <Ban className="text-primary" size={20} />,
      title: '3. Cancellation & Modification Fee Scales',
      content: 'Rescheduling or cancelling confirmed clinic appointments must be processed at least 24 hours prior to your scheduled arrival. Failure to notify or cancel within this window may result in a standard PKR 1,000 reservation fee.',
    },
    {
      icon: <FileText className="text-primary" size={20} />,
      title: '4. Clinical Medical Disclaimer',
      content: 'The clinical resources, articles, blogs, and automated AI diagnostic inputs found on this platform do not substitute for in-person medical evaluations. All surgical and aesthetic treatment recommendations are finalized exclusively by our clinical specialists in clinical settings.',
    },
  ];

  return (
    <div className="min-h-screen bg-light-gray-bg relative z-10 py-16 px-6 md:px-12 select-none">
      <div className="max-w-4xl mx-auto flex flex-col gap-12 text-left">
        
        {/* Header Block */}
        <div className="border-b border-card-border pb-8 flex flex-col gap-3">
          <span className="text-[10px] font-sans font-bold text-primary uppercase tracking-[0.2em]">
            CLINICAL FRAMEWORK / PATIENT AGREEMENT
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-text-primary leading-tight font-normal">
            Terms & Conditions
          </h1>
          <p className="font-sans text-sm text-text-secondary max-w-xl leading-relaxed mt-2">
            Last Updated: May 18, 2026. By accessing and booking through the Marsh Clinic digital systems, you consent to compile with these operational standards.
          </p>
        </div>

        {/* Rules Grid */}
        <div className="flex flex-col gap-6">
          {rules.map((rule, i) => (
            <div key={i} className="bg-white border border-card-border rounded-3xl p-8 flex flex-col gap-4 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                  {rule.icon}
                </div>
                <h3 className="font-sans font-bold text-base text-text-primary">{rule.title}</h3>
              </div>
              <p className="font-sans text-xs text-text-secondary leading-relaxed pl-13">
                {rule.content}
              </p>
            </div>
          ))}
        </div>

        {/* Footer actions */}
        <div className="border-t border-card-border pt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="font-sans text-xs text-text-secondary">
            Have any questions about these dental portal terms?
          </p>
          <Link
            href="/contact"
            className="bg-primary hover:bg-primary/95 text-white font-sans font-semibold text-xs py-3 px-8 rounded-full shadow-md transition-colors cursor-pointer"
          >
            Review Support Options
          </Link>
        </div>

      </div>
    </div>
  );
}
