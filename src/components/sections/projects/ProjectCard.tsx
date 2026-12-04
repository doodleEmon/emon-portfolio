import { ArrowUpRight, ChevronRight, Zap } from 'lucide-react';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article
      onClick={() => onSelect(project)}
      className={`group relative h-full flex flex-col justify-between rounded-2xl bg-[#0b111e]/90 backdrop-blur-md border ${project.accentBorder} hover:border-emerald-400/70 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_48px_rgba(16,185,129,0.12)] cursor-pointer overflow-hidden`}
    >
      {/* Top Subtle Gradient Wash */}
      <div
        className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${project.gradient} pointer-events-none`}
      />

      <div className="relative space-y-4">
        {/* Header Meta Row */}
        <div className="flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-mono-code font-medium bg-white/[0.06] text-cyan-300 border border-white/10">
            {project.category}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono-code font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            <Zap className="w-3 h-3" />
            {project.metric}
          </span>
        </div>

        {/* Title & Subtitle */}
        <div>
          <h3 className="text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors flex items-center justify-between">
            <span>{project.title}</span>
            <span className="w-9 h-9 rounded-xl bg-white/[0.05] group-hover:bg-emerald-500 group-hover:text-slate-950 flex items-center justify-center transition-all">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </h3>
          <p className="text-xs sm:text-sm font-medium text-cyan-300/90 mt-1">
            {project.subtitle}
          </p>
        </div>

        {/* Summary */}
        <p className="text-slate-300/90 text-sm leading-relaxed">
          {project.summary}
        </p>

        {/* Key Bullet Preview */}
        <ul className="space-y-2 pt-1">
          {project.highlights.slice(0, 2).map((point, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed"
            >
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech Stack Pills & Case Study Trigger */}
      <div className="relative pt-6 mt-6 border-t border-white/10 space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-[11px] font-mono-code bg-white/[0.04] text-slate-300 border border-white/10"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs font-semibold text-emerald-400 group-hover:text-emerald-300">
          <span>Open Interactive Case Study</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </article>
  );
}
