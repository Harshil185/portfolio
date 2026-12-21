import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export function BackToHomeLink() {
  return (
    <Link
      to="/"
      className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-emerald-500 hover:text-emerald-700 active:border-emerald-500 active:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-slate-700 dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-300 dark:active:border-emerald-400 dark:active:text-emerald-300"
    >
      <ArrowLeft size={16} aria-hidden="true" />
      Back to Home
    </Link>
  );
}
