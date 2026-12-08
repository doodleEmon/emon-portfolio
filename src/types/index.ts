import type { ComponentType } from 'react';

export type Icon = ComponentType<{ className?: string }>;

export interface Social { 
    name: string; 
    url: string; 
    icon: Icon; 
    handle: string 
}

export interface Stat { 
    label: string; 
    value: string; 
    icon: Icon; 
    accent: string 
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

export type SkillCategory = 'Frontend' | 'Backend' | 'Cloud & DevOps' | 'Tools & AI';

export interface Skill {
    name: string;
    category: SkillCategory;
    icons: Icon[];
    core: boolean;
    // level: string;
    tag: string
}

export type ProjectCategory = 'Full-Stack' | 'Frontend & Cloud' | 'UI/UX & Frontend' | 'Performance & Migration';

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
    architecture: { 
        frontend: string; 
        backend: string; 
        integrations: string 
    };
    gradient: string;
    accentBorder: string;
    isLive: boolean;
    liveLink: string;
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
    location: string 
}
