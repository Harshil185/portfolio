import { ArrowUp } from 'lucide-react';
import { profile } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-400 sm:flex-row sm:px-6">
        <p>
          &copy; {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind CSS.
        </p>
        <a
          href="#"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-emerald-400"
        >
          Back to top <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}