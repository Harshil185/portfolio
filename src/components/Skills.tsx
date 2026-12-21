import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  Layers3,
  LayoutGrid,
  Monitor,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { BackToHomeLink } from './BackToHomeLink';
import { skillGroups } from '../data/skills';
import type { SkillItem, SkillTier } from '../data/skillTypes';

interface SkillsProps {
  showBackLink?: boolean;
}

type ViewMode = 'grid' | 'flow';
type TierFilter = 'All' | SkillTier;
type StageId = 'client-auth' | 'api-services' | 'data-queues' | 'deploy-observability';

const allSkills = skillGroups.flatMap((group) => group.skills);

const categoryIcons = {
  'Backend & Frameworks': Code2,
  'Frontend & UI': Monitor,
  'Databases & Caching': Database,
  'Architecture & Security': ShieldCheck,
  'Queues, DevOps & Testing': Workflow,
};

const stages: {
  id: StageId;
  title: string;
  description: string;
  icon: typeof Code2;
  skills: string[];
}[] = [
  {
    id: 'client-auth',
    title: 'Client & Auth',
    description: 'Client UI, identity, and access',
    icon: Monitor,
    skills: ['React', 'HTML5', 'CSS3', 'Tailwind CSS', 'Passport', 'RBAC', 'JWT', 'OAuth'],
  },
  {
    id: 'api-services',
    title: 'API & Services',
    description: 'Frameworks and service design',
    icon: Layers3,
    skills: [
      'TypeScript',
      'JavaScript',
      'Node.js',
      'NestJS',
      'Express.js',
      'Fastify',
      'GraphQL',
      'RESTful APIs',
      'Microservices',
      'Multi-tenancy',
    ],
  },
  {
    id: 'data-queues',
    title: 'Data & Async Queues',
    description: 'Persistence and background work',
    icon: Database,
    skills: [
      'PostgreSQL',
      'MongoDB',
      'TypeORM',
      'Mongoose',
      'Prisma',
      'Redis',
      'Redis (Lua)',
      'BullMQ / Bull Queues',
      'Socket.io',
      'n8n',
    ],
  },
  {
    id: 'deploy-observability',
    title: 'Deploy & Observability',
    description: 'Delivery, testing, and operations',
    icon: Cloud,
    skills: [
      'AWS S3',
      'Docker',
      'GitHub Actions',
      'Prometheus',
      'k6',
      'Git',
      'Postman',
      'Jest',
      'Swagger/OpenAPI',
    ],
  },
];

