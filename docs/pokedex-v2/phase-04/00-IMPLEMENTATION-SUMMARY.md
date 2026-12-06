# Phase 04 implementation summary

Experience and Education now use the approved hardware display without their legacy panel wrapper. Professional Journey uses a chronological date rail with a current marker and a single employment surface. Education uses original academic emblems, clearly typed grades and a compact earlier-schooling group. Both use the existing Geist and Geist Mono roles, semantic colors and spacing scale.

Intro retains its enclosure, personal portrait and startup flow. The portrait is now the only illustration in its artwork area. The Trainer Profile keeps its hero and three highlights with 8px less vertical padding in the highlights. The Selected projects list uses ScrapeFlow, MeetAI and TradeSafe from the canonical project registry. Projects, Skills and Contact retain their existing panels with small, generic icons in the former mascot slots.

The dialogue amendment supersedes the removal instruction. The Trainer Profile keeps its native dialogue button and randomized opening line. It cycles five lines with the earlier 30ms character-reveal cadence and synthesized blips. A small, original terminal icon replaces character association. Three phrases are unchanged and two direct character references were revised. Reduced motion renders the complete line immediately. The existing sound preference applies.

## Exact file inventory

| Change | Files |
|---|---|
| New production stylesheet | `src/components/bag/panels/professional-records.css` |
| Updated section routing and metadata | `src/components/bag/content-panel.tsx`, `src/app/(dex)/about/page.tsx` |
| Updated encounter | `src/components/bag/intro-screen.tsx`, `src/components/bag/encounter.css` |
| Updated record and profile panels | `src/components/bag/panels/journey-panel.tsx`, `src/components/bag/panels/education-panel.tsx`, `src/components/bag/panels/trainer-profile-panel.tsx`, `src/components/bag/panels/trainer-profile.css`, `src/components/bag/panels/trainer-dialogue.tsx` |
| Updated mascot slots and project badges | `src/components/bag/panels/pokedex-panel.tsx`, `src/components/bag/panels/moveset-panel.tsx`, `src/components/bag/panels/pokegear-panel.tsx`, `src/components/pixel/type-badge.tsx`, `src/lib/pixel-types.ts` |
| Updated two dialogue phrases | `src/data/profile.ts` |
| Removed obsolete code | `src/components/bag/companion-sprite.tsx`, `src/components/bag/party-bar.tsx`, `src/components/pixel/dex-critter.tsx`, `src/components/pixel/pokemon-still.tsx`, `src/data/dream-team.ts` |
| Removed character images | 26 public files, individually identified by the [asset inventory](03-ASSET-REMOVAL-AND-PROVENANCE.md) |
| Documentation and approval evidence | `docs/pokedex-v2/DESIGN-SPECIFICATION.md`, reports 00–07 in this directory and 27 captures referenced in the [visual report](05-VISUAL-VERIFICATION.md) |

## Checkpoint and scope

The branch was `redesign/pokedex-v2` at `a1f1d49`, with 9 modified files, 1 retired component and 48 expected new Phase 03 files in the checkpoint. Those 58 paths were committed locally as `2b29fb44cdeb28e8c309b2a0968f6c2d2605f62f`. The working tree was clean before Phase 04. Phase 04 is unstaged and uncommitted. Phase 05 awaits explicit approval. No push, merge or deployment occurred.

Design choices allowed by the brief include a portrait-only Intro and a compact HSC/SSC history containing the qualification, institution, period and score. The earlier records' optional notes and coursework remain available in the data. The normal production build and browser were verified. Static export, actual sound output, assistive-technology speech and physical handheld hardware are outside the observed evidence. The portrait, project imagery and retained branding still have the provenance questions documented in the asset report.
