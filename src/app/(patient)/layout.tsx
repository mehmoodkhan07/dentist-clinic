'use client';

import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HeartPulse, ExternalLink, LogOut, Calendar, ClipboardList, Settings } from 'lucide-react';

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  const { data: session } = useSession();
  const pathname = usePathname();

  const navLinks = [
    { href: '/dashboard', label: 'Overview', icon: HeartPulse },
    { href: '/my-appointments', label: 'Appointments', icon: Calendar },
    { href: '/medical-records', label: 'Medical Card', icon: ClipboardList },
    { href: '/dashboard?tab=settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#f5f7fa] flex flex-col font-sans">
      {/* Patient-specific top header */}
      <header className="sticky top-0 z-50 bg-white border-b border-[#e8edf2] shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          {/* Brand */}
          <Link href="/dashboard" className="flex items-center gap-2.5 select-none">
            <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center">
              <HeartPulse size={18} className="text-white" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-sans font-bold text-sm text-text-primary">Marsh Clinic</span>
              <span className="text-[9px] font-semibold text-primary uppercase tracking-widest">Patient Portal</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href.includes('?tab=') && pathname === '/dashboard');
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-text-secondary hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  <link.icon size={14} />
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Go to Main Site */}
            <Link
              href="/"
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#e8edf2] text-xs font-semibold text-text-secondary hover:text-primary hover:border-primary/40 transition-all duration-200"
            >
              <ExternalLink size={13} />
              <span>Main Site</span>
            </Link>

            {/* User Avatar + Sign Out */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 overflow-hidden flex items-center justify-center border border-primary/20 text-primary font-bold text-sm select-none">
                {session?.user?.image ? (
                  <img src={session.user.image} alt={session.user.name || 'User'} className="w-full h-full object-cover" />
                ) : (
                  session?.user?.name?.charAt(0)?.toUpperCase() || 'P'
                )}
              </div>
              <button
                onClick={() => signOut({ callbackUrl: '/' })}
                className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-danger transition-colors cursor-pointer"
                title="Sign Out"
              >
                <LogOut size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile bottom nav bar */}
        <div className="md:hidden flex items-center justify-around px-2 py-2 border-t border-[#e8edf2]">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href.includes('?tab=') && pathname === '/dashboard');
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all ${
                  isActive ? 'text-primary bg-primary/5' : 'text-text-secondary'
                }`}
              >
                <link.icon size={18} />
                {link.label}
              </Link>
            );
          })}
        </div>
      </header>

      {/* Main content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Patient-specific minimal footer */}
      <footer className="bg-white border-t border-[#e8edf2] py-5 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-secondary">
          <span className="font-semibold">
            © {new Date().getFullYear()} Marsh Clinic Patient Portal. All rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1.5 font-semibold">
              <ExternalLink size={12} />
              Go to Main Site
            </Link>
            <span>·</span>
            <Link href="/appointment" className="hover:text-primary transition-colors font-semibold">
              Book Appointment
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
