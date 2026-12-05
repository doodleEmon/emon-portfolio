'use client';

import { useCallback, useState } from 'react';
import { Layers } from 'lucide-react';
import dynamic from 'next/dynamic';
import FilterTabs from '@/components/ui/FilterTabs';
import ModalLoader from '@/components/ui/ModalLoader';
import Reveal from '@/components/ui/Reveal';
import { PROJECTS_DATA } from '@/data/projects';
import type { Project } from '@/types';
import ProjectCard from './ProjectCard';

const ProjectModal = dynamic(() => import('./ProjectModal'), {
  loading: () => <ModalLoader label="Loading case study..." />,
});

const CATEGORIES = ['All', 'Full-Stack', 'Frontend & Cloud', 'UI/UX & Frontend', 'Performance & Migration'] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>('All');
  const [selected, setSelected] = useState<Project | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);
  const projects = filter === 'All' ? PROJECTS_DATA : PROJECTS_DATA.filter((p) => p.category === filter);

  return (
    <>
      <section id="projects" className="scroll-mt-28 space-y-10">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-mono-code text-emerald-300">
                <Layers className="w-3.5 h-3.5" />
                <span>PRODUCTION CASE STUDIES</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Featured{' '}
                <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Web Platforms
                </span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
                Real-world applications shipped across travel, event ticketing, enterprise
                recruitment, and social networking. Click any project to inspect its architecture
                and impact.
              </p>
            </div>

            <FilterTabs options={CATEGORIES} value={filter} onChange={setFilter} />
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 90}>
              <ProjectCard project={project} onSelect={setSelected} />
            </Reveal>
          ))}
        </div>
      </section>

      {selected && <ProjectModal project={selected} onClose={closeModal} />}
    </>
  );
}
