# Design tokens

## Architecture

[The scoped CSS contract](../../../src/components/dex2/tokens.css) is the authority. Import it once where adoption begins, alongside [primitive styles](../../../src/components/dex2/primitives.css), and use a .dex2 boundary. The boundary sets the font, canvas and color scheme and supplies variables by inheritance. Production has no import or matching boundary in Phase 01. CSS declarations also support Tailwind v4 arbitrary values such as bg-(--dex2-display) or gap-(--dex2-space-16), without a parallel theme map or JavaScript provider. A future component may set a local alias if a variant requires it.

Each table below omits the common --dex2- prefix. Role classes use the dex2- prefix. CSS provides pixel-independent rem type and spacing. Pixel dimensions below assume a 16px root font.

## Colors

| Primitive suffix | Value | Primitive suffix | Value |
|---|---|---|---|
| red-shell | #B92D35 | red-hardware | #D03D43 |
| red-recess | #92272D | ivory-display | #F5F2E9 |
| ivory-sidebar | #E8E4D9 | ivory-secondary | #EAE6DA |
| ivory-divider | #D4CEC0 | ink | #282B27 |
| ink-secondary | #66665E | blue-lens | #429ACD |
| amber-led | #F2CB61 | green-led | #8CC995 |
| type-fire | #E8C4B4 | type-water | #C7D8E2 |
| type-grass | #D5DFCD | type-electric | #E9DFB4 |
| type-psychic | #DDD2E4 | type-steel | #D3D9DC |
| type-ground | #DFCEB8 | type-normal | #DFD9D0 |

| Semantic suffix | Source or value | Intended use |
|---|---|---|
| hardware, hardware-inset, hardware-recess | red-shell, red-hardware, red-recess | Physical layers |
| display, sidebar, surface-secondary | ivory-display, ivory-sidebar, ivory-secondary | Content layers |
| text; text-secondary, text-muted | ink; ink-secondary | Content and metadata |
| action-primary, action-primary-text | red-shell, ivory-display | Primary action background and label |
| action-primary-hover | 50% sRGB mix of shell / recess, rendered #A62A31 | Primary or selected row hover |
| action-primary-pressed | red-recess | Primary press |
| action-secondary, action-secondary-border | ivory-display, border-strong | Outlined action |
| nav-active, nav-hover | action-primary, display | Selected or hovered inactive row |
| hover, pressed | ivory-secondary, ivory-sidebar | General interaction surfaces |
| focus, focus-on-hardware | #235978, ivory-display | Offset outline on light or hardware surfaces |
| disabled-background, disabled-foreground | ivory-sidebar, ink-secondary | Native disabled appearance |
| border, border-strong | ivory-divider, #827C70 | Subtle boundaries vs. control-identifying boundaries |
| success, warning, error, status-text | green-led, amber-led, type-fire, text | Status surfaces with dark labels and functional icons |
| shadow-hardware | 0 8px 24px rgb(40 43 39 / 14%) | Hardware lift |
| shadow-recess | inset 0 2px 5px rgb(40 43 39 / 20%) | Display recess |

## Contrast

