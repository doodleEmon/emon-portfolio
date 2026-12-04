'use client';

import { useState } from 'react';
import { ChevronRight, MapPin } from 'lucide-react';
import type { Job } from '@/types';

export default function JobCard({ job }: { job: Job }) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="relative">
      {/* Timeline Node Dot */}
      <span
        className={`absolute -left-[33px] sm:-left-[49px] top-6 w-4 h-4 rounded-full border-2 ${
          job.current
            ? 'bg-emerald-400 border-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.85)]'
            : 'bg-[#0b111e] border-cyan-400'
        }`}
      />

      <div className="rounded-2xl bg-[#0b111e]/90 backdrop-blur-md border border-white/10 hover:border-emerald-500/35 transition-all p-6 sm:p-7">
        {/* Top Header */}
        <div
          onClick={() => setIsExpanded((open) => !open)}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-xl font-bold text-white">{job.role}</h3>
              {job.current && (
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-code font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  LATEST ROLE
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-semibold text-cyan-300">{job.company}</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-400 inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-500" />
                {job.location}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-center">
            <span className="px-3 py-1.5 rounded-xl text-xs font-mono-code bg-white/[0.04] text-slate-300 border border-white/10">
              {job.period}
            </span>
            <button
              type="button"
              aria-label="Toggle role details"
                aria-expanded={isExpanded}
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-slate-300 transition-colors"
            >
              <ChevronRight
                className={`w-4 h-4 transition-transform duration-300 ${
                  isExpanded ? 'rotate-90 text-emerald-400' : ''
                }`}
              />
            </button>
          </div>
        </div>

        {/* Expandable Achievements & Stack */}
        {isExpanded && (
          <div className="mt-5 pt-5 border-t border-white/10 space-y-4">
            <ul className="space-y-2.5">
              {job.achievements.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {job.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono-code bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
