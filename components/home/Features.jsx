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
            OUR CORE SERVICES
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1B2559] tracking-tight max-w-5xl leading-[1.15]"
          >
            EVERY GROWTH FUNCTION YOU NEED, UNDER ONE SENIOR ROOF.
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-3 mt-6 text-horizonGray-400 text-sm sm:text-base max-w-3xl font-normal leading-relaxed"
          >
            <p>
              One senior studio for your full growth stack: marketing, web, software, and the measurement that ties it all to revenue. Everything runs on our Evidence Loop, so you always see what's working and why.
            </p>
          </motion.div>
        </div>

        {/* Feature Cards Grid (2x2 Grid Desktop / Stacked 1 Column Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch mb-16">
          {/* Card 1: Digital Marketing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:shadow-2xl transition-all duration-300 overflow-hidden group"
          >
            <div>
              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-6 border border-slate-100">
                <Image
                  src="/images/services/digital-marketing.jpg"
                  alt="Advait Labs Digital Marketing"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="text-4xl font-extrabold bg-gradient-to-r from-[#4318FF] via-[#7551FF] to-[#FF5E97] bg-clip-text text-transparent mb-2">
                6.5X ROAS
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1B2559] mb-2">
                Digital Marketing
              </h3>
              <p className="text-horizonGray-400 text-sm leading-relaxed">
                Hire a complete senior digital marketing team that plugs into your US business like in-house. One team running every channel off a single plan, built to grow revenue.
              </p>
            </div>
          </motion.div>

          {/* Card 2: AI SEO (CITE Framework) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:shadow-2xl transition-all duration-300 overflow-hidden group"
          >
            <div>
              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-6 border border-slate-100 bg-[#0B1437]">
                <Image
                  src="/images/services/ai-seo.png"
                  alt="Advait Labs AI SEO CITE Framework"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="text-4xl font-extrabold bg-gradient-to-r from-[#4318FF] via-[#7551FF] to-[#FF5E97] bg-clip-text text-transparent mb-2">
                CITE™ Engine
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1B2559] mb-2">
                AI SEO (ChatGPT &amp; Perplexity)
              </h3>
              <p className="text-horizonGray-400 text-sm leading-relaxed">
                Get cited by AI, not just ranked on Google. When buyers ask ChatGPT, Perplexity, Gemini, or Google AI Overviews, the brands that get named win the click that never happened.
              </p>
            </div>
          </motion.div>

          {/* Card 3: Google Ads / PPC */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:shadow-2xl transition-all duration-300 overflow-hidden group"
          >
            <div>
              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-6 border border-slate-100">
                <Image
                  src="/images/services/google-ads.png"
                  alt="Advait Labs Google Ads & PPC"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="text-4xl font-extrabold bg-gradient-to-r from-[#4318FF] via-[#7551FF] to-[#FF5E97] bg-clip-text text-transparent mb-2">
                PPC Precision
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1B2559] mb-2">
                Google Ads / PPC
              </h3>
              <p className="text-horizonGray-400 text-sm leading-relaxed">
                High-intent paid search, Google Shopping, and multi-channel performance campaigns optimized for real conversion volume and profitable CAC.
              </p>
            </div>
          </motion.div>

          {/* Card 4: Web Development, Web Design & Ecommerce */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:shadow-2xl transition-all duration-300 overflow-hidden group"
          >
            <div>
              <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-6 border border-slate-100">
                <Image
                  src="/images/services/web-development.jpg"
                  alt="Advait Labs Web Development & Ecommerce"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="text-4xl font-extrabold bg-gradient-to-r from-[#4318FF] via-[#7551FF] to-[#FF5E97] bg-clip-text text-transparent mb-2">
                15+ Yrs Tech Studio
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-[#1B2559] mb-2">
                Web Development, CRO &amp; Ecommerce
              </h3>
              <p className="text-horizonGray-400 text-sm leading-relaxed">
                Senior engineers building fast, secure, scalable websites, web apps, custom software, and high-converting Shopify store builds.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom Action Bar */}
        <div className="flex flex-col items-center justify-center pt-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto mb-4">
            <a
              href="#workflow"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#1B2559] text-base font-bold transition-all duration-300 shadow-sm cursor-pointer"
            >
              Explore Our Process
            </a>

            <a
              href="#cta"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-8 py-3.5 rounded-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white text-base font-bold transition-all duration-300 shadow-lg shadow-[#7551FF]/40 cursor-pointer"
            >
              <span>Book a Free Audit</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <p className="text-horizonGray-400 text-xs sm:text-sm font-medium text-center">
            Ready to accelerate your brand revenue? Let our senior team build your custom growth strategy.
          </p>
        </div>
      </Container>
    </section>
  );
}
