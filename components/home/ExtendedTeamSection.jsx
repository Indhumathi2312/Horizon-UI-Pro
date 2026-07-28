'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Container from '../common/Container';

const teamStandards = [
  {
    step: '01',
    icon: '⚡',
    title: 'Senior Operators Only',
    description:
      'People who have run growth for real brands, on your account from day one, not trainees learning on your budget.',
  },
  {
    step: '02',
    icon: '💬',
    title: 'A Named Lead, Reachable',
    description:
      'One senior person who owns your outcome, reachable on Slack or a call during your U.S. business hours (ET/CT/PT).',
  },
  {
    step: '03',
    icon: '🌙',
    title: 'Overnight Delivery (IST ⇄ ET)',
    description:
      'We overlap your day for strategy and updates, then execute while you sleep, so you wake up to real progress every morning.',
  },
  {
    step: '04',
    icon: '🔒',
    title: 'You Own Everything',
    description:
      'Every ad account, codebase, design file, domain, and analytics property stays 100% yours. No lock-in traps, ever.',
  },
  {
    step: '05',
    icon: '📈',
    title: 'Measured in Revenue',
    description:
      'We report against the bottom-line metrics that matter to your business—CAC, ROAS, and pipeline revenue—not vanity clicks.',
  },
  {
    step: '06',
    icon: '💻',
    title: 'Full-Stack Software Studio',
    description:
      'Custom Next.js web applications, high-converting landing pages, and Shopify stores built to U.S. performance standards.',
  },
];

export default function ExtendedTeamSection() {
  return (
    <section id="extended-team" className="py-20 sm:py-28 md:py-36 bg-white relative overflow-hidden border-b border-slate-100">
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
          className="bg-[#0B1437] rounded-3xl p-8 sm:p-12 mb-16 border border-[#1B2559] shadow-2xl text-white max-w-5xl mx-auto"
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

        {/* 6 Core Capability & Team Standards Cards from Advait Labs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16"
        >
          {teamStandards.map((item) => (
            <div key={item.step} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-left flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-xs font-extrabold text-[#7551FF] uppercase tracking-wider">
                    {item.step}
                  </span>
                </div>
                <h4 className="font-bold text-[#1B2559] text-base mb-2">{item.title}</h4>
                <p className="text-xs text-horizonGray-400 leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Adaptive Extended Team Presentation Graphic */}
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
