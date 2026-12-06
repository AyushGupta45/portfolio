# Shell and layout

## Composition

The (dex) App Router layout mounts one .dex2 device boundary and swaps only the inner route content. The matte red enclosure holds a 60px hardware header, one integrated display, and a 30px footer. The recessed optic combines the Phase 01 blue lens with a thin retaining ring and dark-red mount, with amber and green LEDs beside the pixel wordmark. The header carries V.02 and a 44×44px named sound button. Mount and optic are decorative.

The sidebar has the 32px Poké Ball, Trainer File and ID / 001 above one divider. The only primary navigation is six numbered links generated from BAG_ITEMS, with 44px rows. A chevron, heavier text and aria-current identify the current section. The offset blue outline is independent of selection. The footer shows System ready, the current section and real keyboard hints on desktop. Details add Esc → Projects. Touch layouts omit keyboard hints.

The display uses the existing Surface primitive and Phase 01 ivory. Inside it, ContentPanel applies .theme-pixel.dex-legacy to the old composition and remaps the same light palette variables formerly provided by PixelPanel. It skips the legacy outer frame, accent title strip, duplicate Back control and CRT wipe. Legacy body typography, art and inner cards remain, including the small-screen horizontal technology strip inside About. Cursor and scrollbar rules are scoped away from new shell controls. The project grid keeps its card composition and adapts between one, two or three columns based on display width.

Shared Phase 01 pieces include Lens, LED, IconButton, Status, NavItem, Poké Ball emblem, KeyHint, Surface and the established typography classes. No duplicate fonts, new dependencies or new color system were introduced. The alternate shell uses gold hardware values and dark ink for accessible controls. The normal palette stays approved.

## Measured responsive geometry

Measurements are CSS px at the named viewport and describe the About capture. Display dimensions include its padding. Heights at tablet/phone describe the full content element because the document is its scroll owner. The footer and header are 30px and 60px at all measured viewports. Desktop nav targets are 177×44 or 157×44, and the visible compact controls remain at least 44px tall.

| Viewport | Enclosure W×H | Sidebar | Display W×H | Navigation target |
|---|---:|---:|---:|---:|
| 1920×1080 | 1440×1024 | 210 | 1194×930 | 177×44 |
| 1440×900 | 1344×852 | 210 | 1098×758 | 177×44 |
| 1366×768 | 1302×727 | 190 | 1080×633 | 157×44 |
| 1280×720 | 1216×682 | 190 | 994×588 | 157×44 |
| 1024×768 | 960×727 | 190 | 738×633 | 157×44 |
| 768×1024 | 710×1853 | Dock | 682×1759 | 162×44 |
| 390×844 | 374×1917 | Dock | 354×1823 | 116×44 |
| 360×800 | 344×2011 | Dock | 324×1917 | 106×44 |

Legacy font and asset loading can change document height slightly. Test outcomes and capture states are in [visual verification](04-VISUAL-VERIFICATION.md).

## Phase 00 comparison

| Viewport | Phase 00 Projects scroll height → Phase 02 display height | Change |
|---|---:|---:|
| 1920×1080 | 897 → 930px | +33px |
| 1440×900 | 717 → 758px | +41px |
| 1366×768 | 585 → 633px | +48px |
| 1280×720 | 537 → 588px | +51px |
| 1024×768 | 592 → 633px | +41px |

The desktop sidebar shrank from 240px to 210 or 190px. At the three compact laptop widths, the display's outer width also grew by approximately 27–34px. The 1440px maximum enclosure trades some horizontal space for usable reading measure at 1920px, and the 1440×900 display width is 22px narrower with thicker outer margins. At 768px and handheld widths the initial area remains visible while long content scrolls the document. The fixed bottom dock reserves space after the device so its final content is reachable. The modal remains a separate, independently scrollable layer only if its six options do not all fit.

[Phase 00 measurements](../phase-00/05-BASELINE-VERIFICATION.md#responsive-baseline-and-screenshots) · [Implementation CSS](../../../src/components/bag/device-shell.css)
