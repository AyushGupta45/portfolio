# Project registry, gallery and navigation

## Registry schema (`src/data/projects.ts`)

`Project` now stores `images?: ProjectImage[]` (0–5 items, enforced via `getProjectImages(project)` / `MAX_PROJECT_IMAGES = 5`) instead of a single `image` field:

- `src`: asset path under `public/projects/`.
- `alt`: accessible alternative text.
- `caption?`: optional descriptive caption rendered beneath the gallery and inside the fullscreen viewer (e.g. TradeSafe's simulated trading notice).
- `width?`, `height?`: intrinsic pixel dimensions used for responsive layout stability and aspect ratio derivation.
- `focalPosition?`: optional CSS `object-position` applied to 16:9 card thumbnails (e.g. `"0% 50%"` on ScrapeFlow, `"0% 25%"` on TradeSafe, `"50% 25%"` on MeetAI, `"50% 15%"` on Cricklytics).

`Project` also supports optional `group?: "featured" | "additional" | "earlier"` and `draft?: boolean`. All 11 existing public projects retain their exact order, provenance, status, and stable entry numbers (`#001`–`#011`).

## Reusable project gallery (`project-gallery.tsx`)

- **0 images** (EduTract, Guardian Bank Chatbot): renders nothing.
- **1 image**: renders full-width at its intrinsic proportions without cropping, hides carousel Prev/Next buttons, counter, and thumbnails, and provides a single `Fullscreen` button below the image (clicking the image also opens the viewer without creating duplicate tab stops or covering screenshot content).
- **2–5 images**: uses a fixed-aspect `.project-gallery-stage-multi` frame (`--project-gallery-aspect`) with `object-fit: contain` to preserve proportions with zero layout shift across slides, Prev/Next buttons, tabular `01 / 05` counter, 16:9 selectable thumbnails (`loading="lazy"` for subsequent slides), gallery-scoped `ArrowLeft`/`ArrowRight`/`Home`/`End` keyboard navigation, and horizontal touch/pointer swipe gestures (`SWIPE_THRESHOLD_PX = 40`, `touch-action: pan-y`). Resets cleanly on project route change via `key={project.slug}`.

## Fullscreen image viewer

Implemented with a native modal `<dialog className="project-lightbox">` via `showModal()`:

- Top-layer stacking above the Pokédex enclosure, scanlines, and handheld dock.
- Subdued backdrop (`rgb(18 20 19 / 84%)`), preserved native image proportions and original screenshot colors (no dark-mode inversion/tinting).
- Captures and locks scroll on both `html[data-lightbox-open="true"]` and `.dex-display`, then restores scroll offset and returns focus to the originating `Fullscreen` button on close.
- Handles `Escape` in capture phase while open so closing the lightbox never triggers `DeviceShell`'s project-return `Escape` handler.

## Sibling & in-page section navigation

- `.project-siblings` displays direction (`Previous` / `Next`), `projectNumber(slug)`, and project name (`#001` omits Previous; `#011` omits Next; no wrap).
- `ProjectSectionNav` (`project-section-nav.tsx`) renders real `#project-*` anchors only for sections present on the current project, uses `scrollIntoView` (instant under `prefers-reduced-motion: reduce`), `scroll-margin-block-start: var(--dex2-space-24)`, and `history.replaceState` so `history.back()` return contracts remain intact.