export function Skills({ showBackLink = false }: SkillsProps) {
  const [tierFilter, setTierFilter] = useState<TierFilter>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [activeStage, setActiveStage] = useState<StageId>('api-services');
  const [selectedSkillName, setSelectedSkillName] = useState('NestJS');

  const visibleSkills = useMemo(() => {
    const stage = stages.find((item) => item.id === activeStage);
    return allSkills.filter(
      (skill) =>
        (tierFilter === 'All' || skill.tier === tierFilter) &&
        (viewMode === 'grid' || stage?.skills.includes(skill.name)),
    );
  }, [activeStage, tierFilter, viewMode]);

  const selectedSkill =
    visibleSkills.find((skill) => skill.name === selectedSkillName) ?? visibleSkills[0];
  const activeStageData = stages.find((stage) => stage.id === activeStage);
  const tierCounts: Record<TierFilter, number> = {
    All: allSkills.length,
    Core: allSkills.filter((skill) => skill.tier === 'Core').length,
    'Working Knowledge': allSkills.filter((skill) => skill.tier === 'Working Knowledge').length,
  };
  const filters: { value: TierFilter; label: string }[] = [
    { value: 'All', label: 'All' },
    { value: 'Core', label: 'Core Production' },
    { value: 'Working Knowledge', label: 'Working Knowledge' },
  ];

  function chooseTier(filter: TierFilter) {
    setTierFilter(filter);
    const currentStage = stages.find((stage) => stage.id === activeStage);
    const hasSkillsInCurrentStage = allSkills.some(
      (skill) =>
        (filter === 'All' || skill.tier === filter) &&
        currentStage?.skills.includes(skill.name),
    );
    const nextStage =
      viewMode === 'flow' && !hasSkillsInCurrentStage
        ? stages.find((stage) =>
            allSkills.some(
              (skill) =>
                (filter === 'All' || skill.tier === filter) && stage.skills.includes(skill.name),
            ),
          )
        : currentStage;
    if (nextStage) {
      setActiveStage(nextStage.id);
    }

    const nextSkills = allSkills.filter(
      (skill) =>
        (filter === 'All' || skill.tier === filter) &&
        (viewMode === 'grid' || nextStage?.skills.includes(skill.name)),
    );
    setSelectedSkillName(nextSkills[0]?.name ?? '');
  }

  function chooseStage(stageId: StageId) {
    setActiveStage(stageId);
    const stage = stages.find((item) => item.id === stageId);
    const nextSkills = allSkills.filter(
      (skill) =>
        (tierFilter === 'All' || skill.tier === tierFilter) && stage?.skills.includes(skill.name),
    );
    if (!nextSkills.some((skill) => skill.name === selectedSkillName)) {
      setSelectedSkillName(nextSkills[0]?.name ?? '');
    }
  }

  function renderSkillButton(skill: SkillItem) {
    const selected = selectedSkill?.name === skill.name;
    return (
      <button
        key={skill.name}
        type="button"
        aria-pressed={selected}
        onClick={() => setSelectedSkillName(skill.name)}
        className={`inline-flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900 ${
          selected
            ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-800 shadow-[0_0_16px_rgba(16,185,129,0.16)] dark:text-emerald-300'
            : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-500/50 hover:bg-emerald-500/5 hover:text-emerald-800 hover:shadow-[0_0_16px_rgba(16,185,129,0.12)] dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:text-emerald-300'
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
            skill.tier === 'Core' ? 'bg-emerald-500' : 'bg-sky-500 dark:bg-sky-400'
          }`}
        />
        {skill.name}
      </button>
    );
  }

  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-20 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Skills &amp; Tech Stack
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Explore the tools I use to build, test, and operate backend systems.
          </p>
        </div>
        {showBackLink && <BackToHomeLink />}
      </div>

      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          aria-label="Filter skills by experience tier"
          className="flex flex-wrap gap-2"
          role="group"
        >
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              aria-pressed={tierFilter === filter.value}
              onClick={() => chooseTier(filter.value)}
              className={`rounded-full border px-3.5 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-slate-950 ${
                tierFilter === filter.value
                  ? 'border-emerald-500 bg-emerald-500 text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-500/50 hover:text-emerald-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-emerald-300'
              }`}
            >
              {filter.label}
              <span className="ml-1.5 text-xs opacity-80">{tierCounts[filter.value]}</span>
            </button>
          ))}
        </div>

        <div
          aria-label="Skill explorer view"
          className="inline-flex w-fit rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900"
          role="group"
        >
          {[
            { mode: 'grid' as const, label: 'Grid View', icon: LayoutGrid },
            { mode: 'flow' as const, label: 'Stack Flow', icon: Workflow },
          ].map(({ mode, label, icon: Icon }) => (
            <button
              key={mode}
              type="button"
              aria-pressed={viewMode === mode}
              onClick={() => setViewMode(mode)}
              className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                viewMode === mode
                  ? 'bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white'
                  : 'text-slate-600 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-300'
              }`}
            >
              <Icon aria-hidden="true" className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => {
            const groupSkills = group.skills.filter(
              (skill) => tierFilter === 'All' || skill.tier === tierFilter,
            );
            const CategoryIcon = categoryIcons[group.title];
            return (
              <article
                key={group.title}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-none sm:p-5"
              >
                <div className="flex min-h-11 items-center gap-2.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                    <CategoryIcon aria-hidden="true" className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold leading-snug text-slate-900 dark:text-white">
                      {group.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {groupSkills.length} skills
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {groupSkills.map(renderSkillButton)}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stages.map((stage, index) => {
              const StageIcon = stage.icon;
              const stageCount = allSkills.filter(
                (skill) =>
                  stage.skills.includes(skill.name) &&
                  (tierFilter === 'All' || skill.tier === tierFilter),
              ).length;
              const active = activeStage === stage.id;
              return (
                <div key={stage.id} className="relative">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => chooseStage(stage.id)}
                    className={`flex h-full w-full items-start gap-3 rounded-2xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                      active
                        ? 'border-emerald-500/60 bg-emerald-500/10 shadow-[0_0_18px_rgba(16,185,129,0.12)]'
                        : 'border-slate-200 bg-white hover:border-emerald-500/40 dark:border-slate-800 dark:bg-slate-900/70'
                    }`}
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-emerald-700 dark:bg-slate-800 dark:text-emerald-400">
                      <StageIcon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          0{index + 1}
                        </span>
                        {stage.title}
                      </span>
                      <span className="mt-1 block text-xs text-slate-600 dark:text-slate-400">
                        {stage.description}
                      </span>
                      <span className="mt-2 block text-xs font-medium text-slate-500 dark:text-slate-400">
                        {stageCount} {stageCount === 1 ? 'skill' : 'skills'}
                      </span>
                    </span>
                  </button>
                  {index < stages.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 text-slate-400 lg:block"
                    />
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/70 sm:p-5">
            <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
              {activeStageData?.title} skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {visibleSkills.map(renderSkillButton)}
            </div>
          </div>
        </div>
      )}

      {selectedSkill && (
        <article
          aria-live="polite"
          className="mt-5 rounded-2xl border border-emerald-500/25 bg-white p-4 shadow-sm transition-all duration-300 dark:bg-slate-900/80 dark:shadow-[0_12px_40px_-28px_rgba(16,185,129,0.6)] sm:p-5"
        >
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="mr-1 text-lg font-semibold text-slate-900 dark:text-white">
              {selectedSkill.name}
            </h3>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {selectedSkill.category}
            </span>
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                selectedSkill.tier === 'Core'
                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'bg-sky-500/10 text-sky-700 dark:text-sky-300'
              }`}
            >
              {selectedSkill.tier === 'Core' ? 'Core Production' : 'Working Knowledge'}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {selectedSkill.proof}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              Used in
            </span>
            {selectedSkill.usedIn.map((reference) =>
              reference.to ? (
                <Link
                  key={`${reference.label}-${reference.to}`}
                  to={reference.to}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-emerald-500/50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:text-slate-300 dark:hover:text-emerald-300"
                >
                  {reference.label}
                  <ArrowRight aria-hidden="true" className="h-3 w-3" />
                </Link>
              ) : (
                <a
                  key={`${reference.label}-${reference.href}`}
                  href={reference.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-emerald-500/50 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 dark:border-slate-700 dark:text-slate-300 dark:hover:text-emerald-300"
                >
                  {reference.label}
                  <ExternalLink aria-hidden="true" className="h-3 w-3" />
                </a>
              ),
            )}
          </div>
        </article>
      )}
    </section>
  );
}
