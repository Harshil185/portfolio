export interface ProjectItem {
  title: string;
  summary: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  liveUrl: string;
  liveLabel?: string;
  image?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  employmentType: string;
  workMode: string;
  period: string;
  points: string[];
  skills: string[];
}

export interface EducationItem {
  degree: string;
  level: string;
  institute: string;
  period: string;
  cgpa: string;
}

export const profile = {
  name: 'Harshil Dholakiya',
  role: 'Backend Developer (Node.js · NestJS · JavaScript · TypeScript)',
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

// First 3 pinned repos appear on the Home page; all projects appear on /projects.
export const projects: ProjectItem[] = [
  {
    title: 'VaultLedger',
    summary:
      'ACID double-entry payment ledger with deadlock-free locking, two-layer idempotency, and SKIP LOCKED outbox webhooks.',
    highlights: [
      'Zero-drift trial balance with SELECT FOR UPDATE locking',
      'Transactional outbox webhook worker + Prometheus metrics',
      'Load tested with k6 & containerized with Docker',
    ],
    tech: ['NestJS', 'PostgreSQL', 'Prisma', 'Redis', 'Prometheus', 'k6'],
    githubUrl: 'https://github.com/Harshil185/vaultledger-be',
    liveUrl: 'https://vaultledger-be.onrender.com/docs',
    image: 'https://raw.githubusercontent.com/Harshil185/vaultledger-be/main/public/banner.png',
  },
  {
    title: 'RateShield',
    summary:
      'Distributed API gateway and usage metering engine with atomic Redis Lua rate limiting and read-through auth caching.',
    highlights: [
      'Atomic sliding-window rate limiting via Redis Lua',
      'SHA-256 read-through API key caching & async telemetry',
      'Load tested with k6, Dockerized & live on Render',
    ],
    tech: ['Node.js', 'Fastify', 'TypeScript', 'Redis (Lua)', 'PostgreSQL', 'Prisma'],
    githubUrl: 'https://github.com/Harshil185/rateshield-be',
    liveUrl: 'https://rateshield-be.onrender.com/docs',
    image: 'https://raw.githubusercontent.com/Harshil185/rateshield-be/main/public/banner.png',
  },
  {
    title: 'HookRelay',
    summary:
      'Reliable webhook ingestion proxy with raw-body HMAC-SHA256 verification, replay protection, and automated retries.',
    highlights: [
      '5-minute replay-attack window & idempotent ingestion',
      'Exponential backoff retries + Dead-Letter Queue replay',
      'Unit tested with node:test & live Swagger API',
    ],
    tech: ['Node.js', 'Fastify', 'TypeScript', 'MongoDB', 'HMAC-SHA256', 'Docker'],
    githubUrl: 'https://github.com/Harshil185/hookrelay-be',
    liveUrl: 'https://hookrelay-be.onrender.com/docs',
    image: 'https://raw.githubusercontent.com/Harshil185/hookrelay-be/main/public/banner.png',
  },
  {
    title: 'FlagForge',
    summary:
      'Multi-environment feature flag and canary rollout engine with deterministic bucketing and transactional audit logs.',
    highlights: [
      'SHA-256 hashed API keys & targeting rule evaluation',
      'Deterministic percentage rollouts across environments',
      'Supertest integration suite & GitHub Actions CI',
    ],
    tech: ['NestJS', 'TypeScript', 'PostgreSQL', 'Prisma', 'Docker', 'Swagger'],
    githubUrl: 'https://github.com/Harshil185/flagforge-be',
    liveUrl: 'https://flagforge-be.onrender.com/docs',
    image: 'https://raw.githubusercontent.com/Harshil185/flagforge-be/main/public/banner.png',
  },
  {
    title: 'DocuPulse',
    summary:
      'Async document ingestion and tenant-isolated full-text search engine with BullMQ queues and SSE progress streaming.',
    highlights: [
      'Prioritized background chunking with BullMQ & Redis',
      'Real-time processing updates via Server-Sent Events',
      'Tenant-isolated MongoDB Atlas full-text search',
    ],
    tech: ['NestJS', 'TypeScript', 'MongoDB', 'BullMQ', 'Redis', 'SSE'],
    githubUrl: 'https://github.com/Harshil185/docupulse-be',
    liveUrl: 'https://docupulse-be.onrender.com/docs',
    image: 'https://raw.githubusercontent.com/Harshil185/docupulse-be/main/public/banner.png',
  },
  {
    title: 'LinkPulse',
    summary:
      'URL shortener and click analytics API built with Express, strict Zod validation, and interactive Swagger docs.',
    highlights: [
      'TypeScript (NodeNext) modular REST architecture',
      'Click tracking, referrer & device analytics endpoints',
      'MongoDB Atlas persistence + Swagger UI',
    ],
    tech: ['Node.js', 'Express', 'TypeScript', 'MongoDB', 'Zod', 'Swagger'],
    githubUrl: 'https://github.com/Harshil185/linkpulse-be',
    liveUrl: 'https://linkpulse-be.onrender.com/docs',
    image: 'https://raw.githubusercontent.com/Harshil185/linkpulse-be/main/public/banner.png',
  },
  {
    title: 'Nest Socket Chat',
    summary:
      'Real-time room-based chat application built with NestJS, Socket.IO, and MongoDB Atlas served as a single Render app.',
    highlights: [
      'Live room messaging with typing indicators & presence',
      'Persistent message history & timestamps in MongoDB',
      'Single-service static UI via NestJS ServeStaticModule',
    ],
    tech: ['NestJS', 'Socket.IO', 'TypeScript', 'MongoDB', 'Mongoose'],
    githubUrl: 'https://github.com/Harshil185/nest-socket-demo',
    liveUrl: 'https://nest-socket-demo.onrender.com/',
    liveLabel: 'Live App',
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: 'Node.js Developer',
    company: 'Next Era System, Surat',
    employmentType: 'Full-time',
    workMode: 'Hybrid',
    period: 'Jan 2026 – Oct 2026',
    points: [
      'Maintained and scaled LedgerX, a cloud-native multi-tenant ERP platform structured across 8 NestJS microservices using TypeScript, PostgreSQL, and TypeORM.',
      'Cut slow API latency by 67% (3m to 1m) and 99% (74s to 500ms) across critical reporting endpoints, while resolving 50+ production bugs and 25+ ClickUp tasks.',
      'Authored 120+ zero-downtime TypeORM migrations, 15+ seeders, 60+ module views, and 7 GST Accounting & Inventory views.',
      'Built a cross-service approval workflow engine coordinating multi-step approvals across Accounting, HRMS, and CRM services.',
      'Built an Excel bulk-import microservice using dynamic API schema discovery to validate and ingest structured spreadsheets.',
      'Built a raw-SQL System Metric Library with destructive-statement safeguards alongside multi-UOM, dynamic stock-impact, and nested serial/container inventory logic.',
    ],
    skills: ['Node.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'TypeORM', 'Microservices', 'Multi-tenancy', 'RBAC'],
  },
  {
    role: 'Junior Node.js Developer',
    company: 'Inventam Tech Solution Pvt. Ltd., Surat',
    employmentType: 'Full-time',
    workMode: 'Hybrid',
    period: 'May 2025 – Dec 2025',
    points: [
      'Maintained and optimized core backend services for SurveyTool using NestJS, GraphQL, and MongoDB, improving submission pipelines and background report aggregations.',
      'Repaired Redis and Bull queue workers powering notifications, webhooks, AWS S3 uploads, and n8n workflow integrations.',
      'Resolved JWT/OAuth, RBAC, and TypeORM bugs, and strengthened DTO validation and scoped queries to prevent cross-tenant data leakage.',
    ],
    skills: ['NestJS', 'GraphQL', 'MongoDB', 'PostgreSQL', 'Redis', 'Bull Queues', 'JWT / OAuth', 'AWS S3', 'n8n'],
  },
  {
    role: 'Backend Developer Intern',
    company: 'Inventam Tech Solution Pvt. Ltd., Surat',
    employmentType: 'Internship',
    workMode: 'On-site',
    period: 'Nov 2024 – Apr 2025',
    points: [
      'Migrated 85+ tables and modules for an accounting SaaS backend from MongoDB (Mongoose) to PostgreSQL (TypeORM) while keeping existing REST APIs working without disruption.',
      'Built CRUD endpoints, JWT authentication, and Swagger documentation for an e-commerce module (Node.js, Express, MongoDB), and resolved 40+ Trello bugs on an in-house NestJS workforce platform.',
    ],
    skills: ['Node.js', 'Express.js', 'NestJS', 'PostgreSQL', 'TypeORM', 'MongoDB', 'Mongoose', 'REST APIs', 'Swagger'],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'M.Sc. in Web & Mobile Technology (Computer Science)',
    level: 'Postgraduate Degree',
    institute: 'Shree Ramkrishna Institute of Computer Education & Applied Sciences, Surat',
    period: 'Jun 2023 – Apr 2025',
    cgpa: '8.83',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    level: 'Undergraduate Degree',
    institute: 'S.S. Agrawal College, Navsari',
    period: 'Aug 2020 – Apr 2023',
    cgpa: '7.30',
  },
];