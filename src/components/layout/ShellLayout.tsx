'use client';

import { usePathname } from 'next/navigation';
import TopBar from '@/components/layout/TopBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ChatWidget from '@/components/ai/chatbot/ChatWidget';

export default function ShellLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Exclude admin, patient portal, and authentication pages from global header/footers
  const isAuthRoute =
    pathname === '/login' ||
    pathname === '/register' ||
    pathname.startsWith('/forgot-password') ||
    pathname.startsWith('/reset-password');

  const isAdminRoute = pathname.startsWith('/admin');
  
  // Patient portal has its own layout via (patient)/layout.tsx
  const isPatientRoute =
    pathname === '/dashboard' ||
    pathname.startsWith('/my-appointments') ||
    pathname.startsWith('/medical-records');

  const hideGlobalLayout = isAuthRoute || isAdminRoute || isPatientRoute;

  if (hideGlobalLayout) {
    return <>{children}</>;
  }

  return (
    <>
      {/* Main Top Header Info Bar */}
      <TopBar />
      
      {/* Primary Navigation Bar */}
      <Navbar />
      
      {/* Main Content Node */}
      <main className="flex-grow">
        {children}
      </main>
      
      {/* Comprehensive Footer Section */}
      <Footer />

      {/* 24/7 AI Receptionist & Chatbot Widget */}
      <ChatWidget />
    </>
  );
}
