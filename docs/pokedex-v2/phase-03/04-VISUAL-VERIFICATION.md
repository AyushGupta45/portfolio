# Visual verification

Chrome 158.0.8127.108 rendered the production build on Windows. Fonts and existing raster artwork were allowed to load before the final snapshots. Intro and About fit the available CSS width at all eight requested sizes. The roster width equaled its scroll width at each size, and all primary actions were at least 44px tall.

| Viewport | Intro enclosure W×H | Intro portrait | Intro action W×H | About display usable W×H | About portrait | Roster |
|---|---:|---:|---:|---:|---:|---:|
| 1920×1080 | 960×456 | 208 | 145×44 | 1184×930 | 200 | 6 |
| 1440×900 | 960×456 | 208 | 145×44 | 1088×758 | 200 | 6 |
| 1366×768 | 960×456 | 208 | 145×44 | 1070×633 | 200 | 6 |
| 1280×720 | 960×456 | 208 | 145×44 | 984×588 | 200 | 6 |
| 1024×768 | 960×456 | 208 | 145×44 | 728×633 | 200 | 3 |
| 768×1024 | 720×397 | 181 | 145×44 | 682×904 | 200 | 3 |
| 390×844 | 374×579 | 168 | 322×44 | 354×1158 | 164 | 3 |
| 360×800 | 344×566 | 155 | 292×44 | 324×1176 | 164 | 3 |

Dimensions are CSS pixels rounded for presentation. Portrait values are square sides. About heights below desktop are the full display element because the document owns vertical scroll. Both résumé and Contact were 44px high. At 360×800, the Open action ends at about y=635 inside the initial viewport. At 390×844, both About actions end at about y=653, above the dock. On compact laptop the desktop display scrolls to show lower content with the device header and footer still visible.

## Review and accessibility

The encounter uses a single matte hardware frame. The trainer dominates the art bay, while the two companion shapes flank the base unobtrusively. The new About fits the integrated shell, leads with a 40px desktop / 32px mobile Geist name, and establishes career context before the roster and dialogue. Current body and metadata roles come from Phase 01. A smaller 164px portrait on handheld preserves initial action access. Static sprites avoid continual movement. The artwork enters once and the reduced-motion branch keeps it still.

Verified CSS colors are #282B27 body ink, #66665E supporting ink, #B92D35 action red and #F5F2E9 light label/display. The existing contrast ratios are 12.80:1 for ink on display, 5.17:1 for secondary on display, 5.38:1 for primary action text and 6.77:1 for the blue focus outline against display ivory. Focus snapshots show the outline separated from the red fill. Chrome native zoom at 125% and 200% preserved fit on both pages. The dock did not cover the final dialogue control. Screen-reader announcements and real handheld browsers remain unverified.

The Impeccable source detector produced zero findings. The final profile uses compact text labels next to accessible actions and preserves the measured Phase 02 enclosure. Other layouts keep their incumbent styling. [Build results](05-BUILD-AND-REGRESSION-RESULTS.md)

## Captures

| Subject | Evidence |
|---|---|
| Encounter desktop and compact laptop | [1440](screenshots/encounter-1440x900.png) · [1280](screenshots/encounter-1280x720.png) · [Focused primary action](screenshots/encounter-keyboard-focus-1440x900.png) |
| Encounter tablet and handheld | [768](screenshots/encounter-768x1024.png) · [390](screenshots/encounter-390x844.png) · [360](screenshots/encounter-360x800.png) |
| Startup | [Desktop boot](screenshots/boot-1440x900.png) · [Mobile boot](screenshots/boot-mobile-390x844.png) · [Reduced-motion outcome](screenshots/boot-reduced-motion-outcome-390x844.png) |
| About desktop | [1440](screenshots/about-1440x900.png) · [1280](screenshots/about-1280x720.png) · [Full content](screenshots/about-full-content-1440x1024.png) |
| Profile and focus close-ups | [Hero](screenshots/about-profile-hero-close-up.png) · [Highlights](screenshots/about-highlights-close-up.png) · [Roster](screenshots/about-dream-team-close-up.png) · [Dialogue](screenshots/about-npc-dialogue-1440x900.png) · [Résumé focus](screenshots/about-resume-focus-1440x900.png) |
| About tablet and handheld | [768](screenshots/about-768x1024.png) · [390](screenshots/about-390x844.png) · [Full 390](screenshots/about-full-mobile-390x1324.png) · [360](screenshots/about-360x800.png) · [Mobile Dream team](screenshots/about-mobile-dream-team-390x844.png) |
| Preserved routes and theme | [Projects](screenshots/regression-projects-1440x900.png) · [Experience](screenshots/regression-experience-1440x900.png) · [Gold hardware with About](screenshots/about-konami-alternate-1440x900.png) |

The screenshot directory also includes both changed pages at 1920, 1366 and 1024px. The two full content captures use a taller browser viewport so the normal shell and mobile dock remain intact.
