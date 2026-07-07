# Alagiri K — Portfolio

A production-ready personal portfolio built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, and Framer Motion. Design concept: an IDE/code-editor, with the sidebar acting as a file explorer and each section named like a file (`hero.tsx`, `about.md`, `skills.json`...), reflecting a Python/full-stack developer's world.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. First build requires an internet connection (Google Fonts: Inter + JetBrains Mono are fetched at build time).

```bash
npm run build
npm run start
```

## What's real vs. placeholder

Every fact in this site (education, internship, projects, GitHub links, contact info) is taken directly from the uploaded resume — nothing was invented. Two honest gaps to know about:

- **Live demo links** — none of the three projects had a deployed demo, so those buttons show "No live demo yet." Add a URL to a project's `demo` field in `lib/data.ts` once one exists.
- **LinkedIn URL** — the resume only showed a "Linkedin" label with no visible handle, so `profile.linkedin` in `lib/data.ts` is a guessed vanity URL (`linkedin.com/in/alagiri-k`). Replace it with your real profile URL before deploying.
- **Profile photo** — no photo was provided, so the hero uses a code/terminal visual instead of a headshot placeholder. Add an `<Image>` in `components/sections/hero.tsx` if you want one.

## Editing content

Everything content-related lives in one file: `lib/data.ts`. Update your info there and it flows through every section automatically — no need to touch component files for text changes.

Your resume PDF is at `public/resume.pdf` (used by both "Download Resume" buttons). Replace it any time you update your resume — keep the filename the same, or update `profile.resumeFile` in `lib/data.ts`.

## Project structure

```
app/
  layout.tsx        # fonts, metadata, theme provider
  page.tsx           # composes all sections
  globals.css        # design tokens, scrollbar, glass utility
components/
  sidebar.tsx         # IDE-style nav with scrollspy
  scroll-progress.tsx
  scroll-to-top.tsx
  loading-screen.tsx
  theme-provider.tsx  # dark/light mode (class strategy)
  footer.tsx
  ui/                 # button, badge, section heading
  sections/           # hero, about, skills, projects, education,
                       # experience, resume, contact
lib/
  data.ts             # ALL resume-derived content lives here
  utils.ts
public/
  resume.pdf
```

## Notes on the contact form

The form validates with React Hook Form + Zod, then opens the visitor's email client with the message pre-filled (`mailto:`) — there's no backend/API route wired up. If you want real form submissions without opening a mail client, wire `onSubmit` in `components/sections/contact.tsx` to a service like Formspree, Resend, or a custom API route.

## Deploying

This is a standard Next.js app — deploys as-is to Vercel, Netlify, or any Node host:

```bash
npx vercel
```
