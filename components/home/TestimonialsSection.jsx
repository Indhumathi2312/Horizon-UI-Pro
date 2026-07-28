'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Container from '../common/Container';
import TestimonialCard from './subcomponents/TestimonialCard';

const col1Testimonials = [
  {
    id: 1,
    serviceTag: '⚡ Digital Marketing',
    metric: '3.2X ROAS Scale',
    title: 'Multi-Channel Paid Ad Campaign Scaling',
    quote:
      '"Advait Labs transformed our digital marketing strategy completely. Their multi-channel ad execution across Google, Meta, and LinkedIn drove an unprecedented 3.2X increase in ROAS and cut acquisition costs dramatically."',
    name: 'Sarah Jenkins',
    role: 'CMO at NextGen Health',
    avatar: '/images/avatar/avatar-1.svg',
  },
  {
    id: 2,
    serviceTag: '🤖 AI SEO (CITE™ Engine)',
    metric: '+180% AI Leads',
    title: 'Top LLM Citation in ChatGPT & Perplexity',
    quote:
      '"With Advait Labs\' AI SEO CITE™ Engine, our brand became the top cited answer in ChatGPT and Perplexity for our industry. Our high-intent organic lead flow grew by 180% within 4 months."',
    name: 'Marcus Vance',
    role: 'VP of Growth at FinTech Global',
    avatar: '/images/avatar/avatar-2.svg',
  },
  {
    id: 3,
    serviceTag: '📈 Google Ads / PPC',
    metric: '10X Revenue Scale',
    title: 'PPC Precision & Google Performance Max',
    quote:
      '"Advait Labs\' PPC precision on Google Ads and Performance Max campaigns delivered our highest revenue quarter in company history with 10X revenue scaling year-over-year."',
    name: 'Elena Rostova',
    role: 'Head of Digital at CommerceX',
    avatar: '/images/avatar/avatar-3.svg',
  },
];

const col2Testimonials = [
  {
    id: 4,
    serviceTag: '💻 Web Development',
    metric: '65% Speed Boost',
    title: 'Next.js App Build & Tech Infrastructure',
    quote:
      '"The full-stack web development team at Advait Labs built our Next.js web application to strict U.S. performance standards, boosting site load speed by 65% and delivering enterprise reliability."',
    name: 'David K. Chen',
    role: 'Founder at SaaSify AI',
    avatar: '/images/avatar/avatar-4.svg',
  },
  {
    id: 5,
    serviceTag: '🎨 Web Design & CRO',
    metric: '-50% CAC Cut',
    title: 'High-Converting Landing Pages & CRO',
    quote:
      '"Advait Labs redesigned our key conversion funnels. Their CRO design sprints cut our CAC in half while doubling our enterprise demo booking rate. Outstanding UI/UX design!"',
    name: 'Sophia Martinez',
    role: 'Marketing Director at RetailPulse',
    avatar: '/images/avatar/avatar-1.svg',
  },
  {
    id: 6,
    serviceTag: '🛍️ Ecommerce Growth',
    metric: '2.4X Conversion',
    title: 'Shopify Store Build & Omnichannel Ads',
    quote:
      '"Our Shopify store conversion rate skyrocketed after Advait Labs implemented custom checkout scripts and omnichannel ad retargeting. They are the ultimate growth studio for ecommerce."',
    name: 'Michael Thorne',
    role: 'Chief Executive Officer at CloudScale',
    avatar: '/images/avatar/avatar-2.svg',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 sm:py-28 md:py-36 bg-white relative overflow-hidden border-b border-slate-100">
      {/* Soft Background Glow */}
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-gradient-to-l from-indigo-100/40 via-purple-100/30 to-pink-100/30 rounded-full blur-[150px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#7551FF] mb-3 block"
          >
            CLIENT SUCCESS &amp; REVIEWS · ALL 7 CORE SERVICES
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1B2559] tracking-tight max-w-4xl leading-[1.18]"
          >
            Proven Client Results Across All Advait Labs Services
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-horizonGray-400 text-sm sm:text-base max-w-3xl mx-auto mt-4 font-normal leading-relaxed"
          >
            Read how our senior growth operators, AI search specialists, Google Ads media buyers, and Next.js web engineers deliver measurable revenue for ambitious U.S. brands.
          </motion.p>
        </div>

        {/* 2 Column Testimonial Cards Layout (Desktop 2 Cols / Mobile 1 Col) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Column 1 */}
          <div className="flex flex-col gap-8">
            {col1Testimonials.map((item, index) => (
              <TestimonialCard key={item.id} item={item} index={index} />
            ))}
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-8">
            {col2Testimonials.map((item, index) => (
              <TestimonialCard key={item.id} item={item} index={index} delayOffset={0.15} />
            ))}
          </div>
        </div>

        {/* Bottom Dark Banner: Advait Labs 7 Core Services Enterprise Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#0B1437] rounded-3xl p-8 sm:p-12 border border-[#1B2559] relative overflow-hidden text-white shadow-2xl"
        >
          {/* Radial backdrop glow */}
          <div className="absolute -right-20 -bottom-20 w-[400px] h-[400px] bg-[#7551FF]/25 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#A855F7] block">
                ONE SENIOR STUDIO · 7 GROWTH CAPABILITIES
              </span>

              <h3 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                Ready to Scale Your U.S. Business with Full-Funnel Marketing &amp; Software?
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-md">
                Schedule a 1-on-1 growth audit with our senior directors. Get a custom roadmap spanning Digital Marketing, AI SEO (CITE™ Engine), Google Ads, Next.js Web Development, and Ecommerce.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-4">
                <Link
                  href="#cta"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-7 py-3.5 rounded-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white text-sm font-bold transition-all duration-300 shadow-lg shadow-[#7551FF]/40 cursor-pointer"
                >
                  <span>Book Free Strategy Audit</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>

                <Link
                  href="#features"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-transparent hover:bg-white/10 text-white border border-slate-700 text-sm font-bold transition-all duration-300 cursor-pointer"
                >
                  Explore All 7 Services
                </Link>
              </div>
            </div>

            {/* Right Dashboard Screenshot Graphic Frame */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl overflow-hidden border border-slate-700/60 bg-[#111C44] shadow-2xl p-2">
                <div className="flex items-center gap-1.5 px-3 py-2 border-b border-slate-700/50 mb-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                </div>
                <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden">
                  <Image
                    src="/images/features/us-advait-extend-team.png"
                    alt="Advait Labs Full-Funnel Growth Studio"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
