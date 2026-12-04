import { Briefcase, Code2, Globe, Layers, TrendingUp, Zap } from 'lucide-react';
import type { Profile } from '@/types';
import { GithubIcon, LinkedinIcon } from '@/components/icons/BrandIcons';

// TODO: replace the GitHub, LinkedIn and LeetCode URLs with your real profile links.
export const PROFILE: Profile = {
    name: 'Md Jannatul Ferdous (Emon)',
    shortName: 'Emon.dev',
    role: 'Full-Stack Software Engineer',
    tagline:
        'Building high-performance, scalable web applications with Next.js, TypeScript, and modern backend architectures. 2+ years of production experience shipping fast, user-centric products.',
    location: 'Dhaka, Bangladesh',
    status: 'Available for opportunities',
    email: 'jfmemon1999@gmail.com',
    phone: '01715763335',
    socials: [
        { name: 'GitHub', url: 'https://github.com', icon: GithubIcon, handle: '@jfmemon' },
        { name: 'LinkedIn', url: 'https://linkedin.com', icon: LinkedinIcon, handle: 'Md Jannatul Ferdous' },
        { name: 'LeetCode', url: 'https://leetcode.com', icon: Code2, handle: 'Problem Solver' },
        { name: 'Portfolio', url: '#top', icon: Globe, handle: 'emon.dev' }
    ],
    stats: [
        { label: 'Production Experience', value: '2+ Years', icon: Briefcase, accent: 'text-emerald-400' },
        { label: 'Production Platforms', value: '4+ Live', icon: Layers, accent: 'text-cyan-400' },
        { label: 'Workflow Efficiency', value: '+60% Gain', icon: TrendingUp, accent: 'text-emerald-400' },
        { label: 'Page Load Speed', value: '40% Faster', icon: Zap, accent: 'text-cyan-400' }
    ]
};
