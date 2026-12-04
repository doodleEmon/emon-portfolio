import { Briefcase } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { EXPERIENCE_DATA } from '@/data/experience';
import EducationCard from './EducationCard';
import JobCard from './JobCard';

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-28 space-y-12">
      <Reveal>
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-xs font-mono-code text-cyan-300">
            <Briefcase className="w-3.5 h-3.5" />
            <span>CAREER JOURNEY & EDUCATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Professional{' '}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Experience & Credentials
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-2xl">
            Over 2 years of hands-on software engineering building scalable frontends, admin
            consoles, and full-stack APIs in Dhaka, Bangladesh.
          </p>
        </div>
      </Reveal>

      {/* Vertical Timeline */}
      <div className="relative pl-6 sm:pl-10 border-l-2 border-white/10 space-y-8">
          {EXPERIENCE_DATA.map((job, idx) => (
            <Reveal key={job.id} delay={idx * 100}>
              <JobCard job={job} />
            </Reveal>
          ))}

          <EducationCard />
        </div>
      </section>
  );
}
