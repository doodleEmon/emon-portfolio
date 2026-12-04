import { Code2, Globe, Briefcase, Layers, TrendingUp, Zap } from 'lucide-react';
import { FaGithub, FaLinkedin } from "react-icons/fa";
import type { Profile } from '@/types';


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
        { name: 'GitHub', url: 'https://github.com/doodleEmon', icon: Briefcase, handle: '@jfmemon' },
        { name: 'LinkedIn', url: 'https://linkedin.com/in/jfmemon', icon: Briefcase, handle: 'Md Jannatul Ferdous' },
        { name: 'LeetCode', url: 'https://leetcode.com', icon: Code2, handle: 'Problem Solver' },
        // { name: 'Portfolio', url: '#top', icon: Globe, handle: 'emon.dev' },
    ],
    stats: [
        { label: 'Production Experience', value: '2+ Years', icon: Briefcase, accent: 'text-emerald-400' },
        { label: 'Production Platforms', value: '4+ Live', icon: Layers, accent: 'text-cyan-400' },
        { label: 'Workflow Efficiency', value: '+60% Gain', icon: TrendingUp, accent: 'text-emerald-400' },
        { label: 'Page Load Speed', value: '40% Faster', icon: Zap, accent: 'text-cyan-400' },
    ],
};