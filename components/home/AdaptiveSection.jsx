'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Container from '../common/Container';

export default function AdaptiveSection() {
  return (
    <section className="py-20 sm:py-28 md:py-36 bg-white relative overflow-hidden border-b border-slate-100">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-gradient-to-r from-pink-200/40 via-purple-200/30 to-indigo-200/40 rounded-full blur-[140px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Top Badge Tag */}
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#7551FF] mb-4 block"
          >
            YOUR EXTENDED TEAM · WORKING WHILE YOU SLEEP
          </motion.span>

          {/* Main Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1B2559] tracking-tight max-w-4xl leading-[1.18]"
          >
            One Senior Studio for Marketing &amp; Engineering, Built to a U.S. Standard
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-horizonGray-400 max-w-3xl mx-auto mt-6 mb-12 font-normal leading-relaxed"
          >
            The people on your account have shipped this before. You get top-agency output, U.S.-calibre work, and consistent execution that keeps moving while you sleep. Brief at the end of your day in New York or Austin (ET) — it's done by morning in IST.
          </motion.p>
        </div>

        {/* Official Advait Labs Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="bg-[#0B1437] rounded-3xl p-8 sm:p-12 mb-12 border border-[#1B2559] shadow-2xl text-white max-w-5xl mx-auto"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[#7551FF] mb-8 text-center sm:text-left">
            NUMBERS, NOT ADJECTIVES
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center sm:text-left">
            <div>
              <p className="text-3xl sm:text-5xl font-extrabold text-white">
                <span className="text-[#A855F7]">15+</span> <span className="text-xs font-bold text-slate-300">yrs</span>
              </p>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 font-medium">Senior Experience</p>
            </div>
            <div>
              <p className="text-3xl sm:text-5xl font-extrabold text-white">
                <span className="text-[#A855F7]">30</span><span className="text-white">+</span>
              </p>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 font-medium">Clients &amp; Partners</p>
            </div>
            <div>
              <p className="text-3xl sm:text-5xl font-extrabold text-white">
                <span className="text-[#A855F7]">6.5x</span>
              </p>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 font-medium">Average ROAS</p>
            </div>
            <div>
              <p className="text-3xl sm:text-5xl font-extrabold text-white">
                <span className="text-[#A855F7]">~10</span> <span className="text-xs font-bold text-slate-300">hr</span>
              </p>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 font-medium">Overnight head-start, every day</p>
            </div>
          </div>
        </motion.div>

        {/* 3 Core Capability Cards from Advait Labs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16"
        >
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-left">
            <span className="text-2xl mb-3 block">⚡</span>
            <h4 className="font-bold text-[#1B2559] text-base mb-2">Senior Marketing Operators</h4>
            <p className="text-xs text-horizonGray-400 leading-relaxed">
              Google Ads, Meta, AI SEO &amp; conversion optimization executed by operators with 15+ years of agency experience.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-left">
            <span className="text-2xl mb-3 block">💻</span>
            <h4 className="font-bold text-[#1B2559] text-base mb-2">Full-Stack Software Studio</h4>
            <p className="text-xs text-horizonGray-400 leading-relaxed">
              Custom Next.js web applications, Shopify stores, and enterprise digital infrastructure built to U.S. standards.
            </p>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-left">
            <span className="text-2xl mb-3 block">📊</span>
            <h4 className="font-bold text-[#1B2559] text-base mb-2">Revenue Attribution &amp; Analytics</h4>
            <p className="text-xs text-horizonGray-400 leading-relaxed">
              Every campaign and code deployment is measured against baseline revenue, CAC, and bottom-line profit.
            </p>
          </div>
        </motion.div>

        {/* Adaptive Time-Saver Presentation Graphic */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative w-full max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-slate-300/40 bg-white border border-slate-100"
        >
          <Image
            src="/images/features/us-advait-extend-team.png"
            alt="Advait Labs Extended Team Studio"
            width={1200}
            height={750}
            className="w-full h-auto object-cover rounded-3xl"
            priority
          />
        </motion.div>
      </Container>
    </section>
  );
}
