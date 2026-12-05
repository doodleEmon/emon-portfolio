'use client';

import { useCallback, useState } from 'react';
import { ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '@/data/navigation';
import { useEscapeKey } from '@/hooks/useEscapeKey';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { useResume } from '../resume/ResumeProvider';
import Link from 'next/link';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function Navbar() {
    const [activeNav, setActiveNav] = useScrollSpy(SECTION_IDS);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { openResume } = useResume();

    useEscapeKey(useCallback(() => setMobileMenuOpen(false), []));

    return (
        <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6">
            <nav className="max-w-6xl mx-auto rounded-2xl bg-[#0b111e]/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.45)] px-4 sm:px-6 py-3 flex items-center justify-between">
                {/* Brand Logo */}
                <Link
                    href="#top"
                    className="flex items-center gap-2.5 group focus:outline-none"
                >
                    <div className="w-9 h-9 rounded-xl bg-linear-to-br from-emerald-400 to-cyan-500 p-[1.5px] shadow-lg shadow-emerald-500/20 group-hover:shadow-emerald-500/40 transition-shadow">
                        <div className="w-full h-full rounded-[10px] bg-[#090e1a] flex items-center justify-center font-mono-code font-bold text-sm text-emerald-400">
                            JF
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <span className="font-bold text-sm sm:text-base tracking-tight text-white group-hover:text-emerald-300 transition-colors">
                            Emon<span className="text-emerald-400">.dev</span>
                        </span>
                        <span className="text-[10px] font-mono-code text-slate-400 hidden sm:block">
                            Next.js • Full-Stack
                        </span>
                    </div>
                </Link>

                {/* Desktop Nav Links */}
                <div className="hidden lg:flex items-center gap-1 bg-white/3 p-1 rounded-xl border border-white/6">
                    {NAV_ITEMS.map((item) => {
                        const isActive = activeNav === item.id;
                        return (
                            <Link
                                key={item.id}
                                href={`#${item.id}`}
                                onClick={() => setActiveNav(item.id)}
                                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${isActive
                                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-sm'
                                        : 'text-slate-400 hover:text-white hover:bg-white/4'
                                    }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-2.5">
                    <button
                        onClick={openResume}
                        className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-all cursor-pointer"
                    >
                        <FileText className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Resume Brief</span>
                    </button>
                    <Link
                        href="/cv.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 transition-all"
                    >
                        <FileText className="w-3.5 h-3.5 text-cyan-400" />
                        <span>View CV</span>
                    </Link>
                    <Link
                        href="#contact"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-linear-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 shadow-lg shadow-emerald-500/20 transition-all"
                    >
                        <span>Hire Me</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle Menu"
                        className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white"
                    >
                        {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Dropdown Navigation */}
            {mobileMenuOpen && (
                <div className="lg:hidden max-w-6xl mx-auto mt-2 rounded-2xl bg-[#0b111e]/95 backdrop-blur-xl border border-white/10 p-4 shadow-2xl space-y-2">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.id}
                            href={`#${item.id}`}
                            onClick={() => {
                                setActiveNav(item.id);
                                setMobileMenuOpen(false);
                            }}
                            className="block px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-emerald-300 hover:bg-white/5 transition-colors"
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Link
                        href="/cv.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:text-cyan-300 hover:bg-white/5 transition-colors"
                    >
                        <FileText className="w-4 h-4 text-cyan-400" />
                        <span>View CV</span>
                    </Link>
                    <button
                        onClick={() => {
                            setMobileMenuOpen(false);
                            openResume();
                        }}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30"
                    >
                        <FileText className="w-4 h-4" />
                        <span>View Resume Summary</span>
                    </button>
                </div>
            )}
        </header>
    );
}
