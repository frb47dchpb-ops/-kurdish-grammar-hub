# Rêzimana — Kurdish Grammar Hub

A responsive React 19 + Vite + TypeScript learning/reference interface for introductory Sorani and Kurmanji grammar comparisons.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Project structure
- `src/data/grammar.ts` — typed starter dataset and module navigation data.
- `src/components/` — navigation, hero, coverage, modules, explorer, study guide, newsletter, footer.
- `src/App.tsx` — application state and composition.
- `src/index.css` — design tokens, responsive layout, typography, focus and reduced-motion states.
- `public/kurdish-verb-quick-reference.txt` — downloadable starter cheat sheet.

## Notes before production
- The grammar entries are editorial starter examples, not a vetted comprehensive linguistic dataset. Review all dialect forms with qualified Sorani/Kurmanji references and native-speaker reviewers before academic publication.
- The newsletter form currently performs client-side validation only. Connect a mailing-list provider and server-side endpoint before collecting addresses.
- Add canonical URLs, sitemap, analytics/privacy controls, and deployment-specific metadata when the production domain is known.
- Kurdish font rendering depends on available system fonts; test with the intended font stack on Windows, macOS, iOS, and Android.
