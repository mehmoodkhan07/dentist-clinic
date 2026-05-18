'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const FacebookIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const TwitterIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

const InstagramIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);

const LinkedinIcon = ({ size = 15 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const services = [
    { name: 'Cosmetic Dentistry', href: '/services/cosmetic-dentistry' },
    { name: 'Dental Implants', href: '/services/dental-implants' },
    { name: 'Teeth Whitening', href: '/services/teeth-whitening' },
    { name: 'Emergency Care', href: '/services/emergency-care' },
    { name: 'Orthodontics', href: '/services/orthodontics' },
  ];

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Our Doctors', href: '/doctors' },
    { name: 'Our Services', href: '/services' },
    { name: 'Contact Us', href: '/contact' },
  ];

  const patientResources = [
    { name: 'Book Appointment', href: '/appointment' },
    { name: 'Latest Blog News', href: '/blog' },
    { name: 'Frequently Asked Questions', href: '/faq' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Use', href: '/terms' },
  ];

  return (
    <footer className="w-full bg-white text-text-primary border-t border-card-border mt-auto relative z-10 pt-20 pb-8 select-none">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Top Segment: Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
          
          {/* Column 1: Brand details (4/12 width) */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <Link href="/" className="flex items-center gap-2 select-none mb-6">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-lg shadow-md">
                MC
              </div>
              <div className="flex flex-col">
                <span className="font-sans font-bold text-lg text-primary tracking-wide leading-none">
                  MARSH CLINIC
                </span>
                <span className="text-[9px] font-sans font-medium text-text-secondary tracking-[0.2em] mt-0.5 uppercase">
                  Dental Care Portal
                </span>
              </div>
            </Link>
 
            <p className="font-sans text-sm text-text-secondary leading-relaxed mb-6">
              MarshClinic is a premier modern oral healthcare platform. We offer advanced diagnostic imaging, microscopic precision procedures, and online video consulting fields.
            </p>
 
            {/* Social icons row */}
            <div className="flex items-center gap-3">
              {[
                { icon: <FacebookIcon size={15} />, href: '#' },
                { icon: <TwitterIcon size={15} />, href: '#' },
                { icon: <InstagramIcon size={15} />, href: '#' },
                { icon: <LinkedinIcon size={15} />, href: '#' },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="w-9 h-9 rounded-full border border-card-border flex items-center justify-center text-text-secondary hover:text-white hover:bg-primary hover:border-primary transition-all duration-300"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links (2/12 width) */}
          <div className="lg:col-span-2 flex flex-col items-start">
            <h4 className="font-sans font-bold text-sm text-text-primary mb-6 uppercase tracking-wider">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3.5">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="font-sans text-sm text-text-secondary hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Services (2/12 width) */}
          <div className="lg:col-span-2 flex flex-col items-start">
            <h4 className="font-sans font-bold text-sm text-text-primary mb-6 uppercase tracking-wider">
              Our Services
            </h4>
            <div className="flex flex-col gap-3.5">
              {services.map((service) => (
                <Link
                  key={service.name}
                  href={service.href}
                  className="font-sans text-sm text-text-secondary hover:text-primary transition-colors"
                >
                  {service.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 4: Patients (2/12 width) */}
          <div className="lg:col-span-2 flex flex-col items-start">
            <h4 className="font-sans font-bold text-sm text-text-primary mb-6 uppercase tracking-wider">
              Patient Portal
            </h4>
            <div className="flex flex-col gap-3.5">
              {patientResources.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="font-sans text-sm text-text-secondary hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 5: Coordinates (2/12 width) */}
          <div className="lg:col-span-2 flex flex-col items-start">
            <h4 className="font-sans font-bold text-sm text-text-primary mb-6 uppercase tracking-wider">
              Contact Info
            </h4>
            <div className="flex flex-col gap-4 text-sm text-text-secondary">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-primary shrink-0 mt-0.5" />
                <span>12 Clifton Road, Block 5, Clifton, Karachi</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-primary shrink-0" />
                <span>+92 21 3456 7890</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-primary shrink-0" />
                <span>hello@marshclinic.com</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock size={16} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <p>Mon - Sat</p>
                  <p className="text-xs font-semibold text-text-primary">09:00 AM - 06:00 PM</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Middle Segment: Newsletter signup */}
        <div className="w-full py-8 border-t border-b border-card-border mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-start text-left max-w-md">
            <h5 className="font-sans font-bold text-base text-text-primary">
              Subscribe to our clinical newsletter
            </h5>
            <p className="font-sans text-xs text-text-secondary mt-1">
              Receive medical tips, dental hygiene procedures, and doctor schedules directly in your inbox.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex items-center w-full md:max-w-md relative">
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-light-gray-bg border border-card-border rounded-full py-3 pl-5 pr-14 text-sm text-text-primary placeholder:text-text-secondary/50 outline-none focus:border-primary transition-colors"
              required
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="absolute right-1.5 p-2 bg-primary hover:bg-primary/95 text-white rounded-full transition-colors cursor-pointer flex items-center justify-center"
            >
              <Send size={14} />
            </button>
          </form>
        </div>

        {/* Success Banner */}
        {subscribed && (
          <div className="w-full text-center text-xs font-semibold text-success py-2 transition-opacity animate-pulse">
            SUCCESS! SUBSCRIBED SUCCESSFULLY.
          </div>
        )}

        {/* Bottom Segment: Copyright & Legal */}
        <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-text-secondary pt-4">
          <div>
            © {new Date().getFullYear()} MARSH CLINIC. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms & Conditions</Link>
            <Link href="/sitemap" className="hover:text-primary transition-colors">Sitemap</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
