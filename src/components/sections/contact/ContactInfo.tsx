'use client';

import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';
import { PROFILE } from '@/data/profile';
import { useClipboard } from '@/hooks/useClipboard';

export default function ContactInfo() {
  const { copiedField, copy } = useClipboard();

  return (
    <div className="space-y-3">
      {/* Email Card */}
      <div className="p-4 rounded-2xl bg-white/3 border border-white/10 hover:border-emerald-500/35 transition-all flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-mono-code text-slate-400">EMAIL</div>
            <Link
              href={`mailto:${PROFILE.email}`}
              className="text-sm font-medium text-white hover:text-emerald-300 truncate block"
            >
              {PROFILE.email}
            </Link>
          </div>
        </div>
        <button
          type="button"
          onClick={() => copy(PROFILE.email, 'contact-email')}
          className="px-3 py-2 rounded-xl bg-white/5 hover:bg-emerald-500/20 text-xs font-mono-code text-slate-300 hover:text-emerald-300 border border-white/10 transition-all shrink-0 cursor-pointer flex items-center gap-1.5"
        >
          {copiedField === 'contact-email' ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Phone Card */}
      <div className="p-4 rounded-2xl bg-white/3 border border-white/10 hover:border-cyan-500/35 transition-all flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="p-2.5 rounded-xl bg-cyan-500/15 text-cyan-400 shrink-0">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-mono-code text-slate-400">PHONE</div>
            <Link
              href={`tel:${PROFILE.phone}`}
              className="text-sm font-medium text-white hover:text-cyan-300"
            >
              {PROFILE.phone}
            </Link>
          </div>
        </div>
        <button
          type="button"
          onClick={() => copy(PROFILE.phone, 'contact-phone')}
          className="px-3 py-2 rounded-xl bg-white/5 hover:bg-cyan-500/20 text-xs font-mono-code text-slate-300 hover:text-cyan-300 border border-white/10 transition-all shrink-0 cursor-pointer flex items-center gap-1.5"
        >
          {copiedField === 'contact-phone' ? (
            <>
              <Check className="w-3.5 h-3.5 text-cyan-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Location Card */}
      <div className="p-4 rounded-2xl bg-white/3 border border-white/10 flex items-center gap-3.5">
        <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 shrink-0">
          <MapPin className="w-5 h-5" />
        </div>
        <div>
          <div className="text-[11px] font-mono-code text-slate-400">LOCATION</div>
          <div className="text-sm font-medium text-white">{PROFILE.location}</div>
        </div>
      </div>
    </div>
  );
}
