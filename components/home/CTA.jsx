'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Container from '../common/Container';

const ctaShowcaseImages = [
  { id: 1, src: '/images/CTA/CTA1.webp', alt: 'Horizon UI Showcase Project 1' },
  { id: 2, src: '/images/CTA/CTA2.webp', alt: 'Horizon UI Showcase Project 2' },
  { id: 3, src: '/images/CTA/CTA3.webp', alt: 'Horizon UI Showcase Project 3' },
  { id: 4, src: '/images/CTA/CTA4.webp', alt: 'Horizon UI Showcase Project 4' },
  { id: 5, src: '/images/CTA/CTA5.webp', alt: 'Horizon UI Showcase Project 5' },
  { id: 6, src: '/images/CTA/CTA6.webp', alt: 'Horizon UI Showcase Project 6' },
  { id: 7, src: '/images/CTA/CTA7.webp', alt: 'Horizon UI Showcase Project 7' },
  { id: 8, src: '/images/CTA/CTA8.webp', alt: 'Horizon UI Showcase Project 8' },
  { id: 9, src: '/images/CTA/CTA9.webp', alt: 'Horizon UI Showcase Project 9' },
];

export default function CTA() {
  return (
    <section className="py-20 sm:py-28 md:py-36 bg-white relative overflow-hidden">
      {/* Background Soft Radial Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-r from-purple-100/30 via-indigo-100/30 to-pink-100/30 rounded-full blur-[150px] pointer-events-none" />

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
            HORIZON UI PRO SHOWCASE
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1B2559] tracking-tight max-w-3xl leading-[1.18]"
          >
            Get started with the most powerful React admin template of all time
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-horizonGray-400 text-sm sm:text-base max-w-2xl mx-auto mt-4 font-normal leading-relaxed"
          >
            Horizon UI has the ability to help you to give life to every project you want to make. Need some ideas of what you can build using Horizon UI? Here are just a few projects and designs based on Horizon.
          </motion.p>
        </div>

        {/* 3 Column Grid of Local Showcase Images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {ctaShowcaseImages.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="bg-[#EAEAEA]/60 rounded-3xl p-4 sm:p-5 border border-slate-200/60 shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-white">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Button Action */}
        <div className="flex justify-center pt-4">
          <Link
            href="#pricing"
            className="inline-flex items-center justify-center bg-[#EAEAEA] hover:bg-slate-200 text-[#1B2559] px-8 py-3.5 rounded-full font-bold text-sm sm:text-base shadow-sm transition-colors cursor-pointer"
          >
            View all designs &amp; examples
          </Link>
        </div>
      </Container>
    </section>
  );
}
