# Phase 01 implementation summary

Phase 01 adds the opt-in visual foundation and a local specimen app for visual approval. The production site retains the Phase 00 shell and feature components.

- The approved palette, semantic roles, typography, spacing, geometry and motion live in a scoped .dex2 CSS contract. Tailwind v4 arbitrary values can consume the same tokens during migration.
- The preview runs in a separate Next.js directory with its own root layout. Production has no preview page, link or imports. The preview config refuses production builds and marks responses noindex through metadata and an HTTP header.
- The preview uses installed Lucide, Next and React, the three existing font families and factual content samples. The existing ScrapeFlow screenshot and favicon are reused. Interactive specimens have local state and native input semantics.

## Starting point and rollback

Created local branch redesign/pokedex-v2 at 3497cffa6e73267ebcf060aa874c2de6dcbec691 from main. The 53 untracked Phase 00 reports and screenshots were present beforehand and are preserved. No intervening source changes were detected. Current source confirms the CSS-first configuration, font variables, navigation and audio ownership described in Phase 00. The requested branch name supersedes the Phase 00 suggestion. The installed Next package lacks the internal Next documentation described by AGENTS.md. Consulted the installed CLI and the Next 15 references for the directory option and font loading. [Next CLI](https://nextjs.org/docs/15/app/api-reference/cli/next) · [Next font guidance](https://nextjs.org/docs/15/app/getting-started/fonts)

Portfolio JSX, assets, datasets, routes and handlers have no Phase 01 edits. To roll back after review, revert the two scoped tracked edits and remove only documented Phase 01 additions. Main still points to the starting commit. No commit, push or deployment occurred.

## Files modified

- src/app/globals.css — restrict Tailwind candidate discovery to src so the isolated preview and its documentation cannot generate public utilities. Legacy theme and component declarations are preserved.
- eslint.config.mjs — exclude the preview's generated next-env.d.ts alongside the existing generated-file rules. Preview source remains checked.

## Files created

- src/components/dex2/tokens.css
- src/components/dex2/primitives.css
- src/components/dex2/primitives.tsx
- src/components/dex2/search-input.tsx
- tools/pokedex-preview/.gitignore
- tools/pokedex-preview/next.config.ts
- tools/pokedex-preview/tsconfig.json
- tools/pokedex-preview/app/layout.tsx
- tools/pokedex-preview/app/page.tsx
- tools/pokedex-preview/app/preview.css
- tools/pokedex-preview/app/color-specimens.tsx
- tools/pokedex-preview/app/interactive-specimens.tsx
- docs/pokedex-v2/DESIGN-SPECIFICATION.md
- docs/pokedex-v2/phase-01/00-IMPLEMENTATION-SUMMARY.md through 05-PHASE-02-HANDOFF.md
- docs/pokedex-v2/phase-01/screenshots/ — 13 preview captures and four production baseline/current pairs. See [visual evidence](03-VISUAL-VERIFICATION.md) and [production comparisons](04-REGRESSION-AND-BUILD-RESULTS.md).

## Preview and limits

Run this from the repository root and open [localhost:3191](http://127.0.0.1:3191/).

~~~powershell
node .\node_modules\next\dist\bin\next dev tools/pokedex-preview --hostname 127.0.0.1 --port 3191
~~~

The approved hues remain intact. Focus uses a darker blue, control outlines use a stronger neutral, and the deeper inner-red specimen shifts small copy to the surrounding higher-contrast material. Trainer File displays an explicit identifier placeholder and records remain factual. Geometry is provisional for Phase 02. Static export, physical mobile devices and screen-reader behavior remain unverified.
