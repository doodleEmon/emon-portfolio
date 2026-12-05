'use client';

import { PROFILE } from '@/data/profile';
import { useClipboard } from '@/hooks/useClipboard';

export default function TerminalCard() {
  const { copiedField, copy } = useClipboard();

  return (
    <div className="lg:col-span-5">
      <div className="animate-float relative">
        {/* Glow Halo behind terminal */}
        <div className="absolute -inset-1 rounded-3xl bg-linear-to-r from-emerald-500/30 via-cyan-500/30 to-emerald-500/30 blur-xl opacity-70" />

        <div className="relative rounded-2xl bg-[#0a101d]/95 backdrop-blur-xl border border-white/15 shadow-2xl overflow-hidden">
          {/* Terminal Header */}
          <div className="flex items-center justify-between p-2 bg-white/3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-400/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <span className="flex-1 px-2 text-center text-[11px] font-mono-code text-slate-400">
              emon.config.ts — Next.js 16
            </span>
            <div className="flex items-center gap-4 shrink-0">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono-code bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                ONLINE
              </span>
            </div>
          </div>

          {/* Terminal Code Body */}
          <div className="p-5 font-mono-code text-xs sm:text-[13px] leading-relaxed space-y-2.5 text-slate-300">
            <div>
              <span className="text-cyan-400">export const</span>{' '}
              <span className="text-emerald-300 font-semibold">developer</span> = {'{'}
            </div>
            <div className="pl-4">
              <span className="text-slate-400">name:</span>{' '}
              <span className="text-amber-200">{"'Md Jannatul Ferdous (Emon)'"}</span>,
            </div>
            <div className="pl-4">
              <span className="text-slate-400">role:</span>{' '}
              <span className="text-amber-200">{"'Software Engineer'"}</span>,
            </div>
            <div className="pl-4">
              <span className="text-slate-400">location:</span>{' '}
              <span className="text-amber-200">{"'Dhaka, Bangladesh'"}</span>,
            </div>
            <div className="pl-4">
              <span className="text-slate-400">primaryStack:</span> [
              <div className="pl-4 text-emerald-300">
                {"'Next.js', 'Tailwind CSS', 'TypeScript', 'JavaScript'"}{' '}
                <br />
                {"'React.js', 'Express.js', 'Nest.js', 'PostgreSQL', 'MongoDB'"}
              </div>
              ],
            </div>
            <div className="pl-4">
              <span className="text-slate-400">impactMetrics:</span> {'{'}
              <div className="pl-4">
                <span className="text-cyan-300">ssrLoadSpeed:</span>{' '}
                <span className="text-emerald-400">{"'+40% faster'"}</span>,
              </div>
              <div className="pl-4">
                <span className="text-cyan-300">adminWorkflow:</span>{' '}
                <span className="text-emerald-400">{"'-60% manual effort'"}</span>
              </div>
              {'}'}
            </div>
            <div>{'};'}</div>

            {/* Interactive Terminal Status Footer */}
            <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-[11px]">
              <span className="text-slate-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Ready to build & scale
              </span>
              <button
                onClick={() => copy(PROFILE.phone, 'terminal-phone')}
                className="text-cyan-400 hover:text-cyan-300 underline decoration-cyan-500/40 cursor-pointer"
              >
                {copiedField === 'terminal-phone' ? 'Copied Phone!' : PROFILE.phone}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
