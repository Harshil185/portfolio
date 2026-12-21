import { useEffect, useState } from 'react';
import { ArrowDown, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '../data/portfolio';
import { Link } from 'react-router-dom';

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.9 10.9 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function Hero() {
  const [isPhotoOpen, setIsPhotoOpen] = useState(false);

  useEffect(() => {
    if (!isPhotoOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsPhotoOpen(false);
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isPhotoOpen]);

  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-12 md:py-24">
      <div className="order-2 md:order-1 md:col-span-8">
        <p className="mb-3 text-sm font-semibold tracking-wider text-emerald-500 uppercase dark:text-emerald-400">
          Available for Backend Roles &amp; Freelance
        </p>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
          Hi, I&apos;m {profile.name}
        </h1>
        <h2 className="mt-3 text-xl font-medium text-slate-700 sm:text-2xl dark:text-slate-300">
          {profile.role}
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
          {profile.tagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 dark:text-slate-300">
          <a
            href={`tel:${profile.phone}`}
            className="inline-flex items-center gap-2 transition hover:text-emerald-500 active:text-emerald-500 focus-visible:text-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
          >
            <Phone size={15} className="text-emerald-500" /> {profile.phone}
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 transition hover:text-emerald-500 active:text-emerald-500 focus-visible:text-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
          >
            <Mail size={15} className="text-emerald-500" /> {profile.email}
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin size={15} className="text-emerald-500" /> {profile.location}
          </span>
        </div>

        <div className="mt-6 flex items-center gap-5 text-slate-500 dark:text-slate-400">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-sm transition hover:text-slate-900 active:text-slate-900 focus-visible:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:hover:text-white dark:active:text-white dark:focus-visible:text-white"
            aria-label="GitHub"
          >
            <GithubIcon />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-sm transition hover:text-slate-900 active:text-slate-900 focus-visible:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:hover:text-white dark:active:text-white dark:focus-visible:text-white"
            aria-label="LinkedIn"
          >
            <LinkedinIcon />
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 active:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
          >
            View My Projects <ArrowDown size={16} />
          </Link>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-500 hover:text-emerald-500 active:border-emerald-500 active:text-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-slate-700 dark:text-slate-200 dark:hover:border-emerald-400 dark:hover:text-emerald-400 dark:active:border-emerald-400 dark:active:text-emerald-400"
          >
            <FileText size={16} /> Download Resume
          </a>
        </div>
      </div>

      <div className="order-1 flex justify-center md:order-2 md:col-span-4 md:justify-end">
        <button
          type="button"
          onClick={() => setIsPhotoOpen(true)}
          aria-label={`View a larger photo of ${profile.name}`}
          className="cursor-zoom-in rounded-full transition-transform duration-300 hover:scale-110 active:scale-110 focus-visible:scale-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-500"
        >
          <img
            src={profile.photo}
            alt={profile.name}
            className="h-48 w-48 rounded-full border-4 border-emerald-500/30 object-cover shadow-xl sm:h-60 sm:w-60"
          />
        </button>
      </div>

      {/* {isPhotoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo of ${profile.name}`}
          onClick={() => setIsPhotoOpen(false)}
          className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/80 p-6"
        >
          <button
            type="button"
            autoFocus
            onClick={() => setIsPhotoOpen(false)}
            className="absolute top-5 right-5 rounded-lg px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Close
          </button>
          <img
            src={profile.photo}
            alt={profile.name}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[85vh] max-w-[90vw] cursor-default rounded-xl object-contain shadow-2xl"
          />
        </div>
      )} */}
    </section>
  );
}
