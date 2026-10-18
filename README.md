# Mayank Bhardwaj · Portfolio

Next.js 16 (App Router) · TypeScript · SCSS modules · Framer Motion · React Three Fiber · Lenis · cmdk.
Fully static: every page is prerendered.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start   # production build locally
```

Node 20.9+ is required.

## Edit the copy

All text lives in [`content/site.ts`](content/site.ts). Components only render it.
Any string written as `{{SOMETHING}}` shows on the site as an amber dashed slot, so nothing
unfinished can pass as real.

To add a screenshot, replace an `{{IMAGE: …}}` string with `"/cases/file.webp | alt text"`
and put the file in `public/cases/`. 16:10 works best. Blur reviewer names, avatars, phone
numbers and emails before adding.

## Placeholders to fill

| Where | Placeholder |
|---|---|
| `public/` | `Mayank_Bhardwaj_Resume.pdf` (the Download résumé button and the `resume` command link here) |
| AdalatTrack | `{{ADALATTRACK_URL}}`, `{{TIMELINE}}`, 4 × `{{IMAGE}}`, `{{WHAT YOU'D DO NEXT…}}`, optional real usage numbers |
| MakeMyTrip | `{{TIMELINE}}`, 8 × `{{IMAGE}}` (2 evidence + 3 before/after pairs), impact/effort for 3 fixes, next steps |
| SceneSense | `{{SCENESENSE_PROTOTYPE_URL}}`, `{{TIMELINE}}`, 3 × `{{IMAGE}}` |
| Surety Plus | `{{TIMELINE}}`, `{{TOOLS USED}}`, 3 × `{{IMAGE}}`, target metrics |
| Tata 1mg | `{{TIMELINE}}`, 3 × `{{IMAGE}}`, the prioritised persona (name, one line, why), RICE scores and rank for 7 pain points (2 pain points unnamed), next steps |

The CTA buttons stay disabled ("link pending") until their URL placeholder is replaced.

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project**, import the repo. The framework preset is detected as Next.js, so there's nothing to configure.
3. Deploy. `metadataBase`, `robots.txt` and `sitemap.xml` pick up the production domain from
   `VERCEL_PROJECT_PRODUCTION_URL` automatically.
4. Optional: add a custom domain under **Settings → Domains**.

Or from the terminal: `npx vercel` (preview) then `npx vercel --prod`.

## Hidden extras

- Press `/` or Ctrl/⌘+K: command palette. Try `bw` for a pure chrome look.
- First visit shows a 1.2 s intro (skippable; never with reduced motion or without JS).

## Scripts

- `node scripts/shot.mjs <phase> [path] [widths]`: Playwright screenshots into `screenshots/`, and flags horizontal overflow.
- `node scripts/helmet-fallback.mjs`: re-renders `public/helmet-fallback.webp` from `/dev/helmet` (dev server running). Run it after changing the helmet.
- `node scripts/lighthouse.mjs [path] [desktop|mobile]`: Lighthouse against `next start -p 3100`. Set `CHROME_PATH` to Chrome or Edge.

## Notes

- `references/` holds the mood images. It's git-ignored and never imported by the site.
- The 3D helmet loads only on capable desktops, after the first interaction. Phones,
  reduced-motion and low-power devices get the static render of the same helmet.
- Fonts in `assets/` (OFL) are only used to render the Open Graph image.
