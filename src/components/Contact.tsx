import { useState, type FormEvent } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { profile } from '../data/portfolio';

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY;

    if (!accessKey) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    const formData = new FormData(form);
    formData.append('access_key', accessKey);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setStatus('sent');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-20 sm:px-6">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
        Get In Touch
      </h2>
      <p className="mt-2 text-slate-600 dark:text-slate-400">
        Open to full-time Node.js/NestJS backend roles and freelance API projects.
      </p>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Direct Contact Details */}
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            Direct Contact
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Prefer email or LinkedIn? Reach out directly and I&apos;ll reply promptly.
          </p>
          <div className="space-y-3 pt-2 text-sm text-slate-700 dark:text-slate-300">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              <Mail size={18} className="text-emerald-500 dark:text-emerald-400" />
              {profile.email}
            </a>
            <div className="flex items-center gap-3">
              <MapPin size={18} className="text-emerald-500 dark:text-emerald-400" />
              {profile.location}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/60 dark:shadow-none"
        >
          <div>
            <label htmlFor="name" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Your name"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-emerald-400"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-emerald-400"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-medium text-slate-700 dark:text-slate-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              placeholder="Tell me about the role or project..."
              className="mt-1 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:focus:border-emerald-400"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
          >
            <Send size={16} />
            {status === 'sending' ? 'Sending...' : 'Send Message'}
          </button>

          {status === 'sent' && (
            <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
              Message sent! I&apos;ll get back to you soon.
            </p>
          )}
          {status === 'error' && (
            <p className="text-xs font-medium text-amber-600 dark:text-amber-400">
              Could not send right now—please email me directly at {profile.email}.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}