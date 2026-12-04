import { Layout, Sparkles } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';

export default function CoreStackBanner() {
  return (
    <Reveal delay={80}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-500/15 via-[#0c1424] to-[#0b111e] border border-emerald-500/35 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 font-mono-code text-[11px] font-semibold">
              <Sparkles className="w-3 h-3" />
              PRIMARY FRAMEWORK
            </div>
            <h3 className="text-xl font-bold text-white">Next.js & React Ecosystem</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Server-Side Rendering (SSR), App Router architecture, dynamic routing, and asset
              optimization — proven to accelerate page load speeds by up to 40%.
            </p>
          </div>
          <div className="w-12 h-12 shrink-0 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center font-mono-code font-bold text-emerald-300 text-lg">
            N
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-cyan-500/15 via-[#0c1424] to-[#0b111e] border border-cyan-500/35 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-cyan-500/20 text-cyan-300 font-mono-code text-[11px] font-semibold">
              <Layout className="w-3 h-3" />
              STYLING & UI SYSTEMS
            </div>
            <h3 className="text-xl font-bold text-white">Tailwind CSS, Shadcn & MUI</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Pixel-accurate, mobile-first responsive interfaces with accessible component
              primitives, dark/light theming, and zero cross-browser regressions.
            </p>
          </div>
          <div className="w-12 h-12 shrink-0 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center font-mono-code font-bold text-cyan-300 text-lg">
            TW
          </div>
        </div>
      </div>
    </Reveal>
  );
}
