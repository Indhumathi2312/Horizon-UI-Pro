'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Container from '../common/Container';

const ctaShowcaseImages = [
  { id: 1, src: '/images/services/digital-marketing.jpg', title: 'Digital Marketing & Growth', tag: '6.5X ROAS' },
  { id: 2, src: '/images/services/ai-seo.png', title: 'AI SEO & Perplexity Citation', tag: 'CITE™ Engine' },
  { id: 3, src: '/images/services/google-ads.png', title: 'Google Ads & Paid PPC', tag: 'High-Intent Leads' },
  { id: 4, src: '/images/services/web-development.jpg', title: 'Web Dev & Software', tag: '15+ Yrs Senior' },
  { id: 5, src: '/images/services/web-design-cro.jpg', title: 'Web Design & CRO Suite', tag: 'Conversion Focus' },
  { id: 6, src: '/images/services/ecommerce.jpg', title: 'Ecommerce & Shopify Scaling', tag: 'Demand Gen' },
  { id: 7, src: '/images/features/us-advait-extend-team.png', title: 'Extended Studio Team', tag: 'IST ⇄ ET' },
  { id: 8, src: '/images/hero/hero-marketing.png', title: 'AI Marketing Analytics Suite', tag: 'Real-Time ROI' },
  { id: 9, src: '/images/CTA/exact-hero-frame.webp', title: 'U.S.-Calibre Performance', tag: 'Working While You Sleep' },
];

export default function CTA() {
  return (
    <section id="cta" className="py-20 sm:py-28 md:py-36 bg-white relative overflow-hidden">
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
            BOOK A FREE AUDIT · WORKING WHILE YOU SLEEP
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#1B2559] tracking-tight max-w-4xl leading-[1.18]"
          >
            Ready to Scale Your Brand with World-Class AI Marketing?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-horizonGray-400 text-sm sm:text-base max-w-2xl mx-auto mt-4 font-normal leading-relaxed"
          >
            Advait Labs is a senior growth and technology studio for ambitious U.S. companies. We run your marketing, build your websites and software, and tie every effort to measurable revenue.
          </motion.p>
        </div>

        {/* Free Audit Form Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-[#0B1437] rounded-3xl p-8 sm:p-12 border border-[#1B2559] shadow-2xl mb-20 max-w-5xl mx-auto text-white relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#7551FF]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#A855F7] mb-2 block">
                BOOK YOUR FREE GROWTH AUDIT WITH ADVAIT LABS
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-white mb-3">
                Tell Us What You Are Trying to Grow in the U.S.
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                We usually reply with a custom strategy plan and flat pricing within one business day. Senior team, overnight delivery, you own everything.
              </p>
            </div>

            {/* Audit Input Form */}
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4 max-w-3xl mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                    First Name
                  </label>
                  <input
                    type="text"
                    placeholder="First name"
                    className="w-full px-5 py-3 rounded-2xl bg-[#111C44] border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#7551FF]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                    Last Name
                  </label>
                  <input
                    type="text"
                    placeholder="Last name"
                    className="w-full px-5 py-3 rounded-2xl bg-[#111C44] border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#7551FF]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                    Company Name
                  </label>
                  <input
                    type="text"
                    placeholder="Company name"
                    className="w-full px-5 py-3 rounded-2xl bg-[#111C44] border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#7551FF]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                    Website URL
                  </label>
                  <input
                    type="url"
                    placeholder="yourcompany.com"
                    className="w-full px-5 py-3 rounded-2xl bg-[#111C44] border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#7551FF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                    Work Email
                  </label>
                  <input
                    type="email"
                    placeholder="you@company.com"
                    className="w-full px-5 py-3 rounded-2xl bg-[#111C44] border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#7551FF]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (000) 000-0000"
                    className="w-full px-5 py-3 rounded-2xl bg-[#111C44] border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#7551FF]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                  I am a...
                </label>
                <select
                  className="w-full px-5 py-3 rounded-2xl bg-[#111C44] border border-slate-700 text-slate-300 text-sm focus:outline-none focus:border-[#7551FF]"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>Select your role</option>
                  <option value="owner">Business owner or founder</option>
                  <option value="marketer">In-house marketer</option>
                  <option value="agency">Agency (white-label partner)</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                    Tell Us About Your Business (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="What you do, and where you want to grow."
                    className="w-full px-5 py-3 rounded-2xl bg-[#111C44] border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#7551FF] resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5 uppercase tracking-wider">
                    What Are You Looking to Achieve? (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="More leads, more sales, a new site, better tracking..."
                    className="w-full px-5 py-3 rounded-2xl bg-[#111C44] border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-[#7551FF] resize-none"
                  />
                </div>
              </div>

              <div className="text-center pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-10 py-4 rounded-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white font-bold text-base shadow-lg shadow-[#7551FF]/40 transition-all duration-300 cursor-pointer"
                >
                  Book My Free Audit &gt;
                </button>
                <p className="text-xs text-slate-400 mt-3">
                  🔒 We'll review your details and get back to you within one business day. No obligation, and we never share your info.
                </p>
              </div>
            </form>

            {/* What Happens Next Timeline Bar */}
            <div className="mt-10 pt-8 border-t border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="flex items-start gap-3 text-left">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#7551FF] text-xs font-extrabold text-white">
                  1
                </span>
                <div>
                  <h5 className="font-bold text-white text-sm">We Review Your Site &amp; Goals</h5>
                  <p className="text-xs text-slate-400 mt-0.5">Our senior strategists audit your ad accounts, SEO health, and CRO overnight.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-left">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#7551FF] text-xs font-extrabold text-white">
                  2
                </span>
                <div>
                  <h5 className="font-bold text-white text-sm">Custom Plan &amp; Flat Pricing</h5>
                  <p className="text-xs text-slate-400 mt-0.5">Within one business day, you receive a clear strategy roadmap with flat retainers.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-left">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#7551FF] text-xs font-extrabold text-white">
                  3
                </span>
                <div>
                  <h5 className="font-bold text-white text-sm">Instant Onboarding</h5>
                  <p className="text-xs text-slate-400 mt-0.5">If it's a fit, we start within days. Work ships overnight and you own everything from day 1.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section Title above 3-Column Official Services Grid */}
        <h4 className="text-center font-extrabold text-[#1B2559] text-xl sm:text-2xl mb-8">
          Official Advait Labs Growth &amp; Technology Services
        </h4>

        {/* 3 Column Grid of Official Advait Labs Service Images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {ctaShowcaseImages.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
              className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 group cursor-pointer"
            >
              <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-slate-100 mb-4 border border-slate-100">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex items-center justify-between gap-2">
                <h5 className="font-bold text-[#1B2559] text-sm sm:text-base">
                  {item.title}
                </h5>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#7551FF] bg-purple-50 px-2.5 py-1 rounded-md shrink-0">
                  {item.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Action Button */}
        <div className="flex justify-center pt-4">
          <Link
            href="#pricing"
            className="inline-flex items-center justify-center bg-[#EAEAEA] hover:bg-slate-200 text-[#1B2559] px-8 py-3.5 rounded-full font-bold text-sm sm:text-base shadow-sm transition-colors cursor-pointer"
          >
            Explore Growth Retainer Plans
          </Link>
        </div>
      </Container>
    </section>
  );
}
