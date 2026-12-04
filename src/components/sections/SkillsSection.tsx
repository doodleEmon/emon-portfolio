'use client';
import { useState } from 'react';
import { Cpu, Sparkles, Layout } from 'lucide-react';
import { SKILLS_DATA, SKILL_CATEGORIES } from '@/data/skills';
import { Reveal } from '@/components/ui/Reveal';
import { FilterTabs } from '@/components/ui/FilterTabs';

type Category = (typeof SKILL_CATEGORIES)[number];

export function SkillsSection() {
    const [filter, setFilter] = useState<Category>('All');

    const filtered =
        filter === 'All' ? SKILLS_DATA : SKILLS_DATA.filter((s) => s.category === filter);

    return (
        <section id="skills" className="scroll-mt-28 space-y-10">
            {/* ... paste skills JSX, using <FilterTabs> and filtered ... */}
        </section>
    );
}