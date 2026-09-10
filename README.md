# Adam Mawano — Portfolio

A premium, bilingual (EN/FR) 3D portfolio for an electromechanical engineer
working across mining, mine ventilation, industrial digitalization, data
analytics and IIoT. Built with React, TypeScript, Vite, Tailwind CSS v4,
Three.js / React Three Fiber, GSAP and Framer Motion.

## Getting started

```bash
npm install
npm run dev        # local dev server with hot reload
npm run build       # type-checks (tsc -b) then builds to dist/
npm run preview     # serve the production build locally
```

Requires Node 20+.

## Project structure

```
src/
  components/       one file per section (Hero, About, Expertise, Projects, ...)
  components/3d/    the ambient Three.js scene (tunnel rings, airflow
                     particles, camera rig) — lazy-loaded so it never blocks
                     first paint
  components/ui/    small shared primitives (SectionHeader, AnimatedCounter, ...)
  data/             structured content: projects.ts, experience.ts,
                     certifications.ts, skills.ts — edit these to add or
                     change content, no JSX required
  i18n/             translations.ts holds every UI string in English and
                     French; LanguageContext.tsx handles the toggle + persistence
  lib/              ExperienceContext (scroll/section/accent state shared
                     with the 3D scene) and theme.ts (color tokens)
  hooks/            useSimulatedTelemetry.ts — the random-walk demo data
                     powering the Hero HUD and Engineering Lab

public/assets/
  cv.pdf            the downloadable CV (see below to regenerate)
  images/projects/  drop real project screenshots here, then reference them
                     from src/data/projects.ts
  images/photos/    site/portrait photography
  certificates/     scanned certificates, if you want to link to them
  logos/            company logos, if you get permission to use them
  models/, videos/  for any future 3D assets or clips
```

## Editing content

Everything text-based lives in `src/data/*.ts` and `src/i18n/translations.ts`
— no need to touch component code to change wording, add a project, or
update the timeline. Every data entry with visitor-facing copy has both an
`en` and `fr` field; keep them in sync.

**Adding a project:** add an entry to `src/data/projects.ts` following the
existing shape (`code`, `title`, `category`, `tech`, `metrics`, and the
7-part `detail` object). It will automatically appear in the Projects grid
and get its own case-study modal.

## Regenerating the CV PDF

`scripts/generate_cv.py` builds `public/assets/cv.pdf` from plain Python
(via reportlab) — no design tool needed. Update the content in that script
and re-run:

```bash
pip install reportlab
python3 scripts/generate_cv.py
```

## Notes on the 3D scene / performance

- The Three.js scene is code-split from the main bundle (`React.lazy`) and
  only starts downloading after the page shell has painted.
- It respects `prefers-reduced-motion` (falls back to a static gradient)
  and reduces particle count / pixel ratio on touch devices.
- If WebGL fails to initialize for any reason, `SceneErrorBoundary` swaps
  in the same static fallback rather than crashing the page.

## Deploying

`npm run build` outputs a fully static site in `dist/` — deploy it to
Netlify, Vercel, GitHub Pages, or any static host. No server/backend is
required; the contact form currently opens the visitor's email client
directly (see the comment in `src/components/Contact.tsx` for how to wire
up a real backend endpoint instead).
