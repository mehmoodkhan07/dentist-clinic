'use client';

import { Compass, Globe, User, BookOpen, Shield, MessageSquare, Briefcase } from 'lucide-react';
import Link from 'next/link';

export default function SitemapPage() {
  const sections = [
    {
      title: 'Main Pathways',
      icon: <Globe className="text-primary" size={18} />,
      links: [
        { name: 'Homepage / Index', href: '/' },
        { name: 'About Marsh Clinic', href: '/about' },
        { name: 'Clinical Specialists', href: '/doctors' },
        { name: 'Biological Treatments', href: '/services' },
        { name: 'Support Hotline & Contact', href: '/contact' },
      ],
    },
    {
      title: 'Patient Operations',
      icon: <User className="text-primary" size={18} />,
      links: [
        { name: 'Schedule Intake Appt', href: '/appointment' },
        { name: 'Dashboard Settings', href: '/dashboard' },
        { name: 'My Appt Schedules', href: '/my-appointments' },
        { name: 'Medical History Records', href: '/medical-records' },
        { name: 'Patient Secure Login', href: '/login' },
        { name: 'Patient Registration', href: '/register' },
      ],
    },
    {
      title: 'Clinical Journals',
      icon: <BookOpen className="text-primary" size={18} />,
      links: [
        { name: 'Organic Precision Journal', href: '/blog' },
        { name: 'Lifelong Dental Hygiene', href: '/blog/crucial-steps-lifelong-dental-hygiene' },
        { name: 'Modern Titanium Restorations', href: '/blog/understanding-modern-titanium-implants' },
        { name: 'Veneers & Enamel Staining', href: '/blog/common-foods-stain-veneers-enamel' },
      ],
    },
    {
      title: 'Legal compliance',
      icon: <Shield className="text-primary" size={18} />,
      links: [
        { name: 'Patient Privacy Policy', href: '/privacy-policy' },
        { name: 'Terms of Scheduled Service', href: '/terms' },
        { name: 'Frequently Asked Questions', href: '/faq' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-light-gray-bg relative z-10 py-16 px-6 md:px-12 select-none">
      <div className="max-w-4xl mx-auto flex flex-col gap-12 text-left">
        
        {/* Header Block */}
        <div className="border-b border-card-border pb-8 flex flex-col gap-3">
          <span className="text-[10px] font-sans font-bold text-primary uppercase tracking-[0.2em]">
            SYSTEM CLASSIFICATION / XML DIRECTORY INDEX
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-text-primary leading-tight font-normal">
            Visual Sitemap
          </h1>
          <p className="font-sans text-sm text-text-secondary max-w-xl leading-relaxed mt-2">
            A comprehensive mapping of all virtual clinical consoles, portal pages, legal frameworks, and digital medical journal logs designed by Marsh Clinic.
          </p>
        </div>

        {/* Directory Map Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {sections.map((sec, i) => (
            <div key={i} className="bg-white border border-card-border rounded-3xl p-8 flex flex-col gap-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3 border-b border-card-border/40 pb-4">
                <div className="w-9 h-9 rounded-full bg-primary/5 flex items-center justify-center shrink-0">
                  {sec.icon}
                </div>
                <h3 className="font-sans font-bold text-base text-text-primary">{sec.title}</h3>
              </div>
              <div className="flex flex-col gap-3 pl-1">
                {sec.links.map((link, j) => (
                  <Link
                    key={j}
                    href={link.href}
                    className="font-sans text-xs text-text-secondary hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-card-border group-hover:bg-primary transition-colors" />
                    <span>{link.name}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer info box */}
        <div className="bg-bone border border-card-border rounded-3xl p-8 text-center flex flex-col items-center justify-center gap-4">
          <Compass size={24} className="text-primary" />
          <p className="font-sans text-xs text-text-secondary max-w-lg leading-relaxed">
            Need navigation help? Our smart clinical assistant Aria is always active on the bottom right corner of the dashboard to redirect you instantly.
          </p>
        </div>

      </div>
    </div>
  );
}
