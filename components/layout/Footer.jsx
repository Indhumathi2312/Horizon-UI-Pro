'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Linkedin, Instagram, Facebook, Youtube, ShieldCheck, MapPin } from 'lucide-react';
import Container from '../common/Container';
import { footerNavigation } from '@/data/navigation';

export default function Footer() {
  return (
    <footer className="bg-white pt-12 pb-12 relative overflow-hidden border-t border-slate-100">
      <Container>
        {/* Top Growth Strategy Banner */}
        <div className="bg-[#0B1437] border border-[#1B2559] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl mb-20">
          {/* Subtle Background Radial Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#7551FF]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative z-10">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              {/* Lightning Growth Icon */}
              <div className="w-16 h-16 rounded-2xl bg-[#7551FF]/20 text-[#A855F7] border border-[#7551FF]/40 flex items-center justify-center shrink-0 font-bold text-2xl">
                ⚡
              </div>

              <div>
                <h3 className="text-2xl sm:text-4xl font-extrabold text-white mb-2 leading-tight">
                  Ready to Accelerate Your U.S. Growth?
                </h3>
                <p className="text-slate-300 text-sm sm:text-base font-normal">
                  Book a free 1-on-1 strategy audit with our senior directors. Working while you sleep (IST ⇄ ET).
                </p>
              </div>
            </div>

            <Link
              href="#cta"
              className="bg-[#7551FF] hover:bg-[#5E3BEE] text-white px-8 py-3.5 rounded-full font-bold text-sm sm:text-base shadow-lg shadow-[#7551FF]/40 cursor-pointer transition-colors shrink-0 inline-block text-center"
            >
              Book a Free Audit
            </Link>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          {/* Brand Info (Left Column) */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="relative w-48 h-10">
                <Image
                  src="/images/logos/advait-labs-logo.png"
                  alt="Advait Labs"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>

            <p className="text-horizonGray-400 text-xs sm:text-sm mt-4 mb-6 leading-relaxed max-w-sm">
              Advait Labs is a senior growth and technology studio for ambitious U.S. companies. We run your marketing, build your websites and software, and tie every effort directly to revenue.
            </p>

            {/* Timezone & Location Badges */}
            <div className="pt-2 flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#1B2559]">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Working While You Sleep</span>
              </div>
              <p className="text-xs text-horizonGray-400">
                New York · Austin (ET) ⇄ Hyderabad · Bengaluru (IST)
              </p>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-3 pt-4">
              {footerNavigation.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-[#7551FF] hover:text-white text-[#1B2559] flex items-center justify-center transition-colors text-xs font-bold"
                  title={item.name}
                >
                  {item.name === 'LinkedIn' && <Linkedin className="w-4 h-4" />}
                  {item.name === 'Instagram' && <Instagram className="w-4 h-4" />}
                  {item.name === 'Facebook' && <Facebook className="w-4 h-4" />}
                  {item.name === 'YouTube' && <Youtube className="w-4 h-4" />}
                </a>
              ))}
            </div>
          </div>

          {/* 4 Link Columns (Right Area) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {/* Column 1: Core Services */}
            <div>
              <h4 className="text-base font-bold text-[#1B2559] mb-5">
                Core Services
              </h4>
              <ul className="space-y-3">
                {footerNavigation.resources.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-horizonGray-400 hover:text-[#7551FF] text-xs sm:text-sm transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>{item.name}</span>
                      {item.badge && (
                        <span className="px-1.5 py-0.5 rounded bg-[#7551FF] text-white text-[9px] font-bold">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Navigation & Company */}
            <div>
              <h4 className="text-base font-bold text-[#1B2559] mb-5">
                Navigation
              </h4>
              <ul className="space-y-3">
                {footerNavigation.support.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-horizonGray-400 hover:text-[#7551FF] text-xs sm:text-sm transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="#faq" className="text-horizonGray-400 hover:text-[#7551FF] text-xs sm:text-sm transition-colors">
                    FAQ &amp; Answers
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Global Studio Hubs */}
            <div>
              <h4 className="text-base font-bold text-[#1B2559] mb-5">
                Global Studio Hubs
              </h4>
              <ul className="space-y-3 text-xs sm:text-sm text-horizonGray-400">
                <li className="font-semibold text-[#1B2559] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#7551FF]" />
                  <span>United States (ET/CT)</span>
                </li>
                <li className="pl-4">New York, NY</li>
                <li className="pl-4">Austin, TX</li>
                <li className="font-semibold text-[#1B2559] pt-2 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#7551FF]" />
                  <span>India (IST)</span>
                </li>
                <li className="pl-4">Hyderabad, TS</li>
                <li className="pl-4">Bengaluru, KA</li>
              </ul>
            </div>

            {/* Column 4: Legal & Security */}
            <div>
              <h4 className="text-base font-bold text-[#1B2559] mb-5">
                Legal &amp; Security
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
        <div className="border-t border-slate-100 pt-8 mt-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-horizonGray-400 text-xs sm:text-sm font-medium">
            &copy; 2026 Advait Labs. All rights reserved. Senior Growth &amp; Technology Studio for Ambitious U.S. Companies.
          </p>
          <div className="flex items-center gap-2 text-xs text-horizonGray-400 font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>100% Confidential &bull; Non-Disclosure Protected</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
