'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight, Award, UserCheck, Shield, Rocket } from 'lucide-react';
import Container from '../common/Container';

const leadershipPillars = [
  {
    step: '01',
    title: 'Senior Operators Only',
    icon: Award,
    description:
      'Experienced specialists with 15+ years who have driven growth inside top global agencies and managed multi-million dollar ad spends.',
  },
  {
    step: '02',
    title: 'Reachable Named Lead',
    icon: UserCheck,
    description:
      'Direct Slack & phone contact during U.S. business hours with a single senior lead holding 100% accountability for your results.',
  },
  {
    step: '03',
    title: 'Leadership Involvement',
    icon: Shield,
    description:
      'Founders and strategy directors stay closely involved in every account kick-off, sprint review, and creative deliverable.',
  },
  {
    step: '04',
    title: 'Proven Track Record',
    icon: Rocket,
    description:
      'A rich background across B2B SaaS, e-commerce, and healthcare bringing enterprise-grade growth playbooks to scaling U.S. brands.',
  },
];

export default function MeetTheTeamSection() {
  return (
    <section id="team" className="py-20 sm:py-28 md:py-36 bg-white relative overflow-hidden border-b border-slate-100">
      {/* Soft Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-r from-purple-100/30 via-indigo-100/30 to-pink-100/30 rounded-full blur-[150px] pointer-events-none" />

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

        {/* 4 Leadership Pillars Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-16"
        >
          {leadershipPillars.map((pillar) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={pillar.step}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-extrabold text-[#7551FF] uppercase tracking-wider">
                      {pillar.step}
                    </span>
                    <div className="w-8 h-8 rounded-lg bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center">
                      <IconComp className="w-4 h-4" />
                    </div>
                  </div>
                  <h4 className="font-bold text-[#1B2559] text-base mb-2">{pillar.title}</h4>
                  <p className="text-xs text-horizonGray-400 leading-relaxed">{pillar.description}</p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Bottom Callout Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left bg-[#0B1437] text-white p-6 sm:p-8 rounded-3xl max-w-4xl mx-auto shadow-xl border border-[#1B2559]">
          <div>
            <h4 className="font-extrabold text-white text-lg">Meet Your Named Lead Today</h4>
            <p className="text-xs text-slate-300 mt-1">Get paired with a senior growth director who understands your industry and U.S. market.</p>
          </div>
          <Link
            href="#cta"
            className="shrink-0 px-6 py-3 rounded-full bg-[#7551FF] hover:bg-[#5E3BEE] text-white text-xs font-bold transition-all shadow-md inline-flex items-center gap-1"
          >
            <span>Talk to Senior Strategist</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
