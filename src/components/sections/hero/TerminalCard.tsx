'use client';

import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import Image from 'next/image';
import Modal from '@/components/ui/Modal';
import { PROFILE } from '@/data/profile';
import { useClipboard } from '@/hooks/useClipboard';

export default function TerminalCard() {
  const { copiedField, copy } = useClipboard();
  const [isPortraitOpen, setIsPortraitOpen] = useState(false);
  const portraitButtonRef = useRef<HTMLButtonElement>(null);

  const closePortrait = () => {
    setIsPortraitOpen(false);
    portraitButtonRef.current?.focus();
  };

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
            <div className="flex items-center gap-2 shrink-0">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono-code bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                ONLINE
              </span>
              <button
                ref={portraitButtonRef}
                type="button"
                aria-label={`View ${PROFILE.name}'s portrait`}
                onClick={() => setIsPortraitOpen(true)}
                className="cursor-pointer rounded-full transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <Image
                  src="/profile.jpg"
                  alt=""
                  width={20}
                  height={20}
                  sizes="20px"
                  className="size-8 rounded-full border border-emerald-400/50 object-cover object-[center_30%]"
                />
              </button>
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
      {isPortraitOpen && (
        <Modal
          onClose={closePortrait}
          ariaLabel={`${PROFILE.name} portrait`}
          className="animate-profile-modal-enter border-emerald-500/35"
        >
          <div className="relative flex justify-center p-3 sm:p-4">
            <Image
              src="/profile.jpg"
              alt={`${PROFILE.name}, ${PROFILE.role}`}
              width={1024}
              height={1280}
              sizes="(max-width: 640px) 90vw, 640px"
              className="h-auto max-h-[75vh] max-w-full rounded-2xl object-contain"
            />
            <button
              type="button"
              autoFocus
              aria-label="Close portrait"
              onClick={closePortrait}
              className="absolute right-5 top-5 rounded-xl border border-white/15 bg-[#0b1220]/85 p-2 text-slate-200 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
