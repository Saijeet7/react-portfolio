# Saijeet Portfolio

Modern React + TypeScript portfolio for [saijeet.com](https://saijeet.com/).

## Stack

- React 18 + TypeScript (strict)
- Vite 6
- React Router 7
- styled-components
- Every page is built to static HTML (`scripts/prerender.mjs`)
- react-helmet-async

## Scripts

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
npm run format
```

## Editing content

All copy lives in typed modules under `src/content/`:

| File | What it controls |
|------|------------------|
| `src/content/profile.ts` | Hero, about, resume intro |
| `src/content/experience.ts` | Education, experience, skills, certifications |
| `src/content/projects.ts` | Featured + archive projects |

Social links, SEO defaults, and Formspree endpoint: `src/constants/index.ts`.

### Resume PDF

Place your PDF at:

`public/files/Saijeet-Upadhyay-Resume.pdf`

Then wire a download button in `src/pages/ResumePage.tsx` using `RESUME_PDF_PATH` from constants.

### Project screenshots

Add/replace WebP images in `src/assets/images/`, run `npm run images` for the smaller copies, and set `image` and `imageName` in `src/content/projects.ts`.

## Routes

- `/` Home
- `/about` About
- `/resume` Resume
- `/project` Projects
- `/project/:slug` Project detail
- `/contact` Contact

## SEO

- Per-route titles/meta via `DocumentHead`
- `public/robots.txt`
- `sitemap.xml`, written by the build
- JSON-LD Person + WebSite on home; BreadcrumbList on project detail
- OG image: `public/og-image.jpg`

## Theme

Dark/light themes preserve the charcoal + white + `#ff6f00` accent identity. Preference is stored in `localStorage`.
