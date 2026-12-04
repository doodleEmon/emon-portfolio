import type { Job } from '@/types';

export const EXPERIENCE_DATA: Job[] = [
    {
        id: 'info-inlet',
        role: 'Software Engineer',
        company: 'Info Inlet',
        period: 'April 2025 – September 2026',
        location: 'Khilgaon, Dhaka',
        current: true,
        stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Shadcn', 'Nest.js', 'TypeORM', 'PostgreSQL', 'Google Maps'],
        achievements: [
            'Worked on JP-Travel, a mobile-first Japanese travel application using Next.js, TypeScript, Tailwind, Shadcn, Nest.js, TypeORM, and PostgreSQL.',
            'Implemented comprehensive search, filter, and sorting functionalities with Google Maps integration.',
            'Built a secure authentication system using JWT, improving user experience and security.',
            'Developed RESTful APIs using Nest.js and PostgreSQL for backend functionality.',
            'Achieved responsive design and cross-browser compatibility, significantly reducing UI bugs.',
            'Optimized application performance through efficient component architecture.'
        ]
    },
    {
        id: 'doodle-junior',
        role: 'Junior Software Engineer',
        company: 'Doodle Inc',
        period: 'May 2024 – March 2025',
        location: 'Mirpur DOHS, Dhaka',
        current: false,
        stack: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'MUI', 'SSR'],
        achievements: [
            'Developed and maintained multiple web applications using React.js, Next.js, and TypeScript.',
            'Enhanced website loading speed through optimized asset delivery and server-side rendering.',
            'Collaborated with cross-functional teams including designers, product managers, and developers to improve project delivery time.',
            'Implemented responsive design patterns and ensured cross-browser compatibility.',
            'Contributed to frontend and admin panel development for Wozaif job portal platform.',
            'Improved application performance and user experience through code optimization.'
        ]
    },
    {
        id: 'doodle-intern',
        role: 'Software Developer Intern',
        company: 'Doodle Inc',
        period: 'Nov 2023 – April 2024',
        location: 'Mirpur DOHS, Dhaka',
        current: false,
        stack: ['React.js', 'Next.js', 'Redux', 'AWS Cognito', 'SSR'],
        achievements: [
            'Assisted in developing scalable web applications including Tribel (social media platform) and Ticket Tomorrow (event ticketing service).',
            'Improved frontend rendering time by optimizing React components and implementing server-side rendering.',
            'Designed and implemented job search system with advanced filtering and sorting capabilities.',
            'Integrated AWS Cognito for authentication, enhancing security and user experience.',
            'Developed and optimized admin panel for managing agencies, employers, candidates, and jobs.',
            'Increased management efficiency through streamlined admin workflows.'
        ]
    }
];
