'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Compass, LayoutGrid, FileText, CreditCard } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Container from '@/components/common/Container';

export default function NotFoundClient() {
  return (
    <div className="relative min-h-screen bg-[#0B1437] text-white flex flex-col justify-between overflow-x-hidden">
      {/* Navigation Bar */}
      <Navbar />

      {/* Main 404 Hero Content */}
      <main className="relative z-10 flex-grow flex items-center justify-center py-24 sm:py-32">
        {/* Soft Background Glows */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-r from-[#7551FF]/30 via-[#4318FF]/20 to-[#FF5E97]/20 rounded-full blur-[160px] pointer-events-none" />

        <Container className="relative z-10 flex flex-col items-center text-center">
          {/* Error Tag Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-block"
          >
            <span className="bg-[#7551FF]/20 text-[#868CFF] border border-[#7551FF]/40 text-xs font-extrabold px-4 py-1.5 rounded-full tracking-widest uppercase shadow-sm">
              ERROR 404 &bull; PAGE NOT FOUND
            </span>
          </motion.div>

          {/* Giant Glowing 404 Number */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative mb-4 select-none"
          >
            <h1 className="text-8xl sm:text-9xl md:text-[13rem] font-black tracking-tight leading-none bg-gradient-to-r from-[#00F2FE] via-[#7551FF] to-[#FF5E97] bg-clip-text text-transparent drop-shadow-2xl">
              404
            </h1>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-48 h-2 bg-gradient-to-r from-transparent via-[#7551FF] to-transparent blur-sm" />
          </motion.div>

          {/* Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white max-w-2xl leading-tight mb-4"
          >
            Oops! The page you are looking for has vanished.
          </motion.h2>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-slate-300 text-sm sm:text-base max-w-lg mb-10 leading-relaxed"
          >
            The requested URL might be temporarily unavailable, moved, or deleted. Let's get you back on track with Horizon UI PRO.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 w-full sm:w-auto"
          >
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white text-base font-bold transition-all duration-300 shadow-lg shadow-[#7551FF]/40 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Homepage</span>
            </Link>

            <Link
              href="/#dashboard"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/20 text-base font-bold transition-all duration-300 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-[#868CFF]" />
              <span>Explore Live Preview</span>
            </Link>
          </motion.div>

          {/* Recommended Destinations Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="w-full max-w-2xl bg-[#111C44] border border-slate-700/60 rounded-3xl p-6 sm:p-8 shadow-2xl text-left"
          >
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#7551FF] mb-4 text-center sm:text-left">
              RECOMMENDED DESTINATIONS
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/#features"
                className="bg-[#0B1437] hover:bg-[#1B2559] p-4 rounded-2xl border border-slate-700/50 transition-all duration-300 flex flex-col items-start gap-3 group"
              >
                <div className="w-9 h-9 rounded-xl bg-[#7551FF]/20 text-[#7551FF] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <LayoutGrid className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#7551FF] transition-colors">
                    Components
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    400+ React elements
                  </p>
                </div>
              </Link>

              <Link
                href="/#dashboard"
                className="bg-[#0B1437] hover:bg-[#1B2559] p-4 rounded-2xl border border-slate-700/50 transition-all duration-300 flex flex-col items-start gap-3 group"
              >
                <div className="w-9 h-9 rounded-xl bg-[#00F2FE]/20 text-[#00F2FE] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#00F2FE] transition-colors">
                    Page Templates
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    44+ Coded pages
                  </p>
                </div>
              </Link>

              <Link
                href="/#pricing"
                className="bg-[#0B1437] hover:bg-[#1B2559] p-4 rounded-2xl border border-slate-700/50 transition-all duration-300 flex flex-col items-start gap-3 group"
              >
                <div className="w-9 h-9 rounded-xl bg-[#FF5E97]/20 text-[#FF5E97] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#FF5E97] transition-colors">
                    Pricing Plans
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Personal &amp; Teams
                  </p>
                </div>
              </Link>
            </div>
          </motion.div>
        </Container>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
