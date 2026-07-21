# Jeo Joseph — Portfolio

A dark, developer-focused portfolio built with **Next.js 16 (App Router)**, **Tailwind CSS v4**, **TypeScript**, and **Motion**. Fully static — deploys to Vercel with zero config.

## Before you deploy — add 2 files

1. **Your photo** → put it at `public/profile.jpg` (square works best, e.g. 600×600).
   Until then a placeholder (`public/profile.svg`) is shown automatically.
2. **Your resume PDF** → put it at `public/Jeo_Joseph_Resume.pdf` so the **Download CV** button works.

> All copy lives in one file: [`src/lib/data.ts`](src/lib/data.ts). Edit it to change any text, skills, jobs, or projects. Change the GitHub URL in `Nav.tsx`/`Footer.tsx` (currently `https://github.com`) to your real profile.

## Develop locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Deploy to Vercel

### Option A — GitHub + Vercel dashboard (recommended)

```bash
git add -A && git commit -m "Portfolio site"
# create a repo on github.com, then:
git remote add origin https://github.com/<you>/portfolio.git
git push -u origin main
```

Go to [vercel.com/new](https://vercel.com/new) → **Import** the repo → **Deploy**.
Vercel auto-detects Next.js. No environment variables needed.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel          # first run: log in + link the project (preview URL)
vercel --prod   # promote to production
```

## Structure

```
src/
  app/
    layout.tsx        # metadata, fonts, <html>
    page.tsx          # composes all sections
    globals.css       # theme tokens, animations
  components/          # Nav, Hero, Skills, Experience, Projects, Contact, Footer …
  lib/data.ts         # ← all resume content
public/
  profile.jpg          # ← your photo (add this)
  Jeo_Joseph_Resume.pdf # ← your CV (add this)
```
