'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Zap,
  LayoutGrid,
  ShieldCheck,
  Code2,
  Cpu,
  Smartphone,
  RefreshCw,
  ChevronRight,
} from 'lucide-react';
import Container from '../common/Container';

export default function WorkflowSection() {
  return (
    <section className="py-20 sm:py-28 md:py-36 bg-white relative overflow-hidden border-b border-slate-100">
      {/* Background Glow */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[500px] bg-gradient-to-r from-purple-100/30 via-pink-100/30 to-indigo-100/30 rounded-full blur-[150px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Main Section Header */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-20 sm:mb-28">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#7551FF] mb-3 block"
          >
            WHY INDIA
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1B2559] tracking-tight max-w-4xl leading-[1.18]"
          >
            US companies build with an India team on purpose. Not to cut corners, but to move faster and further.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-horizonGray-400 text-sm sm:text-base max-w-3xl mx-auto mt-4 font-normal leading-relaxed"
          >
            More of your budget goes into the work. Advait Labs is built for U.S. growth, so a greater share of every dollar reaches media, engineering, and creative—not unnecessary overhead.
          </motion.p>
        </div>

        {/* BLOCK 1: Data-Driven Discovery & Custom AI Strategy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-28 sm:mb-36">
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[#7551FF] block">
              STEP 1 &amp; 2: DISCOVERY &amp; AI STRATEGY
            </span>

            <h3 className="text-2xl sm:text-4xl font-extrabold text-[#1B2559] leading-tight">
              Data-Driven Discovery &amp; Custom AI Strategy
            </h3>

            <p className="text-horizonGray-400 text-sm sm:text-base leading-relaxed max-w-xl">
              We audit your market positioning, analyze competitor landscapes, and build a bespoke AI digital strategy tailored to your growth KPIs.
            </p>

            {/* 2x2 Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  Deep audience research &amp; competitor benchmarking
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <Zap className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  Predictive AI lead funnel architecture
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <LayoutGrid className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  Custom multi-channel performance marketing roadmap
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  Guaranteed ROI roadmap &amp; transparent targets
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Graphic Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <Image
              src="/images/workflow/strategy.png"
              alt="Advait Labs AI Marketing Discovery & Strategy Map"
              width={600}
              height={550}
              className="w-full h-auto max-w-lg lg:max-w-none rounded-2xl shadow-xl border border-slate-100"
            />
          </motion.div>
        </div>

        {/* BLOCK 2: Multi-Channel Execution & Smart Automation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-28 sm:mb-36">
          {/* Left Graphic Visual (Desktop order-1) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 lg:order-1 relative flex items-center justify-center"
          >
            <Image
              src="/images/workflow/execution.png"
              alt="Advait Labs Multi-Channel Execution & CRM Pipeline Automation"
              width={600}
              height={550}
              className="w-full h-auto max-w-lg lg:max-w-none rounded-2xl shadow-xl border border-slate-100"
            />
          </motion.div>

          {/* Right Text (Desktop order-2) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 lg:order-2 space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-widest text-[#7551FF] block">
              STEP 3 &amp; 4: EXECUTION &amp; AUTOMATION
            </span>

            <h3 className="text-2xl sm:text-4xl font-extrabold text-[#1B2559] leading-tight">
              Multi-Channel Execution &amp; Smart Automation
            </h3>

            <p className="text-horizonGray-400 text-sm sm:text-base leading-relaxed max-w-xl">
              Our cross-functional growth team deploys targeted campaigns across search, social, and web platforms while setting up automated CRM lead pipelines.
            </p>

            {/* 2x2 Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <Code2 className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  High-converting ad copy &amp; 3D creative assets
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <Cpu className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  Multi-touch email &amp; CRM lead automation
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <Smartphone className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  Full-funnel conversion rate optimization
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <RefreshCw className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  Weekly sprint reviews &amp; live analytics tracking
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* BLOCK 3: Continuous Performance Optimization & Scaling */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <span className="bg-[#7551FF] text-white text-xs font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider shadow-sm mb-3 inline-block">
                STEP 5: OPTIMIZE &amp; SCALE
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-[#7551FF] block">
                DATA-DRIVEN REVENUE EXPANSION
              </span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-extrabold text-[#1B2559] leading-tight">
              Continuous Performance Optimization &amp; Scaling
            </h3>

            <p className="text-horizonGray-400 text-sm sm:text-base leading-relaxed max-w-xl">
              We continuously test ad variations, refine audience segments, and scale budget allocations to maximize enterprise customer lifetime value and lower CAC.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-2">
              <Link
                href="#cta"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-7 py-3.5 rounded-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white text-base font-bold transition-all duration-300 shadow-lg shadow-[#7551FF]/40 cursor-pointer"
              >
                <span>Book Strategy Call</span>
                <ChevronRight className="w-4 h-4" />
              </Link>

              <Link
                href="#features"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#1B2559] text-base font-bold transition-all duration-300 shadow-sm cursor-pointer"
              >
                Explore Core Services
              </Link>
            </div>

            {/* Note */}
            <p className="text-horizonGray-400 text-xs sm:text-sm font-medium pt-2 max-w-lg leading-relaxed">
              📈 Over 92% of enterprise clients achieve measurable ROI within the first 60 days of campaign deployment.
            </p>
          </motion.div>

          {/* Right Graphic Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 relative flex items-center justify-center"
          >
            <Image
              src="/images/workflow/scaling.png"
              alt="Advait Labs Enterprise Revenue Scaling & Analytics Visual"
              width={600}
              height={550}
              className="w-full h-auto max-w-lg lg:max-w-none rounded-2xl shadow-xl border border-slate-100"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
