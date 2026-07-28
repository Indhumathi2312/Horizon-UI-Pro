'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Container from '../common/Container';

const faqItems = [
  {
    question: 'How quickly can your senior team start on our U.S. account?',
    answer:
      'We assemble your dedicated team within days and begin onboarding immediately. Most accounts are fully operational, briefed, and shipping work in under 7 business days.',
  },
  {
    question: 'How does the U.S. / India timezone overlap work for our team?',
    answer:
      'Our team overlaps with your U.S. business hours (ET/CT/PT) for live communication, strategy calls, and Slack updates. Then, we execute during IST working hours so you brief at end of day and wake up to progress.',
  },
  {
    question: 'Do we own all creative assets, code, ad accounts, and analytics data?',
    answer:
      'Yes, 100%. All ad accounts, domain access, codebases, graphics, and analytics setups remain exclusively yours with zero lock-in or proprietary traps.',
  },
  {
    question: 'What is included in the AI SEO CITE™ Framework?',
    answer:
      'Our CITE™ Framework optimizes your brand footprint across ChatGPT, Perplexity AI, Gemini, and Google AI Overviews so your brand is cited directly when prospective buyers ask conversational queries.',
  },
  {
    question: 'How do you measure campaign performance and revenue attribution?',
    answer:
      'We track bottom-line business metrics: CAC, cost-per-lead, pipeline velocity, and incremental revenue, feeding everything into a live attribution dashboard updated in real time.',
  },
  {
    question: 'Are there any hidden fees or long-term binding contracts?',
    answer:
      'No. We offer transparent flat monthly retainer pricing with month-to-month flexibility because we prefer earning your renewal through performance.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 md:py-36 bg-[#0B1437] text-white relative overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#7551FF]/15 rounded-full blur-[160px] pointer-events-none" />

      <Container className="relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#A855F7] mb-3 block"
          >
            QUESTIONS, ANSWERED
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight max-w-4xl leading-[1.18]"
          >
            Frequently Asked Questions
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto mt-4 font-normal leading-relaxed"
          >
            Everything you need to know about working with Advait Labs as your senior growth &amp; technology studio.
          </motion.p>
        </div>

        {/* FAQ Accordion List */}
        <div className="max-w-3xl mx-auto space-y-4">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="bg-[#111C44] rounded-2xl border border-slate-800 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none cursor-pointer group"
                >
                  <span className="font-bold text-base sm:text-lg text-white group-hover:text-[#A855F7] transition-colors pr-4">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#7551FF] shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#A855F7]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6 pt-0 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed"
                    >
                      <p className="pt-4">{item.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
