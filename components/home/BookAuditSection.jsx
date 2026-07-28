'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check, ChevronRight, Lock, Send, ShieldCheck } from 'lucide-react';
import Container from '../common/Container';

export default function BookAuditSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    companyWebsite: '',
    primaryGoal: 'Digital Marketing & Paid Ads',
    monthlyBudget: '$5,000 - $15,000 / mo',
    projectDetails: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="cta" className="py-20 sm:py-28 md:py-36 bg-white relative overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-to-r from-purple-100/40 via-indigo-100/30 to-pink-100/40 rounded-full blur-[160px] pointer-events-none" />

      <Container className="relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Main Form Box Container */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl border border-slate-100 shadow-2xl shadow-slate-300/40 overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Information & Value Proposition */}
              <div className="lg:col-span-5 bg-[#0B1437] text-white p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#7551FF]/25 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-widest text-[#A855F7]">
                    <span>BOOK A FREE AUDIT</span>
                  </div>

                  <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                    Tell Us What You Are Trying to Grow in the U.S.
                  </h2>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    We usually reply with a custom strategy plan and flat pricing within one business day. Senior team, overnight delivery, you own everything.
                  </p>

                  {/* 3 Step Timeline */}
                  <div className="space-y-4 pt-4">
                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-[#7551FF] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                        1
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-xs sm:text-sm">Submit Your Details</h4>
                        <p className="text-[11px] text-slate-300">Share your current goals and target metrics.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-[#7551FF] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                        2
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-xs sm:text-sm">Custom Audit &amp; Proposal</h4>
                        <p className="text-[11px] text-slate-300">Senior operators review and build a flat plan.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-full bg-[#7551FF] text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                        3
                      </div>
                      <div>
                        <h4 className="font-bold text-white text-xs sm:text-sm">Kick-Off Within Days</h4>
                        <p className="text-[11px] text-slate-300">Your dedicated team starts shipping work overnight.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Trust Badge */}
                <div className="relative z-10 pt-8 border-t border-slate-800/80 mt-8 flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#00F5A0] shrink-0" />
                  <span className="text-xs text-slate-300 font-medium">
                    100% Confidential &bull; Non-Disclosure Guaranteed
                  </span>
                </div>
              </div>

              {/* Right Column: Lead Form */}
              <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center">
                {submitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                      <Check className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#1B2559]">Strategy Audit Requested!</h3>
                    <p className="text-horizonGray-400 text-sm max-w-md mx-auto leading-relaxed">
                      Thank you for submitting your growth goals. Our senior strategy director will review your domain and email your custom growth proposal within one business day.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-4 px-6 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-[#1B2559] text-xs font-bold transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#1B2559] mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Alex Morgan"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#7551FF] focus:ring-2 focus:ring-[#7551FF]/20 text-sm text-[#1B2559] outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#1B2559] mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="alex@company.com"
                          value={formData.workEmail}
                          onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#7551FF] focus:ring-2 focus:ring-[#7551FF]/20 text-sm text-[#1B2559] outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#1B2559] mb-1.5">
                          Company Website
                        </label>
                        <input
                          type="url"
                          placeholder="https://company.com"
                          value={formData.companyWebsite}
                          onChange={(e) => setFormData({ ...formData, companyWebsite: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#7551FF] focus:ring-2 focus:ring-[#7551FF]/20 text-sm text-[#1B2559] outline-none transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#1B2559] mb-1.5">
                          Primary Growth Focus
                        </label>
                        <select
                          value={formData.primaryGoal}
                          onChange={(e) => setFormData({ ...formData, primaryGoal: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#7551FF] focus:ring-2 focus:ring-[#7551FF]/20 text-sm text-[#1B2559] outline-none transition-all bg-white"
                        >
                          <option>Digital Marketing &amp; Paid Ads</option>
                          <option>AI SEO (ChatGPT &amp; Perplexity)</option>
                          <option>Google Ads / PPC</option>
                          <option>Web Development &amp; Software</option>
                          <option>Web Design &amp; CRO</option>
                          <option>Ecommerce / Shopify Build</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#1B2559] mb-1.5">
                        Tell Us About Your Project &amp; Goals
                      </label>
                      <textarea
                        rows={3}
                        placeholder="Briefly describe your product, target audience, or revenue target..."
                        value={formData.projectDetails}
                        onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#7551FF] focus:ring-2 focus:ring-[#7551FF]/20 text-sm text-[#1B2559] outline-none transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 px-8 rounded-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white font-bold text-base shadow-lg shadow-[#7551FF]/40 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Request Custom Strategy &amp; Flat Quote</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
