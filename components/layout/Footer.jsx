'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import Container from '../common/Container';
import { footerNavigation } from '@/data/navigation';

export default function Footer() {
  return (
    <footer className="bg-white pt-12 pb-12 relative overflow-hidden">
      <Container>
        {/* Top Discord Community Banner */}
        <div className="bg-[#5E3BEE] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl mb-20">
          {/* Subtle Background Radial Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative z-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              {/* Discord Logo Icon */}
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                <svg
                  className="w-10 h-10 fill-current text-white"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                </svg>
              </div>

              <div>
                <h3 className="text-2xl sm:text-4xl font-extrabold text-white mb-2 leading-tight">
                  Connect with the community!
                </h3>
                <p className="text-white/80 text-sm sm:text-base font-normal">
                  Feel free to ask questions, report issues, and meet new people.
                </p>
              </div>
            </div>

            <Link
              href="/"
              className="bg-white hover:bg-slate-100 text-[#5E3BEE] px-8 py-3.5 rounded-full font-bold text-sm sm:text-base shadow-md cursor-pointer transition-colors shrink-0 inline-block text-center"
            >
              Join the #HorizonUI Community!
            </Link>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Info (Left Column) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#7551FF] flex items-center justify-center text-white font-black text-lg shadow-md shadow-[#7551FF]/30">
                ▲
              </div>
              <span className="text-2xl font-extrabold text-[#1B2559] tracking-tight">
                HorizonUI
              </span>
              <span className="bg-[#7551FF] text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                PRO
              </span>
            </Link>

            <p className="text-horizonGray-400 text-xs sm:text-sm mt-4 mb-6 leading-relaxed max-w-sm">
              Get started with the trendiest open-source admin template for Chakra UI, React, NextJS, TailwindCSS, Typescript &amp; Javascript!
            </p>

            {/* Product Hunt Badge */}
            <div className="pt-2">
              <Link href="/">
                <Image
                  src="/images/logos/product-hunt.svg"
                  alt="Product Hunt #3 Product of the Day"
                  width={180}
                  height={48}
                  className="h-12 w-auto cursor-pointer"
                />
              </Link>
            </div>
          </div>

          {/* 4 Link Columns (Right Area) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {/* Column 1: Resources */}
            <div>
              <h4 className="text-base font-bold text-[#1B2559] mb-5">
                Resources
              </h4>
              <ul className="space-y-3">
                {footerNavigation.resources.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-horizonGray-400 hover:text-[#7551FF] text-xs sm:text-sm transition-colors inline-flex items-center"
                    >
                      <span>{item.name}</span>
                      {item.badge && (
                        <span className="bg-purple-100 text-[#7551FF] text-[10px] font-bold px-2 py-0.5 rounded-full ml-1.5">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Help & Support */}
            <div>
              <h4 className="text-base font-bold text-[#1B2559] mb-5">
                Help &amp; Support
              </h4>
              <ul className="space-y-3">
                {footerNavigation.support.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-horizonGray-400 hover:text-[#7551FF] text-xs sm:text-sm transition-colors inline-flex items-center gap-1"
                    >
                      <span>{item.name}</span>
                      {item.hasDropdown && <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Social Media */}
            <div>
              <h4 className="text-base font-bold text-[#1B2559] mb-5">
                Social Media
              </h4>
              <ul className="space-y-3">
                {footerNavigation.social.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-horizonGray-400 hover:text-[#7551FF] text-xs sm:text-sm transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Legal Resources */}
            <div>
              <h4 className="text-base font-bold text-[#1B2559] mb-5">
                Legal Resources
              </h4>
              <ul className="space-y-3">
                {footerNavigation.legal.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-horizonGray-400 hover:text-[#7551FF] text-xs sm:text-sm transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="border-t border-slate-100 pt-8 mt-16 text-center">
          <p className="text-horizonGray-400 text-xs sm:text-sm font-medium">
            Horizon UI &copy; 2021&ndash;2023 Copyright. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
