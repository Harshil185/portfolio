import { Link } from 'react-router-dom';
import { Briefcase, GraduationCap } from 'lucide-react';
import { BackToHomeLink } from './BackToHomeLink';
import { education, experiences } from '../data/portfolio';

interface ExperienceProps {
  showAll?: boolean;
}

export function Experience({ showAll = false }: ExperienceProps) {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-20 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Experience &amp; Education
          </h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Work history building production Node.js microservices, multi-tenant ERP backends, and APIs.
          </p>
        </div>

        {!showAll && (
          <Link
            to="/experience"
            className="text-sm font-semibold text-emerald-600 hover:underline active:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:text-emerald-400"
          >
            See Full Experience &rarr;
          </Link>
        )}
        {showAll && <BackToHomeLink />}
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">
        {/* Work Timeline */}
        <div className="space-y-6 lg:col-span-2">
          {experiences.map((exp) => {
            const visiblePoints = showAll ? exp.points : exp.points.slice(0, 2);
            const hiddenCount = exp.points.length - visiblePoints.length;

            return (
              <div
                key={`${exp.company}-${exp.role}`}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
                    <Briefcase size={18} className="text-emerald-500 dark:text-emerald-400" />
                    {exp.role}
                  </h3>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-slate-800 dark:text-emerald-300">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-400">
                  {exp.company}
                  {showAll && (
                    <span className="text-slate-500 dark:text-slate-500">
                      {' '}
                      &middot; {exp.employmentType} &middot; {exp.workMode}
                    </span>
                  )}
                </p>

                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {visiblePoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                {!showAll && hiddenCount > 0 && (
                  <div className="mt-4">
                    <Link
                      to="/experience"
                      className="inline-flex items-center text-xs font-semibold text-emerald-600 hover:underline active:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:text-emerald-400"
                    >
                      See more (+{hiddenCount} more) &rarr;
                    </Link>
                  </div>
                )}

                {showAll && exp.skills.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Education Card */}
        <div className="h-fit rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none">
          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <GraduationCap size={20} className="text-emerald-500 dark:text-emerald-400" />
            Education
          </h3>
          <div className="mt-5 space-y-5">
            {education.map((edu, index) => (
              <div
                key={edu.degree}
                className={index > 0 ? 'border-t border-slate-200 pt-4 dark:border-slate-800' : ''}
              >
                <p className="font-semibold text-slate-900 dark:text-slate-100">{edu.degree}</p>
                {showAll ? (
                  <>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{edu.institute}</p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{edu.period}</p>
                  </>
                ) : (
                  <p className="text-sm text-slate-600 dark:text-slate-400">{edu.level}</p>
                )}
                <p className="mt-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  CGPA: {edu.cgpa}
                </p>
              </div>
            ))}
          </div>

          {!showAll && (
            <div className="mt-5 border-t border-slate-200 pt-4 dark:border-slate-800">
              <Link
                to="/experience"
                className="text-xs font-semibold text-emerald-600 hover:underline active:underline focus-visible:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:text-emerald-400"
              >
                View full academic details &rarr;
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}