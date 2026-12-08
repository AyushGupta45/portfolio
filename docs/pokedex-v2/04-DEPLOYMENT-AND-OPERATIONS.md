# Deployment and operations

## Build modes (`next.config.ts`)

| Command | Mode | Output | Notes |
|---|---|---|---|
| `npm run build` | Default server/Node build | `.next/` | Recommended for Vercel/Node hosting; enables `next/image` optimization and dynamic OG/Twitter route rendering |
| `npm run build:pages` | Static export (`STATIC_EXPORT=true`) | `out/` | Sets `output: "export"`, `trailingSlash: true`, `images.unoptimized: true`; supports optional `NEXT_PUBLIC_BASE_PATH` |

## Verification before deployment

```bash
npx tsc --noEmit --incremental false
npm run lint
npm run build
```

Verify locally with `npm run start` (or `npm run build:pages` + static file server for static export).

## SEO, metadata & indexing exclusions

- Canonical origin: `https://ayush-pokedex.vercel.app` (`SITE_URL` in `src/lib/portfolio-metadata.ts`).
- `src/app/sitemap.ts` includes `/`, the six section routes, and published project routes passing `canIndexProject(slug)`.
- `edutract` and `bank-fraud-chatbot` are excluded from `sitemap.xml` and output `<meta name="robots" content="noindex">` via `canIndexProject()` pending employer clearance.
- Draft entries (`draft: true` in `src/data/projects.ts`) are omitted from `generateStaticParams` (`dynamicParams = false`), `sitemap.xml`, and all UI lists.

## Rollback

Local Git checkpoints on `redesign/pokedex-v2` preserve each approved phase (`a588f7c` Phase 08, `959a545` Phase 09). Historical phase reports and screenshots (Phases 00–09) are archived locally outside the repository at `Portfolio-pokedex-v2-archive`. Standard production rollback is reverting to the prior Vercel deployment or checking out the target checkpoint commit.
