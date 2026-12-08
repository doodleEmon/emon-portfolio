import { SKILLS_DATA } from '@/data/skills';

function SkillBelt({ reverse = false }: { reverse?: boolean }) {
  return (
    <div
      className={`skill-marquee-window ${reverse ? 'skill-marquee-window-reverse' : 'skill-marquee-window-forward'}`}
    >
      <div className={`skill-marquee-track${reverse ? ' skill-marquee-track-reverse' : ''}`}>
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="skill-marquee-group"
            aria-hidden={copy === 1 ? true : undefined}
          >
            {SKILLS_DATA.map((skill) => (
              <li
                key={`${copy}-${skill.name}`}
                className="inline-flex items-center gap-2.5 rounded-xl border border-amber-300/20 bg-[#0b111e] px-4 py-3 shadow-lg shadow-black/20"
              >
                <span aria-hidden="true" className="inline-flex shrink-0 items-center gap-1 text-amber-300">
                  {skill.icons.map((Icon, index) => (
                    <Icon key={`${skill.name}-${index}`} className="size-5" />
                  ))}
                </span>
                <span className="whitespace-nowrap text-sm font-semibold text-slate-100">
                  {skill.name}
                </span>
                <span className="hidden whitespace-nowrap border-l border-white/10 pl-2.5 text-[10px] font-mono-code text-slate-500 sm:inline">
                  {skill.category}
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export default function SkillMarquee() {
  return (
    <section aria-labelledby="skill-marquee-heading" className="relative -mx-4 overflow-hidden py-3 sm:-mx-6">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-40 -translate-y-1/2 " />

      {/* <div className="relative mb-5 flex items-center justify-between gap-4 px-4 sm:px-6">
        <div>
          <p className="mb-1 font-mono-code text-[10px] font-semibold tracking-[0.22em] text-emerald-300">
            THE TOOLKIT
          </p>
          <h2 id="skill-marquee-heading" className="text-lg font-bold tracking-tight text-white sm:text-xl">
            Every skill, in motion
          </h2>
        </div>
        <span className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono-code text-[10px] text-slate-400">
          {SKILLS_DATA.length} skills
        </span>
      </div> */}

      <div className="skill-marquee-cross">
        <SkillBelt />
        <SkillBelt reverse />
      </div>
    </section>
  );
}


// bg-linear-to-r from-emerald-500/5 via-cyan-500/10 to-emerald-500/5 blur-3xl