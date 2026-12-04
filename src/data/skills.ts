import type { Skill } from '@/types';

export const SKILLS_DATA: Skill[] = [
    { name: 'Next.js', category: 'Frontend', core: true, level: '96%', tag: 'App & Pages Router / SSR' },
    { name: 'Tailwind CSS', category: 'Frontend', core: true, level: '98%', tag: 'Design Systems & UI' },
    { name: 'TypeScript', category: 'Frontend', core: true, level: '94%', tag: 'Type-Safe Architecture' },
    { name: 'React.js', category: 'Frontend', core: true, level: '96%', tag: 'Hooks & Performance' },
    { name: 'JavaScript (ES6+)', category: 'Frontend', core: false, level: '95%', tag: 'Async & DOM' },
    { name: 'HTML5 & CSS3', category: 'Frontend', core: false, level: '97%', tag: 'Semantic & Responsive' },
    { name: 'Redux Toolkit', category: 'Frontend', core: false, level: '90%', tag: 'Global State' },
    { name: 'Shadcn UI', category: 'Frontend', core: false, level: '93%', tag: 'Accessible Components' },
    { name: 'Material-UI (MUI)', category: 'Frontend', core: false, level: '88%', tag: 'Enterprise UI' },
    { name: 'TanStack Query', category: 'Frontend', core: false, level: '91%', tag: 'Server State & Caching' },
    { name: 'Zod & Joi', category: 'Frontend', core: false, level: '90%', tag: 'Schema Validation' },
    { name: 'Nest.js', category: 'Backend', core: true, level: '89%', tag: 'Modular REST APIs' },
    { name: 'Node.js', category: 'Backend', core: false, level: '90%', tag: 'Event-Driven Runtime' },
    { name: 'Express.js', category: 'Backend', core: false, level: '91%', tag: 'RESTful Microservices' },
    { name: 'PostgreSQL', category: 'Backend', core: true, level: '88%', tag: 'Relational DB & Queries' },
    { name: 'Prisma & TypeORM', category: 'Backend', core: false, level: '87%', tag: 'Type-Safe ORMs' },
    { name: 'MongoDB & DynamoDB', category: 'Backend', core: false, level: '84%', tag: 'NoSQL & Document DB' },
    { name: 'JWT & OAuth', category: 'Backend', core: false, level: '92%', tag: 'Auth & Security' },
    { name: 'AWS (Cognito)', category: 'Cloud & DevOps', core: false, level: '85%', tag: 'Cloud Auth & Infra' },
    { name: 'Vercel', category: 'Cloud & DevOps', core: false, level: '95%', tag: 'Edge Deployments' },
    { name: 'Docker', category: 'Cloud & DevOps', core: false, level: '82%', tag: 'Containerization' },
    { name: 'Firebase & Netlify', category: 'Cloud & DevOps', core: false, level: '88%', tag: 'Serverless & Hosting' },
    { name: 'Git / GitHub (CI/CD)', category: 'Tools & AI', core: false, level: '94%', tag: 'Automated Pipelines' },
    { name: 'Jest', category: 'Tools & AI', core: false, level: '84%', tag: 'Unit & Integration Tests' },
    { name: 'GitHub Copilot', category: 'Tools & AI', core: false, level: '95%', tag: 'AI Pair Programming' },
    { name: 'Claude / Gemini / GPT', category: 'Tools & AI', core: false, level: '96%', tag: 'AI-Assisted Workflows' },
    { name: 'Jira & VS Code', category: 'Tools & AI', core: false, level: '93%', tag: 'Agile Delivery' },
];

export const SKILL_CATEGORIES = ['All', 'Frontend', 'Backend', 'Cloud & DevOps', 'Tools & AI'] as const;