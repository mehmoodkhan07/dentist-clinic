'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Menu, X, ChevronDown, User as UserIcon, LogOut, LayoutDashboard, Calendar, ClipboardList } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const { data: session, status } = useSession();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  const navItems = [
    {
      name: 'Home',
      href: '/',
    },
    {
      name: 'Doctors',
      href: '/doctors',
      dropdown: [
        { name: 'All Doctors', href: '/doctors' },
        { name: 'By Specialty', href: '/doctors?specialty=Dentist' },
        { name: 'Featured Doctors', href: '/#doctors' },
      ],
    },
    {
      name: 'Services',
      href: '/services',
      dropdown: [
        { name: 'All Services', href: '/services' },
        { name: 'Cosmetic Dentistry', href: '/services/cosmetic-dentistry' },
        { name: 'Restorative Care', href: '/services/dental-implants' },
        { name: 'Emergency Care', href: '/services/emergency-care' },
      ],
    },
    {
      name: 'Blog',
      href: '/blog',
      dropdown: [
        { name: 'All Posts', href: '/blog' },
        { name: 'Categories', href: '/blog?category=Tips' },
      ],
    },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <nav
        className={`w-full z-40 transition-all duration-300 ${isScrolled
          ? 'fixed top-0 left-0 bg-white shadow-md py-3'
          : 'relative bg-white py-5 border-b border-card-border'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">

          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 select-none group">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-white border border-card-border flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300">
              <img
                src="/logo.png"
                alt="Marsh Clinic Logo"
                className="w-full h-full object-cover scale-115"
              />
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

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <div key={item.name} className="relative group/nav">
                {item.dropdown ? (
                  <button
                    onClick={() => toggleDropdown(item.name)}
                    className="flex items-center gap-1.5 font-sans font-medium text-sm text-text-primary hover:text-primary transition-colors cursor-pointer py-1"
                  >
                    {item.name}
                    <ChevronDown size={14} className="opacity-80" />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="font-sans font-medium text-sm text-text-primary hover:text-primary transition-colors block py-2"
                  >
                    {item.name}
                  </Link>
                )}

                {/* Dropdown Menu Overlay */}
                {item.dropdown && (
                  <div className="absolute top-full left-0 w-52 bg-white border border-card-border rounded-xl shadow-lg py-1 mt-0 hidden group-hover/nav:block transition-all duration-200 z-50">
                    {item.dropdown.map((sub) => (
                      <Link
                        key={sub.name}
                        href={sub.href}
                        className="block px-4 py-2 font-sans text-xs text-text-secondary hover:text-primary hover:bg-light-gray-bg transition-colors"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Authentication Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {status === 'loading' ? (
              <div className="w-16 h-8 rounded-full bg-light-gray-bg animate-pulse" />
            ) : session?.user ? (
              /* User Profile Icon Badge */
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 py-1.5 px-3 rounded-full hover:bg-light-gray-bg transition-colors cursor-pointer border border-card-border"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 overflow-hidden flex items-center justify-center border border-primary/20">
                    {session.user.image ? (
                      <img src={session.user.image} alt={session.user.name || 'User'} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-primary font-bold text-sm">
                        {session.user.name?.charAt(0)?.toUpperCase() || '?'}
                      </span>
                    )}
                  </div>
                  <span className="font-sans font-semibold text-xs text-text-primary">
                    {session.user.name?.split(' ')[0] || 'Account'}
                  </span>
                  <ChevronDown size={12} className="text-text-secondary" />
                </button>

                {/* Profile Panel Overlay */}
                <AnimatePresence>
                  {isProfileOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute right-0 mt-2 w-56 bg-white border border-card-border rounded-xl shadow-xl py-3 z-50"
                    >
                      <div className="px-4 pb-2 border-b border-card-border mb-2">
                        <p className="font-sans font-bold text-xs text-text-primary truncate">
                          {session.user.name}
                        </p>
                        <p className="font-mono text-[10px] text-text-secondary truncate mt-0.5">
                          {session.user.email}
                        </p>
                      </div>

                      <Link
                        href={(session.user as any).role === 'admin' ? '/admin' : '/dashboard'}
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 font-sans text-xs text-text-secondary hover:text-primary hover:bg-light-gray-bg transition-colors"
                      >
                        <LayoutDashboard size={14} />
                        <span>{(session.user as any).role === 'admin' ? 'Admin Dashboard' : 'My Dashboard'}</span>
                      </Link>

                      {(session.user as any).role !== 'admin' && (
                        <>
                          <Link
                            href="/my-appointments"
                            onClick={() => setIsProfileOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 font-sans text-xs text-text-secondary hover:text-primary hover:bg-light-gray-bg transition-colors"
                          >
                            <Calendar size={14} />
                            <span>My Appointments</span>
                          </Link>
                          <Link
                            href="/medical-records"
                            onClick={() => setIsProfileOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 font-sans text-xs text-text-secondary hover:text-primary hover:bg-light-gray-bg transition-colors"
                          >
                            <ClipboardList size={14} />
                            <span>Medical Records</span>
                          </Link>
                        </>
                      )}

                      <button
                        onClick={() => {
                          setIsProfileOpen(false);
                          signOut({ callbackUrl: '/' });
                        }}
                        className="w-full flex items-center gap-2.5 px-4 py-2 font-sans text-xs text-danger hover:bg-danger/5 transition-colors border-t border-card-border mt-2 pt-2 text-left cursor-pointer"
                      >
                        <LogOut size={14} />
                        <span>Sign Out</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              /* Outlined login and Filled registration pill buttons */
              <>
                <Link
                  href="/login"
                  className="font-sans font-semibold text-xs text-primary px-5 py-2.5 border border-primary rounded-full hover:bg-primary/5 transition-colors select-none"
                >
                  Sign In
                </Link>
                <Link
                  href="/register"
                  className="font-sans font-semibold text-xs text-white px-5 py-2.5 bg-primary border border-primary rounded-full hover:bg-primary/95 transition-colors shadow-md select-none"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Hamburger Mobile Control */}
          <div className="lg:hidden flex items-center gap-3">
            {session?.user && (
              <Link
                href={(session.user as any).role === 'admin' ? '/admin' : '/dashboard'}
                className="w-8 h-8 rounded-full bg-primary/10 overflow-hidden flex items-center justify-center border border-primary/20"
              >
                {session.user.image ? (
                  <img src={session.user.image} alt="User" className="w-full h-full object-cover" />
                ) : (
                  <span className="text-primary font-bold text-sm">
                    {session.user.name?.charAt(0)?.toUpperCase() || '?'}
                  </span>
                )}
              </Link>
            )}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="p-1.5 rounded-lg border border-card-border hover:bg-light-gray-bg transition-colors text-text-primary"
            >
              {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>

        {/* Mobile Drawer Overlay */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="w-full bg-white border-b border-card-border lg:hidden z-30 absolute top-full left-0 shadow-lg overflow-hidden py-4"
            >
              <div className="flex flex-col px-6 gap-3">
                {navItems.map((item) => (
                  <div key={item.name} className="flex flex-col">
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileOpen(false)}
                      className="font-sans font-medium text-sm text-text-primary py-2 block border-b border-card-border/40"
                    >
                      {item.name}
                    </Link>
                  </div>
                ))}

                {/* Mobile Auth Badges */}
                {!session?.user && (
                  <div className="flex flex-col gap-2.5 pt-3">
                    <Link
                      href="/login"
                      onClick={() => setIsMobileOpen(false)}
                      className="font-sans font-semibold text-center text-xs text-primary px-4 py-2.5 border border-primary rounded-full hover:bg-primary/5 transition-colors"
                    >
                      Sign In
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setIsMobileOpen(false)}
                      className="font-sans font-semibold text-center text-xs text-white px-4 py-2.5 bg-primary border border-primary rounded-full hover:bg-primary/95 transition-colors shadow-md"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
