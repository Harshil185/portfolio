import type { SkillGroup, SkillItem } from './skillTypes';
import { projects } from './portfolio';

function projectReferences(title: string): SkillItem['usedIn'] {
  const project = projects.find((item) => item.title === title);
  if (!project) {
    throw new Error(`Unknown skill project reference: ${title}`);
  }

  return [
    { label: `${title} repo`, href: project.githubUrl },
    {
      label: `${title} ${project.liveLabel ?? 'API docs'}`,
      href: project.liveUrl,
    },
  ];
}

const experienceReference: SkillItem['usedIn'][number] = {
  label: 'Professional experience',
  to: '/experience',
};

const portfolioReferences: SkillItem['usedIn'] = [
  { label: 'Portfolio repo', href: 'https://github.com/Harshil185/portfolio' },
  { label: 'Live portfolio', href: 'https://harshil-dholakiya.vercel.app/' },
];

export const skillGroups: SkillGroup[] = [
  {
    title: 'Backend & Frameworks',
    skills: [
      {
        name: 'TypeScript',
        category: 'Backend & Frameworks',
        tier: 'Core',
        proof: 'I build typed NestJS services and backend APIs with TypeScript.',
        usedIn: [experienceReference, ...projectReferences('VaultLedger')],
      },
      {
        name: 'JavaScript',
        category: 'Backend & Frameworks',
        tier: 'Core',
        proof: 'I use JavaScript across Node.js services and API projects.',
        usedIn: [experienceReference, ...projectReferences('LinkPulse')],
      },
      {
        name: 'Node.js',
        category: 'Backend & Frameworks',
        tier: 'Core',
        proof: 'I have built and maintained backend services with Node.js in each of my roles.',
        usedIn: [experienceReference, ...projectReferences('RateShield')],
      },
      {
        name: 'NestJS',
        category: 'Backend & Frameworks',
        tier: 'Core',
        proof: 'I maintain NestJS microservices and have built APIs and background-processing projects with it.',
        usedIn: [experienceReference, ...projectReferences('DocuPulse')],
      },
      {
        name: 'Express.js',
        category: 'Backend & Frameworks',
        tier: 'Core',
        proof: 'I built REST endpoints and interactive API documentation with Express.',
        usedIn: [experienceReference, ...projectReferences('LinkPulse')],
      },
      {
        name: 'Fastify',
        category: 'Backend & Frameworks',
        tier: 'Working Knowledge',
        proof: 'I use Fastify in API gateway and webhook projects.',
        usedIn: [...projectReferences('RateShield'), ...projectReferences('HookRelay')],
      },
      {
        name: 'GraphQL',
        category: 'Backend & Frameworks',
        tier: 'Core',
        proof: 'I maintained NestJS and GraphQL services for a survey platform.',
        usedIn: [experienceReference],
      },
      {
        name: 'RESTful APIs',
        category: 'Backend & Frameworks',
        tier: 'Core',
        proof: 'I have built and maintained REST APIs across production services and personal projects.',
        usedIn: [experienceReference, ...projectReferences('LinkPulse')],
      },
    ],
  },
  {
    title: 'Frontend & UI',
    skills: [
      {
        name: 'React',
        category: 'Frontend & UI',
        tier: 'Working Knowledge',
        proof: 'I built this portfolio with React components and interactive state.',
        usedIn: portfolioReferences,
      },
      {
        name: 'HTML5',
        category: 'Frontend & UI',
        tier: 'Working Knowledge',
        proof: 'I studied HTML fundamentals during my computer science coursework.',
        usedIn: portfolioReferences,
      },
      {
        name: 'CSS3',
        category: 'Frontend & UI',
        tier: 'Working Knowledge',
        proof: 'I studied CSS fundamentals and apply them to styling this portfolio.',
        usedIn: portfolioReferences,
      },
      {
        name: 'Tailwind CSS',
        category: 'Frontend & UI',
        tier: 'Working Knowledge',
        proof: 'I use Tailwind CSS utility classes to style this responsive portfolio.',
        usedIn: portfolioReferences,
      },
    ],
  },
  {
    title: 'Databases & Caching',
    skills: [
      {
        name: 'PostgreSQL',
        category: 'Databases & Caching',
        tier: 'Core',
        proof: 'I work with PostgreSQL-backed NestJS services and TypeORM migrations.',
        usedIn: [experienceReference, ...projectReferences('VaultLedger')],
      },
      {
        name: 'MongoDB',
        category: 'Databases & Caching',
        tier: 'Core',
        proof: 'I have maintained MongoDB services and built tenant-isolated search and API projects.',
        usedIn: [experienceReference, ...projectReferences('DocuPulse')],
      },
      {
        name: 'TypeORM',
        category: 'Databases & Caching',
        tier: 'Core',
        proof: 'I use TypeORM for production persistence and schema migrations.',
        usedIn: [experienceReference],
      },
      {
        name: 'Mongoose',
        category: 'Databases & Caching',
        tier: 'Core',
        proof: 'I used Mongoose while migrating backend modules and building a real-time chat app.',
        usedIn: [experienceReference, ...projectReferences('Nest Socket Chat')],
      },
      {
        name: 'Prisma',
        category: 'Databases & Caching',
        tier: 'Working Knowledge',
        proof: 'I use Prisma in API and payment-ledger project work.',
        usedIn: [...projectReferences('VaultLedger'), ...projectReferences('RateShield')],
      },
      {
        name: 'Redis',
        category: 'Databases & Caching',
        tier: 'Working Knowledge',
        proof: 'I have repaired Redis-backed workers and used Redis for project caching and queues.',
        usedIn: [experienceReference, ...projectReferences('DocuPulse')],
      },
      {
        name: 'Redis (Lua)',
        category: 'Databases & Caching',
        tier: 'Working Knowledge',
        proof: 'I implemented atomic sliding-window rate limiting with Redis Lua scripts.',
        usedIn: projectReferences('RateShield'),
      },
    ],
  },
  {
    title: 'Architecture & Security',
    skills: [
      {
        name: 'Passport',
        category: 'Architecture & Security',
        tier: 'Core',
        proof: 'I work with authentication strategies as part of securing Node.js APIs.',
        usedIn: [experienceReference],
      },
      {
        name: 'Microservices',
        category: 'Architecture & Security',
        tier: 'Core',
        proof: 'I maintain a cloud-native backend structured as eight NestJS microservices.',
        usedIn: [experienceReference],
      },
      {
        name: 'Multi-tenancy',
        category: 'Architecture & Security',
        tier: 'Core',
        proof: 'I maintain tenant-aware services and have built tenant-isolated search.',
        usedIn: [experienceReference, ...projectReferences('DocuPulse')],
      },
      {
        name: 'RBAC',
        category: 'Architecture & Security',
        tier: 'Core',
        proof: 'I have resolved role-based access control issues in backend services.',
        usedIn: [experienceReference],
      },
      {
        name: 'JWT',
        category: 'Architecture & Security',
        tier: 'Core',
        proof: 'I implemented JWT authentication and resolved token-related production issues.',
        usedIn: [experienceReference],
      },
      {
        name: 'OAuth',
        category: 'Architecture & Security',
        tier: 'Core',
        proof: 'I have resolved OAuth authentication issues in a production backend.',
        usedIn: [experienceReference],
      },
    ],
  },
  {
    title: 'Queues, DevOps & Testing',
    skills: [
      {
        name: 'BullMQ / Bull Queues',
        category: 'Queues, DevOps & Testing',
        tier: 'Working Knowledge',
        proof: 'I repaired queue workers and used BullMQ for prioritized background document processing.',
        usedIn: [experienceReference, ...projectReferences('DocuPulse')],
      },
      {
        name: 'Socket.io',
        category: 'Queues, DevOps & Testing',
        tier: 'Working Knowledge',
        proof: 'I built a room-based chat app with live messaging and presence features.',
        usedIn: projectReferences('Nest Socket Chat'),
      },
      {
        name: 'AWS S3',
        category: 'Queues, DevOps & Testing',
        tier: 'Working Knowledge',
        proof: 'I repaired workers responsible for AWS S3 uploads.',
        usedIn: [experienceReference],
      },
      {
        name: 'n8n',
        category: 'Queues, DevOps & Testing',
        tier: 'Working Knowledge',
        proof: 'I repaired workflow integrations connecting backend workers with n8n.',
        usedIn: [experienceReference],
      },
      {
        name: 'Docker',
        category: 'Queues, DevOps & Testing',
        tier: 'Working Knowledge',
        proof: 'I containerized backend projects for deployment.',
        usedIn: projectReferences('VaultLedger'),
      },
      {
        name: 'GitHub Actions',
        category: 'Queues, DevOps & Testing',
        tier: 'Working Knowledge',
        proof: 'I set up CI workflows for project integration tests.',
        usedIn: projectReferences('FlagForge'),
      },
      {
        name: 'Prometheus',
        category: 'Queues, DevOps & Testing',
        tier: 'Working Knowledge',
        proof: 'I added Prometheus metrics to a payment-ledger project.',
        usedIn: projectReferences('VaultLedger'),
      },
      {
        name: 'k6',
        category: 'Queues, DevOps & Testing',
        tier: 'Working Knowledge',
        proof: 'I load tested API projects with k6.',
        usedIn: [...projectReferences('VaultLedger'), ...projectReferences('RateShield')],
      },
      {
        name: 'Git',
        category: 'Queues, DevOps & Testing',
        tier: 'Core',
        proof: 'I use Git to manage changes across professional backend work and personal projects.',
        usedIn: [experienceReference, ...projectReferences('VaultLedger')],
      },
      {
        name: 'Postman',
        category: 'Queues, DevOps & Testing',
        tier: 'Core',
        proof: 'I use Postman to exercise and verify backend API behavior.',
        usedIn: [experienceReference, ...projectReferences('LinkPulse')],
      },
      {
        name: 'Jest',
        category: 'Queues, DevOps & Testing',
        tier: 'Core',
        proof: 'I write focused automated tests for backend behavior and API integrations.',
        usedIn: [experienceReference, ...projectReferences('FlagForge')],
      },
      {
        name: 'Swagger/OpenAPI',
        category: 'Queues, DevOps & Testing',
        tier: 'Core',
        proof: 'I have documented backend endpoints with Swagger and maintained interactive API docs.',
        usedIn: [experienceReference, ...projectReferences('LinkPulse')],
      },
    ],
  },
];
