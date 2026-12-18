import { Briefcase, GraduationCap } from 'lucide-react';
import { experiences } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-20 sm:px-6">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
        Experience &amp; Education
      </h2>
      <p className="mt-2 text-slate-600 dark:text-slate-400">
        Work history building production Node.js microservices and APIs.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-3">
        {/* Work Timeline */}
        <div className="space-y-6 lg:col-span-2">
          {experiences.map((exp) => (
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
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-700 dark:text-slate-300">
                {exp.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Education Card */}
        <div className="h-fit rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none">
          <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900 dark:text-white">
            <GraduationCap size={20} className="text-emerald-500 dark:text-emerald-400" />
            Education
          </h3>
          <div className="mt-5 space-y-5">
            <div>
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                M.Sc. in Web &amp; Mobile Technology
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Postgraduate Degree</p>
            </div>
            <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                Bachelor of Computer Applications (BCA)
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">Undergraduate Degree</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}