'use client';

import { useState } from 'react';
import { Cpu } from 'lucide-react';
import FilterTabs from '@/components/ui/FilterTabs';
import Reveal from '@/components/ui/Reveal';
import { SKILLS_DATA } from '@/data/skills';
import CoreStackBanner from '@/components/sections/skills/CoreStackBanner';
import SkillCard from '@/components/sections/skills/SkillCard';

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Cloud & DevOps', 'Tools & AI'] as const;

export default function Skills() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const skills = filter === 'All' ? SKILLS_DATA : SKILLS_DATA.filter((s) => s.category === filter);

  return (
    <section id="skills" className="scroll-mt-28 space-y-10">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-xs font-mono-code text-cyan-300">
              <Cpu className="w-3.5 h-3.5" />
              <span>TECHNICAL ARSENAL</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Engineered for{' '}
              <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Modern Full-Stack
              </span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
              Specialized in <span className="text-emerald-300 font-medium">Next.js</span> &{' '}
              <span className="text-cyan-300 font-medium">Tailwind CSS</span> ecosystems, paired
              with strongly-typed <span className="text-emerald-300 font-medium">TypeScript</span>,{' '}
              <span className="text-cyan-300 font-medium">Express.js</span>, <span className="text-emerald-300 font-medium">Nest.js</span>,{' '}
              <span className="text-cyan-300 font-medium">PostgreSQL</span> and{' '} <span className="text-emerald-300 font-medium">MongoDB</span> backends.
            </p>
          </div>

          <FilterTabs options={CATEGORIES} value={filter} onChange={setFilter} />
        </div>
      </Reveal>

      <CoreStackBanner />

      <Reveal delay={140}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {skills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
