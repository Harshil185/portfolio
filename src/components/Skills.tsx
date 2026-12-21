import { BackToHomeLink } from './BackToHomeLink';
import { skillGroups } from '../data/portfolio';

interface SkillsProps {
  showBackLink?: boolean;
}

export function Skills({ showBackLink = false }: SkillsProps) {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-20 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Skills &amp; Tech Stack
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Core technologies I use to build, test, and scale backend systems.
          </p>
        </div>
        {showBackLink && <BackToHomeLink />}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-emerald-500/40 active:border-emerald-500/40 dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none"
          >
            <h3 className="text-base font-semibold text-emerald-600 dark:text-emerald-400">
              {group.title}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}