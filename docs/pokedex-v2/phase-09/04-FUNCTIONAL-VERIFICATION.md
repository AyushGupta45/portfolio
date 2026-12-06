# Phase 09 functional verification

Verified against the production server (`next start`) using Playwright Chrome and Microsoft Edge, plus a temporary fixture run (`verify-fixtures.js`) whose fixtures were removed before the final clean build.

| Area | Verification & outcome |
|---|---|
| Card thumbnails | Measured 3 cards on `/about` and 9 image cards on `/projects` at 1440×900: all `.project-card-media` containers `16:9` (`1.778`), all images `object-fit: cover` filling width/height within `1px`, focal positions applied cleanly. Zero-image entries (EduTract, Guardian Bank Chatbot) retain text-first layout. |
| Category filtering & search | Derived 6 engineering categories + `All` from `projectEntries` (`11 registered projects`). Tested `AI / ML` (`5 of 11`, empty `Earlier` group hidden), `AI / ML` + `"Trade"` (`1 of 11`, stable `ENTRY / 003`), empty state + `Reset filters`, and return from `/projects/dns-toggler` restoring `"Automation"`, query `"DNS"`, scroll offset, and originating card focus. |
| Gallery (0, 1, 5 images) | Verified 0 images on Guardian Bank Chatbot (no gallery rendered), 1 image on ScrapeFlow (no Prev/Next/counter/thumbnails, `Fullscreen` button cleanly below image), and temporary 5-image fixture on ScrapeFlow (`01 / 05` counter, 5 thumbnails, Prev/Next, `ArrowLeft`/`ArrowRight`, mobile touch swipe `touchstart`/`touchend`, `0px` stage height shift across slides, reset on sibling navigation). |
| Fullscreen `<dialog>` viewer | Verified open from `Fullscreen` button and image click, uncropped native aspect ratio within viewport bounds, `Escape` closing only the lightbox without navigating off `/projects/scrapeflow`, focus restoration to `.project-gallery-trigger`, and background scroll preservation. |
| Sibling & section navigation | Verified boundary omission on `#001 ScrapeFlow` (no Previous; `Next · 002 MeetAI`) and `#011 Guardian Bank Chatbot` (`Previous · 010 EduTract`; no Next), both controls on `#002 MeetAI`, and `ProjectSectionNav` scrolling cleanly to `#project-stack` on ScrapeFlow while omitting missing sections on Guardian Bank Chatbot. |
| Light / dark mode & golden egg | Verified system-dark detection on first visit (`localStorage` empty) at `/projects/tradesafe`, `ThemeToggle` (`44×44` matching `SfxToggle`), persistence across reload, all four red/gold × light/dark combinations, and 404 dark styling. |
| Focus styling & reduced motion | Verified `document.activeElement === #main-content` has `outlineStyle: "none"` in standard and forced-colors modes while sidebar `ArrowDown` retains its 2px solid focus ring. Verified immediate boot/dialogue under `prefers-reduced-motion: reduce` and `dex-sfx` events (`3` on dialogue click). |
| Responsive matrix & Edge | Zero horizontal overflow across `1920×1080`, `1440×900`, `1280×720`, `1024×768`, `768×1024`, `390×844`, `360×800`, and 200% zoom (`720×450`). Edge Chromium smoke test passed dark toggle, lightbox open, and Escape dismissal. |

## Verification limitations

- Cached `playwright-core` expected WebKit build `2248` while local cache held `2388`, so WebKit desktop/mobile verification was not re-run in this environment.
- Physical mobile touch devices, spoken screen-reader output, and audible speaker playback remain unverified in headless Chromium/Edge.
