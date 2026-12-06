# Pokédex 2.0 · Phase 00 executive summary

**Verdict: READY WITH CONDITIONS.** The clean baseline builds and the major interactions are reproducible. Phase 01 can start after explicit approval. Settle URL/history behavior before Phase 02, resolve the publishability of the two TCS entries before presenting them in the redesigned catalogue, and fix canonical metadata before release.

## Baseline and feasibility

The portfolio repository opened on main at 3497cffa6e73267ebcf060aa874c2de6dcbec691, aligned with the local origin/main reference, with a clean working tree. It uses npm, Next.js 15.5.23 App Router, React 19, TypeScript 5.9 and Tailwind 4.3. A server-rendered root hosts one client shell that chooses Intro, Boot and six panels. Data lives in typed local modules. [Architecture](01-ARCHITECTURE-AND-COMPONENTS.md) · [Verification](05-BASELINE-VERIFICATION.md)

**Strategy B with targeted state refactoring.** Replace the presentation of shell, sidebar, intro and sections while retaining the current app boundary, data, sources, artwork, content registry, sound synthesis, encounter/boot intent and hidden interactions. The fragment-backed provider, project detail state, global key handlers, scroll/focus behavior and late SFX preference initialization need work before new presentation depends on them. Keeping a lightweight Next route plus a single navigation model is feasible. Real project pages would be the optional server-rendered extension for discoverability. The six-section layout does not require a new external state library, CMS, database, dependency migration or a full application rewrite.

## Findings that affect sequencing

| Finding | Evidence and consequence |
|---|---|
| Navigation can display a different section from the URL | Chromium showed #contact while Skills rendered after ArrowUp. The provider moves activeId immediately while Enter commits the URL and Projects interprets the slug separately. Contextual navigation should consume the same validated destination as the display. [Functional systems](03-FUNCTIONAL-SYSTEMS.md#navigation-and-history) |
| Native keyboard and focus behavior is incomplete | Focused mute button ignored Enter, ArrowDown in search removed the input, cards are click-only divs, and project return did not restore card focus. Resolve command ownership alongside the shell. [Audit](05-BASELINE-VERIFICATION.md#local-runtime-checks) |
| Shared scrollport preserves the wrong context | The detail opened at offset 450 and reused it on return. At 390px a wheel gesture scrolled the inner pane while window.scrollY stayed zero. Establish explicit scroll/focus restoration and mobile document flow. [Scroll](03-FUNCTIONAL-SYSTEMS.md#scrolling) |
| Existing sounds and Easter eggs are reusable | Konami notice and gold shell work and the shell survives reload within the session. Stored mute arrives too late to prevent intro blips, select and boot events on reload. Preserve all outcomes while moving preference ownership earlier. [Sound and motion](03-FUNCTIONAL-SYSTEMS.md#sound) |
| Visual assets and metadata have different readiness | Nine project photos load, two TCS entries lack imagery/links, and the real deployment serves a template description and canonical/sitemap pointing to yourusername.github.io. Approved portrait placement needs only two uses. [Content](04-CONTENT-AND-ASSETS.md) · [SEO](05-BASELINE-VERIFICATION.md#deployment-and-seo) |

No Phase 00 blocker prevented local inspection, normal building, responsive screenshots or inspection of the public Vercel alias. Real-device/accessibility verification, denied or private third-party paths, static export and owner decisions remain open. The normal production build and type check passed; lint reports three warnings. The locally rendered evidence and live Vercel evidence are stored separately and GitHub deployment metadata records a successful production build for the inspected SHA.

## Delivery index

- [01 Architecture and components](01-ARCHITECTURE-AND-COMPONENTS.md)
- [02 Styling and design system](02-STYLING-AND-DESIGN-SYSTEM.md)
- [03 Functional systems](03-FUNCTIONAL-SYSTEMS.md)
- [04 Content and assets](04-CONTENT-AND-ASSETS.md)
- [05 Baseline verification](05-BASELINE-VERIFICATION.md)
- [06 File-by-file migration map](06-FILE-BY-FILE-MIGRATION-MAP.md)
- [07 Phased implementation roadmap](07-IMPLEMENTATION-ROADMAP.md)
- [08 Risks and decisions](08-RISKS-AND-OPEN-DECISIONS.md)
- [Baseline screenshots](screenshots/)
