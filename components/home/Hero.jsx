'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight, Star } from 'lucide-react';
import Container from '../common/Container';
import { heroCompanies, heroAvatars } from '@/data/companies';

export default function Hero() {
  return (
    <section className="relative pt-32 sm:pt-40 md:pt-48 pb-20 overflow-hidden bg-navy-900">
      {/* Background Radial Glow Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-brand-500/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-500/15 rounded-full blur-[130px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
          {/* Main Headline with Rainbow Bar */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight text-white leading-[1.15] max-w-5xl"
          >
            The ultimate React admin template for building web apps{' '}
            <span className="relative inline-block mt-1 sm:mt-2">
              <span className="text-white">10X faster</span>
              <span className="block h-1 sm:h-1.5 w-full bg-gradient-to-r from-blue-500 via-purple-500 to-amber-400 rounded-full mt-1.5 sm:mt-2" />
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-horizonGray-300 max-w-3xl mx-auto mt-6 mb-10 leading-relaxed font-normal"
          >
            Join over 30,000+ developers and create your fully-functional web app 10X faster within hours, with the trendiest React Admin Template for Chakra UI, Tailwind CSS, NextJS &amp; Figma.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto mb-14"
          >
            <Link
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-8 py-4 rounded-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white text-base font-bold transition-all duration-300 shadow-lg shadow-[#7551FF]/40 cursor-pointer"
            >
              <span>Get started with PRO</span>
              <ChevronRight className="w-4 h-4" />
            </Link>

            <Link
              href="#dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full border border-white/20 hover:border-white/40 bg-transparent hover:bg-white/5 text-white text-base font-bold transition-all duration-300 cursor-pointer"
            >
              See live preview
            </Link>
          </motion.div>
        </div>

        {/* Hero Presentation Image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="relative w-full max-w-7xl mx-auto my-8 sm:my-14 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl shadow-brand-500/20"
        >
          <Image
            src="/images/hero/hero-presentation.png"
            alt="Horizon UI Pro Dashboard Presentation"
            width={1536}
            height={864}
            className="w-full h-auto object-cover rounded-2xl sm:rounded-3xl border border-white/10"
            priority
          />
        </motion.div>

        {/* Trusted Companies & Social Proof */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 sm:mt-24 text-center"
        >
          <h3 className="text-xs sm:text-sm font-bold tracking-widest uppercase text-white/90 mb-8 sm:mb-10">
            JOIN 30,000+ DEVELOPERS &amp; BUSINESSES THAT USE HORIZON UI
          </h3>

          {/* Company Brand Logos Grid */}
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 md:gap-14 mb-10">
            {heroCompanies.map((company) => (
              <div
                key={company.name}
                className="relative h-7 sm:h-9 w-24 sm:w-32 flex items-center justify-center opacity-85 hover:opacity-100 transition-opacity"
              >
                <Image
                  src={company.logo}
                  alt={company.name}
                  fill
                  className="object-contain"
                />
              </div>
            ))}
          </div>

          {/* User Avatars & Golden Star Rating */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
            <div className="flex items-center -space-x-2.5">
              {heroAvatars.map((avatar, idx) => (
                <div
                  key={idx}
                  className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-navy-900 shrink-0"
                >
                  <Image
                    src={avatar}
                    alt={`Developer ${idx + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-white font-bold text-sm sm:text-base">4.8</span>
              <span className="text-horizonGray-400 text-xs sm:text-sm font-normal">
                From 260+ reviews
              </span>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
