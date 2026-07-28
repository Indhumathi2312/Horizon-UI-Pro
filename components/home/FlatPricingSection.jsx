'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Container from '../common/Container';
import PricingPrinciples from './subcomponents/PricingPrinciples';
import PricingCards from './subcomponents/PricingCards';

const techOptions = [
  {
    id: 'full-funnel-ai',
    label: 'Full-Funnel AI Marketing',
    icons: ['react', 'next', 'ts'],
  },
  {
    id: 'paid-media-roas',
    label: 'Paid Media & ROAS Scaling',
    icons: ['react', 'tailwind', 'ts'],
  },
  {
    id: 'seo-growth',
    label: 'SEO & Organic Authority',
    icons: ['react', 'chakra', 'ts'],
  },
  {
    id: 'ai-lead-crm',
    label: 'AI Automation & CRM',
    icons: ['react', 'next', 'js'],
  },
  {
    id: 'web-design-dev',
    label: 'Web Design & Optimization',
    icons: ['react', 'tailwind', 'js'],
  },
  {
    id: 'enterprise-custom',
    label: 'Enterprise Custom Strategy',
    icons: ['react', 'chakra', 'js'],
  },
];

export default function FlatPricingSection() {
  const [selectedTech, setSelectedTech] = useState('full-funnel-ai');

  return (
    <section id="pricing" className="py-20 sm:py-28 md:py-36 bg-white relative overflow-hidden border-b border-slate-100">
      {/* Background Soft Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-r from-purple-100/30 via-indigo-100/30 to-pink-100/30 rounded-full blur-[150px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-14">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#7551FF] mb-3 block"
          >
            FLAT PRICING · NO GAMES
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1B2559] tracking-tight max-w-4xl leading-[1.18]"
          >
            Flat Pricing, No Games. Built for U.S. Growth.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-horizonGray-400 text-sm sm:text-base max-w-2xl mx-auto mt-4 font-normal leading-relaxed"
          >
            Clear pricing, no long lock-in, because we would rather earn the renewal. Every account and asset stays yours.
          </motion.p>
        </div>

        {/* 6 Core Principles Cards Container (Extracted Sub-component) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl shadow-slate-200/40 mb-12 max-w-5xl mx-auto"
        >
          <PricingPrinciples />
        </motion.div>

        {/* Main Pricing Cards Grid (Extracted Sub-component) */}
        <PricingCards />

        {/* Callout caption above Enterprise Card */}
        <p className="text-horizonGray-400 text-xs sm:text-sm font-bold text-center my-8 block">
          Need a completely custom enterprise transformation? Contact our strategy directors for custom squad allocations! 👇
        </p>

        {/* Enterprise Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl shadow-slate-200/40 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-5xl mx-auto"
        >
          <div>
            <span className="text-xs font-bold text-[#1B2559] uppercase tracking-wider block">
              Custom Enterprise Transformation <span className="text-horizonGray-400 font-normal text-xs lowercase">(global brand squads)</span>
            </span>
            <div className="text-4xl sm:text-5xl font-extrabold text-[#1B2559] mt-1">
              Custom Quote
            </div>
          </div>

          <div className="max-w-md">
            <h4 className="font-bold text-[#1B2559] text-base mb-1">
              Tailored Strategy, Custom Integrations &amp; Global Execution.
            </h4>
            <p className="text-horizonGray-400 text-xs sm:text-sm leading-relaxed">
              Designed for global enterprises requiring multi-region ad campaigns, custom AI infrastructure, and dedicated growth squads.
            </p>
          </div>

          <a
            href="#cta"
            className="w-full sm:w-auto bg-white hover:bg-slate-50 text-[#1B2559] border border-slate-200 px-7 py-3 rounded-full font-bold text-sm shadow-sm transition-colors shrink-0 text-center cursor-pointer"
          >
            Request Custom Quote &gt;
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
