'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ExternalLink, ChevronRight } from 'lucide-react';
import Container from '../common/Container';

const pageCards = [
  {
    id: 'performance-marketing',
    title: 'Ad ROI & Paid Media',
    image: '/images/dashboard/pages/ad-roi.png',
    href: '#cta',
  },
  {
    id: 'seo-analytics',
    title: 'SEO Traffic Suite',
    image: '/images/dashboard/pages/seo-traffic.png',
    href: '#cta',
  },
  {
    id: 'crm-automation',
    title: 'AI Lead Automation',
    image: '/images/dashboard/pages/ai-lead-automation.png',
    href: '#cta',
  },
  {
    id: 'social-campaigns',
    title: 'Social Analytics',
    image: '/images/dashboard/pages/social-analytics.png',
    href: '#cta',
  },
  {
    id: 'ecommerce-engine',
    title: 'E-Commerce Growth',
    image: '/images/dashboard/pages/ecommerce-growth.png',
    href: '#cta',
  },
  {
    id: 'b2b-acquisition',
    title: 'B2B Lead Hub',
    image: '/images/dashboard/pages/b2b-lead-hub.png',
    href: '#cta',
  },
  {
    id: 'persona-intelligence',
    title: 'Audience Persona',
    image: '/images/dashboard/pages/audience-persona.svg',
    href: '#cta',
  },
  {
    id: 'revenue-attribution',
    title: 'Revenue Attribution',
    image: '/images/dashboard/pages/revenue-attribution.svg',
    href: '#cta',
  },
];

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="py-20 sm:py-28 md:py-36 bg-white relative overflow-hidden border-b border-slate-100">
      {/* Background Soft Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-r from-purple-100/30 via-indigo-100/30 to-pink-100/30 rounded-full blur-[150px] pointer-events-none" />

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
            HOW WE WORK
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1B2559] tracking-tight max-w-4xl leading-[1.18]"
          >
            How We Work
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-horizonGray-400 text-sm sm:text-base max-w-2xl mx-auto mt-4 font-normal leading-relaxed"
          >
            A named team is assembled quickly and starts shipping within days—not weeks. Fully operational in under seven days.
          </motion.p>
        </div>

        {/* How We Work 4-Step Process Section */}
        <div className="bg-[#0B1437] rounded-3xl p-8 sm:p-12 mb-16 border border-[#1B2559] shadow-2xl text-white max-w-5xl mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#7551FF]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A855F7] mb-2 block text-center">
              4 SIMPLE STEPS &bull; THE EVIDENCE LOOP
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white mb-10 text-center">
              How We Execute For Ambitious U.S. Brands
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#111C44] p-6 rounded-2xl border border-slate-700/60">
                <span className="text-xs font-extrabold text-[#7551FF] uppercase tracking-wider block mb-1">
                  STEP 01
                </span>
                <h4 className="font-bold text-white text-base mb-2">Discovery Call</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  We learn your goals, market, and numbers on a call in your timezone.
                </p>
              </div>

              <div className="bg-[#111C44] p-6 rounded-2xl border border-slate-700/60">
                <span className="text-xs font-extrabold text-[#7551FF] uppercase tracking-wider block mb-1">
                  STEP 02
                </span>
                <h4 className="font-bold text-white text-base mb-2">Plan &amp; Proposal</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  A clear scope, timeline, and flat pricing. No surprise retainers.
                </p>
              </div>

              <div className="bg-[#111C44] p-6 rounded-2xl border border-slate-700/60">
                <span className="text-xs font-extrabold text-[#7551FF] uppercase tracking-wider block mb-1">
                  STEP 03
                </span>
                <h4 className="font-bold text-white text-base mb-2">Your Dedicated Team</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  A named team is assembled quickly and starts shipping within days—not weeks. Fully operational in under seven days.
                </p>
              </div>

              <div className="bg-[#111C44] p-6 rounded-2xl border border-slate-700/60">
                <span className="text-xs font-extrabold text-[#7551FF] uppercase tracking-wider block mb-1">
                  STEP 04
                </span>
                <h4 className="font-bold text-white text-base mb-2">Ship &amp; Report</h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Weekly progress, transparent metrics, and work that lands overnight.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Page Preview Cards Grid (4 Columns Desktop / 2 Columns Tablet / 1 Column Mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pageCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-white rounded-2xl p-4 border border-slate-100 shadow-lg shadow-slate-200/40 hover:shadow-2xl transition-all duration-300 group cursor-pointer flex flex-col justify-between"
            >
              {/* Card Header Bar */}
              <div className="flex items-center justify-between px-1 py-1 mb-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#1B2559] group-hover:text-[#7551FF] transition-colors truncate mx-2">
                  {card.title}
                </h3>
                <ExternalLink className="w-4 h-4 text-horizonGray-400 group-hover:text-[#7551FF] transition-colors shrink-0" />
              </div>

              {/* Page Screenshot Preview */}
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-slate-100 bg-[#F4F7FE]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Action Bar */}
        <div className="flex flex-col items-center justify-center pt-2">
          <span className="text-horizonGray-400 text-xs sm:text-sm font-medium mb-4 text-center block">
            Ready to explore custom enterprise marketing dashboards for your brand?
          </span>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            <Link
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#1B2559] text-base font-bold transition-all duration-300 shadow-sm cursor-pointer"
            >
              Explore Solutions
            </Link>

            <Link
              href="#cta"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-8 py-3.5 rounded-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white text-base font-bold transition-all duration-300 shadow-lg shadow-[#7551FF]/40 cursor-pointer"
            >
              <span>Book a Free Audit</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
