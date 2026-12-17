import { ExternalLink, Code2, CheckCircle2 } from 'lucide-react';
import { projects } from '../data/portfolio';

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <h2 className="text-3xl font-bold tracking-tight text-white">
        Featured Projects
      </h2>
      <p className="mt-2 text-slate-400">
        Production-style backend services deployed live with interactive Swagger API docs.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.title}
            className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/60 p-6 transition hover:border-emerald-500/50"
          >
            <div>
              <h3 className="text-xl font-bold text-white">{project.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {project.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-slate-300">
                    <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-300"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 border-t border-slate-800 pt-4">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-950 transition hover:bg-emerald-400"
              >
                <ExternalLink size={14} /> Live Docs
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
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