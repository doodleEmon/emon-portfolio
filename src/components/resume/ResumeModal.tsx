'use client';

import { Check, Copy, X } from 'lucide-react';
import Image from 'next/image';
import Modal from '@/components/ui/Modal';
import { PROFILE } from '@/data/profile';
import Link from 'next/link';
import { useClipboard } from '@/hooks/useClipboard';

export default function ResumeModal({ onClose }: { onClose: () => void }) {
    const { copiedField, copy } = useClipboard();

    return (
        <Modal onClose={onClose} className="border-cyan-500/35">
            <div className="relative flex items-center gap-4 p-4 sm:p-6 bg-linear-to-r from-cyan-500/15 via-emerald-500/10 to-transparent border-b border-white/10">
                <Image
                    src="/profile.jpg"
                    alt={`${PROFILE.name} portrait`}
                    width={120}
                    height={150}
                    sizes="120px"
                    className="h-37.5 w-32 shrink-0 rounded-xl border border-emerald-400/50 object-cover object-[center_30%]"
                />
                <div className="min-w-0 pr-8">
                    <h3 className="wrap-break-words text-lg sm:text-xl font-bold leading-tight text-white">
                        {PROFILE.name}
                    </h3>
                    <p className="text-xs font-mono-code text-cyan-300">
                        {PROFILE.role} • {PROFILE.location}
                    </p>
                </div>
                <button
                    type="button"
                    aria-label="Close resume summary"
                    onClick={onClose}
                    className="absolute right-3 top-3 p-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-300 cursor-pointer"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>

            <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto text-sm text-slate-300">
                <div className="p-4 rounded-2xl bg-white/3 border border-white/10 leading-relaxed">
                    Software Engineer with <strong className="text-white">2+ years</strong> of
                    professional experience specializing in scalable web applications using{' '}
                    <strong className="text-emerald-300">
                        React.js, Next.js, JavaScript, TypeScript, Express.js, Nest.js, PostgreSQL, and
                        MongoDB
                    </strong>
                    . Proven track record of improving application performance, reducing loading times,
                    and delivering user-centric solutions across diverse projects.
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-4 rounded-xl bg-white/3 border border-white/10">
                        <div className="text-xs font-mono-code text-emerald-400 mb-1">EXPERIENCE</div>
                        <ul className="space-y-1.5 text-xs">
                            <li>
                                <strong className="text-white">Software Engineer</strong> — Info Inlet (Apr
                                2025 – Sep 2026)
                            </li>
                            <li>
                                <strong className="text-white">Junior Software Engineer</strong> — Doodle Inc
                                (May 2024 – Mar 2025)
                            </li>
                            <li>
                                <strong className="text-white">Software Developer Intern</strong> — Doodle
                                Inc (Nov 2023 – Apr 2024)
                            </li>
                        </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-white/3 border border-white/10">
                        <div className="text-xs font-mono-code text-cyan-400 mb-1">EDUCATION & CONTACT</div>
                        <p className="text-xs text-white font-semibold">
                            B.Sc. in Computer Science & Engineering
                        </p>
                        <p className="text-xs text-slate-400 mb-2">
                            Daffodil International University (2019 – 2023)
                        </p>
                        <p className="text-xs font-mono-code text-emerald-300">{PROFILE.email}</p>
                        <p className="text-xs font-mono-code text-cyan-300">{PROFILE.phone}</p>
                    </div>
                </div>

                <div className="flex flex-wrap justify-end gap-3 pt-2">
                    <button
                        onClick={() => copy(PROFILE.email, 'modal-email')}
                        className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-white/60 hover:bg-white/15 text-white border border-white/10 cursor-pointer flex items-center gap-1.5"
                    >
                        {copiedField === 'modal-email' ? (
                            <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Email Copied!</span>
                            </>
                        ) : (
                            <>
                                <Copy className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Copy Email</span>
                            </>
                        )}
                    </button>
                    <Link
                        href="#contact"
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-linear-to-r from-emerald-500 to-cyan-500 text-slate-950"
                    >
                        Schedule Interview
                    </Link>
                </div>
            </div>
        </Modal>
    );
}
