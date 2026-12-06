# Thumbnail before-and-after comparisons

## Root cause

`src/components/bag/panels/projectdex.css` previously applied `object-fit: contain` inside the `16 / 9` `.project-card-media` frame. Because approved screenshots span multiple native aspect ratios (`1917×907` ≈ `2.11:1` on ScrapeFlow, TradeSafe, AssignmentHub, Spotify Clone, Wanderlust, Simon Says; `1458×836` ≈ `1.74:1` on MeetAI; `1153×696` ≈ `1.66:1` on Cricklytics; `1920×1080` = `1.78:1` on DNS Toggler), `contain` introduced horizontal letterboxing on wider captures and vertical pillar-boxing on taller captures.

## Fix

Updated the shared `ProjectCard` (`src/components/bag/panels/project-card.tsx`) and `.project-card-media img` (`src/components/bag/panels/projectdex.css`) to render `getProjectImages(project)[0]` with `object-fit: cover` and optional per-image `focalPosition` (`object-position`), while keeping full-size detail galleries and lightbox viewers uncropped (`object-fit: contain` / natural aspect). Projects without screenshots (EduTract, Guardian Bank Chatbot) retain their existing text-first card padding.

## Visual comparison

| Surface | Before (Phase 08 baseline) | After (Phase 09) |
|---|---|---|
| About (Selected projects, 1440×900) | [Baseline About](screenshots/baseline-about-1440x900.png) | [Phase 09 About (Light)](screenshots/light-about-1440x900.png) · [Dark](screenshots/dark-about-1440x900.png) |
| Projectdex (All cards, 1440×900) | [Baseline Projectdex](screenshots/baseline-projects-1440x900.png) | [Phase 09 Projectdex (Light)](screenshots/light-projects-1440x900.png) · [Dark](screenshots/dark-projects-1440x900.png) |

Measured on `/about` (3 cards) and `/projects` (9 image cards) in Chrome 1440×900: every `.project-card-media` container measured `1.778` (`16:9`) and every `<img>` matched container width and height within `≤ 1px` with `objectFit: cover`.
