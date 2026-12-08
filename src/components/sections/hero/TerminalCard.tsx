'use client';

import Image from 'next/image';
import { useState } from 'react';
import { PROFILE } from '@/data/profile';
import { useClipboard } from '@/hooks/useClipboard';

export default function TerminalCard() {
  const [isPhotoVisible, setIsPhotoVisible] = useState(false);
  const { copiedField, copy } = useClipboard();

  return (
    <div className="lg:col-span-5">
      <div className="animate-float relative">
        {/* Glow Halo behind terminal */}
        <div className="absolute -inset-1 rounded-3xl bg-linear-to-r from-emerald-500/30 via-cyan-500/30 to-emerald-500/30 blur-xl opacity-70" />

        <div
          className={`terminal-card-scene${isPhotoVisible ? ' is-photo-visible' : ''}`}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') setIsPhotoVisible(true);
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === 'mouse') setIsPhotoVisible(false);
          }}
        >
          <button
            type="button"
            aria-label={isPhotoVisible ? 'Show terminal code' : 'Reveal profile photo'}
            aria-pressed={isPhotoVisible}
            onClick={() => setIsPhotoVisible((visible) => !visible)}
            className="terminal-card-toggle rounded-lg border border-white/10 bg-[#0b111e]/95 px-2.5 py-1.5 font-mono-code text-[10px] font-semibold text-emerald-300 shadow-lg transition-colors hover:border-emerald-400/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            {isPhotoVisible ? 'SHOW TERMINAL' : 'VIEW PHOTO'}
          </button>

          <div className="terminal-card-flipper">
            <div
              aria-hidden={isPhotoVisible || undefined}
              inert={isPhotoVisible}
              className="terminal-card-face terminal-card-front relative overflow-hidden rounded-2xl border border-white/15 bg-[#0a101d]/95 shadow-2xl backdrop-blur-xl"
            >
              {/* Terminal Header */}
              <div className="flex items-center justify-between border-b border-white/10 bg-white/3 p-2">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="flex-1 px-2 text-center text-[11px] font-mono-code text-slate-400">
                  emon.config.ts — Next.js 16
                </span>
                <div className="w-20 shrink-0" aria-hidden="true" />
              </div>

              {/* Terminal Code Body */}
              <div className="space-y-2.5 p-5 font-mono-code text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                <div>
                  <span className="text-cyan-400">export const</span>{' '}
                  <span className="font-semibold text-emerald-300">developer</span> = {'{'}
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
                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-[11px]">
                  <span className="flex items-center gap-1.5 text-slate-400">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    Ready to build & scale
                  </span>
                  <button
                    onClick={() => copy(PROFILE.phone, 'terminal-phone')}
                    className="cursor-pointer text-cyan-400 underline decoration-cyan-500/40 hover:text-cyan-300"
                  >
                    {copiedField === 'terminal-phone' ? 'Copied Phone!' : PROFILE.phone}
                  </button>
                </div>
              </div>
            </div>

            <div
              aria-hidden={!isPhotoVisible || undefined}
              inert={!isPhotoVisible}
              className="terminal-card-face terminal-card-back absolute inset-0 overflow-hidden rounded-2xl border border-emerald-400/30 bg-[#0a101d] shadow-2xl"
            >
              <Image
                src="/profile.jpg"
                alt={`${PROFILE.name} portrait`}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[center_30%]"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#06090f]/95 via-[#06090f]/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="mb-1 font-mono-code text-[10px] font-semibold tracking-[0.2em] text-emerald-300">
                    PROFILE // ONLINE
                  </p>
                  <h3 className="text-xl font-bold text-white sm:text-2xl">{PROFILE.shortName}</h3>
                  <p className="text-sm text-slate-300">{PROFILE.role}</p>
                </div>
                <span className="shrink-0 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-3 py-1 font-mono-code text-[10px] text-emerald-200">
                  {PROFILE.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
