import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:px-6 dark:text-slate-400">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind CSS.
        </p>
        <a
          href="#"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 transition hover:text-emerald-600 active:text-emerald-600 focus-visible:text-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:text-slate-300 dark:hover:text-emerald-400 dark:active:text-emerald-400 dark:focus-visible:text-emerald-400"
        >
          Back to top <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}