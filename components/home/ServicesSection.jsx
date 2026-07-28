'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight, Zap, Target, Bot, TrendingUp, Code2, Palette, ShoppingBag } from 'lucide-react';
import Container from '../common/Container';

const allServices = [
  {
    id: 'digital-marketing',
    badge: '6.5X ROAS',
    title: 'Digital Marketing',
    icon: Zap,
    image: '/images/services/digital-marketing.jpg',
    description:
      'Hire a complete senior digital marketing team that plugs into your US business like in-house. One team running every channel off a single plan, built to grow revenue.',
    bullets: ['Multi-channel ad strategy', 'Full-funnel media buying', 'Revenue & CAC optimization'],
  },
  {
    id: 'seo-strategy',
    badge: 'Organic Authority',
    title: 'SEO Strategy',
    icon: Target,
    image: '/images/dashboard/pages/seo-traffic.png',
    description:
      'Search engines stay a top channel for high-intent traffic. We build long-term organic search authority through technical SEO, content strategy, and keyword optimization.',
    bullets: ['Technical site audits', 'High-intent keyword dominance', 'Backlink & domain authority'],
  },
  {
    id: 'ai-seo',
    badge: 'CITE™ Engine',
    title: 'AI SEO (ChatGPT & Perplexity)',
    icon: Bot,
    image: '/images/services/ai-seo.png',
    description:
      'Get cited by AI, not just ranked on Google. When buyers ask ChatGPT, Perplexity, Gemini, or Google AI Overviews, the brands that get named win the click that never happened.',
    bullets: ['LLM citation optimization', 'AI Overview visibility', 'Generative Engine Optimization (GEO)'],
  },
  {
    id: 'google-ads',
    badge: 'PPC Precision',
    title: 'Google Ads / PPC',
    icon: TrendingUp,
    image: '/images/services/google-ads.png',
    description:
      'High-intent paid search, Google Shopping, and multi-channel performance campaigns optimized for real conversion volume and profitable CAC.',
    bullets: ['Search & Performance Max', 'Continuous bid optimization', 'Landing page A/B testing'],
  },
  {
    id: 'web-development',
    badge: '15+ Yrs Tech Studio',
    title: 'Web Development',
    icon: Code2,
    image: '/images/services/web-development.jpg',
    description:
      'Senior engineers building fast, secure, scalable websites, web apps, and custom software infrastructure tailored to U.S. performance standards.',
    bullets: ['Next.js & React architectures', 'Custom SaaS & Web Apps', 'Enterprise security & speed'],
  },
  {
    id: 'web-design-cro',
    badge: 'High-Converting UI/UX',
    title: 'Web Design & CRO',
    icon: Palette,
    image: '/images/dashboard/pages/b2b-lead-hub.png',
    description:
      'High-converting landing pages, sleek UI/UX design, and conversion rate optimization that turns cold traffic into qualified sales revenue.',
    bullets: ['Conversion-focused UI/UX', 'Landing page design sprints', 'Framer & Figma prototyping'],
  },
  {
    id: 'ecommerce',
    badge: 'Shopify Growth',
    title: 'Ecommerce',
    icon: ShoppingBag,
    image: '/images/dashboard/pages/ecommerce-growth.png',
    description:
      'Custom Shopify store builds, conversion rate optimization, and high-ROAS performance ad management for growing e-commerce brands.',
    bullets: ['Shopify Plus customization', 'AOV & retention tuning', 'Omnichannel growth engine'],
  },
];

export default function ServicesSection() {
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
            OUR CORE SERVICES · ALL 7 CAPABILITIES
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
              One senior studio for your full growth stack: marketing, search, AI SEO, Google Ads, web development, CRO, and ecommerce. Everything runs on our Evidence Loop, so you always see what's working and why.
            </p>
          </motion.div>
        </div>

        {/* 7 Services Grid (3 Columns Desktop / 2 Columns Tablet / 1 Column Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch mb-16">
          {allServices.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                <div>
                  {/* Image Graphic Box */}
                  <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-6 border border-slate-100 bg-[#0B1437]">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#111C44]/90 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-white text-[11px] font-bold">
                      {service.badge}
                    </div>
                  </div>

                  {/* Title & Icon Header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1B2559] group-hover:text-[#7551FF] transition-colors leading-tight">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-horizonGray-400 text-xs sm:text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Bullet Highlights */}
                  <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                    {service.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs font-semibold text-[#1B2559]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7551FF]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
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
