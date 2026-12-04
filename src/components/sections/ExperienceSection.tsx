'use client';

import { useState } from 'react';
import { Briefcase, MapPin, GraduationCap, ChevronRight } from 'lucide-react';
import { EXPERIENCE_DATA, EDUCATION_DATA } from '@/data/experience';
import { Reveal } from '@/components/ui/Reveal';

export function ExperienceSection() {
    const [expanded, setExpanded] = useState<Record<string, boolean>>(
        Object.fromEntries(EXPERIENCE_DATA.map((j) => [j.id, true]))
    );

    const toggle = (id: string) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

    return (
        <section id="experience" className="scroll-mt-28 space-y-12">
            {/* ... paste experience JSX, using expanded[job.id] and toggle(job.id) ... */}
        </section>
    );
}