import type { Project } from '@/types';

export const PROJECTS_DATA: Project[] = [
    {
        id: 'ticket-tomorrow',
        title: 'Ticket Tomorrow',
        subtitle: 'Enterprise Event Ticketing & Management Service',
        category: 'Frontend & Cloud',
        featured: true,
        metric: '60% Less Manual Effort',
        summary:
            'A comprehensive event creation, ticket distribution, and real-time organizer management platform built to streamline high-volume event operations.',
        stack: ['Next.js', 'Redux Toolkit', 'TypeScript', 'Tailwind CSS', 'AWS'],
        highlights: [
            'Built an end-to-end ticket creation, tier pricing, and inventory management system using Next.js and TypeScript.',
            'Streamlined event management pipelines, reducing organizer manual effort by 60%.',
            'Developed an intuitive, high-density admin dashboard improving operational workflow efficiency and reporting.',
            'Ensured responsive, cross-browser reliability for mobile ticket buyers at live venues.'
        ],
        architecture: {
            frontend: 'Next.js + TypeScript + Redux Toolkit + Tailwind CSS',
            backend: 'GraphQL APIs + AWS Cloud Infrastructure',
            integrations: 'Automated Ticket Generation & Admin Analytics'
        },
        gradient: 'from-cyan-500/20 via-teal-500/10 to-transparent',
        accentBorder: 'border-cyan-500/40',
        isLive: true,
        liveLink: 'https://tickettomorrow.com.bd'
    },
    {
        id: 'wozaif',
        title: 'Wozaif',
        subtitle: 'Multi-Role Job Portal & Recruitment Ecosystem',
        category: 'Frontend & Cloud',
        featured: true,
        metric: 'AWS Cognito & Admin Suite',
        summary:
            'A full-featured recruitment platform connecting agencies, employers, and candidates with advanced search, filtering, and role-based administration.',
        stack: ['Next.js', 'Redux Toolkit', 'TypeScript', 'Tailwind CSS', 'MUI', 'AWS Cognito'],
        highlights: [
            'Engineered both the public candidate portal and internal administrative dashboards using Next.js, TypeScript, Tailwind CSS, and MUI.',
            'Designed and implemented a responsive job search engine with advanced multi-parameter filtering and sorting.',
            'Integrated AWS Cognito for enterprise-grade multi-role authentication across agencies, employers, and candidates.',
            'Boosted recruiter management efficiency through streamlined approval and listing workflows.'
        ],
        architecture: {
            frontend: 'Next.js + TypeScript + MUI + Tailwind CSS + Redux Toolkit',
            backend: 'AWS Cognito Auth + GraphQL APIs',
            integrations: 'Multi-Entity RBAC (Agencies, Employers, Candidates)'
        },
        gradient: 'from-emerald-400/20 via-sky-500/10 to-transparent',
        accentBorder: 'border-emerald-400/40',
        isLive: true,
        liveLink: 'https://wozaif.com'
    },
    {
        id: 'jp-travel',
        title: 'JP-TRAVEL',
        subtitle: 'Mobile-First Japanese Travel & Discovery Platform',
        category: 'Full-Stack',
        featured: true,
        metric: 'Google Maps + JWT Auth',
        summary:
            'A mobile-first Japanese travel application engineered for seamless destination discovery, real-time map exploration, and secure booking workflows.',
        stack: ['Next.js', 'Redux Toolkit', 'TypeScript', 'Tailwind CSS', 'Shadcn', 'Nest.js', 'TypeORM', 'PostgreSQL', 'Google Maps API'],
        highlights: [
            'Architected a mobile-first Japanese travel experience using Next.js, TypeScript, Tailwind CSS, and Shadcn UI.',
            'Implemented comprehensive multi-criteria search, filtering, and sorting integrated directly with Google Maps API for location-based discovery.',
            'Built a secure JWT authentication and user management system with Nest.js, TypeORM, and PostgreSQL.',
            'Designed modular RESTful APIs and optimized component architecture for rapid mobile rendering and zero UI regressions.'
        ],
        architecture: {
            frontend: 'Next.js (App Router) + TypeScript + Tailwind CSS + Shadcn UI + Redux Toolkit',
            backend: 'Nest.js + TypeORM + PostgreSQL + JWT Auth',
            integrations: 'Google Maps JavaScript & Places API'
        },
        gradient: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
        accentBorder: 'border-emerald-500/40',
        isLive: false,
        liveLink: ''
    },
    {
        id: 'imagelense',
        title: 'ImageLense',
        subtitle: 'Image to Text extraction platform',
        category: 'UI/UX & Frontend',
        featured: true,
        metric: 'OCR',
        summary:
            'A modern image analysis platform enabling users to extract text from images with high accuracy.',
        stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        highlights: [
            'Developed a responsive landing page interface using Next.js, Tailwind CSS, and TypeScript.',
            'Implemented real-time image processing functionality with OCR integration for instant text extraction.',
            'Optimized frontend performance and accessibility for a wide range of devices and screen sizes.',
        ],
        architecture: {
            frontend: 'Next.js + TypeScript + Tailwind CSS',
            backend: 'N/A',
            integrations: 'OCR Library'
        },
        gradient: 'from-emerald-400/20 via-sky-500/10 to-transparent',
        accentBorder: 'border-emerald-400/40',
        isLive: true,
        liveLink: 'https://imagelense.vercel.app/'
    },
    {
        id: 'olla',
        title: 'Olla',
        subtitle: 'Real-Time Chatting Platform',
        category: 'UI/UX & Frontend',
        featured: true,
        metric: 'Real-Time Messaging',
        summary:
            'A modern real-time chatting platform enabling users to communicate seamlessly with a intuitive interface.',
        stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        highlights: [
            'Developed a responsive landing page interface using Next.js, Tailwind CSS, and TypeScript.',
            'Implemented real-time messaging functionality with WebSocket integration for instant communication.',
            'Optimized frontend performance and accessibility for a wide range of devices and screen sizes.',
            'Designed responsive login page.',
        ],
        architecture: {
            frontend: 'Next.js + TypeScript + Tailwind CSS',
            backend: 'N/A',
            integrations: 'N/A'
        },
        gradient: 'from-emerald-400/20 via-sky-500/10 to-transparent',
        accentBorder: 'border-emerald-400/40',
        isLive: true,
        liveLink: 'https://taghyeer-app-red.vercel.app/login'
    },
    {
        id: 'bytespace',
        title: 'Bytespace',
        subtitle: 'Online Education Platform',
        category: 'UI/UX & Frontend',
        featured: true,
        metric: 'Design System & Responsive UI',
        summary:
            'A modern online education platform enabling users to access courses and learning materials with an intuitive interface.',
        stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
        highlights: [
            'Developed a responsive landing page interface using Next.js, Tailwind CSS, and TypeScript.',
            'Optimized frontend performance and accessibility for a wide range of devices and screen sizes.',
            'Designed responsive login and registration pages.',
            'Designed modern responsive not-found page with a creative illustration.',
        ],
        architecture: {
            frontend: 'Next.js + TypeScript + Tailwind CSS',
            backend: 'N/A',
            integrations: 'N/A'
        },
        gradient: 'from-emerald-400/20 via-sky-500/10 to-transparent',
        accentBorder: 'border-emerald-400/40',
        isLive: true,
        liveLink: 'https://bytespace-lac-seven.vercel.app/'
    },
    {
        id: 'rizzpharma',
        title: 'RizzPharma',
        subtitle: 'Pharmaceutical Sales & Marketing Platform',
        category: 'UI/UX & Frontend',
        featured: true,
        metric: 'Design System & Responsive UI',
        summary:
            'A pharmaceutical sales and marketing platform designed to streamline product promotion, customer engagement, and sales tracking for pharmaceutical representatives.',
        stack: ['React.js', 'TypeScript', 'Tailwind CSS'],
        highlights: [
            'Developed a responsive landing page interface using React.js, Tailwind CSS, and TypeScript.',
            'Optimized frontend performance and accessibility for a wide range of devices and screen sizes.',
        ],
        architecture: {
            frontend: 'React.js + TypeScript + Tailwind CSS',
            backend: 'N/A',
            integrations: 'N/A'
        },
        gradient: 'from-emerald-400/20 via-sky-500/10 to-transparent',
        accentBorder: 'border-emerald-400/40',
        isLive: true,
        liveLink: 'https://redlime-commerce.vercel.app/'
    },
    {
        id: 'tictactoe',
        title: 'Tic Tac Toe',
        subtitle: 'Classic Game Implementation',
        category: 'UI/UX & Frontend',
        featured: true,
        metric: 'Design System & Responsive UI',
        summary:
            'A classic Tic Tac Toe game implemented with a simple UI and functional logic.',
        stack: ['React.js', 'JavaScript', 'Tailwind CSS'],
        highlights: [
            'Developed a responsive Tic Tac Toe game interface using React.js, Tailwind CSS, and JavaScript.',
            'Implemented game logic for player turns, win conditions, and draw scenarios.',
        ],
        architecture: {
            frontend: 'React.js + JavaScript + Tailwind CSS',
            backend: 'N/A',
            integrations: 'N/A'
        },
        gradient: 'from-emerald-400/20 via-sky-500/10 to-transparent',
        accentBorder: 'border-emerald-400/40',
        isLive: true,
        liveLink: 'https://tic-tac-toe-xi-amber.vercel.app/'
    },
    {
        id: 'tribel',
        title: 'Tribel',
        subtitle: 'Next-Gen Social Media & Community Platform',
        category: 'Performance & Migration',
        featured: false,
        metric: '40% Faster Page Loads',
        summary:
            'A high-traffic social media platform migrated from legacy client-side React to Server-Side Rendered Next.js for dramatic speed and SEO improvements.',
        stack: ['React.js', 'Next.js', 'Redux', 'JavaScript', 'CSS3', 'AWS'],
        highlights: [
            'Spearheaded the migration of the frontend from React.js to Next.js, improving page load speed by 40%.',
            'Implemented real-time social feed interactions and optimized React component rendering cycles.',
            'Enhanced mobile and desktop user experience through responsive design systems and SSR asset delivery.',
            'Collaborated closely with cross-functional teams to ship scalable features without downtime.'
        ],
        architecture: {
            frontend: 'Next.js (SSR) + React.js + Redux + CSS3',
            backend: 'AWS Cloud Services & GraphQL APIs',
            integrations: 'SSR Performance Optimization & Caching'
        },
        gradient: 'from-teal-500/20 via-emerald-500/10 to-transparent',
        accentBorder: 'border-teal-500/40',
        isLive: false,
        liveLink: 'https://tribel.com'
    }
];
