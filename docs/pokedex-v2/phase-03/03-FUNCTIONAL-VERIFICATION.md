# Functional verification

Production-mode Chrome 158.0.8127.108 on Windows was used for keyboard, pointer, touch emulation, resize, native zoom, actual static asset loading and route checks. The scoped matrix below uses state-level sound events. [Build and commands](05-BUILD-AND-REGRESSION-RESULTS.md)

## Encounter and Boot

| Check | Result | Evidence |
|---|---|---|
| Fresh root visit | PASS | Root displayed the encounter and loaded the trainer portrait, Pikachu and Lucario. |
| Open Pokédex pointer activation | PASS | Mouse and synthesized touch opened the startup display. |
| Enter activation | PASS | Body Enter and native focused-button Enter both initiated boot. |
| Native focused-control behavior | PASS | Tab reached Open Pokédex and displayed the outline. The body shortcut leaves focused controls to native behavior. |
| Repeat protection | PASS | Repeated activation within the same start produced one boot event and one destination. |
| Boot completion and duration | PASS | Configured 800ms, measured 835ms from overlay insertion to removal on the production run. |
| Skip behavior | PASS | Escape and the native Skip startup action handed off to About before the timer. |
| Reduced motion | PASS | Artwork animation computed to none. The route handed off in about 25ms of observed boot state. |
| Correct route | PASS | All tested activation paths navigated to /about. Keyboard entry focused main. |
| Muted startup | PASS | Persistent mute yielded zero dex-sfx events including under reduced motion. |
| Unmuted startup | PASS | Activation produced exactly one boot event. |
| Direct and refresh bypass | PASS | Native About and representative project entry and refresh displayed content without boot. |
| Legacy fragment bypass | PASS | Root #about and #projects/scrapeflow replaced to the native locations without replay. |

## About

| Check | Result | Evidence |
|---|---|---|
| Original portrait | PASS | One decoded personal portrait from the existing /me.png. |
| Original Pokémon pixel art | PASS | Eight visible uses across Intro and About loaded. Six stills matched decoded first frames byte-for-byte in RGBA. |
| Six companions and ordering | PASS | Pikachu, Charizard, Greninja, Infernape, Gengar and Lucario. |
| View résumé | PASS | Native link opened the retained PDF in a new tab. HTTP 200, application/pdf, valid PDF signature and 153,700 bytes. |
| Contact | PASS | Keyboard Enter followed the native link to /contact and retained the same device element. |
| Factual highlights | PASS | 11, TCS and AI & DS rendered from the curated registry and verified career/education records. |
| Optional interactive highlights | NOT TESTED | They are intentionally informational, and ordinary links are reserved for actual destinations/actions. |
| NPC dialogue | PASS | Enter cycled all five existing phrases and returned to the randomized opening line. Native focus stayed on the button. |
| Keyboard/accessibility focus | PASS | Tab/Enter, action names, a visible dark-blue outline, live-region markup and single visible h1. |
| Mobile document scrolling and reachable controls | PASS | Dialogue remains reachable above the fixed Phase 02 dock. |
| Responsive companion wrapping | PASS | Six columns at spacious widths, three at compact/tablet/390/360, and no horizontal roster scrolling. |
| No legacy strip or duplicate portrait | PASS | About has no .dex-legacy wrapper or technology strip. Sidebar contains no trainer image. |

## Targeted Phase 02 regression

| Check | Result | Evidence |
|---|---|---|
| Shared shell and primary nav | PASS | Same DOM shell instance through About, Experience, Projects and Contact; existing keyboard/routes remain usable. |
| Mobile Menu | PASS | Opened at 390px, selected Education and closed cleanly. |
| Search and representative detail | PASS | “scrape” filtered the catalogue; native anchor opened ScrapeFlow. |
| Project return | PASS | Escape retained “scrape” and restored focus to the ScrapeFlow card. |
| Back and Forward | PASS | Initial About returned to the root encounter on Back. Forward restored About without boot. |
| Sound preference | PASS | Muted flag survived new documents and navigation. |
| Konami | PASS | Gold shell and notice both appeared with redesigned About, then toggled off. |
| Unchanged legacy sections | PASS | Experience and Projects retained their existing appearance in screenshots and code. Representative unchanged routes returned HTTP 200. |
| Development preview isolation | PASS | Production preview paths returned 404, and the separate design app still returned noindex. |

The final production CDP run reported no uncaught exceptions or failed network responses. The first rendered pass found a mobile highlight label wrapping mid-word at 390px: load /about at 390×844 and scroll to the highlight strip. It was corrected by using the shorter “Academic field” label and recaptured. No final functional failures were observed in the scoped matrix. Audible playback, physical mobile browser behavior, screen-reader output and static export were not exercised.
