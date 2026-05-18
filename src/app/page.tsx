import HeroSection from '@/components/sections/HeroSection';
import SpecialtyIcons from '@/components/sections/SpecialtyIcons';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import DoctorsSection from '@/components/sections/DoctorsSection';
import StatsSection from '@/components/sections/StatsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import BlogSection from '@/components/sections/BlogSection';
import AppointmentCTA from '@/components/sections/AppointmentCTA';
import ContactSection from '@/components/sections/ContactSection';

export default function Home() {
  return (
    <>
      {/* 1. Gradient Hero & Search bar */}
      <HeroSection />
      
      {/* 2. Specialties Horizontal List */}
      <SpecialtyIcons />
      
      {/* 3. About Collage & Checklists */}
      <AboutSection />
      
      {/* 4. Services Grid */}
      <ServicesSection />
      
      {/* 5. Stats Counters Banner */}
      <StatsSection />
      
      {/* 6. Featured Doctors Cards */}
      <DoctorsSection />
      
      {/* 7. Auto Sliding Carousel Testimonials */}
      <TestimonialsSection />
      
      {/* 8. Latest Blogs News Panel */}
      <BlogSection />
      
      {/* 9. Booking Quick Call CTA */}
      <AppointmentCTA />
      
      {/* 10. Contact Details & Maps embed */}
      <ContactSection />
    </>
  );
}
