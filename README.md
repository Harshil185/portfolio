![og-banner.png](./public/og-banner.png)

# Harshil Dholakiya — Developer Portfolio

A responsive developer portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS** to showcase my backend engineering projects, microservices experience, and technical stack.

**Live Site:** https://harshil-dholakiya.vercel.app/

## Features

- **Mobile-First Responsive UI:** Clean dark developer theme with a sticky navbar and mobile drawer menu.
- **Data-Driven Architecture:** All profile details, skills, projects, and experience live in `src/data/portfolio.ts` for fast updates.
- **Live Backend Project Showcase:** Direct links to interactive Swagger API docs and GitHub repositories for LinkPulse, HookRelay, FlagForge, RateShield, and DocuPulse.
- **Serverless Contact Form:** Powered by Web3Forms with zero backend maintenance.
- **SEO & Social Preview Ready:** Configured Open Graph meta tags for clean link previews on LinkedIn and messaging apps.

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React & custom inline SVGs
- **Contact Form:** Web3Forms
- **Hosting:** Vercel (auto-deployed from `main`)

## Project Structure

```text
portfolio/
├── public/
│   └── resume.pdf           # Downloadable resume
├── src/
│   ├── components/
│   │   ├── Navbar.tsx       # Sticky responsive navigation + mobile menu
│   │   ├── Hero.tsx         # Intro, CTA buttons, social links
│   │   ├── Skills.tsx       # Categorized backend & DevOps tech stack
│   │   ├── Projects.tsx     # Featured backend APIs with live Swagger links
│   │   ├── Experience.tsx   # Work history & education
│   │   ├── Contact.tsx      # Direct contact + Web3Forms form
│   │   └── Footer.tsx       # Copyright & back-to-top link
│   ├── data/
│   │   └── portfolio.ts     # Centralized portfolio content
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
└── vite.config.ts
```

## Run Locally

1. **Clone the repository**

```bash
git clone [https://github.com/Harshil185/portfolio.git](https://github.com/Harshil185/portfolio.git)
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

## Deployment

Deployed on **Vercel**. Every merge into `main` triggers an automatic production build (`npm run build` -> `dist/`). Make sure `VITE_WEB3FORMS_KEY` is added under **Vercel Project Settings -> Environment Variables**.

## Connect With Me

- **Portfolio:** [harshil-dholakiya.vercel.app](https://harshil-dholakiya.vercel.app/)
- **GitHub:** [github.com/Harshil185](https://github.com/Harshil185)
- **LinkedIn:** [linkedin.com/in/harshildholakiya](https://www.linkedin.com/in/harshildholakiya)
- **Email:** harshil0518@gmail.com