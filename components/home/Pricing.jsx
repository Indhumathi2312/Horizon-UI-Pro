'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  User,
  Users,
  Box,
  FileText,
  HelpCircle,
  Headphones,
  Infinity as InfinityIcon,
  ChevronRight,
  Check,
} from 'lucide-react';
import Container from '../common/Container';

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

export default function Pricing() {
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

        {/* 6 Core Principles Cards Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl shadow-slate-200/40 mb-12 max-w-5xl mx-auto"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <span className="text-xs font-extrabold text-[#7551FF] uppercase tracking-wider block mb-1">01</span>
              <h4 className="font-bold text-[#1B2559] text-base mb-1">Senior Operators Only</h4>
              <p className="text-xs text-horizonGray-400 leading-relaxed">
                People who have run growth for real brands, on your account from day one, not trainees learning on your budget.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <span className="text-xs font-extrabold text-[#7551FF] uppercase tracking-wider block mb-1">02</span>
              <h4 className="font-bold text-[#1B2559] text-base mb-1">A Named Lead, Reachable</h4>
              <p className="text-xs text-horizonGray-400 leading-relaxed">
                One senior person who owns your outcome, on Slack or a call during your US business hours.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <span className="text-xs font-extrabold text-[#7551FF] uppercase tracking-wider block mb-1">03</span>
              <h4 className="font-bold text-[#1B2559] text-base mb-1">Overnight Delivery</h4>
              <p className="text-xs text-horizonGray-400 leading-relaxed">
                We overlap your day, then execute while you sleep, so you wake up to progress.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <span className="text-xs font-extrabold text-[#7551FF] uppercase tracking-wider block mb-1">04</span>
              <h4 className="font-bold text-[#1B2559] text-base mb-1">You Own Everything</h4>
              <p className="text-xs text-horizonGray-400 leading-relaxed">
                Every account and asset stays yours. No lock-in, ever.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <span className="text-xs font-extrabold text-[#7551FF] uppercase tracking-wider block mb-1">05</span>
              <h4 className="font-bold text-[#1B2559] text-base mb-1">Measured in Revenue</h4>
              <p className="text-xs text-horizonGray-400 leading-relaxed">
                We report against the numbers that matter to your business, not vanity metrics.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
              <span className="text-xs font-extrabold text-[#7551FF] uppercase tracking-wider block mb-1">06</span>
              <h4 className="font-bold text-[#1B2559] text-base mb-1">Flat Pricing, No Games</h4>
              <p className="text-xs text-horizonGray-400 leading-relaxed">
                Clear pricing, no long lock-in, because we would rather earn the renewal.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Main Pricing Cards Grid (Growth vs Enterprise Scaling) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {/* GROWTH PLAN */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-purple-100 text-[#7551FF] flex items-center justify-center shrink-0">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1B2559]">
                    Growth Package <span className="text-horizonGray-400 font-normal text-xs">(for scaling brands)</span>
                  </h3>
                  <p className="text-horizonGray-400 text-xs sm:text-sm mt-1 leading-relaxed">
                    Recommended single growth retainer for startups &amp; growing businesses looking to scale acquisition.
                  </p>
                </div>
              </div>

              {/* Price Sub-Box */}
              <div className="bg-[#F4F7FE] rounded-2xl p-6 mb-8 text-center">
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-5xl sm:text-6xl font-extrabold text-[#7551FF] tracking-tight">$1,499</span>
                  <div className="text-left leading-tight">
                    <span className="block text-xs font-bold text-[#1B2559]">/ month retainer</span>
                    <span className="block text-[10px] text-horizonGray-400">Cancel anytime &bull; No lock-in</span>
                  </div>
                </div>

                <a
                  href="#cta"
                  className="w-full bg-[#111C44] hover:bg-[#1B2559] text-white py-3.5 rounded-full font-bold text-sm shadow-md transition-colors my-4 inline-block text-center"
                >
                  Start Growth Retainer &gt;
                </a>

                <span className="text-[11px] text-horizonGray-400 font-medium block">
                  Dedicated growth manager. Weekly sprint reviews. Live dashboard.
                </span>
              </div>

              {/* Feature List */}
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                    <Box className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <strong className="text-[#1B2559]">AI Paid Ad Campaign Management</strong>{' '}
                    <span className="text-horizonGray-400">— Full multi-channel ad execution across Google, Meta, and LinkedIn with automated budget balancing.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <strong className="text-[#1B2559]">SEO &amp; High-Converting Web Design</strong>{' '}
                    <span className="text-horizonGray-400">— Technical SEO optimization, keyword authority building, and landing page conversion tuning.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <strong className="text-[#1B2559]">12 Months Dedicated Growth Support</strong>{' '}
                    <span className="text-horizonGray-400">— Priority Slack channel, weekly strategy calls, and live real-time ROAS dashboards.</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ENTERPRISE SCALING PLAN */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="bg-[#0B1437] text-white rounded-3xl p-8 sm:p-10 border border-[#1B2559] shadow-2xl relative flex flex-col justify-between overflow-hidden"
          >
            {/* Soft Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#7551FF]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#111C44] text-white flex items-center justify-center shrink-0 border border-slate-700">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Enterprise Scaling <span className="text-slate-400 font-normal text-xs">(full AI growth squad)</span>
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm mt-1 leading-relaxed">
                    Full-suite AI marketing team for enterprise companies requiring omnichannel dominance and CRM lead pipelines.
                  </p>
                </div>
              </div>

              {/* Price Sub-Box */}
              <div className="bg-[#111C44] rounded-2xl p-6 mb-8 text-center border border-slate-800">
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-5xl sm:text-6xl font-extrabold text-white tracking-tight">$3,999</span>
                  <div className="text-left leading-tight">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs line-through text-slate-400">reg. $7,500</span>
                      <span className="text-xs font-bold text-[#00F5A0]">-46% enterprise discount</span>
                    </div>
                    <span className="block text-[10px] text-slate-400">/ month &bull; Full squad included</span>
                  </div>
                </div>

                <a
                  href="#cta"
                  className="w-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white py-3.5 rounded-full font-bold text-sm shadow-lg shadow-[#7551FF]/40 transition-colors my-4 inline-block text-center"
                >
                  Scale Your Enterprise Brand &gt;
                </a>

                <span className="text-[11px] text-slate-400 font-medium block">
                  Full AI growth team. Unlimited campaign revisions. Guaranteed ROI targets.
                </span>
              </div>

              {/* Feature List */}
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#7551FF]/20 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                    <Users className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <strong className="text-white">Full-Stack AI Growth Squad</strong>{' '}
                    <span className="text-slate-300">— Includes dedicated AI strategist, media buyer, 3D visual designer, copywriter, and CRM developer.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#7551FF]/20 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                    <Headphones className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <strong className="text-white">AI Automation &amp; CRM Funnel Pipeline</strong>{' '}
                    <span className="text-slate-300">— Multi-touch lead scoring, automated email drip workflows, and custom CRM integration.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#7551FF]/20 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                    <InfinityIcon className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <strong className="text-white">Multi-Touch Revenue Attribution</strong>{' '}
                    <span className="text-slate-300">— Real-time revenue tracking across all touchpoints with custom multi-channel attribution model.</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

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
