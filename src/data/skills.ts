import type { Skill } from '@/types';
import { BadgeCheck, Bot, Fingerprint, KeyRound } from 'lucide-react';
import { FaAws } from 'react-icons/fa6';
import {
    SiClaude,
    SiCss,
    SiDocker,
    SiExpress,
    SiFirebase,
    SiGit,
    SiGithub,
    SiGithubcopilot,
    SiGooglegemini,
    SiHtml5,
    SiJest,
    SiJira,
    SiJavascript,
    SiJsonwebtokens,
    SiMui,
    SiMongodb,
    SiNestjs,
    SiNetlify,
    SiNextdotjs,
    SiNodedotjs,
    SiPostgresql,
    SiPrisma,
    SiReact,
    SiRedux,
    SiShadcnui,
    SiTailwindcss,
    SiTanstack,
    SiTypescript,
    SiTypeorm,
    SiVercel,
    SiZod,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

export const SKILLS_DATA: Skill[] = [
    // Core Highlighted Stack
    { name: 'Next.js', category: 'Frontend', icons: [SiNextdotjs], core: true, tag: 'App & Pages Router / SSR' },
    { name: 'Tailwind CSS', category: 'Frontend', icons: [SiTailwindcss], core: true, tag: 'Design Systems & UI' },
    { name: 'TypeScript', category: 'Frontend', icons: [SiTypescript], core: true, tag: 'Type-Safe Architecture' },
    { name: 'React.js', category: 'Frontend', icons: [SiReact], core: true, tag: 'Hooks & Performance' },

    // Frontend
    { name: 'JavaScript (ES6+)', category: 'Frontend', icons: [SiJavascript], core: true, tag: 'Async & DOM' },
    { name: 'HTML5 & CSS3', category: 'Frontend', icons: [SiHtml5, SiCss], core: true, tag: 'Semantic & Responsive' },
    { name: 'Redux Toolkit', category: 'Frontend', icons: [SiRedux], core: true, tag: 'Global State' },
    { name: 'Shadcn UI', category: 'Frontend', icons: [SiShadcnui], core: false, tag: 'Accessible Components' },
    { name: 'Material-UI (MUI)', category: 'Frontend', icons: [SiMui], core: false, tag: 'Enterprise UI' },
    { name: 'TanStack Query', category: 'Frontend', icons: [SiTanstack], core: false, tag: 'Server State & Caching' },
    { name: 'Zod & Joi', category: 'Frontend', icons: [SiZod, BadgeCheck], core: false, tag: 'Schema Validation' },

    // Backend
    { name: 'Node.js', category: 'Backend', icons: [SiNodedotjs], core: true, tag: 'Event-Driven Runtime' },
    { name: 'Express.js', category: 'Backend', icons: [SiExpress], core: true, tag: 'RESTful Microservices' },
    { name: 'Nest.js', category: 'Backend', icons: [SiNestjs], core: true, tag: 'Modular REST APIs' },
    { name: 'PostgreSQL', category: 'Backend', icons: [SiPostgresql], core: true, tag: 'Relational DB & Queries' },
    { name: 'Prisma & TypeORM', category: 'Backend', icons: [SiPrisma, SiTypeorm], core: false, tag: 'Type-Safe ORMs' },
    { name: 'MongoDB & DynamoDB', category: 'Backend', icons: [SiMongodb, FaAws], core: false, tag: 'NoSQL & Document DB' },
    { name: 'JWT & OAuth', category: 'Backend', icons: [SiJsonwebtokens, KeyRound], core: false, tag: 'Auth & Security' },

    // Cloud & DevOps
    { name: 'AWS (Cognito)', category: 'Cloud & DevOps', icons: [FaAws, Fingerprint], core: false, tag: 'Cloud Auth & Infra' },
    { name: 'Vercel', category: 'Cloud & DevOps', icons: [SiVercel], core: true, tag: 'Edge Deployments' },
    { name: 'Docker', category: 'Cloud & DevOps', icons: [SiDocker], core: false, tag: 'Containerization' },
    { name: 'Firebase & Netlify', category: 'Cloud & DevOps', icons: [SiFirebase, SiNetlify], core: false, tag: 'Serverless & Hosting' },

    // Tools & AI
    { name: 'Git / GitHub (CI/CD)', category: 'Tools & AI', icons: [SiGit, SiGithub], core: true, tag: 'Automated Pipelines' },
    { name: 'Jest', category: 'Tools & AI', icons: [SiJest], core: false, tag: 'Unit & Integration Tests' },
    { name: 'GitHub Copilot', category: 'Tools & AI', icons: [SiGithubcopilot], core: false, tag: 'AI Pair Programming' },
    { name: 'Claude / Gemini / GPT', category: 'Tools & AI', icons: [SiClaude, SiGooglegemini, Bot], core: true, tag: 'AI-Assisted Workflows' },
    { name: 'Jira & VS Code', category: 'Tools & AI', icons: [SiJira, VscVscode], core: true, tag: 'Agile Delivery' }
];
