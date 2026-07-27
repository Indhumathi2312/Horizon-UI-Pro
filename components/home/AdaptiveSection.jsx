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
            ADAPTIVE REACT ADMIN DASHBOARD TEMPLATE
          </motion.span>

          {/* Main Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#1B2559] tracking-tight max-w-3xl leading-[1.18]"
          >
            The biggest time saver for your React web app project.
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm sm:text-base md:text-lg text-horizonGray-400 max-w-2xl mx-auto mt-6 mb-12 font-normal leading-relaxed"
          >
            Save hundreds of hours trying to create a web app from scratch. The world's fastest, most responsive &amp; trendiest React dashboard template is here. You will figure it out in a few moments.
          </motion.p>
        </div>

        {/* Adaptive Time-Saver Presentation Graphic */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative w-full max-w-6xl mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-slate-300/40 bg-white"
        >
          <Image
            src="/images/features/time-saver-presentation.svg"
            alt="Adaptive React Admin Dashboard Presentation"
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
