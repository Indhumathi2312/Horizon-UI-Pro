'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Container from '../common/Container';

const col1Testimonials = [
  {
    id: 1,
    title: 'Scaled our ROAS by 320% in under 90 days!',
    quote:
      '"Advait Labs transformed our digital marketing strategy completely. Their AI audience targeting and performance campaigns drove an unprecedented 3.2X increase in ROAS and cut acquisition costs dramatically."',
    name: 'Sarah Jenkins',
    role: 'CMO at NextGen Health',
    avatar: '/images/avatar/avatar-1.svg',
  },
  {
    id: 2,
    title: 'The ultimate AI marketing partner for enterprise growth.',
    quote:
      '"From custom CRM lead automation to organic SEO domination, Advait Labs\' team executes with unmatched precision. Our pipeline qualified leads grew by 180% within 4 months."',
    name: 'Marcus Vance',
    role: 'VP of Growth at FinTech Global',
    avatar: '/images/avatar/avatar-2.svg',
  },
  {
    id: 3,
    title: 'Consistent 10X revenue scaling year-over-year!',
    quote:
      '"Advait Labs combines AI automation with high-converting multi-channel ad campaigns. They delivered our highest revenue quarter in company history."',
    name: 'Elena Rostova',
    role: 'Head of Digital at CommerceX',
    avatar: '/images/avatar/avatar-3.svg',
  },
];

const col2Testimonials = [
  {
    id: 4,
    title: 'Revolutionized our customer acquisition pipeline.',
    quote:
      '"The AI automation and multi-touch lead scoring implemented by Advait Labs cut our CAC in half while doubling our enterprise demo booking rate. Steve Jobs level of strategy and execution!"',
    name: 'David K. Chen',
    role: 'Founder at SaaSify AI',
    avatar: '/images/avatar/avatar-4.svg',
  },
  {
    id: 5,
    title: 'Data-driven marketing that guarantees real results.',
    quote:
      '"If you are looking for an agency that delivers real ROI rather than vanity metrics, Advait Labs is the right partner. Their predictive AI models deliver actionable insights and clear growth trajectories every week."',
    name: 'Sophia Martinez',
    role: 'Marketing Director at RetailPulse',
    avatar: '/images/avatar/avatar-1.svg',
  },
  {
    id: 6,
    title: 'High-impact strategy and flawless execution.',
    quote:
      '"Working with Advait Labs gave us the competitive edge we needed. Their full-funnel marketing, web development, and search strategy positioned us as undisputed market leaders."',
    name: 'Michael Thorne',
    role: 'Chief Executive Officer at CloudScale',
    avatar: '/images/avatar/avatar-2.svg',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 md:py-36 bg-white relative overflow-hidden border-b border-slate-100">
      {/* Soft Background Glow */}
      <div className="absolute top-1/3 right-0 w-[600px] h-[600px] bg-gradient-to-l from-indigo-100/40 via-purple-100/30 to-pink-100/30 rounded-full blur-[150px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#7551FF] mb-3 block"
          >
            MEET THE TEAM
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1B2559] tracking-tight max-w-4xl leading-[1.18]"
          >
            The Marketing Team Your U.S. Business Actually Wants to Work With
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-horizonGray-400 text-sm sm:text-base max-w-3xl mx-auto mt-4 font-normal leading-relaxed"
          >
            Advait Labs is a senior-first digital marketing and software studio built for ambitious U.S. companies. Every account is led by experienced specialists who have driven growth inside global agencies—and that experience shows in the strategy, execution, and quality of the work. Our leadership stays closely involved in every engagement, ensuring clear direction, consistent standards, and strong delivery from kick-off through launch.
          </motion.p>
        </div>

        {/* 2 Column Testimonial Cards Layout (Desktop 2 Cols / Mobile 1 Col) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {/* Column 1 */}
          <div className="flex flex-col gap-8">
            {col1Testimonials.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-bold text-[#1B2559] mb-4">
                    {item.title}
                  </h3>
                  <p className="text-horizonGray-400 text-sm leading-relaxed mb-6">
                    {item.quote}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 border border-slate-100">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#1B2559]">
                      {item.name}
                    </h4>
                    <span className="text-xs text-[#7551FF] font-semibold block">
                      {item.role}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-8">
            {col2Testimonials.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.15 }}
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-xl font-bold text-[#1B2559] mb-4">
                    {item.title}
                  </h3>
                  <p className="text-horizonGray-400 text-sm leading-relaxed mb-6">
                    {item.quote}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 border border-slate-100">
                    <Image
                      src={item.avatar}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#1B2559]">
                      {item.name}
                    </h4>
                    <span className="text-xs text-[#7551FF] font-semibold block">
                      {item.role}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Dark Banner: Enterprise Growth Consultation Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#0B1437] rounded-3xl p-8 sm:p-12 border border-[#1B2559] relative overflow-hidden text-white shadow-2xl"
        >
          {/* Radial backdrop glow */}
          <div className="absolute -right-20 -bottom-20 w-[400px] h-[400px] bg-[#7551FF]/25 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#7551FF] block">
                ENTERPRISE MARKETING SOLUTIONS
              </span>

              <h3 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                Ready to Scale Your Brand with AI Digital Marketing?
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-md">
                Schedule a 1-on-1 strategy session with our senior AI growth strategists and discover custom marketing roadmaps built for your business.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-4">
                <Link
                  href="#cta"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-7 py-3.5 rounded-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white text-sm font-bold transition-all duration-300 shadow-lg shadow-[#7551FF]/40 cursor-pointer"
                >
                  <span>Book Strategy Call</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>

                <Link
                  href="#features"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-transparent hover:bg-white/10 text-white border border-slate-700 text-sm font-bold transition-all duration-300 cursor-pointer"
                >
                  Explore Solutions
                </Link>
              </div>
            </div>

            {/* Right Dashboard Screenshot Graphic Frame */}
            <div className="lg:col-span-6 relative">
              <div className="rounded-2xl overflow-hidden border border-slate-700/60 bg-[#111C44] shadow-2xl p-2">
                <div className="flex items-center gap-1.5 px-3 py-2 border-b border-slate-700/50 mb-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                </div>
                <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden">
                  <Image
                    src="/images/features/us-advait-extend-team.png"
                    alt="Advait Labs Extended Senior Team Banner"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
