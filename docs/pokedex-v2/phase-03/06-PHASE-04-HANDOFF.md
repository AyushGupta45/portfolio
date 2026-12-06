# Phase 04 handoff

Phase 04 can reuse the integrated Phase 02 enclosure and the new pattern for an optical identity column, descriptive content, concise facts and responsive grouped records. It should build on the shared tokens and use CSS scoped to the two authorized panels.

| Entry point | Relevance |
|---|---|
| src/app/(dex)/experience/page.tsx | Existing canonical Experience route and metadata. |
| src/app/(dex)/education/page.tsx | Existing canonical Education route and metadata. |
| src/components/bag/panels/journey-panel.tsx | Incumbent employment composition. |
| src/components/bag/panels/education-panel.tsx | Incumbent academic milestone composition. |
| src/data/experience.ts and src/data/education.ts | Existing factual source records. Confirm any proposed new dates, claims or school wording with the owner. |
| src/components/bag/content-panel.tsx | Keeps incumbent sections under .dex-legacy; About bypasses the wrapper. Migrate only the authorized destinations. |
| src/components/dex2/ | Shared CSS, Surface, SectionHeader, headings, navigation, status, links and approved type tokens. |
| src/components/bag/panels/trainer-profile.css | Display-container sizing, restrained typography rhythm, native historical records pattern. |

After approval, verify each route’s existing facts and then redesign the chronological employment journey and badge-inspired academic milestones. Remove their legacy scope only after their consumers are migrated, keeping the Projects, Skills and Contact compatibility layers intact. Preserve the TCS publication boundary, approved dates and grades. Check mobile reflow, keyboard focus, canonical URLs, the shell scroll model and the root boot flow. No Phase 04 implementation was started.
