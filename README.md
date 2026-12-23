![Portfolio banner](./public/og-banner.png)

# Harshil Dholakiya — Developer Portfolio

A responsive developer portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS** to showcase my backend engineering experience, production-style projects, and technical stack.

**Live Site:** https://harshil-dholakiya.vercel.app/

## Features

- **Responsive developer theme:** Sticky navigation, mobile menu, dark mode, and layouts optimized for desktop and mobile.
- **Data-driven content:** Profile, skills, projects, experience, and education are organized in `src/data/portfolio.ts`.
- **Dedicated portfolio routes:** Separate pages for experience, skills, projects, and contact.
- **Live project showcase:** Cards link to hosted demos, Swagger API documentation, and source repositories.
- **Render cold-start disclosure:** A compact, expandable notice explains possible 30–50 second warm-up delays on hosted demos.
- **Serverless contact form:** Uses Web3Forms without requiring a custom backend.
- **SEO and social previews:** Open Graph and Twitter/X metadata with a custom banner image.
- **Accessibility:** Semantic sections, keyboard-visible focus states, labeled controls, and external-link safeguards.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Routing:** React Router
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React and inline SVG
- **Contact form:** Web3Forms
- **Hosting:** Vercel

## Project Structure

```text
portfolio/
├── public/
│   ├── resume.pdf           # Downloadable resume
│   ├── profile.jpeg         # Profile photo
│   ├── og-banner.png        # Social preview banner
│   └── logo.svg             # Favicon and brand mark
├── src/
│   ├── components/
│   │   ├── Navbar.tsx       # Sticky responsive navigation + mobile menu
│   │   ├── Hero.tsx         # Intro, CTA buttons, social links
│   │   ├── Skills.tsx       # Categorized backend & DevOps tech stack
│   │   ├── Projects.tsx     # Live demos, Swagger docs, and GitHub links
│   │   ├── Experience.tsx   # Work history & education
│   │   ├── Contact.tsx      # Direct contact + Web3Forms form
│   │   └── Footer.tsx       # Copyright & back-to-top link
│   ├── data/
│   │   ├── portfolio.ts     # Profile, projects, experience, and education
│   │   └── skills.ts        # Skill definitions and project links
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── README.md
└── vite.config.ts
```

## Featured Projects

| Project | Highlights | Live |
| --- | --- | --- |
| VaultLedger | ACID payment ledger, locking, idempotency, outbox webhooks | [Swagger](https://vaultledger-be.onrender.com/docs) |
| RateShield | Distributed Redis Lua rate limiting and API metering | [Swagger](https://rateshield-be.onrender.com/docs) |
| HookRelay | HMAC verification, replay protection, retries, and replay queue | [Swagger](https://hookrelay-be.onrender.com/docs) |
| FlagForge | Feature flags and deterministic canary rollouts | [Swagger](https://flagforge-be.onrender.com/docs) |
| DocuPulse | Async ingestion, BullMQ processing, SSE updates, full-text search | [Swagger](https://docupulse-be.onrender.com/docs) |
| LinkPulse | URL shortening and click analytics | [Swagger](https://linkpulse-be.onrender.com/docs) |
| Nest Socket Chat | Room-based real-time chat with MongoDB persistence | [Live App](https://nest-socket-demo.onrender.com/) |

Most live backends are hosted on Render's free tier. The first request after an idle period may take approximately 30–50 seconds while the service starts.

## Run Locally

1. **Clone the repository**

```bash
git clone https://github.com/Harshil185/portfolio.git
cd portfolio
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure environment variables**

Create a `.env.local` file in the root directory:

```env
VITE_WEB3FORMS_KEY=your_web3forms_access_key
```

4. **Start the development server**

```bash
npm run dev
```

5. **Build for production**

```bash
npm run build
npm run preview
```

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run lint` | Run ESLint across the project |
| `npm run preview` | Preview the production build locally |

## Deployment

Deployed on **Vercel**. Every merge into `main` triggers an automatic production build (`npm run build` -> `dist/`). Make sure `VITE_WEB3FORMS_KEY` is added under **Vercel Project Settings -> Environment Variables**.

## Connect With Me

- **Portfolio:** [harshil-dholakiya.vercel.app](https://harshil-dholakiya.vercel.app/)
- **GitHub:** [github.com/Harshil185](https://github.com/Harshil185)
- **LinkedIn:** [linkedin.com/in/harshildholakiya](https://www.linkedin.com/in/harshildholakiya)
- **Email:** harshil0518@gmail.com