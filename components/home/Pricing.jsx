'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  User,
  Users,
  Box,
  FileText,
  HelpCircle,
  Headphones,
  Infinity as InfinityIcon,
  ChevronRight,
  Check,
} from 'lucide-react';
import Container from '../common/Container';

const techOptions = [
  {
    id: 'react-chakra-ts',
    label: 'React + Chakra UI + TS',
    icons: ['react', 'chakra', 'ts'],
  },
  {
    id: 'react-chakra-js',
    label: 'React + Chakra UI + JS',
    icons: ['react', 'chakra', 'js'],
  },
  {
    id: 'react-next-chakra-ts',
    label: 'React + NextJS + Chakra UI + TS',
    icons: ['react', 'next', 'chakra', 'ts'],
  },
  {
    id: 'react-tailwind-ts',
    label: 'React + Tailwind CSS + TS',
    icons: ['react', 'tailwind', 'ts'],
  },
  {
    id: 'react-tailwind-js',
    label: 'React + Tailwind CSS + JS',
    icons: ['react', 'tailwind', 'js'],
  },
  {
    id: 'react-next-tailwind-ts',
    label: 'React + NextJS + Tailwind CSS + TS',
    icons: ['react', 'next', 'tailwind', 'ts'],
  },
];

export default function Pricing() {
  const [selectedTech, setSelectedTech] = useState('react-chakra-ts');

  return (
    <section id="pricing" className="py-20 sm:py-28 md:py-36 bg-white relative overflow-hidden border-b border-slate-100">
      {/* Background Soft Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-to-r from-purple-100/30 via-indigo-100/30 to-pink-100/30 rounded-full blur-[150px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-14">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#7551FF] mb-3 block"
          >
            PRICING PLANS
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1B2559] tracking-tight max-w-3xl leading-[1.18]"
          >
            Choose the right plan for you and your business
          </motion.h2>
        </div>

        {/* Tech Stack Selector Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl shadow-slate-200/40 mb-4 max-w-5xl mx-auto"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {techOptions.map((option) => {
              const isSelected = selectedTech === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => setSelectedTech(option.id)}
                  className={`p-4 rounded-2xl border text-center transition-all duration-300 flex flex-col items-center justify-center gap-2.5 cursor-pointer ${
                    isSelected
                      ? 'border-[#7551FF] bg-white shadow-lg shadow-[#7551FF]/15 ring-2 ring-[#7551FF]/20'
                      : 'border-slate-100 bg-slate-50/50 hover:bg-slate-100/70 text-slate-700'
                  }`}
                >
                  {/* Technology Badges */}
                  <div className="flex items-center justify-center gap-2">
                    {/* React Atom */}
                    <div className="w-7 h-7 rounded-lg bg-indigo-100 text-[#7551FF] flex items-center justify-center font-bold text-xs">
                      ⚛
                    </div>
                    <span className="text-slate-300 text-xs">+</span>

                    {/* Next.js N if present */}
                    {option.icons.includes('next') && (
                      <>
                        <div className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
                          N
                        </div>
                        <span className="text-slate-300 text-xs">+</span>
                      </>
                    )}

                    {/* Chakra or Tailwind */}
                    {option.icons.includes('chakra') ? (
                      <div className="w-7 h-7 rounded-lg bg-teal-100 text-teal-600 flex items-center justify-center font-bold text-xs">
                        ⚡
                      </div>
                    ) : (
                      <div className="w-7 h-7 rounded-lg bg-sky-100 text-sky-500 flex items-center justify-center font-bold text-xs">
                        ≈
                      </div>
                    )}
                    <span className="text-slate-300 text-xs">+</span>

                    {/* TS or JS Badge */}
                    {option.icons.includes('ts') ? (
                      <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                        TS
                      </div>
                    ) : (
                      <div className="w-7 h-7 rounded-lg bg-amber-400 text-slate-900 flex items-center justify-center font-bold text-xs">
                        JS
                      </div>
                    )}
                  </div>

                  {/* Label */}
                  <span className={`text-xs sm:text-sm font-bold ${isSelected ? 'text-[#1B2559]' : 'text-slate-600'}`}>
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Notice below tech selector */}
        <p className="text-horizonGray-400 text-xs sm:text-sm text-center mb-16 font-medium">
          👇 Before purchasing, please make sure you selected the correct technology/framework you want to get.
        </p>

        {/* Main Pricing Cards Grid (Personal vs Teams) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {/* PERSONAL PLAN */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-purple-100 text-[#7551FF] flex items-center justify-center shrink-0">
                  <User className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#1B2559]">
                    Personal <span className="text-horizonGray-400 font-normal text-xs">(for one developer)</span>
                  </h3>
                  <p className="text-horizonGray-400 text-xs sm:text-sm mt-1 leading-relaxed">
                    A recommended single license for solo designers &amp; developers building high-end web applications.
                  </p>
                </div>
              </div>

              {/* Price Sub-Box */}
              <div className="bg-[#F4F7FE] rounded-2xl p-6 mb-8 text-center">
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-5xl sm:text-6xl font-extrabold text-[#7551FF] tracking-tight">$69</span>
                  <div className="text-left leading-tight">
                    <span className="block text-xs font-bold text-[#1B2559]">one-time payment</span>
                    <span className="block text-[10px] text-horizonGray-400">VAT taxes included</span>
                  </div>
                </div>

                <a
                  href="#buy"
                  className="w-full bg-[#111C44] hover:bg-[#1B2559] text-white py-3.5 rounded-full font-bold text-sm shadow-md transition-colors my-4 inline-block text-center"
                >
                  Get started now with PRO &gt;
                </a>

                <span className="text-[11px] text-horizonGray-400 font-medium block">
                  Lifetime access. One-time payment. Free updates.
                </span>
              </div>

              {/* Feature List */}
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                    <Box className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <strong className="text-[#1B2559]">400+ Components / elements</strong>{' '}
                    <span className="text-horizonGray-400">— dark/light individual elements, like buttons, inputs, navbars, cards, alerts, and so on... giving you the freedom of choosing and combining.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <strong className="text-[#1B2559]">42+ Example pages</strong>{' '}
                    <span className="text-horizonGray-400">— Analytics Pages, Profile Pages, Ecommerce Pages, NFTs Pages, Authentication, and so on. Save hundreds of hours trying to create them from scratch.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <strong className="text-[#1B2559]">12 Months premium support</strong>{' '}
                    <span className="text-horizonGray-400">— premium support with high priority for any problems with Horizon UI PRO, via Discord or contact mail.</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* TEAMS PLAN */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="bg-[#0B1437] text-white rounded-3xl p-8 sm:p-10 border border-[#1B2559] shadow-2xl relative flex flex-col justify-between overflow-hidden"
          >
            {/* Soft Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#7551FF]/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-[#111C44] text-white flex items-center justify-center shrink-0 border border-slate-700">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Teams <span className="text-slate-400 font-normal text-xs">(up to 10 developers)</span>
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm mt-1 leading-relaxed">
                    Perfect license for designers and developers teams working on enterprise-level web applications.
                  </p>
                </div>
              </div>

              {/* Price Sub-Box */}
              <div className="bg-[#111C44] rounded-2xl p-6 mb-8 text-center border border-slate-800">
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-5xl sm:text-6xl font-extrabold text-white tracking-tight">$189</span>
                  <div className="text-left leading-tight">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs line-through text-slate-400">reg. $690</span>
                      <span className="text-xs font-bold text-[#00F5A0]">-72% discount</span>
                    </div>
                    <span className="block text-[10px] text-slate-400">one-time payment &bull; VAT included</span>
                  </div>
                </div>

                <a
                  href="#buy"
                  className="w-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white py-3.5 rounded-full font-bold text-sm shadow-lg shadow-[#7551FF]/40 transition-colors my-4 inline-block text-center"
                >
                  Get started now for your team &gt;
                </a>

                <span className="text-[11px] text-slate-400 font-medium block">
                  Lifetime access. One-time payment. Free updates.
                </span>
              </div>

              {/* Feature List */}
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#7551FF]/20 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                    <Users className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <strong className="text-white">Get access for your entire team</strong>{' '}
                    <span className="text-slate-300">— team licenses include access for up to 10 people to accommodate even the largest teams at your company.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#7551FF]/20 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                    <Headphones className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <strong className="text-white">24 Months premium support</strong>{' '}
                    <span className="text-slate-300">— premium support with high priority for any problems with Horizon UI PRO, via Discord or contact mail.</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-[#7551FF]/20 text-[#7551FF] flex items-center justify-center shrink-0 mt-0.5">
                    <InfinityIcon className="w-4 h-4" />
                  </div>
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <strong className="text-white">Unlimited projects</strong>{' '}
                    <span className="text-slate-300">— create as much projects you want with your team/company based on Horizon UI PRO.</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Callout caption above Enterprise Card */}
        <p className="text-horizonGray-400 text-xs sm:text-sm font-bold text-center my-8 block">
          Looking for unlimited? Invest $60 more and unlock unlimited possibilities with our Enterprise License! 👇
        </p>

        {/* Enterprise Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-xl shadow-slate-200/40 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-5xl mx-auto"
        >
          <div>
            <span className="text-xs font-bold text-[#1B2559] uppercase tracking-wider block">
              Enterprise <span className="text-horizonGray-400 font-normal text-xs lowercase">(for unlimited developers)</span>
            </span>
            <div className="text-4xl sm:text-5xl font-extrabold text-[#1B2559] mt-1">
              $249
            </div>
          </div>

          <div className="max-w-md">
            <h4 className="font-bold text-[#1B2559] text-base mb-1">
              Every feature from Teams Plan but for Unlimited Users.
            </h4>
            <p className="text-horizonGray-400 text-xs sm:text-sm leading-relaxed">
              Relevant for large-scale uses and extended redistribution rights. A license for large companies working on big projects.
            </p>
          </div>

          <a
            href="#buy"
            className="w-full sm:w-auto bg-white hover:bg-slate-50 text-[#1B2559] border border-slate-200 px-7 py-3 rounded-full font-bold text-sm shadow-sm transition-colors shrink-0 text-center cursor-pointer"
          >
            Buy it now &gt;
          </a>
        </motion.div>
      </Container>
    </section>
  );
}
