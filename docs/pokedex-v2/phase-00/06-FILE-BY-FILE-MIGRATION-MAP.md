# File-by-file migration map

Proposed treatment only. For exact component relationships and source lines see [Architecture](01-ARCHITECTURE-AND-COMPONENTS.md). For each individual artwork path see [Content and Assets](04-CONTENT-AND-ASSETS.md).

| Existing path | Current responsibility | Treatment | Reason | Phase | Dependencies | Regression risk |
|---|---|---|---|---|---|---|
| src/app/globals.css | Global palette, type, components, scroll and animations | Refactor → prune | Single semantic token system, then remove retired selectors | 01–08 | Root font vars, shell, panels, shiny | High |
| src/app/layout.tsx | Server root, fonts, metadata, eggs and landmark | Retain / refactor | Preserve boundary and skip link, consolidate fonts and site metadata | 01/02/08 | Font roles, navigation, canonical decision | High |
| src/app/page.tsx | Server Home renders client BagApp | Retain | Seam for existing interaction; route changes depend on SEO scope | 02/05 | BagApp, URL decision | Medium |
| src/app/not-found.tsx | Framework recovery screen | Refactor | Aligned shell styling and return path | 08 | Token and route contract | Low |
| src/app/icon.svg | Poké Ball-style favicon | Retain | Existing scalable brand mark | 02/08 | Brand decision | Low |
| src/app/opengraph-image.tsx; src/app/twitter-image.tsx | Static social image endpoints | Retain / restyle shared generator | Keep exportable metadata while updating preview if approved | 08 | Canonical, OG generator | Medium |
| src/app/robots.ts; src/app/sitemap.ts | Static crawl and sitemap endpoints | Refactor | Fix domain fallback and list real routes if adopted | 05/08 | Canonical URL and route decision | High |
| src/components/bag/bag-app.tsx | Lifecycle and shell, cosmetic effects and shiny | Replace markup / refactor | Keep lifecycle and visible Easter eggs; extract slimmer device view | 02/07 | Provider, boot, egg contract | High |
| src/components/bag/bag-provider.tsx | Context, fragment handling, commands and shortcuts | Refactor | One destination state and scoped keyboard behavior | 02/07 | URL decision, screen and focus policy | High |
| src/components/bag/bag-nav.tsx | Context-driven six native buttons | Replace presentation | Numbered sidebar and handheld nav with common registry | 02/07 | Provider, labels, focus semantics | High |
| src/components/bag/content-panel.tsx | Six-panel registry and persistent scrollport | Refactor | Keep registry as migration seam with one display scroll owner | 02/05/07 | Shell, destination, focus/scroll | High |
| src/components/bag/player-card.tsx | Persistent portrait | Replace | Trainer File and approved identifier/emblem | 02 | Trainer identity and emblem | Medium |
| src/components/bag/sfx-toggle.tsx | Header mute UI, preference initialization | Refactor | Accessible named button over shared preference; restore before intent | 02/07 | sfx.ts, shell | High |
| src/components/bag/boot-sequence.tsx | Power-on overlay, skip and jingle | Replace view / refactor controller | Shorter accessible boot; cleanup timers and preserve handoff | 03/07 | Provider, SFX, motion tokens | High |
| src/components/bag/intro-screen.tsx | Encounter, typewriter, animation and Open | Replace presentation | Preserve sequence and assets, scope Enter and compact sizing | 03 | Shell, portrait, boot and focus | High |
| src/components/bag/party-bar.tsx | Hover-only header team | Refactor / relocate | Team signature in About with accessible details if retained | 03 | Dream team, trainer profile | Medium |
| src/components/bag/companion-sprite.tsx | Framed Poké Ball companion | Refactor or reuse geometry | Fit compact branding/companion placement | 02/03 | Poké Ball art and tokens | Low |
| src/components/bag/panels/trainer-profile-panel.tsx; src/components/pixel/trainer-profile.tsx | About/companion roster, trainer and dialogue | Replace presentation | One portrait, factual summary with résumé and Contact actions | 03 | Profile, dream team, dialogue | High |
| src/components/bag/panels/journey-panel.tsx | Employer history and timeline styling | Replace presentation | Chronological role/date and defensible project links | 04 | Experience and approved associations | Medium |
| src/components/bag/panels/education-panel.tsx | Education and marker cards | Refactor | Clean primary milestones and compact earlier records | 04 | Education and badge art | Medium |
| src/components/bag/panels/pokedex-panel.tsx | Catalogue, query, hash/detail and chart | Split / replace views | Use destination-driven detail, native links and contextual nav | 05 | Provider, data, image permissions, scroll | High |
| src/components/bag/panels/moveset-panel.tsx | Technical groups and stylized cards | Refactor | Icons, muted categories and factual associations | 06 | Skills, project mapping | Medium |
| src/components/bag/panels/pokegear-panel.tsx | Clipboard, social and résumé | Replace view / retain actions | Email first, evidence-backed links and graceful failure | 06 | Profile, base path, clipboard | Medium |
| src/components/bag/panels/documents-panel.tsx; src/components/bag/panels/pc-panel.tsx; src/components/bag/panels/trainer-id-panel.tsx | Legacy résumé, GitHub and LinkedIn views outside registry | Remove after verification | Active Contact and About inherit relevant actions | 08 | Contact and full-repo importer check | Low |
| src/components/pixel/pixel-avatar.tsx | Portrait and NPC hook | Refactor | Retain art and dialogue with opt-in effects only | 03 | Profile, basePath, audio | High |
| src/components/pixel/pixel-panel.tsx | Cream panel, titlebar and scoped tokens | Replace | Unified hardware display and content primitives | 01/02 | CSS tokens and ContentPanel | High |
| src/components/pixel/pixel-clock.tsx | Formatted time on a timer | Reuse or simplify | Compact system status if footer content calls for it | 02 | Shell/footer layout | Low |
| src/components/pixel/dex-critter.tsx; src/components/pixel/pokeball.tsx | Original lens silhouette and Poké Ball code art | Retain / refactor | Reuse geometry, improve integration into slim header/sidebar | 02 | Shell and branding | Low |
| src/components/pixel/type-badge.tsx | Category and roster type badge | Refactor | Muted colors with literal categories where clarity matters | 01/05/06 | pixel-types, design tokens | Medium |
| src/components/pixel/project-thumbnail.tsx | Project image layout/error and fake canvas | Refactor | Reliable real screenshots, neutral missing/error state | 05 | Projects data, responsive image policy | High |
| src/components/pixel/konami-easter-egg.tsx; src/components/pixel/console-easter-egg.tsx | Transient secret and console greeting | Refactor / retain | One sequence still delivers notice, shell and audio; keep greeting | 02/07 | Shared trigger, theme, audio | High |
| src/components/shared/brand-icons.tsx; src/components/shared/tech-icons.tsx | Brand and tech SVGs | Retain | Reuse accessible icon adapters in relevant controls | 06 | Source path, trademark/provenance | Low |
| src/components/shared/hexagon-stats.tsx | Derived chart and disclosure | Remove after detail migration | Project facts replace fictional ratings | 05 | New detail component | Low |
| src/components/shared/pixel-tag.tsx; src/components/shared/stat-rows.tsx; src/components/shared/stat-bar.tsx | Legacy tag/factual rows and unmounted segmented gauges | Replace / remove when unreferenced | Modern shared primitives and factual presentation | 01/08 | Legacy panel cleanup | Low |
| src/data/profile.ts; src/data/dream-team.ts | Trainer identity, links, dialogue and team | Retain / verify | Support identifier, factual summary and existing eggs | 03/06 | Approved content and links | Medium |
| src/data/experience.ts; src/data/education.ts | Professional and academic records | Retain / verify | Only approved wording and associations | 04 | Owner verification | Medium |
| src/data/projects.ts | Curated projects and optional links/assets | Refactor schema conservatively | Stable slugs/IDs, safe image paths, conditional evidence | 05 | Routing, permissions | High |
| src/data/skills.ts | Technical skill categories | Retain / normalize | Traceable associations, names and icons | 06 | Project evidence | Medium |
| src/lib/bag-items.ts | Typed six-item registry and accents | Refactor | Keep IDs/order; remove old accent from surfaces | 02 | Navigation and style contract | High |
| src/lib/base-path.ts | Prefix public assets when exported to subpath | Retain / apply consistently | Prevent cursor, unoptimized sprite and screenshot regressions | 05/08 | Deployment targets | Medium |
| src/lib/gsap.ts | GSAP and ScrollTrigger registration | Simplify when intro is migrated | Drop unused plugin registration after dependency review | 03/08 | Intro and motion policy | Medium |
| src/lib/pixel-types.ts; src/lib/utils.ts | Badge mapping and class merge | Retain / restyle mapping | Keep typed inputs and common class merge | 01/05/06 | Theme roles | Low |
| src/lib/sfx.ts | Shared Web Audio synthesizer | Retain tones / refactor preference | Mute before triggers and deliberate gesture unlock | 02/07 | Controls and boot lifecycle | High |
| src/lib/og-image.tsx | Social preview template | Refactor if approved | Reuse content and size with updated palette | 08 | Canonical and preview design | Low |
| public/me.png; public/pokemon/; public/projects/; public/Ayush_Gupta_Resume.pdf; public/cursor-dex.svg | Raster/artwork, SVG, résumé | Retain inventory; selectively reuse | Portrait only Intro/About, accurate project imagery and accessible asset delivery | 02–08 | See exact asset inventory and approval flags | Medium |
| next.config.ts | Server / static output and image options | Retain unless approved route/asset design requires change | Keep current deploy behavior; verify subpath coverage separately | 05/08 | Hosting scope and export | High |
| package.json; package-lock.json; tsconfig.json; postcss.config.mjs; eslint.config.mjs; components.json | Installed tooling and project scripts | Retain | No framework or tooling migration needed for visual work | 01/08 | Quality baseline | Low |
| design.md; README.md; CLAUDE.md; AGENTS.md | Design contract and local guidance | Refresh stale design/deploy docs; retain AGENTS guidance | Document shipped system and actual scripts/branch | 01/08 | Approved contract and deployed paths | Low |
