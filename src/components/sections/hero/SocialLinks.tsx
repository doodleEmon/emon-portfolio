'use client';

import { Check, Copy } from 'lucide-react';
import Link from 'next/link';
import { PROFILE } from '@/data/profile';
import { useClipboard } from '@/hooks/useClipboard';

export default function SocialLinks() {
  const { copiedField, copy } = useClipboard();

  return (
    <div className="pt-3 flex flex-wrap items-center gap-3">
      {PROFILE.socials.map((social) => {
        const Icon = social.icon;
        return (
          <Link
            key={social.name}
            href={social.url}
            target={social.url.startsWith('http') ? '_blank' : undefined}
            rel={social.url.startsWith('http') ? 'noreferrer' : undefined}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0c1322]/90 hover:bg-white/8 border border-white/10 hover:border-cyan-400/40 text-xs font-medium text-slate-300 hover:text-white transition-all"
          >
            <Icon className="w-3.5 h-3.5 text-cyan-400" />
            <span>{social.name}</span>
          </Link>
        );
      })}
      <button
        onClick={() => copy(PROFILE.email, 'hero-email')}
        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#0c1322]/90 hover:bg-white/8 border border-white/10 hover:border-emerald-400/40 text-xs font-mono-code text-slate-300 hover:text-emerald-300 transition-all cursor-pointer"
        title="Copy Email"
      >
        {copiedField === 'hero-email' ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-emerald-400">Copied!</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5 text-emerald-400" />
            <span>{PROFILE.email}</span>
          </>
        )}
      </button>
    </div>
  );
}
