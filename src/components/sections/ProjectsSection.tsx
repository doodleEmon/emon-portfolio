'use client';
import { useState } from 'react';
import { Layers, Zap, ArrowUpRight, ChevronRight } from 'lucide-react';
import { PROJECTS_DATA, PROJECT_CATEGORIES } from '@/data/projects';
import { Reveal } from '@/components/ui/Reveal';
import { FilterTabs } from '@/components/ui/FilterTabs';
import type { Project } from '@/types';

type Category = (typeof PROJECT_CATEGORIES)[number];

interface ProjectsSectionProps {
    onSelectProject: (project: Project) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
    const [filter, setFilter] = useState<Category>('All');
    const filtered =
        filter === 'All' ? PROJECTS_DATA : PROJECTS_DATA.filter((p) => p.category === filter);

    return (
        <section id="projects" className="scroll-mt-28 space-y-10">
            {/* ... paste projects JSX, replacing setSelectedProject(project) with onSelectProject(project) ... */}
        </section>
    );
}