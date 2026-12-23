import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronDown, Clock3, Code2, ExternalLink } from 'lucide-react';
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

          <details className="group relative mt-3 w-fit">
            <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/8 px-3 py-1.5 text-xs font-medium text-amber-800 transition hover:border-amber-400/60 hover:bg-amber-400/12 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:text-amber-300">
              <Clock3 size={13} aria-hidden="true" />
              <span>Live demos may need a warm-up</span>
              <ChevronDown
                size={13}
                className="transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div
              role="note"
              className="absolute left-0 top-full z-20 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-lg border border-amber-400/30 bg-white px-3.5 py-3 text-xs leading-relaxed text-slate-700 shadow-lg dark:bg-slate-900 dark:text-slate-300"
            >
              <span className="font-semibold text-slate-900 dark:text-white">Hosted on Render.</span>{' '}
              The first request may take 30–50 seconds while the server starts.
            </div>
          </details>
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