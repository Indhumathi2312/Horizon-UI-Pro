'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Container from '../common/Container';

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 md:py-36 bg-white relative overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-r from-indigo-100/40 via-purple-100/30 to-pink-100/40 rounded-full blur-[150px] pointer-events-none" />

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
            HORIZON UI PRO MAIN FEATURES
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1B2559] tracking-tight max-w-3xl leading-[1.18]"
          >
            The React admin template that you always searched for.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-3 mt-6 text-horizonGray-400 text-sm sm:text-base max-w-3xl font-normal leading-relaxed"
          >
            <p>
              We apologize for letting you search for the most powerful and best-looking dashboard all of this time, we're trying to make Horizon more visible to many wonderful people like you, but we're glad you finally found it!
            </p>
            <p className="text-xs sm:text-sm opacity-80">
              (yeah, we know that it sounds a little bit over the top 😜 ... ok, let's start diving into some serious stuff)
            </p>
          </motion.div>
        </div>

        {/* Feature Cards Grid (Desktop 2 Columns / Tablet & Mobile Stacked 1 Column) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-16">
          {/* Left Side Column */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Card 1: 400+ Components */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-xl shadow-slate-200/50 text-center flex flex-col justify-center items-center h-full hover:shadow-2xl transition-all duration-300"
            >
              <div className="text-6xl sm:text-7xl font-extrabold bg-gradient-to-r from-[#4318FF] via-[#7551FF] to-[#FF5E97] bg-clip-text text-transparent mb-4">
                400+
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1B2559] mb-3">
                Components &amp; Elements
              </h3>
              <p className="text-horizonGray-400 text-sm sm:text-base leading-relaxed max-w-xs">
                Meticulously crafted buttons, inputs, badges, cards, and so on, giving you the freedom of choosing and combining.
              </p>
            </motion.div>

            {/* Card 2: 10X Faster than other dashboards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-xl shadow-slate-200/50 text-center flex flex-col justify-center items-center h-full hover:shadow-2xl transition-all duration-300"
            >
              <div className="mb-2">
                <Image
                  src="/images/features/speedometer.svg"
                  alt="Speedometer Gauge"
                  width={160}
                  height={90}
                  className="mx-auto"
                />
              </div>
              <div className="text-6xl sm:text-7xl font-extrabold bg-gradient-to-r from-[#4318FF] via-[#7551FF] to-[#FF5E97] bg-clip-text text-transparent mb-2">
                10X
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1B2559] mb-3">
                Faster than other dashboards
              </h3>
              <p className="text-horizonGray-400 text-sm sm:text-base leading-relaxed max-w-xs">
                Optimized with the latest technologies, Horizon instantly responds to almost any action you take while building your React web app.
              </p>
            </motion.div>
          </div>

          {/* Right Side Column */}
          <div className="lg:col-span-7">
            {/* Card 3: 44+ Fully Coded Example Pages */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-xl shadow-slate-200/50 text-center flex flex-col justify-between h-full hover:shadow-2xl transition-all duration-300"
            >
              <div>
                <div className="text-6xl sm:text-7xl font-extrabold bg-gradient-to-r from-[#4318FF] via-[#7551FF] to-[#FF5E97] bg-clip-text text-transparent mb-4">
                  44+
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1B2559] mb-3">
                  Fully coded example Pages
                </h3>
                <p className="text-horizonGray-400 text-sm sm:text-base leading-relaxed max-w-md mx-auto mb-6">
                  Bunch of fully coded desktop &amp; mobile page examples like Login In, Car Interface, Smart House, NFTs pages, and so on.
                </p>
                <a
                  href="#dashboard"
                  className="inline-block bg-slate-100 hover:bg-slate-200 text-[#1B2559] px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold shadow-sm transition-colors mb-8"
                >
                  See all pages live
                </a>
              </div>

              {/* 44+ Pages Showcase Image Grid Collage */}
              <div className="relative w-full rounded-2xl overflow-hidden mt-4">
                <Image
                  src="/images/features/pages-collage.svg"
                  alt="44+ Coded Example Pages Preview"
                  width={800}
                  height={500}
                  className="w-full h-auto object-cover rounded-2xl border border-slate-100"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="flex flex-col items-center justify-center pt-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto mb-4">
            <a
              href="#dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#1B2559] text-base font-bold transition-all duration-300 shadow-sm cursor-pointer"
            >
              See live preview
            </a>

            <a
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-8 py-3.5 rounded-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white text-base font-bold transition-all duration-300 shadow-lg shadow-[#7551FF]/40 cursor-pointer"
            >
              <span>Get started with PRO</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <p className="text-horizonGray-400 text-xs sm:text-sm font-medium text-center">
            😜 Still not decided?... Well, let us help you to make the right decision.
          </p>
        </div>
      </Container>
    </section>
  );
}