Chromium-computed CSS colors were rasterized into sRGB and evaluated using WCAG relative luminance. Ratios rounded to two decimals. [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

| Pairing | Ratio | Use |
|---|---:|---|
| Primary ink on display / sidebar / secondary | 12.80 / 11.28 / 11.49 | Body and controls |
| Secondary or placeholder on display / sidebar / secondary | 5.17 / 4.56 / 4.64 | Metadata, secondary text and searches |
| Ivory on red action / hover / press | 5.38 / 6.26 / 7.36 | Ordinary button labels and active navigation |
| Disabled label on disabled ivory | 4.56 | Disabled label remains readable |
| Strong border on display / sidebar / secondary | 3.70 / 3.26 / 3.32 | Control and keycap boundaries |
| Blue focus on display / sidebar / secondary | 6.77 / 5.96 / 6.07 | Contrast to the surface outside the outline |
| Ivory focus on shell / inner / recess | 5.38 / 4.23 / 7.36 | Available for controls on hardware in later phases |
| Shell-red current row against sidebar | 4.74 | Selection is also identified by font weight, marker and aria-current |
| Ink on success / warning / error | 7.44 / 9.21 / 8.86 | Status with icons and visible text |
| Ink on Fire / Water / Grass / Electric | 8.86 / 9.79 / 10.42 / 10.70 | Type-label text |
| Ink on Psychic / Steel / Ground / Normal | 9.84 / 10.05 / 9.32 / 10.22 | Type-label text |
| Decorative lens on display | 2.79 | Decoration only |

The blue lens is insufficient for a light-surface focus outline, so the system uses the darker #235978 semantic focus token. The subtle divider is decorative and #827C70 identifies outlines where required. Small ivory text on the secondary red hardware would measure 4.23:1, so the specimen places its small label on the shell red surround at 5.38:1. Status colors carry dark ink and never encode the status alone. Focus uses an offset to put high-contrast blue adjacent to the supporting surface even when an item is already red. These sampled pairings apply within their listed contexts.

## Typography

Font suffixes font-interface, font-metadata and font-retro alias the existing --font-geist-sans, --font-geist-mono and --font-press-start variables. Next/font provides local request URLs, declares font-display swap and sets metric-aware fallbacks. Geist and Geist Mono expose 100–900. Press Start 2P uses its native 400. The preview uses the same font families and variable names as the current site on an independent page. That allows the established root today, and a future migrated root, to satisfy the shared CSS without duplicate face declarations on either page.

Token pattern is --dex2-type-{role}-{size,weight,leading,tracking}. E.g. --dex2-type-page-heading-size. For headings keep the element appropriate to the document order and apply the role class. The compact metadata size token is --dex2-font-size-metadata-compact, available via data-compact.

| Role and class suffix | Handheld / tablet / desktop size | Weight | Leading | Tracking |
|---|---:|---:|---:|---|
| intro-name | 36 / 40 / 48px | 600 | 1.1 | -0.035em |
| about-name | 32 / 36 / 40px | 600 | 1.15 | -0.035em |
| page-heading | 28 / 28 / 32px | 600 | 1.2 | -0.025em |
| section-heading | 20 / 22 / 22px | 600 | 1.3 | -0.015em |
| project-title | 20px | 600 | 1.3 | -0.015em |
| card-heading | 16px | 600 | 1.4 | normal |
| body | 15px | 400 | 1.65 | normal |
| navigation | 14px | 500 | 1.4 | normal |
| button | 13px | 500 | 1.4 | normal |
| secondary | 13px | 400 | 1.5 | normal |
| metadata | 12px, 11px compact | 400 | 1.5 | 0.08em |
| brand | 12 / 12 / 14px | 400 | 1.5 | normal |

## Spacing, layout and material

- --dex2-space-{4,8,12,16,24,32,40,48,64} represents 0.25, 0.5, 0.75, 1, 1.5, 2, 2.5, 3 and 4rem respectively.
- --dex2-radius-{shell,hardware,display,card,button,nav,label,round} represents 18px, 12px, 8px, 6px, 4px, button radius, 3px and 50%. --dex2-border-width is 1px. --dex2-focus-width and --dex2-focus-offset are 2px and 3px.
- --dex2-layout-max-width is 90rem (1440px). Sidebar values --dex2-layout-sidebar-standard and --dex2-layout-sidebar-compact are 13.125rem and 11.875rem (210px and 190px). --dex2-layout-sidebar is assigned at desktop widths. --dex2-layout-sidebar-padding is 16px.
- --dex2-layout-header, --dex2-layout-footer and --dex2-layout-nav-item are 60px, 30px and 44px equivalent. --dex2-target-min is max(44px, 2.75rem). --dex2-icon-size and --dex2-icon-size-large are 16px/20px equivalent; --dex2-icon-stroke is 1.65.
- --dex2-layout-content-{handheld,compact,spacious} alias space 16, 24, 32. The three geometry roles below are --dex2-layout-shell, --dex2-layout-content-padding and --dex2-layout-outer-margin. Tablet and handheld intentionally omit a permanent sidebar width.
- Responsiveness is scope-based via media query overrides. Focus outlines, 1px borders, radii, shell thickness, and 1px press transform are physically fixed; typography, content spacing, layout widths and control minimums follow the root type size.

| Width | Shell / content padding / outer margin | Sidebar reference |
|---|---|---|
| Below 768px | 8 / 16 / 16px | No persistent sidebar |
| 768–1023px | 12 / 24 / 24px | Tablet navigation treatment to be decided |
| 1024–1439px | 14 / 24 / 32px | 190px |
| 1440px and above | 16 / 32 / 48px | 210px |

## Motion

| Suffix | Value |
|---|---|
| motion-press, motion-hover, motion-tooltip | 100, 120, 120ms |
| motion-nav, motion-return | 160, 180ms |
| motion-section, motion-open | 200, 220ms |
| motion-boot-min, motion-boot, motion-boot-max | 600, 800, 1000ms |
| ease-standard | cubic-bezier(0.2, 0, 0, 1) |
| ease-entrance | cubic-bezier(0.16, 1, 0.3, 1) |
| ease-exit | cubic-bezier(0.4, 0, 1, 1) |

Reduced motion zeroes nonessential interaction/boot durations, removes the press translation and disables the preview entrance outright. Range limits remain available for an eventual boot policy. The standard focus outline appears immediately. Production GSAP and motion remain outside the scope.
