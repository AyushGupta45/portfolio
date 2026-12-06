# Functional verification

Environment was Chrome 158.0.8127.108 on Windows against the local production server, including touch emulation, keyboard input, native browser zoom and route history. Audio checks observe the existing `dex-sfx` events and stored preference.

## Experience and Education

| Check | Result | Evidence |
|---|---|---|
| Direct routes and shared shell | PASS | Both canonical routes rendered in production using the shared hardware. |
| Employment source integrity | PASS | Systems Engineer, Tata Consultancy Services, Jun 2026 — Present and Current role. The three descriptions render as stored. No employment description was expanded. |
| Academic source integrity | PASS | All four exact qualifications, institutions, periods and scores matched the source. Two SVG emblems rendered. |
| Responsive and focus | PASS | Eight viewport sizes, mobile document scrolling, long-school wrapping and visible native sidebar focus. |
| Legacy migration | PASS | Experience and Education bypass the legacy wrapper. Projects, details, Skills and Contact still use it. |

## Character imagery and profile

| Check | Result | Evidence |
|---|---|---|
| Public compositions | PASS | Root, About, both records, Projects, all 11 detail routes, Skills and Contact rendered without character art or broken images. |
| Public assets and production output | PASS | All 26 old assets return 404. No character names or paths found in the built app output. |
| Portrait and highlights | PASS | Root and About load the original portrait. About has one portrait and the expected 11, TCS, AI & DS highlights. |
| Selected projects, catalogue and Contact | PASS | Native routes passed for ScrapeFlow, MeetAI, TradeSafe, View all projects and Contact. Project links retained the same mounted hardware instance. |
| Résumé | PASS | The retained PDF returned 200 with application/pdf and opened a browser tab from the native link. |
| Keyboard dialogue | PASS | Enter revealed the next line, cycled five distinct lines, returned to the starting line, retained focus and emitted synthesized blip events. |
| Handheld dialogue and reduced motion | PASS | An emulated touch advanced the line at 390px. In reduced motion the new complete text and the live announcement matched immediately. The stored mute preference suppressed sound events in both standard and reduced motion. |
| Responsive and motion preferences | PASS | All four changed screens fit at native Chrome zoom 125% and 200%. Typewriter text is visually hidden from assistive tech while the completed line has an atomic polite announcement. |
| Physical mobile, audible output and screen-reader speech | NOT TESTED | Pointer/touch emulation, DOM semantics, focus and audio events are the observed evidence. |

## Regression and test harness notes

| Check | Result | Evidence |
|---|---|---|
| Startup and skip | PASS | Standard boot measured 820ms from overlay mount to removal. Reduced startup measured 16ms. Keyboard entry, Escape skip and a single startup sound event passed. |
| Persistent shell and navigation | PASS | Sidebar preserved the same hardware node through section changes. Back restored Intro and Forward restored About without boot. The legacy ScrapeFlow fragment resolved to its canonical detail. |
| Mobile Menu | PASS | Touch opened the Menu, inspection found no character imagery, and selecting Education closed the Menu. |
| Catalogue restoration | PASS | Escape restored both a scrolled catalogue position and the originating card's focus. The separate search test restored the query, filtered listing and ScrapeFlow focus. |
| Konami | PASS | The alternate shell and notice appeared, produced no character imagery and toggled back. |
| Browser errors | PASS | The matrix and focused interaction rerun reported zero uncaught exceptions and zero unexpected HTTP error responses. |

The first touch harness aligned an offscreen dialogue control to the nearest viewport edge, where the fixed dock can intercept a synthesized tap. A failed assertion then left Chrome in reduced motion for the next check. The focused follow-up centers controls before dispatch, verifies the hit target and restores standard motion before measuring the boot timer.
