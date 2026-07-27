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
            WORKFLOW LIKE NEVER BEFORE
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1B2559] tracking-tight max-w-3xl leading-[1.18]"
          >
            Save thousands of coding hours
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-horizonGray-400 text-sm sm:text-base max-w-2xl mx-auto mt-4 font-normal leading-relaxed"
          >
            We know you're tired of wasting thousands of hours of coding &amp; design starting from scratch on every project and trying to build the best components &amp; elements, we've thought of everything so you don't have to.
          </motion.p>
        </div>

        {/* BLOCK 1: Improve your development process tremendously faster */}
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
              YOUR REACT DASHBOARD LIBRARY
            </span>

            <h3 className="text-2xl sm:text-4xl font-extrabold text-[#1B2559] leading-tight">
              Improve your development process tremendously faster
            </h3>

            <p className="text-horizonGray-400 text-sm sm:text-base leading-relaxed max-w-xl">
              Horizon UI PRO gives you access to a pack with over 400+ frontend individual elements, like buttons, inputs, navbars, nav tabs, cards, or alerts, giving you the freedom of choosing and combining.
            </p>

            {/* 2x2 Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  Lifetime free updates &amp; growing components library
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <Zap className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  Lightning-fast user journey &amp; experience
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <LayoutGrid className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  Dashboards, NFTs, settings, marketing and many more
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  14-day money back guaranteed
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
              src="/images/workflow/library-showcase.svg"
              alt="React Dashboard Library Widgets Showcase"
              width={600}
              height={550}
              className="w-full h-auto max-w-lg lg:max-w-none"
            />
          </motion.div>
        </div>

        {/* BLOCK 2: Full coded page examples */}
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
              src="/images/workflow/pages-pack-showcase.svg"
              alt="44+ Full Coded Page Templates Showcase"
              width={600}
              height={550}
              className="w-full h-auto max-w-lg lg:max-w-none"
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
              HUGE PACK OF 44+ FULL CODED PAGE TEMPLATES
            </span>

            <h3 className="text-2xl sm:text-4xl font-extrabold text-[#1B2559] leading-tight">
              Full coded page examples
            </h3>

            <p className="text-horizonGray-400 text-sm sm:text-base leading-relaxed max-w-xl">
              We've made a premium pack of 44+ top-notch desktop &amp; mobile react page examples like Login Page, Analytics, Financial, Sign In, Car Interface, Smart House, NFTs pages, Ecommerce, Tables, and so on.
            </p>

            {/* 2x2 Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <Code2 className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  Clean &amp; structured coded components
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <Cpu className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  Available in the most used technologies &amp; frameworks
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <Smartphone className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  Full responsive desktop and mobile examples
                </span>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                  <RefreshCw className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#7551FF]">
                  New pages &amp; components almost every month
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* BLOCK 3: Themes styles & modes based on your preferences. */}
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
                EXCLUSIVELY IN PRO
              </span>
              <span className="text-xs font-bold uppercase tracking-widest text-[#7551FF] block">
                MANY REACT DASHBOARD STYLES
              </span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-extrabold text-[#1B2559] leading-tight">
              Themes styles &amp; modes based on your preferences.
            </h3>

            <p className="text-horizonGray-400 text-sm sm:text-base leading-relaxed max-w-xl">
              Define your project the way you like it by choosing your favorite theme modes, colors, sidebar states, contrast and so on.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 pt-2">
              <Link
                href="#pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-7 py-3.5 rounded-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white text-base font-bold transition-all duration-300 shadow-lg shadow-[#7551FF]/40 cursor-pointer"
              >
                <span>Get started with PRO</span>
                <ChevronRight className="w-4 h-4" />
              </Link>

              <Link
                href="#dashboard"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#1B2559] text-base font-bold transition-all duration-300 shadow-sm cursor-pointer"
              >
                Try it on live preview
              </Link>
            </div>

            {/* Emoji Caption Note */}
            <p className="text-horizonGray-400 text-xs sm:text-sm font-medium pt-2 max-w-lg leading-relaxed">
              😜 Did you know that more than 81.9% of all mobile and desktop users use dark mode and love to have more customization settings?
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
              src="/images/workflow/theme-customizer.svg"
              alt="Theme Customizer Light Dark Modes & Colors Visual"
              width={600}
              height={550}
              className="w-full h-auto max-w-lg lg:max-w-none"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
