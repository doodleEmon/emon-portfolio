import type { Skill } from '@/types';

export default function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div
      className={`group p-4 rounded-xl bg-[#0b111e]/90 border transition-all duration-300 hover:-translate-y-0.5 ${skill.core
          ? 'border-emerald-500/35 hover:border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.06)]'
          : 'border-white/10 hover:border-cyan-400/40'
        }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex min-w-0 items-center gap-2">
          <span aria-hidden="true" className="inline-flex shrink-0 items-center gap-1 text-cyan-300">
            {skill.icons.map((Icon, index) => (
              <Icon key={`${skill.name}-${index}`} className="size-5" />
            ))}
          </span>
          <span className="min-w-0 font-semibold text-sm text-white group-hover:text-emerald-300 transition-colors">
            {skill.name}
          </span>
        </div>
        {skill.core ? (
          <span className="px-2 py-0.5 rounded text-[10px] font-mono-code bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            CORE
          </span>
        ) : (
          <span className="text-[11px] font-mono-code text-slate-500">
            {skill.category.split(' ')[0]}
          </span>
        )}
      </div>

      <p className="text-xs text-slate-400 mb-3">{skill.tag}</p>

      {/* Animated Proficiency Bar */}
      {/* <div className="w-full h-1.5 rounded-full bg-white/6 overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${skill.core
              ? 'bg-linear-to-r from-emerald-400 to-cyan-400'
              : 'bg-linear-to-r from-cyan-500/80 to-emerald-500/80'
            }`}
          style={{ width: skill.level }}
        />
      </div> */}
    </div>
  );
}
