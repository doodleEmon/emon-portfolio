'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { ChevronRight, Mail, MapPin, Terminal } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import StatsBar from '@/components/sections/hero/StatsBar';
import TerminalCard from '@/components/sections/hero/TerminalCard';
import SocialLinks from '@/components/sections/hero/SocialLinks';

const ROLES = [
  PROFILE.role,
  'Web Developer',
  'Frontend Developer',
  'Full-Stack Developer',
];

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeToReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getReducedMotionPreference() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotionPreference() {
  return false;
}

export default function Hero() {
  const [displayedRole, setDisplayedRole] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionPreference,
    getServerReducedMotionPreference
  );

  useEffect(() => {
    if (prefersReducedMotion) return;

    const currentRole = ROLES[roleIndex];
    const isPausedAtEnd = !isDeleting && displayedRole === currentRole;
    const isPausedAtStart = isDeleting && displayedRole.length === 0;
    const delay = isPausedAtEnd ? 1300 : isPausedAtStart ? 300 : isDeleting ? 55 : 100;

    const timeout = window.setTimeout(() => {
      if (isPausedAtEnd) {
        setIsDeleting(true);
      } else if (isPausedAtStart) {
        setIsDeleting(false);
        setRoleIndex((index) => (index + 1) % ROLES.length);
      } else {
        setDisplayedRole((current) =>
          isDeleting ? current.slice(0, -1) : currentRole.slice(0, current.length + 1)
        );
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [displayedRole, isDeleting, prefersReducedMotion, roleIndex]);

  return (
    <section id="about" className="scroll-mt-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column: Identity, Pitch, Socials, CTAs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Availability & Location Pill */}
          <div className="flex items-center gap-4">
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
              </span>
              <span>{PROFILE.status}</span>
              <span className="text-slate-600">•</span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <MapPin className="w-3 h-3 text-cyan-400" />
                {PROFILE.location}
              </span>
            </div>
          </div>

          {/* Name & Role */}
          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.12] text-white">
              Hi, I’m{' '}
              <span className="bg-linear-to-r from-emerald-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent animate-gradient-text">
                Md Jannatul Ferdous
              </span>{' '}
              <span className="text-slate-300 font-bold">(Emon)</span>
            </h1>
            <div className="flex flex-wrap items-center gap-2.5 text-lg sm:text-xl font-semibold text-cyan-300 font-mono-code">
              <Terminal aria-hidden="true" className="w-5 h-5 text-emerald-400" />
              <span className="sr-only">{ROLES.join(', ')}</span>
              <span aria-hidden="true" className="hero-role-slot">
                <span className="hero-role-typing">{displayedRole}</span>
              </span>
              <span aria-hidden="true" className="hero-role-static">
                {PROFILE.role}
              </span>
            </div>
          </div>

          {/* Summary Tagline */}
          <p className="text-slate-300/90 text-base sm:text-lg leading-relaxed max-w-2xl">
            {PROFILE.tagline}
          </p>

          {/* Primary Core Stack Badges */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-mono-code uppercase tracking-wider text-slate-400 mr-1">
              Core Stack:
            </span>
            {['Next.js', 'React.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Express.js', 'Nest.js', 'PostgreSQL', 'MongoDB'].map(
              (tech, index) => (
                <span
                  key={tech}
                  style={{ animationDelay: `${index * -0.24}s` }}
                  className="hero-tech-wave px-3 py-1 rounded-lg text-xs font-mono-code font-medium bg-white/4 text-emerald-300 border border-emerald-500/20 hover:border-emerald-400/50 hover:bg-emerald-500/10 transition-colors"
                >
                  {tech}
                </span>
              )
            )}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-linear-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all transform hover:-translate-y-0.5"
            >
              <span>Explore Projects</span>
              <ChevronRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-white/5 hover:bg-white/10 text-white border border-white/15 hover:border-emerald-400/40 transition-all transform hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4 text-emerald-400" />
              <span>Get In Touch</span>
            </a>

          </div>

          <SocialLinks />
        </div>

        <TerminalCard />
      </div>

      <StatsBar />
    </section>
  );
}
