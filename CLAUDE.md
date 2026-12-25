# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Portfolio site for https://saijeet.com: React 18, strict TypeScript, Vite 6, React Router 7 and styled-components, built to static HTML and served by Apache/LiteSpeed (cPanel).

## Commands

```bash
npm run dev         # dev server; client-rendered only, no prerendering
npm run build       # type-check, client build, SSR build, then prerender into dist/
npm run lint        # eslint; the react-refresh/only-export-components warnings are existing
npm run format      # prettier on src/
npx tsc -b          # type-check only
npm run images      # regenerate src/assets/thumbs and src/assets/wide
npm run resume:pdf  # regenerate the CV PDF; needs Python with fpdf2
```

There is no test suite. `npm run build` is the main check: the prerender step fails if any page doesn't have exactly one title, description, canonical and `<h1>`. `npm run preview` doesn't apply the `.htaccess` rewrites, so it doesn't serve the built `_pages/*.html` at their clean URLs.

## Build and hydration

`src/entry-server.tsx` renders each route in its `pages` list, and `scripts/prerender.mjs` writes the results to `dist/index.html` and `dist/_pages/<path>.html`, plus `sitemap.xml`. In the browser, `src/main.tsx` hydrates that HTML. Consequences:

- **The first render must match the built HTML.** Read `window`, `localStorage` or media queries only in effects or handlers. `useThemeMode` always starts as `"light"` for this reason.
- **Don't lazy-load pages** in `src/app/routes.tsx`; the static imports are deliberate.
- **Adding a top-level route takes three edits:** `src/app/routes.tsx`, `pages` in `src/entry-server.tsx` (a `priority` puts it in the sitemap), and both route-list regexes in `public/.htaccess`. Project detail pages need none of these; they come from the content.
- **The prerender script depends on exact markers** and throws if they're missing: `<!--page-head-->`, `<!--page-body-->`, the theme script and the app script tag in `index.html`, and `'INLINE_SCRIPTS'` in `public/.htaccess`.
- **The CSP blocks third-party and inline scripts.** Prerender hashes only the theme script and its own loader. Another inline script, or any external script, font, image or API, needs a change to the CSP in `public/.htaccess` (and to the hashing for inline scripts). This won't show up in dev.

Leave the "LDS upload progress" and cPanel-generated blocks in `public/.htaccess` in place; they are server settings.

## Content

Most copy is in typed modules in `src/content/`; navigation, social links and SEO defaults are in `src/constants/index.ts`. Some page headings and descriptions are in the page components.

In `src/content/projects.ts`:

- `featured: true` means client work; `false` means a side project, or one of his own products when `product: true`. Client work and products go in the sitemap.
- `phones` (screenshots named `phone-*`, which get no cropped copies) and `details` add optional sections to a project page.
- The home page selection and its order come from `homeProjectSlugs`.
- To add a picture, put a WebP in `src/assets/images/`, run `npm run images` and commit the generated copies. Then set `image` (the import) and `imageName` (the file name without its extension). A wrong `imageName` gives an empty `srcset` without an error.

`scripts/generate-resume-pdf.py` has its own hardcoded copy of the CV. When experience or skills change in `src/content/`, update the script too and regenerate the PDF.

Every page renders `DocumentHead` for its metadata; JSON-LD builders are in `src/utils/seo.ts`.

## Styling and theme

Token values are in `src/styles/tokens.ts`, but the `theme` components receive holds only `var(--token)` references, so the HTML is identical in both modes. `GlobalStyle` sets the variables from `prefers-color-scheme` or `data-theme` on `<html>`. Don't do colour maths on theme values or branch on `theme.mode` in styles, because they are CSS variable strings. A new token goes in the `AppTheme` type and in both theme objects.

The design is black and white; the project pictures supply the colour. Shared UI is in `src/components/ui/Primitives.tsx`.

The `saijeet-theme` storage key is used in both `src/hooks/useThemeMode.ts` and the inline script in `index.html`.
