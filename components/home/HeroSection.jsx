'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight, Star } from 'lucide-react';
import Container from '../common/Container';
import { heroCompanies, heroAvatars } from '@/data/companies';

export default function HeroSection() {
  return (
    <section className="relative pt-32 sm:pt-40 md:pt-48 pb-20 overflow-hidden bg-navy-900">
      {/* Background Radial Glow Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-brand-500/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-500/15 rounded-full blur-[130px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="flex flex-col items-center text-center max-w-5xl mx-auto">
          {/* Top Banner Tagline */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md text-white text-xs font-bold uppercase tracking-widest mb-6"
          >
            <span>ENGINEERED TO SCALE</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-white/60 font-normal">BUILT TO ACCELERATE U.S. GROWTH</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.12] max-w-5xl"
          >
            Advait Labs is a senior growth &amp; technology studio for{' '}
            <span className="relative inline-block mt-1 sm:mt-2">
              <span className="text-[#A855F7]">ambitious U.S. companies.</span>
              <span className="block h-1 sm:h-1.5 w-full bg-gradient-to-r from-purple-500 via-indigo-500 to-amber-400 rounded-full mt-1.5 sm:mt-2" />
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-sm sm:text-base md:text-lg lg:text-xl text-horizonGray-300 max-w-3xl mx-auto mt-6 mb-8 leading-relaxed font-normal"
          >
            We run your marketing, build your websites and software, and tie every effort to measurable revenue. You get top-agency operators, U.S.-calibre work, and consistent execution that keeps moving while you sleep.
          </motion.p>

          {/* Timezone Advantage Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex flex-col sm:flex-row items-center gap-2 bg-[#111C44] border border-slate-700/60 px-6 py-3 rounded-2xl text-xs sm:text-sm text-slate-300 mb-8 max-w-2xl"
          >
            <span className="font-bold text-white uppercase tracking-wider">Your Extended Team · IST ⇄ Your Desk · ET</span>
            <span className="hidden sm:inline text-slate-500">&bull;</span>
            <span>The ~10-hour gap is not a bug. It is the product. You brief at end of day; it's done by morning.</span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto mb-14"
          >
            <Link
              href="#cta"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-8 py-4 rounded-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white text-base font-bold transition-all duration-300 shadow-lg shadow-[#7551FF]/40 cursor-pointer"
            >
              <span>Book a Free Audit</span>
              <ChevronRight className="w-4 h-4" />
            </Link>

            <Link
              href="#workflow"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full border border-white/20 hover:border-white/40 bg-transparent hover:bg-white/5 text-white text-base font-bold transition-all duration-300 cursor-pointer"
            >
              Why Advait Labs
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
            src="/images/hero/hero-marketing.png"
            alt="Advait Labs AI Digital Marketing & Analytics Dashboard"
            width={1536}
            height={864}
            className="w-full h-auto object-cover rounded-2xl sm:rounded-3xl border border-white/10"
            priority
          />
        </motion.div>

        {/* 7 Services Pills Bar from https://usa.advaitlabs.com/ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-2.5 max-w-5xl mx-auto mb-6"
        >
          <a href="#features" className="px-4 py-2 rounded-full bg-[#111C44] border border-slate-700/60 text-white text-xs font-bold hover:bg-[#7551FF] transition-colors">
            ⚡ Digital Marketing
          </a>
          <a href="#features" className="px-4 py-2 rounded-full bg-[#111C44] border border-slate-700/60 text-white text-xs font-bold hover:bg-[#7551FF] transition-colors">
            🎯 SEO Strategy
          </a>
          <a href="#features" className="px-4 py-2 rounded-full bg-[#111C44] border border-purple-500/50 text-[#A855F7] text-xs font-bold hover:bg-[#7551FF] hover:text-white transition-colors">
            🤖 AI SEO (CITE™ Framework)
          </a>
          <a href="#features" className="px-4 py-2 rounded-full bg-[#111C44] border border-slate-700/60 text-white text-xs font-bold hover:bg-[#7551FF] transition-colors">
            📈 Google Ads / PPC
          </a>
          <a href="#features" className="px-4 py-2 rounded-full bg-[#111C44] border border-slate-700/60 text-white text-xs font-bold hover:bg-[#7551FF] transition-colors">
            💻 Web Development
          </a>
          <a href="#features" className="px-4 py-2 rounded-full bg-[#111C44] border border-slate-700/60 text-white text-xs font-bold hover:bg-[#7551FF] transition-colors">
            🎨 Web Design &amp; CRO
          </a>
          <a href="#features" className="px-4 py-2 rounded-full bg-[#111C44] border border-slate-700/60 text-white text-xs font-bold hover:bg-[#7551FF] transition-colors">
            🛍️ Ecommerce
          </a>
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
            TRUSTED BY 500+ ENTERPRISE BRANDS &amp; FAST-GROWING STARTUPS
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
                    alt={`Client ${idx + 1}`}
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
              <span className="text-white font-bold text-sm sm:text-base">4.9</span>
              <span className="text-horizonGray-400 text-xs sm:text-sm font-normal">
                From 350+ enterprise reviews
              </span>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
