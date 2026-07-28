'use client';

import React from 'react';

const principles = [
  {
    step: '01',
    title: 'Senior Operators Only',
    desc: 'People who have run growth for real brands, on your account from day one, not trainees learning on your budget.',
  },
  {
    step: '02',
    title: 'A Named Lead, Reachable',
    desc: 'One senior person who owns your outcome, on Slack or a call during your US business hours.',
  },
  {
    step: '03',
    title: 'Overnight Delivery',
    desc: 'We overlap your day, then execute while you sleep, so you wake up to progress.',
  },
  {
    step: '04',
    title: 'You Own Everything',
    desc: 'Every account and asset stays yours. No lock-in, ever.',
  },
  {
    step: '05',
    title: 'Measured in Revenue',
    desc: 'We report against the numbers that matter to your business, not vanity metrics.',
  },
  {
    step: '06',
    title: 'Flat Pricing, No Games',
    desc: 'Clear pricing, no long lock-in, because we would rather earn the renewal.',
  },
];

export default function PricingPrinciples() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {principles.map((item) => (
        <div key={item.step} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
          <span className="text-xs font-extrabold text-[#7551FF] uppercase tracking-wider block mb-1">
            {item.step}
          </span>
          <h4 className="font-bold text-[#1B2559] text-base mb-1">{item.title}</h4>
          <p className="text-xs text-horizonGray-400 leading-relaxed">{item.desc}</p>
        </div>
      ))}
    </div>
  );
}
