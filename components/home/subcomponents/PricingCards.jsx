'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { User, Users, Box, FileText, HelpCircle, Headphones, Infinity as InfinityIcon } from 'lucide-react';

export default function PricingCards() {
  return (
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
  );
}
