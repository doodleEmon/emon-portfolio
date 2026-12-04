import Reveal from '@/components/ui/Reveal';
import { PROFILE } from '@/data/profile';

export default function StatsBar() {
  return (
    <Reveal delay={120} className="mt-14">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {PROFILE.stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="group p-5 rounded-2xl bg-[#0b111e]/80 backdrop-blur-md border border-white/10 hover:border-emerald-500/35 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-2.5">
                <div className="p-2 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-emerald-500/30 transition-colors">
                  <Icon className={`w-4 h-4 ${stat.accent}`} />
                </div>
                <span className="text-[11px] font-mono-code text-slate-500">VERIFIED</span>
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-400 mt-1">{stat.label}</div>
            </div>
          );
        })}
      </div>
    </Reveal>
  );
}
