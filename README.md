# Andres Covaleda Portfolio

Interactive full-stack portfolio built with Next.js, TypeScript, Tailwind, Motion, and Spline.

## Main Contributor

- Andres Covaleda ([Andrewshumeiker](https://github.com/Andrewshumeiker))

## Repository

- Source code: https://github.com/Andrewshumeiker/portfolio-andres-covaleda

## Live Deployment Recommendation

For this project, deploy on **Vercel**.

Why:
- This app uses Next.js features that are better supported on Vercel.
- API routes (for the contact form) and framework behavior are handled natively.
- Simpler CI/CD from GitHub: every push can auto-deploy.

GitHub Pages is better for static-only sites, not for this setup.

## Features

- Hero section with animated transitions
- Interactive tech stack panel
- Projects modal with repository links
- Contact form with API route
- Theme toggle and language switch (ES/EN)

## Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Motion
- Spline Runtime
- Zod

## Local Development

1. Clone repository:

```bash
git clone https://github.com/Andrewshumeiker/portfolio-andres-covaleda.git
cd portfolio-andres-covaleda
```

2. Install dependencies:

```bash
npm install
```

3. Create local env file:

```bash
copy .env.example .env.local
```

4. Run dev server:

```bash
npm run dev
```

## Deploy on Vercel

1. Import this repository in Vercel.
2. Add required environment variables.
3. Deploy.

Vercel will handle build and runtime for Next.js automatically.
