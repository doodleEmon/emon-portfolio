import { GraduationCap, MapPin } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { EDUCATION_DATA } from '@/data/education';

export default function EducationCard() {
  return (
    <Reveal delay={300}>
      <div className="relative">
        <span className="absolute -left-[33px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-cyan-400 border-2 border-cyan-200 shadow-[0_0_16px_rgba(34,211,238,0.75)]" />

        <div className="rounded-2xl bg-gradient-to-r from-[#0b111e] via-[#0d1729] to-[#0b111e] border border-cyan-500/30 p-6 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="text-xs font-mono-code uppercase tracking-wider text-cyan-400">
                  Education
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {EDUCATION_DATA.degree}
                </h3>
                <p className="text-sm font-medium text-slate-300">
                  {EDUCATION_DATA.institution}
                </p>
                <p className="text-xs text-slate-400 flex items-center gap-1 pt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  {EDUCATION_DATA.location}
                </p>
              </div>
            </div>

            <span className="self-start sm:self-center px-3.5 py-1.5 rounded-xl text-xs font-mono-code bg-cyan-500/10 text-cyan-300 border border-cyan-500/25">
              {EDUCATION_DATA.period}
            </span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
