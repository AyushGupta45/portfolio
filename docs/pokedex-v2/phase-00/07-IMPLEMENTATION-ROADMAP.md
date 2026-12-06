# Phased implementation roadmap

Future implementation needs explicit approval. Complexity covers this codebase and the approved visual scope.

| Phase | Complexity | Dependency / early architectural work |
|---|---|---|
| 01 Design system foundation | Medium | Establish roles, accessible states and a compatibility scope for legacy panels. |
| 02 Hardware shell and navigation | High | Decide canonical URL model and history policy here. Repair shortcut ownership and initialize SFX before existing effects start. Define scroll/focus APIs before splitting views. |
| 03 Intro and Trainer Profile | High | Requires the shell lifecycle and enough early audio/boot changes to make entry accessible. |
| 04 Experience and Education | Medium | Relies on the common display and content primitives. |
| 05 Projectdex and details | Very High | Requires URL model and shared scroll/focus contract. Permission gates public content. |
| 06 Skills and Contact | Medium | Reuses identity and tokens plus verified project associations. |
| 07 Responsive behavior and interactions | High | Refine architecture already exercised in phases 02–06. |
| 08 Final QA and regression testing | High | Verify deployed metadata, cleanup, test matrix, hosting and accessibility. |

## Phase 01 — Design system foundation

- **Objective and files.** Establish the approved hardware/display palette, Geist/Mono/pixel roles, spacing, radii, primitives and states. Edit src/app/globals.css, src/app/layout.tsx, src/components/pixel/type-badge.tsx and design.md as applicable. Candidate new file src/components/shared/display-primitives.tsx if two screens share enough markup.
- **Sequence and output.** Reuse Tailwind's CSS-first semantic aliases, next/font and cn. Define scope and import order, establish font styles and dimensions, validate buttons/links and conditional badge palette, then adopt primitives incrementally. Replace broad cursor/typography rules only where downstream screens are translated. The new primitive samples express slim matte hardware and warm readable content.
- **Acceptance and risk.** Existing screens and flow still work. Focus is clear on every updated control, current state is independently visible, and target text contrast is checked using rendered colors and actual state. Verify both themes, font fallback/swap, 390/1024/1440 widths, lint/type, and screenshots against baseline. Risk is inherited color/font changes in legacy panels. Roll back by reverting token adoption and definitions together.

## Phase 02 — Hardware shell and navigation

- **Objective and files.** Replace device presentation with header, lens, indicators, Trainer File sidebar, ivory display and footer. Edit bag-app.tsx, bag-provider.tsx, bag-nav.tsx, content-panel.tsx, player-card.tsx, sfx-toggle.tsx (all src/components/bag/), src/lib/bag-items.ts, src/lib/sfx.ts, src/app/globals.css and Konami handling. Candidate new src/components/bag/device-shell.tsx and src/lib/dex-navigation.ts. Reuse six IDs, profile, icon primitives, critter/Poké Ball art, boot state, sound engine and panel renderer.
- **Sequence and output.** Agree canonical and legacy URLs, commands, shortcut scope, nav focus semantics and scroll owner. Move state ownership before translating presentation. Preserve both Konami outcomes by sharing the trigger where feasible. Introduce slim shell, two display regions, numbered labels, footer and an early usable small-viewport nav. Eliminate the sidebar portrait.
- **Acceptance and risk.** Six sections accessible by keyboard, mouse and touch; URL, state and active styling agree after Arrow/Enter, Back/Forward and direct links; focused controls receive native Enter; search keeps key ownership; meaningful focus after mount; preference restored before first trigger. Verify known/unknown fragments, menu/intro/boot, viewport diagrams, history and labels. Risk is a change to all entry points. Preserve legacy paths during transition and roll back controller, shell and adapter as one unit.

## Phase 03 — Intro and Trainer Profile

- **Objective and files.** Edit src/components/bag/intro-screen.tsx, boot-sequence.tsx, party-bar.tsx, panels/trainer-profile-panel.tsx, src/components/pixel/trainer-profile.tsx, pixel-avatar.tsx, src/lib/gsap.ts and src/data/profile.ts as needed. Candidate new src/components/bag/trainer-companions.tsx. Reuse portrait, Pikachu/Lucario, team, biography, résumé, entry action and dialogue content. Replace HP/large skill-grid framing with readable identity, concise verified biography, actions and companion signature.
- **Sequence and output.** Split avatar asset from dialogue effects. Make Enter scoped and preserve the native button. Implement cancellable 600–1000ms initialization with immediate reduced-motion completion and stable focus handoff. Compose About with verified professional summary and working Contact/résumé paths, and provide an accessible dialogue control.
- **Acceptance and risk.** Portrait present only on Intro and About; short once-per-agreed-lifecycle boot is skippable; no duplicate sounds, long animation lock or lost focus; dialogue remains accessible. Verify click/Enter, repeat open, reduced motion, touch and narrow-height layout. Revert Intro/Boot together if startup is affected; migrate About independently using its registry entry.

## Phase 04 — Experience and Education

- **Objective and files.** Edit src/components/bag/panels/journey-panel.tsx, education-panel.tsx, src/data/experience.ts, education.ts and shared CSS where needed. No new files required unless a shared milestone primitive earns reuse. Reuse data, icon geometry and optional source imagery. Replace dense themed headers and cards with role/date-first timeline and primary gym-badge-inspired academic records.
- **Sequence and output.** Verify factual claims, then structure headings/lists and design dense older milestones. Add related project links only for verified relationships, using the navigation contract to resolve links before Phase 05 changes presentation.
- **Acceptance and risk.** All four school records and existing results render accurately; current job reads chronologically; small devices wrap long names; links resolve correctly. Verify keyboard and target size, 390/1024/1440, populated/optional data. Risk is accidentally dropping factual content. Roll back each registry view independently.

