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

Navigation, social links and SEO defaults: `src/constants/index.ts`.

### Resume PDF

The download buttons serve `public/files/Saijeet-Upadhyay-Resume.pdf`. Its text is in `scripts/generate-resume-pdf.py`, separate from `src/content/`, so update both. Then run `npm run resume:pdf` (needs Python with `fpdf2`).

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

Black and white, in light and dark; the project pictures bring the colour. The site follows the visitor's system setting until they pick a theme, which is saved in `localStorage`. Colours are in `src/styles/tokens.ts`.
