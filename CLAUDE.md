# CLAUDE.md

@AGENTS.md

## Overview

Next.js 15 (App Router, React 19, TypeScript strict) Pokédex V2 portfolio.

- **Routes**: `/` (encounter intro + boot transition), six section routes under `src/app/(dex)/` (`/about`, `/experience`, `/education`, `/projects`, `/skills`, `/contact`), `/projects/[slug]`, `not-found.tsx`, `sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `twitter-image.tsx`.
- **Styling**: Scoped Pokédex V2 tokens in `src/components/dex2/tokens.css` (light ivory and warm graphite dark mode via `html[data-theme="dark"]`), primitives in `src/components/dex2/primitives.css`, shell/panel stylesheets in `src/components/bag/`, and Tailwind v4 utilities in `src/app/globals.css` (supporting `not-found.tsx` and the Konami toast).
- **Content**: Typed datasets under `src/data/` (`profile.ts`, `experience.ts`, `education.ts`, `projects.ts`, `skills.ts`), curated by `src/lib/dex-navigation.ts`.
- **Build outputs**: `npm run build` (Node/Vercel server build) and `npm run build:pages` (`STATIC_EXPORT=true` static export). Use `withBasePath()` from `src/lib/base-path.ts` for `public/` asset URLs.

See `docs/pokedex-v2/DESIGN-SPECIFICATION.md` and `docs/pokedex-v2/01-ARCHITECTURE-AND-COMPONENTS.md` before modifying layout, tokens, or navigation contracts.

## Commands

```bash
npm run dev
npm run lint
npx tsc --noEmit --incremental false
npm run build
npm run build:pages
```
