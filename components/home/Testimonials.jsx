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
    title: 'The most comprehensive all-in-one dashboard!',
    quote:
      '"One of the most comprehensive all-in-one dashboard tools. From account to stats and messages, you have all the necessary examples to start your project. I really love the NFTs pages too!"',
    name: 'Alexandru Paduraru',
    role: 'Co-Founder at Creative Tim',
    avatar: '/images/avatars/avatar-1.svg',
  },
  {
    id: 2,
    title: 'A "must to have" tool for any developer.',
    quote:
      '"An attractive, clean and very well organized, easy to use and implement in any project. An admin template that can make your workflow easier and help you maintain consistency in your design."',
    name: 'Martin Stoleru',
    role: 'Senior UI/UX Designer at Bookr',
    avatar: '/images/avatars/avatar-2.svg',
  },
  {
    id: 3,
    title: 'Useful template that perfectly combines the UI with the UX faster than ever!',
    quote:
      '"A useful admin template that perfectly combines the UI with UX. The diversity of screens (NFT Page, Car Interface, Smart Home, etc.) helps the user reduce many workdays. For sure, you can broaden your web design horizons with Horizon!"',
    name: 'Elisa Paduraru',
    role: 'CDO at Creative Tim',
    avatar: '/images/avatars/avatar-3.svg',
  },
];

const col2Testimonials = [
  {
    id: 4,
    title: 'Perfect kit for every single software architect.',
    quote:
      '"A must needed kit for every single software architect. It makes your coding life easier and your final product will be blooming. Love how the team strives to make its designs pixel perfect. Attention to details, the smooth effects and flexibility makes Horizon one of the best UI kits available in the market. Steve Jobs would be jealous."',
    name: 'Paul Gotea',
    role: 'Managing Partner Clever Capital',
    avatar: '/images/avatars/avatar-4.svg',
  },
  {
    id: 5,
    title: 'Perfect choice to speed up your work!',
    quote:
      '"If you are looking for a way to simplify and speed up your work using a great dashboard design, Horizon UI is the right product for you. Its combination of elements and design will fit any use case that you need."',
    name: 'Rares Toma',
    role: 'Managing Partner at Loopple',
    avatar: '/images/avatars/avatar-5.svg',
  },
  {
    id: 6,
    title: 'Really impressed by the level of quality.',
    quote:
      '"AppSeed uses the products crafted by Simmmple for more than 1 year. Horizon UI comes with a distinct UI and rich set of components powered by Chakra UI and React. Really impressed by the level of quality."',
    name: 'Adrian Chirilov',
    role: 'Chief Executive Officer AppSeed',
    avatar: '/images/avatars/avatar-6.svg',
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
            WHAT PEOPLE SAY
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1B2559] tracking-tight max-w-3xl leading-[1.18]"
          >
            Trusted by 30,000 developers worldwide
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-horizonGray-400 text-sm sm:text-base max-w-2xl mx-auto mt-4 font-normal leading-relaxed"
          >
            Thousands of lovers. Developers, designers, startups and many companies from all around the world use and love Horizon. If you don't believe our words, you may trust their testimonials!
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

        {/* Bottom Dark Banner: Corporate Version Banner */}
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
                HORIZON UI DEFAULT
              </span>

              <h3 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                Looking for the Corporate version of Horizon UI?
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-md">
                Expand your business/project horizons and try our much serious and elegant version of Horizon!
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-4">
                <Link
                  href="#pricing"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-7 py-3.5 rounded-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white text-sm font-bold transition-all duration-300 shadow-lg shadow-[#7551FF]/40 cursor-pointer"
                >
                  <span>Explore Horizon Corporate</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>

                <Link
                  href="#dashboard"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-transparent hover:bg-white/10 text-white border border-slate-700 text-sm font-bold transition-all duration-300 cursor-pointer"
                >
                  See live preview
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
                    src="/images/hero/hero-presentation.png"
                    alt="Horizon Corporate Dashboard Preview"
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