## Phase 05 — Projectdex and project details

- **Objective and files.** Edit src/components/bag/panels/pokedex-panel.tsx, src/components/bag/content-panel.tsx, bag-provider.tsx, bag-nav.tsx, src/components/pixel/project-thumbnail.tsx, type-badge.tsx, src/data/projects.ts, src/lib/base-path.ts and shared CSS. Likely new src/components/bag/panels/project-catalogue.tsx, project-detail.tsx and src/components/bag/project-nav.tsx if approved. With real project routes, add src/app/projects/[slug]/page.tsx and modify src/app/sitemap.ts plus relevant root route/metadata. Retire src/components/shared/hexagon-stats.tsx when its importer is gone.
- **Sequence and output.** Normalize assets and validated slug/ID lookup; confirm permissions and available content; reuse search predicate and curated order; build native linked cards, responsive images and conditional source/demo actions; build title-first detail and contextual nav derived from the canonical project. Always offer a return. Store catalogue search, scroll and originating card. Thin the grid to two or three columns by available display width, compact vertically on mobile. Omit absent architecture, imagery and links honestly.
- **Acceptance and risk.** Approved entries reachable directly and through searchable catalogue; all actual PNGs display; unknown slug recovers coherently; Back/Forward and explicit return preserve the documented state; detail opens at the top and return restores focus. Test storage/visit-independent URLs, sibling selection, all approved destinations, no-results search, image failures, static generation if real routes, desktop and handheld. Risk is duplicate URL state, crop or confidential material. Keep route adapter/legacy fragment redirects and revert view migration in lockstep with changes to state.

## Phase 06 — Skills and Contact

- **Objective and files.** Edit src/components/bag/panels/moveset-panel.tsx, pokegear-panel.tsx, src/data/skills.ts and profile.ts. Reuse src/components/shared/tech-icons.tsx, brand-icons.tsx, muted type tokens and withBasePath. No new file required unless multiple screens need a shared ContactActions primitive.
- **Sequence and output.** Group factual skill categories with identifiable icons. Add project references only where data supports them. Use native disclosure if needed. Build email-first interface with deliberate copy success/error handling, GitHub, LinkedIn and résumé controls. Give external links visible behavior.
- **Acceptance and risk.** All approved links and PDF actions work by touch and keyboard, clipboard failure stays actionable, no fabricated ratings, reduced motion respected. Verify link destinations, operation with clipboard denied and long labels. Roll back either view independently and preserve original URLs.

## Phase 07 — Responsive behavior and interactions

- **Objective and files.** Finish src/app/globals.css, src/components/bag/bag-app.tsx, bag-provider.tsx, bag-nav.tsx, content-panel.tsx, boot-sequence.tsx, sfx-toggle.tsx, src/lib/sfx.ts, project views and navigation model introduced earlier. Candidate new src/components/bag/use-display-restoration.ts only if shared by multiple views and justified.
- **Sequence and output.** Use available-content breakpoints, desktop display scroll, mobile document flow, safe-area padding and six reachable bottom nav destinations. Verify both viewport dimensions and coarse-pointer changes. Resolve scroll/focus, reduced motion including sprites, touch and actual audible state on representative devices. Refine desktop close/Back and contextual nav with the Phase 02/05 policy.
- **Acceptance and risk.** Validate the eight baseline viewports, a 200% zoom pass, desktop keyboard and device Safari/Chrome with dynamic browser bars and touch. No clipped headings, lost focus or covered content. Distinct focus/active states, stable scroll restored after resizing, and correct SFX preference at first gesture. Risk is nested overflow and persisted state across responsive changes. Revert breakpoint/layout changes separately from approved input and audio fixes.

## Phase 08 — Final QA and regression testing

- **Objective and files.** Validate and clean up src/app/layout.tsx, not-found.tsx, robots.ts, sitemap.ts, opengraph-image.tsx, twitter-image.tsx, src/lib/og-image.tsx and src/app/globals.css. Remove confirmed unreachable legacy presenters/stat primitives and dead tokens after imports are verified. Update design.md, README.md and CLAUDE.md to match actual behavior. File-backed test fixtures are only needed if approved or required for a specific regression; consider a browser test for history/focus.
- **Sequence and output.** Compare redesigned evidence to baseline and approved composition. Exercise a11y/SEO/performance, fix release blockers, then remove legacy code. Build and stage in an approved preview environment. Recheck domain/OG/robots/sitemap/assets and production behavior before any promotion.
- **Acceptance and risk.** Require successful non-destructive quality checks, confirmed metadata and real/legacy deep links, no regressions in all 15 runtime areas, no new console errors, checked mobile/screen-reader behavior and evidence of asset/JS performance. If static export is retained, verify root and subpath builds plus deployments in addition to normal output. Roll back cleanup separately; revert the phase or redeploy the previously vetted release if production verification fails.

Future branch recommendation is codex/pokedex-v2 from the reviewed main baseline, with phase-sized reviewable commits and a preview before merging. Keep behavior changes and presentational migrations separable when practical, and preserve a stable checkpoint at each phase. No branch was created or switched for Phase 00.
