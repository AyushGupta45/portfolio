# Ayush Gupta — Pokédex Portfolio (V2)

A modern-retro electronic Pokédex portfolio built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. Features an encounter intro and boot sequence, a matte-red hardware shell with blue lens and indicator LEDs, light/dark display themes, a persisted chiptune SFX engine, native section and project routes, category/search filtering, and a multi-image gallery with an accessible fullscreen viewer.

## Routes & layout

- `/` — Encounter intro screen and boot transition into `/about`. Legacy root fragments (`#about`, `#projects/scrapeflow`, etc.) migrate automatically via client replacement.
- `/about` — Trainer profile, résumé and contact actions, featured project cards, and interactive 5-line trainer dialogue.
- `/experience` — Chronological professional journey.
- `/education` — Degrees, diplomas, coursework, and earlier academic records.
- `/projects` — Searchable and category-filterable Projectdex (`Featured`, `Additional`, `Earlier`).
- `/projects/[slug]` — Individual project detail view with in-page section anchors, 0–5 image gallery, fullscreen `<dialog>` viewer, technology stack grouping, and entry-numbered previous/next navigation.
- `/skills` — Six technical categories with Simple Icons and project evidence links.
- `/contact` — Selectable direct email with send/copy feedback, GitHub, LinkedIn, and inline/download résumé links.

Desktop (`≥1024px` wide and `≥560px` tall) locks the shell to the viewport (`100dvh`) with independent sidebar and display scrolling. Below either threshold, the shell switches to native document scrolling with a bottom Profile / Work / Menu dock.

## Content & registry

Typed content lives under `src/data/`:

- `src/data/profile.ts` — Name, role, location, email, links, console greeting tag, and dialogue lines.
- `src/data/experience.ts` — Employment timeline (`current: true` feeds About and Experience).
- `src/data/education.ts` — Academic milestones and coursework.
- `src/data/skills.ts` — Six skill categories and optional project examples.
- `src/data/projects.ts` — Project registry supporting `0–5` gallery images (`images?: ProjectImage[]`), `focalPosition` for `16:9` card thumbnails, `group` (`"featured" | "additional" | "earlier"`), and `draft?: boolean` for unpublished staging.

See [`docs/pokedex-v2/02-PROJECT-REGISTRY-AND-GALLERY.md`](docs/pokedex-v2/02-PROJECT-REGISTRY-AND-GALLERY.md) for instructions on adding projects, configuring up to five images, adjusting thumbnail focal positions, and publishing a draft entry.

## Getting started

Requires **Node.js 20+**.

```bash
npm install
npm run dev
```

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Production build (Server/Node target) |
| `npm run build:pages` | Static export to `out/` (`STATIC_EXPORT=true`) |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint (`next/core-web-vitals` + `next/typescript`) |
| `npx tsc --noEmit --incremental false` | Run strict TypeScript type check |

## Documentation

- [`docs/pokedex-v2/DESIGN-SPECIFICATION.md`](docs/pokedex-v2/DESIGN-SPECIFICATION.md) — Locked design system, palette, typography, spacing, and screen rules.
- [`docs/pokedex-v2/01-ARCHITECTURE-AND-COMPONENTS.md`](docs/pokedex-v2/01-ARCHITECTURE-AND-COMPONENTS.md) — Route map, shell scroll model, components, and navigation contracts.
- [`docs/pokedex-v2/02-PROJECT-REGISTRY-AND-GALLERY.md`](docs/pokedex-v2/02-PROJECT-REGISTRY-AND-GALLERY.md) — Project registry schema, gallery, lightbox, and draft publication guide.
- [`docs/pokedex-v2/03-THEME-AND-INTERACTION.md`](docs/pokedex-v2/03-THEME-AND-INTERACTION.md) — Light/dark display tokens, contrast, Konami Easter egg, SFX, and reduced motion.
- [`docs/pokedex-v2/04-DEPLOYMENT-AND-OPERATIONS.md`](docs/pokedex-v2/04-DEPLOYMENT-AND-OPERATIONS.md) — Vercel / GitHub Pages builds, SEO/sitemap, and rollback notes.
- [`docs/pokedex-v2/05-RELEASE-READINESS-AND-PROVENANCE.md`](docs/pokedex-v2/05-RELEASE-READINESS-AND-PROVENANCE.md) — Asset provenance, unresolved employer clearances, and dependency advisories.

## Deployment & known notes

- Canonical production origin in `src/lib/portfolio-metadata.ts` is `https://ayush-pokedex.vercel.app`.
- `npm audit --omit=dev` reports transitive advisories in `postcss` (via `next@15.5.29`, major upgrade to Next 16 excluded) and `sharp` (see release readiness doc).
- `EduTract` and `Guardian Bank Chatbot` are excluded from `sitemap.xml` and marked `noindex`, awaiting formal employer clearance.
