# Production regression and build results

## Working-tree baseline

Started on main at 3497cffa6e73267ebcf060aa874c2de6dcbec691 with no tracked modifications and 53 untracked Phase 00 deliverables. Local branch redesign/pokedex-v2 points to the same starting commit. Final changes are two unstaged tracked edits (globals.css Tailwind scan scope and one generated-file lint exclusion), 40 new Phase 01 files and 53 preserved Phase 00 files. No other tracked modifications or staging.

## Production runtime

Tested the normal production build on port 3192 using Chrome 158. Spot checked actual views against the saved Phase 00 captures and against a separately served build of its exact commit on port 3193. The two production builds are distinct from the review preview.

| Check | Result |
|---|---|
| Intro, Open and Boot | PASS. Intro contained Ayush Gupta and the existing encounter. Open changed the app to menu, Boot displayed and completed. |
| Primary navigation | PASS. About, Experience, Education, Projects, Skills and Contact reached their matching fragments. ArrowUp then Enter continued to commit the existing Skills selection. |
| Project search/details/return | PASS. Entering scrape reduced the grid to ScrapeFlow, opening showed the detail and the local return brought the catalogue back. |
| Existing sound toggle | PASS for button and storage. Toggling changed dex-sfx-muted as before. Physical playback and Safari activation were untested. |
| Easter eggs | PASS for exercised outcomes. Konami displayed the notice, applied shiny and logged the console greeting on load. |
| Representative mobile | PASS for established behavior at emulated 390×844. Menu → Projects → detail → catalogue → menu used the existing synthesized tap and back path. Legacy inner scroll remains. |
| Console/network | No uncaught error or unexpected failed request in the exercised preview and regression flows. |

Phase 00’s keyboard interception, click-only cards, route/active divergence, scroll carry-over, stored mute timing and live metadata remain known behaviors. Phase 01 leaves their code paths in place and the valid baseline interactions stay available.

## Visual comparisons

| View | Phase 00 archive served locally | Phase 01 normal production build |
|---|---|---|
| Intro 1440×900 | [Before](screenshots/production-baseline-intro-1440x900.png) | [After](screenshots/production-phase01-intro-1440x900.png) |
| About 1440×900 | [Before](screenshots/production-baseline-about-1440x900.png) | [After](screenshots/production-phase01-about-1440x900.png) |
| Projects 1440×900 | [Before](screenshots/production-baseline-projects-1440x900.png) | [After](screenshots/production-phase01-projects-1440x900.png) |
| ScrapeFlow detail 390×844 | [Before](screenshots/production-baseline-scrapeflow-390x844.png) | [After](screenshots/production-phase01-scrapeflow-390x844.png) |

For raster comparison, held clock/dialogue inputs stable, set reduced motion and masked animated GIFs and the optimized trainer portraits in both copies. All four masked pairs had **zero differing pixels**. Unmasked captures are included above. Optimized WebP portrait responses at widths 128, 256 and 384 had matching SHA-256 hashes at both production ports. Comparing the generated CSS rule maps found no added selectors and no changed rules. The only removed utility, collapse, came from incidental prose scanning and has no application markup matches.

## Quality and isolation

| Exact command | Result |
|---|---|
| git status --short --branch; git rev-parse HEAD; git ls-files --others --exclude-standard | Recorded branch and preserved Phase 00 count. |
| git switch -c redesign/pokedex-v2 | Created the requested local branch at the inspected SHA. |
| node .\node_modules\next\dist\bin\next dev tools/pokedex-preview --hostname 127.0.0.1 --port 3191 | PASS. Local design system rendered. HTTP X-Robots-Tag and meta robots are both noindex, nofollow. The preview’s own Next app is outside the production router. |
| .\node_modules\.bin\tsc.cmd --noEmit --incremental false | PASS, exit 0. |
| npm run lint | PASS, exit 0, zero errors. Same three Phase 00 warnings for Swords, Zap and setActiveId in intro-screen.tsx. |
| npm run build | PASS, exit 0. Same three legacy warnings. First load JS was 201 kB for /, as in Phase 00. The route manifest lists /, the existing 404 and metadata routes. |
| npm run start -- --hostname 127.0.0.1 --port 3192 | PASS. Started the final normal production build for smoke and visual regression checks. |
| npm --prefix $baseline run start -- --hostname 127.0.0.1 --port 3193 | PASS. Baseline pointed to the Phase 00 isolated archive build of the exact starting commit, using current installed dependencies. |
| node .\node_modules\next\dist\bin\next build tools/pokedex-preview | Expected rejection. The project config rejects phases other than next dev. |
| curl.exe -sS -o NUL -w "%{http_code}" against 3192 /design-system, /pokedex-preview, /tools/pokedex-preview | All HTTP 404. Production renders no preview artifacts or links and has no preview route in its manifest. |
| node $env:TEMP/pokedex-phase01-preview.cjs; node $env:TEMP/pokedex-phase01-production.cjs | Existing CDP approach reused via temporary scripts. Covered viewport dimensions, visual controls, fonts, zoom, screenshots and production regression. |
| & 'C:/Users/gupta/.agents/skills/impeccable/scripts/impeccable.cmd' detect --json src/components/dex2 tools/pokedex-preview/app | Completed. One heuristic hit on the intended inset lens detail, reviewed visually. |

No existing test suite or test script was found. Static-export compatibility, live-deployment changes, real-device/audio output, and screen-reader announcements were not tested. No push, commit or deployment took place.
