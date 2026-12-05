'use client';

import { ChevronRight, FileText, Mail, MapPin, Terminal, X } from 'lucide-react';
import { createPortal } from 'react-dom';
import ResumeButton from '@/components/resume/ResumeButton';
import { PROFILE } from '@/data/profile';
import StatsBar from '@/components/sections/hero/StatsBar';
import TerminalCard from '@/components/sections/hero/TerminalCard';
import SocialLinks from '@/components/sections/hero/SocialLinks';
import Image from 'next/image';
import { useRef, useState } from 'react';
import Modal from '@/components/ui/Modal';

export default function Hero() {
  const [isPortraitOpen, setIsPortraitOpen] = useState(false);
  const portraitButtonRef = useRef<HTMLButtonElement>(null);

  const closePortrait = () => {
    setIsPortraitOpen(false);
    portraitButtonRef.current?.focus();
  };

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
            <button
              ref={portraitButtonRef}
              type="button"
              aria-label={`View ${PROFILE.name}'s portrait`}
              onClick={() => setIsPortraitOpen(true)}
              className="cursor-pointer rounded-full transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 animate-bounce"
            >
              <Image
                src="/profile.jpg"
                alt=""
                width={20}
                height={20}
                sizes="20px"
                className="size-9 rounded-full border border-emerald-400/50 object-cover object-[center_30%]"
              />
            </button>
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
              <Terminal className="w-5 h-5 text-emerald-400" />
              <span>{PROFILE.role}</span>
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
              (tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg text-xs font-mono-code font-medium bg-white/4 text-emerald-300 border border-emerald-500/20 hover:border-emerald-400/50 hover:bg-emerald-500/10 transition-colors"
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


            <ResumeButton className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-sm font-medium text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span>View Resume Summary</span>
            </ResumeButton>
          </div>

          <SocialLinks />
        </div>

        <TerminalCard />
      </div>

      <StatsBar />
      {isPortraitOpen &&
        createPortal(
          <Modal
            onClose={closePortrait}
            ariaLabel={`${PROFILE.name} portrait`}
            className="animate-profile-modal-enter border-emerald-500/35"
          >
            <div className="relative flex justify-center p-3 sm:p-4">
              <Image
                src="/profile.jpg"
                alt={`${PROFILE.name}, ${PROFILE.role}`}
                width={1024}
                height={1280}
                sizes="(max-width: 640px) 90vw, 640px"
                className="h-auto max-h-[75vh] max-w-full rounded-2xl object-contain"
              />
              <button
                type="button"
                autoFocus
                aria-label="Close portrait"
                onClick={closePortrait}
                className="absolute right-5 top-5 rounded-xl border border-white/15 bg-[#0b1220]/85 p-2 text-slate-200 transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </Modal>,
          document.body,
        )}
    </section>
  );
}
