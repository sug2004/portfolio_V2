# Sugrish V M — Portfolio

Terminal-themed portfolio built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Structure

- `app/page.tsx` — assembles the whole page (sidebar + main grid)
- `app/layout.tsx` — root layout, fonts, metadata
- `app/globals.css` — theme tokens, terminal-style base styles
- `components/` — Sidebar, TopNav, Hero, SkillsPanel, ProjectsSection,
  ExperienceTimeline, GithubStats, CurrentlyWorkingOn, BlogAndContact, ui.tsx
- `data/portfolio.ts` — **all editable content** (name, projects, skills,
  experience, github stats, socials). Edit this file to update the site —
  no need to touch component code.

## Customize

1. Open `data/portfolio.ts` and update `profile`, `projects`, `experience`,
   `skills`, `githubStats`, `currentFocus`.
2. Drop your resume PDF into `public/resume.pdf` (referenced by
   `profile.resumeUrl`).
3. Add real project links (`liveUrl`, `githubUrl`) per project.
4. Colors/fonts live in `tailwind.config.ts` under `theme.extend.colors.term`
   if you want to tweak the palette.

## Responsive behavior

- **Desktop (lg+):** fixed 280px sidebar + fluid main content grid.
  Hero splits into intro text / skills panel. Projects render as a 3-col
  grid. Bottom row (timeline / github stats / currently working on) is a
  3-col grid.
- **Tablet/mobile:** sidebar collapses above the content, top nav becomes a
  hamburger menu, project cards become a horizontally snap-scrolling
  carousel (with the same prev/next buttons), and all grids stack to a
  single column.

## Deploy

Works out of the box on Vercel:

```bash
npm run build
```
