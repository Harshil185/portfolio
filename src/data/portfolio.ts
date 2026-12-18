export const profile = {
  name: 'Harshil Dholakiya',
  role: 'Backend Developer (Node.js · NestJS · TypeScript)',
  location: 'Navsari, Gujarat, India',
  phone: '+91 6351815278',
  photo: '/profile.jpeg',
  tagline:
    'I build scalable APIs, event-driven microservices, and resilient backend systems with Node.js, TypeScript, PostgreSQL, MongoDB, and Redis.',
  email: 'harshil0518@gmail.com',
  github: 'https://github.com/Harshil185',
  linkedin: 'https://www.linkedin.com/in/harshildholakiya',
  resumeUrl: '/resume.pdf', // Put your resume.pdf inside the public/ folder
};

export const skillGroups = [
  {
    title: 'Backend & Frameworks',
    skills: ['Node.js', 'TypeScript', 'NestJS', 'Express.js', 'Fastify', 'REST & GraphQL'],
  },
  {
    title: 'Databases & Caching',
    skills: ['PostgreSQL', 'MongoDB', 'Redis', 'Prisma', 'TypeORM'],
  },
  {
    title: 'Queues & Real-Time',
    skills: ['BullMQ', 'Socket.io', 'Webhooks', 'Microservices'],
  },
  {
    title: 'DevOps & Testing',
    skills: ['Docker', 'GitHub Actions', 'AWS S3', 'Jest', 'k6', 'Prometheus', 'Swagger'],
  },
];

export const projects = [
  {
    title: 'LinkPulse',
    summary: 'URL shortener and click analytics API with Zod validation and Swagger docs.',
    highlights: ['TypeScript (NodeNext)', 'Click tracking & analytics', 'MongoDB Atlas + Swagger UI'],
    tech: ['Node.js', 'Express', 'TypeScript', 'MongoDB', 'Zod'],
    githubUrl: 'https://github.com/Harshil185/linkpulse-be',
    liveUrl: 'https://linkpulse-be.onrender.com/docs',
    image: 'https://raw.githubusercontent.com/Harshil185/linkpulse-be/main/public/banner.png',
  },
  {
    title: 'HookRelay',
    summary: 'Webhook delivery engine with HMAC-SHA256 verification and automatic retries.',
    highlights: ['5-min replay protection', 'Automated retry + Dead-Letter Queue', 'Unit tested with node:test'],
    tech: ['Node.js', 'TypeScript', 'HMAC-SHA256', 'Swagger'],
    githubUrl: 'https://github.com/Harshil185/hookrelay-be',
    liveUrl: 'https://hookrelay-be.onrender.com/docs',
    image: 'https://raw.githubusercontent.com/Harshil185/hookrelay-be/main/public/banner.png',
  },
  {
    title: 'FlagForge',
    summary: 'Feature flag management and rule evaluation backend service.',
    highlights: ['Feature-branch CI workflow', 'Environment-based flag evaluation', 'Live Swagger API'],
    tech: ['Node.js', 'TypeScript', 'REST API', 'Swagger'],
    githubUrl: 'https://github.com/Harshil185',
    liveUrl: 'https://flagforge-be.onrender.com/docs',
    image: 'https://raw.githubusercontent.com/Harshil185/flagforge-be/main/public/banner.png',
  },
  {
    title: 'RateShield',
    summary: 'API rate-limiting and traffic protection service built for high throughput.',
    highlights: ['Configurable rate-limit policies', 'Production-ready middleware', 'Deployed on Render'],
    tech: ['Node.js', 'TypeScript', 'Redis', 'REST API'],
    githubUrl: 'https://github.com/Harshil185',
    liveUrl: 'https://rateshield-be.onrender.com/docs',
    image: 'https://raw.githubusercontent.com/Harshil185/rateshield-be/main/public/banner.png',
  },
  {
    title: 'DocuPulse',
    summary: 'Document processing and management backend service with interactive API docs.',
    highlights: ['Clean modular architecture', 'Interactive Swagger UI', 'Deployed live on Render'],
    tech: ['Node.js', 'TypeScript', 'Swagger'],
    githubUrl: 'https://github.com/Harshil185',
    liveUrl: 'https://docupulse-be.onrender.com/docs',
    image: 'https://raw.githubusercontent.com/Harshil185/docupulse-be/main/public/banner.png',
  },
];

export const experiences = [
  {
    role: 'Node.js Developer',
    company: 'Next Era System, Surat',
    period: 'Jan 2026 – Oct 2026',
    points: [
      'Built and scaled LedgerX, a multi-tenant ERP/SaaS platform across 8 microservices.',
      'Designed reliable APIs, background jobs, and database schemas for production workloads.',
    ],
  },
  {
    role: 'Junior Node.js Developer',
    company: 'Inventam Tech Solution Pvt. Ltd., Surat',
    period: 'May 2025 – Dec 2025',
    points: [
      'Developed REST APIs and backend services using Node.js, TypeScript, and SQL/NoSQL databases.',
      'Improved API reliability with structured validation, logging, and automated testing.',
    ],
  },
  {
    role: 'Backend Developer Intern',
    company: 'Inventam Tech Solution Pvt. Ltd., Surat',
    period: 'Nov 2024 – Apr 2025',
    points: [
      'Built backend endpoints, database integrations, and API documentation alongside senior engineers.',
    ],
  },
];