'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ExternalLink, ChevronRight } from 'lucide-react';
import Container from '../common/Container';

const pageCards = [
  {
    id: 'main-dashboard',
    title: 'Main Dashboard',
    image: '/images/dashboard/pages/main-dashboard.svg',
    href: '#pricing',
  },
  {
    id: 'smart-home',
    title: 'Smart Home',
    image: '/images/dashboard/pages/smart-home.svg',
    href: '#pricing',
  },
  {
    id: 'car-interface',
    title: 'Car Interface',
    image: '/images/dashboard/pages/car-interface.svg',
    href: '#pricing',
  },
  {
    id: 'profile-overview',
    title: 'Profile Overview',
    image: '/images/dashboard/pages/profile-overview.svg',
    href: '#pricing',
  },
  {
    id: 'nft-marketplace',
    title: 'NFT Marketplace',
    image: '/images/dashboard/pages/nft-marketplace.svg',
    href: '#pricing',
  },
  {
    id: 'nft-page',
    title: 'NFT Page',
    image: '/images/dashboard/pages/nft-page.svg',
    href: '#pricing',
  },
  {
    id: 'nft-collection',
    title: 'NFT Collection',
    image: '/images/dashboard/pages/nft-collection.svg',
    href: '#pricing',
  },
  {
    id: 'nft-profile',
    title: 'NFT Profile',
    image: '/images/dashboard/pages/nft-profile.svg',
    href: '#pricing',
  },
];

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="py-20 sm:py-28 md:py-36 bg-white relative overflow-hidden border-b border-slate-100">
      {/* Background Soft Radial Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-r from-purple-100/30 via-indigo-100/30 to-pink-100/30 rounded-full blur-[150px] pointer-events-none" />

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
            PAGES AND COMPONENTS OVERVIEW
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1B2559] tracking-tight max-w-3xl leading-[1.18]"
          >
            Boost your productivity with ready to use pages
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-horizonGray-400 text-sm sm:text-base max-w-2xl mx-auto mt-4 font-normal leading-relaxed"
          >
            Improve your development process with a set of 44+ ready to use react pages! Trendy page categories like Dashboards, Login pages, NFTs pages and many more are available to save your important time!
          </motion.p>
        </div>

        {/* Page Preview Cards Grid (4 Columns Desktop / 2 Columns Tablet / 1 Column Mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pageCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-white rounded-2xl p-4 border border-slate-100 shadow-lg shadow-slate-200/40 hover:shadow-2xl transition-all duration-300 group cursor-pointer flex flex-col justify-between"
            >
              {/* Card Header Bar */}
              <div className="flex items-center justify-between px-1 py-1 mb-2">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#1B2559] group-hover:text-[#7551FF] transition-colors truncate mx-2">
                  {card.title}
                </h3>
                <ExternalLink className="w-4 h-4 text-horizonGray-400 group-hover:text-[#7551FF] transition-colors shrink-0" />
              </div>

              {/* Page Screenshot Preview */}
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-slate-100 bg-[#F4F7FE]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Action Bar */}
        <div className="flex flex-col items-center justify-center pt-2">
          <span className="text-horizonGray-400 text-xs sm:text-sm font-medium mb-4 text-center block">
            Looking to see all pages or to get started?
          </span>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            <Link
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#1B2559] text-base font-bold transition-all duration-300 shadow-sm cursor-pointer"
            >
              See all pages live
            </Link>

            <Link
              href="#pricing"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-8 py-3.5 rounded-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white text-base font-bold transition-all duration-300 shadow-lg shadow-[#7551FF]/40 cursor-pointer"
            >
              <span>Get started with PRO</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
