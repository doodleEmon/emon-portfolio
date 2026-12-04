import { LucideIcon } from 'lucide-react';

export type SkillCategory = 'Frontend' | 'Backend' | 'Cloud & DevOps' | 'Tools & AI';

export type ProjectCategory = 'Full-Stack' | 'Frontend & Cloud' | 'Performance & Migration';

export interface Social {
    name: string;
    url: string;
    icon: LucideIcon;
    handle: string;
}

export interface Stat {
    label: string;
    value: string;
    icon: LucideIcon;
    accent: string;
}

export interface Profile {
    name: string;
    shortName: string;
    role: string;
    tagline: string;
    location: string;
    status: string;
    email: string;
    phone: string;
    socials: Social[];
    stats: Stat[];
}

export interface Skill {
    name: string;
    category: SkillCategory;
    core: boolean;
    level: string;
    tag: string;
}

export interface ProjectArchitecture {
    frontend: string;
    backend: string;
    integrations: string;
}

export interface Project {
    id: string;
    title: string;
    subtitle: string;
    category: ProjectCategory;
    featured: boolean;
    metric: string;
    summary: string;
    stack: string[];
    highlights: string[];
    architecture: ProjectArchitecture;
    gradient: string;
    accentBorder: string;
}

export interface Job {
    id: string;
    role: string;
    company: string;
    period: string;
    location: string;
    current: boolean;
    stack: string[];
    achievements: string[];
}

export interface Education {
    degree: string;
    institution: string;
    period: string;
    location: string;
}

export interface ContactForm {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export type FormStatus = 'idle' | 'sending' | 'sent';