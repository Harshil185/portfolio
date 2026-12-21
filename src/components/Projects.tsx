import { Link } from 'react-router-dom';
import { CheckCircle2, Code2, ExternalLink } from 'lucide-react';
import { BackToHomeLink } from './BackToHomeLink';
import { projects } from '../data/portfolio';

interface ProjectsProps {
  showAll?: boolean;
}

export function Projects({ showAll = false }: ProjectsProps) {
  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-20 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {showAll ? 'All Projects' : 'Featured Projects'}
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Production-style backend services deployed live with interactive Swagger API docs.
          </p>
        </div>

        {!showAll && projects.length > 3 && (
          <Link
            to="/projects"
            className="text-sm font-semibold text-emerald-600 hover:underline active:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:text-emerald-400"
          >
            View All ({projects.length}) &rarr;
          </Link>
        )}
        {showAll && <BackToHomeLink />}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-emerald-500/50 active:border-emerald-500/50 dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none"
          >
            <div>
              {project.image && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group block overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-video w-full object-cover transition duration-300 group-hover:scale-105 group-active:scale-105 group-focus-visible:scale-105"
                  />
                </a>
              )}

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-slate-200 px-6 py-4 dark:border-slate-800">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400 active:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
              >
                <ExternalLink size={14} /> {project.liveLabel ?? 'Live Docs'}
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-800 transition hover:border-slate-500 active:border-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-slate-700 dark:text-slate-200 dark:hover:text-white dark:active:text-white"
              >
                <Code2 size={14} /> GitHub
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}