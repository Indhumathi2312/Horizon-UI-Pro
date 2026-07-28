import React from 'react';
import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/components/home/HeroSection';
import ExtendedTeamSection from '@/components/home/ExtendedTeamSection';
import ServicesSection from '@/components/home/ServicesSection';
import WhyIndiaSection from '@/components/home/WhyIndiaSection';
import HowWeWorkSection from '@/components/home/HowWeWorkSection';
import MeetTheTeamSection from '@/components/home/MeetTheTeamSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import FlatPricingSection from '@/components/home/FlatPricingSection';
import FAQSection from '@/components/home/FAQSection';
import BookAuditSection from '@/components/home/BookAuditSection';
import Footer from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-navy-900 overflow-x-hidden">
      {/* Navigation Bar */}
      <Navbar />

      {/* Main Page Content */}
      <main>
        {/* 1. HERO: Senior Growth & Technology Studio for U.S. Companies */}
        <HeroSection />

        {/* 2. SERVICES: Every Growth Function Under One Senior Roof */}
        <ServicesSection />

        {/* 3. WHY INDIA / ADVANTAGE: U.S. Companies Build With An India Team On Purpose */}
        <WhyIndiaSection />

        {/* 4. EXTENDED TEAM: One Senior Studio Built to a U.S. Standard */}
        <ExtendedTeamSection />

        {/* 5. HOW WE WORK: 4 Simple Steps, Evidence Loop & 8 AI Dashboards */}
        <HowWeWorkSection />

        {/* 6. MEET THE TEAM: The Marketing Team Your U.S. Business Wants */}
        <MeetTheTeamSection />

        {/* 7. CLIENT SUCCESS & REVIEWS: Verified Reviews & Case Studies */}
        <TestimonialsSection />

        {/* 8. FLAT PRICING: Flat Pricing, No Games. Built for U.S. Growth */}
        <FlatPricingSection />

        {/* 8. FAQ: Frequently Asked Questions & Answers */}
        <FAQSection />

        {/* 9. BOOK AUDIT: Tell Us What You Are Trying to Grow in the U.S. */}
        <BookAuditSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
