'use client';

import { Mail, Phone, Globe } from 'lucide-react';

const FacebookIcon = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const TwitterIcon = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

const InstagramIcon = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);

const LinkedinIcon = ({ size = 13 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function TopBar() {
  return (
    <div className="hidden sm:flex w-full h-10 bg-primary text-white text-xs items-center justify-between px-6 md:px-12 border-b border-white/10 z-50 relative select-none">
      {/* Left: Contact Info */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Mail size={13} className="opacity-90" />
          <span className="font-sans font-light">info@marshclinic.com</span>
        </div>
        <div className="hidden sm:flex items-center gap-2 border-l border-white/20 pl-6">
          <Phone size={13} className="opacity-90" />
          <span className="font-sans font-light">+92 21 3456 7890</span>
        </div>
      </div>

      {/* Right: Language Selector & Social Icons */}
      <div className="flex items-center gap-6">
        {/* Language select indicator */}
        <div className="flex items-center gap-1.5 cursor-pointer hover:opacity-85 transition-opacity">
          <Globe size={13} />
          <span className="font-sans font-light">ENG</span>
          <span className="text-[10px] opacity-80">▼</span>
        </div>

        {/* Vertical divider */}
        <div className="h-4 border-l border-white/20" />

        {/* Social Platforms Links */}
        <div className="flex items-center gap-4">
          <a href="#" aria-label="Facebook link" className="hover:text-accent transition-colors">
            <FacebookIcon size={13} />
          </a>
          <a href="#" aria-label="Twitter link" className="hover:text-accent transition-colors">
            <TwitterIcon size={13} />
          </a>
          <a href="#" aria-label="Instagram link" className="hover:text-accent transition-colors">
            <InstagramIcon size={13} />
          </a>
          <a href="#" aria-label="LinkedIn link" className="hover:text-accent transition-colors">
            <LinkedinIcon size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}
