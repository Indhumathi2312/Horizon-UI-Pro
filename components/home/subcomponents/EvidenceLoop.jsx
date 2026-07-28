'use client';

import React from 'react';
import { Clock, ShieldCheck, Lock, Check } from 'lucide-react';

const steps = [
  {
    step: 'STEP 01',
    title: 'Discovery Call',
    desc: 'We learn your goals, market positioning, target ROAS/CAC numbers, and tech stack on a call during your U.S. business hours.',
    details: '30-minute alignment call with a senior director',
  },
  {
    step: 'STEP 02',
    title: 'Plan & Proposal',
    desc: 'A clear scope, timeline, flat pricing, and guaranteed performance deliverables. No surprise retainers or lock-in traps.',
    details: 'Custom strategy roadmap within 24 hours',
  },
  {
    step: 'STEP 03',
    title: 'Your Dedicated Team',
    desc: 'A named senior squad (growth strategist, media buyer, AI SEO lead, web dev) is assembled and shipping within days.',
    details: 'Slack integration & direct access',
  },
  {
    step: 'STEP 04',
    title: 'Ship & Report',
    desc: 'Weekly progress, transparent bottom-line metrics, and work that lands overnight while you sleep.',
    details: 'Real-time live revenue dashboards',
  },
];

const operationalPillars = [
  {
    title: 'Overnight Sprint Velocity',
    icon: Clock,
    desc: 'We overlap your U.S. business hours (ET/CT/PT) for strategy and updates, then execute while you sleep, so you wake up to progress done in IST.',
  },
  {
    title: '100% Transparency',
    icon: ShieldCheck,
    desc: 'Real-time access to your ad accounts, code repositories, design files, and live dashboards. You own everything from day one.',
  },
  {
    title: 'No Lock-In Trap',
    icon: Lock,
    desc: 'Month-to-month flat retainers because we prefer earning your renewal through performance, not binding legal contracts.',
  },
];

export default function EvidenceLoop() {
  return (
    <div className="space-y-12 max-w-5xl mx-auto mb-16">
      {/* 4 Steps Main Box */}
      <div className="bg-[#0B1437] rounded-3xl p-8 sm:p-12 border border-[#1B2559] shadow-2xl text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#7551FF]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#A855F7] mb-2 block text-center">
            4 SIMPLE STEPS &bull; THE EVIDENCE LOOP
          </span>
          <h3 className="text-2xl sm:text-4xl font-extrabold text-white mb-10 text-center">
            How We Execute For Ambitious U.S. Brands
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((item) => (
              <div key={item.step} className="bg-[#111C44] p-6 rounded-2xl border border-slate-700/60 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-extrabold text-[#7551FF] uppercase tracking-wider block mb-1">
                    {item.step}
                  </span>
                  <h4 className="font-bold text-white text-base mb-2">{item.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">{item.desc}</p>
                </div>
                <div className="pt-3 border-t border-slate-700/50 flex items-center gap-1.5 text-[11px] font-semibold text-[#00F5A0]">
                  <Check className="w-3.5 h-3.5" />
                  <span>{item.details}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3 Operational Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {operationalPillars.map((pillar) => {
          const IconComp = pillar.icon;
          return (
            <div key={pillar.title} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-left">
              <div className="w-10 h-10 rounded-xl bg-[#7551FF]/10 text-[#7551FF] flex items-center justify-center mb-3">
                <IconComp className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#1B2559] text-base mb-2">{pillar.title}</h4>
              <p className="text-xs text-horizonGray-400 leading-relaxed">{pillar.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
