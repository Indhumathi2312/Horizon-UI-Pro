import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/home/Hero';
import AdaptiveSection from '@/components/home/AdaptiveSection';
import Features from '@/components/home/Features';
import WorkflowSection from '@/components/home/WorkflowSection';
import DashboardPreview from '@/components/home/DashboardPreview';
import Testimonials from '@/components/home/Testimonials';
import Pricing from '@/components/home/Pricing';
import FAQ from '@/components/home/FAQ';
import CTA from '@/components/home/CTA';
import Footer from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-navy-900 overflow-x-hidden">
      {/* Navigation Bar */}
      <Navbar />

      {/* Main Page Content */}
      <main>
        {/* 1. Hero Section & Partner Social Proof */}
        <Hero />

        {/* 2. Adaptive Time-Saver Section */}
        <AdaptiveSection />

        {/* 3. Main Features Grid */}
        <Features />

        {/* 4. Workflow Section (Save Thousands of Coding Hours) */}
        <WorkflowSection />

        {/* 5. Interactive Dashboard Preview */}
        <DashboardPreview />

        {/* 6. Developer Reviews & Testimonials */}
        <Testimonials />

        {/* 7. Pricing Plans */}
        <Pricing />

        {/* 8. FAQ Accordion */}
        <FAQ />

        {/* 9. Bottom CTA Banner */}
        <CTA />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
