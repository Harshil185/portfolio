![og-banner.png](./public/og-banner.png)

# Harshil Dholakiya — Developer Portfolio

A responsive developer portfolio built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS** to showcase my backend projects, microservices experience, and frontend and backend skills.

**Live Site:** https://harshil-dholakiya.vercel.app/

## Features

- **Mobile-First Responsive UI:** Clean dark developer theme with a sticky navbar and mobile drawer menu.
- **Interactive Skills Explorer:** Browse categorized frontend and backend skills, filter by experience tier, and view evidence links.
- **Data-Driven Architecture:** Profile, projects, and experience live in `src/data/portfolio.ts`; skill groups and their types are maintained in `src/data/skills.ts` and `src/data/skillTypes.ts`.
- **Live Backend Project Showcase:** Direct links to interactive Swagger API docs and GitHub repositories for LinkPulse, HookRelay, FlagForge, RateShield, and DocuPulse.
- **Serverless Contact Form:** Powered by Web3Forms with zero backend maintenance.
- **SEO & Social Preview Ready:** Configured Open Graph meta tags for clean link previews on LinkedIn and messaging apps.

## Tech Stack

- **Frontend:** React, TypeScript, HTML5, CSS3, Vite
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
│   │   ├── Skills.tsx       # Interactive frontend & backend skills explorer
│   │   ├── Projects.tsx     # Featured backend APIs with live Swagger links
│   │   ├── Experience.tsx   # Work history & education
│   │   ├── Contact.tsx      # Direct contact + Web3Forms form
│   │   └── Footer.tsx       # Copyright & back-to-top link
│   ├── data/
│   │   ├── portfolio.ts     # Profile, projects, experience, and education
│   │   ├── skills.ts        # Categorized skill data and proof links
│   │   └── skillTypes.ts    # Skill categories and item types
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