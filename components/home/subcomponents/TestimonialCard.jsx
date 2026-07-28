'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, CheckCircle2 } from 'lucide-react';

export default function TestimonialCard({ item, index, delayOffset = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 + delayOffset }}
      className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
    >
      <div>
        {/* Service Tag & Metric Badge Row */}
        <div className="flex items-center justify-between gap-2 mb-3">
          {item.serviceTag && (
            <span className="px-3 py-1 rounded-full bg-[#111C44] text-white text-[11px] font-bold">
              {item.serviceTag}
            </span>
          )}
          {item.metric && (
            <span className="px-3 py-1 rounded-full bg-[#7551FF]/10 text-[#7551FF] text-[11px] font-bold uppercase tracking-wider">
              {item.metric}
            </span>
          )}
        </div>

        {/* Top Bar: Golden Stars */}
        <div className="flex items-center text-amber-400 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
          ))}
        </div>

        {/* Card Title */}
        <h3 className="text-xl font-bold text-[#1B2559] mb-3 group-hover:text-[#7551FF] transition-colors">
          {item.title}
        </h3>

        {/* Quote Content */}
        <p className="text-horizonGray-400 text-sm leading-relaxed mb-6 italic">
          {item.quote}
        </p>
      </div>

      {/* Author Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
        <div className="flex items-center gap-3">
          <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 border-2 border-[#7551FF]/20">
            <Image
              src={item.avatar}
              alt={item.name}
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h4 className="text-sm font-bold text-[#1B2559] flex items-center gap-1.5">
              <span>{item.name}</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            </h4>
            <span className="text-xs text-[#7551FF] font-semibold block">
              {item.role}
            </span>
          </div>
        </div>

        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider hidden sm:inline">
          U.S. Client
        </span>
      </div>
    </motion.div>
  );
}
