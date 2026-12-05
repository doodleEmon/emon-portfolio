'use client';

import { createPortal } from 'react-dom';
import { ArrowUpRight, Database, Layout, Server, ShieldCheck, X } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import type { Project } from '@/types';
import Link from 'next/link';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  // Portal to <body> so the modal sits above the navbar, outside <main>'s stacking context.
  return createPortal(
    <Modal onClose={onClose} className="border-emerald-500/35">
      {/* Modal Header */}
      <div className="p-6 sm:p-7 bg-linear-to-r from-emerald-500/15 via-cyan-500/10 to-transparent border-b border-white/10 flex items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-code bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
              {project.category}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-code bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              {project.metric}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
              {project.title}
            </h3>
            {project.isLive && project.liveLink && (
              <Link
                href={project.liveLink}
                target="_blank"
                className="inline-flex items-center gap-0.5 text-cyan-400 hover:text-cyan-300 text-sm font-medium mt-2"
              >
                <span>View Live</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            )}
          </div>
          <p className="text-sm text-cyan-300 mt-1">{project.subtitle}</p>
        </div>

        <button
          onClick={onClose}
          aria-label="Close Case Study"
          className="p-2.5 rounded-xl bg-white/6 hover:bg-white/15 text-slate-300 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Modal Body */}
      <div className="p-6 sm:p-7 space-y-6 max-h-[75vh] overflow-y-auto">
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          {project.summary}
        </p>

        {/* System Architecture Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-xl bg-white/3 border border-white/10">
            <div className="flex items-center gap-1.5 text-[11px] font-mono-code text-emerald-400 mb-1">
              <Layout className="w-3.5 h-3.5" />
              <span>FRONTEND</span>
            </div>
            <p className="text-xs text-slate-300">{project.architecture.frontend}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/3 border border-white/10">
            <div className="flex items-center gap-1.5 text-[11px] font-mono-code text-cyan-400 mb-1">
              <Server className="w-3.5 h-3.5" />
              <span>BACKEND & AUTH</span>
            </div>
            <p className="text-xs text-slate-300">{project.architecture.backend}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-white/3 border border-white/10">
            <div className="flex items-center gap-1.5 text-[11px] font-mono-code text-emerald-400 mb-1">
              <Database className="w-3.5 h-3.5" />
              <span>KEY CAPABILITY</span>
            </div>
            <p className="text-xs text-slate-300">
              {project.architecture.integrations}
            </p>
          </div>
        </div>

        {/* Engineering Highlights */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono-code uppercase tracking-wider text-slate-400">
            Engineering Contributions & Impact
          </h4>
          <ul className="space-y-2.5">
            {project.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies Used */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-mono-code uppercase tracking-wider text-slate-400">
            Technologies Used
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg text-xs font-mono-code bg-emerald-500/10 text-emerald-300 border border-emerald-500/25"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Modal>,
    document.body,
  );
}
