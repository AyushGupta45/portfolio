# Phase 09 build and performance results

| Check | Result |
|---|---|
| `npx tsc --noEmit --incremental false` | Passed (0 errors) |
| `npm run lint` | Passed (0 warnings/errors) |
| `npm run build` | Passed under Next 15.5.29 (`26` static/SSG routes generated, `0` errors) |
| First-load JS (root `/`) | `124 kB` (`3.84 kB` route + `103 kB` shared) — unchanged vs Phase 08 |
| First-load JS (sections & `/projects/[slug]`) | `128 kB` (`133 B` route + `103 kB` shared) — `+3 kB` vs Phase 08 `125 kB` |
| Impeccable design detector | `0` findings in Phase 09 files; 4 pre-existing `side-tab` warnings remain on legacy `.dex-focus-*` rules in `src/app/globals.css` |
| Layout shift & image loading | Multi-image stage reserves fixed `--project-gallery-aspect` (`0px` height change across slides); subsequent carousel images use `loading="lazy"` |
| Runtime errors | `0` uncaught page errors or unexpected console errors across verified routes |

No new third-party dependencies were introduced; gallery carousel, touch swipe gestures, fullscreen `<dialog>` modal, and theme persistence use native React, CSS, Web Platform `<dialog>`, and Lucide icons.
