import type { Skill } from '@/types';

export default function SkillCard({ skill }: { skill: Skill }) {
  return (
    <div
      className={`group p-4 rounded-xl bg-[#0b111e]/90 border transition-all duration-300 hover:-translate-y-0.5 ${
        skill.core
          ? 'border-emerald-500/35 hover:border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.06)]'
          : 'border-white/10 hover:border-cyan-400/40'
      }`}
    >
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="font-semibold text-sm text-white group-hover:text-emerald-300 transition-colors">
          {skill.name}
        </span>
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
      <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            skill.core
              ? 'bg-gradient-to-r from-emerald-400 to-cyan-400'
              : 'bg-gradient-to-r from-cyan-500/80 to-emerald-500/80'
          }`}
          style={{ width: skill.level }}
        />
      </div>
    </div>
  );
}
