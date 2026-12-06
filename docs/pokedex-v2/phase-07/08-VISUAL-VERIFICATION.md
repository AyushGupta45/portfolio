# Visual verification

Production Chrome captured representative desktop, tablet and handheld states for all six sections. The matrix covered the exact eight requested dimensions. The display’s inner scroll no longer creates an outer desktop scrollbar on About.

| About viewport | Final document client / scroll height | Final display client / scroll height | Owner |
|---|---:|---:|---|
| 1920 × 1080 | 1080 / 1080 | 930 / 983 | Display |
| 1440 × 900 | 900 / 900 | 758 / 965 | Display |
| 1366 × 768 | 768 / 768 | 633 / 948 | Display |
| 1280 × 720 | 720 / 720 | 588 / 932 | Display |
| 1024 × 768 | 768 / 768 | 633 / 1307 | Display |
| 768 × 1024 | 1024 / 1486 | 1320 / 1320 | Document |
| 390 × 844 | 844 / 2122 | 1956 / 1956 | Document |
| 360 × 800 | 800 / 2089 | 1923 / 1923 | Document |

Cards retain proportional imagery and readable text. Final handheld content reaches above the dock, including under the emulated bottom safe area. Focus indicators remained visible at 200% zoom and in forced colors. Bridge cases include 1440×559 short desktop and 844×390 emulated mobile landscape. The responsive scroll handoff follows content offsets, which can shift relative to a particular card when column count changes. No physical phone or monitor settings were substituted for emulated evidence.

## Before and after

| Check | Before | After |
|---|---|---|
| About scroll and enclosure | [Desktop About with second scrollbar](screenshots/before-about-scroll-1440x900.png) | [Desktop About with one scrollbar](screenshots/after-about-1440x900.png) |
| Single desktop return | [Duplicate detail actions](screenshots/before-detail-return-1440x900.png) | [Sidebar only](screenshots/after-detail-return-1440x900.png) |
| Handheld detail | [Original detail](screenshots/before-mobile-detail-390x844.png) | [Content return](screenshots/after-mobile-detail-390x844.png) |
| Skills affordance | [Diagonal example icon](screenshots/before-skills-1440x900.png) | [Internal arrow](screenshots/after-skills-1440x900.png) |
| Résumé actions | [Icon-only view cue](screenshots/before-contact-1440x900.png) | [View PDF and Download PDF](screenshots/after-contact-resume-1440x900.png) |
| Intro artwork | [Original portrait](screenshots/before-intro-1440x900.png) | [Lossless portrait derivative](screenshots/after-intro-1440x900.png) |
| Boot | [Approved Boot](screenshots/before-boot-1440x900.png) | [Retained Boot](screenshots/after-boot-1440x900.png) |
| Konami on desktop | [Before](screenshots/before-konami-1440x900.png) | [Fixed notice](screenshots/after-konami-1440x900.png) |
| Konami on handheld | [Notice below the viewport](screenshots/before-mobile-konami-390x844.png) | [Notice above the dock](screenshots/after-mobile-konami-390x844.png) |
| Mobile Menu | [Before](screenshots/before-mobile-menu-390x844.png) | [After](screenshots/after-mobile-menu-390x844.png) |
| Not Found | [Before](screenshots/before-not-found-1440x900.png) | [Native page heading](screenshots/after-not-found-1440x900.png) |

## Responsive evidence

| Main section | Desktop | Tablet | Handheld | Full handheld content |
|---|---|---|---|---|
| About | [1440](screenshots/after-about-1440x900.png) | [768](screenshots/after-about-768x1024.png) | [390](screenshots/after-about-390x844.png) | [Full](screenshots/full-about-390x2122.png) |
| Experience | [1440](screenshots/after-experience-1440x900.png) | [768](screenshots/after-experience-768x1024.png) | [390](screenshots/after-experience-390x844.png) | [Full](screenshots/full-experience-390x860.png) |
| Education | [1440](screenshots/after-education-1440x900.png) | [768](screenshots/after-education-768x1024.png) | [390](screenshots/after-education-390x844.png) | [Full](screenshots/full-education-390x1515.png) |
| Projectdex | [1440](screenshots/after-projects-1440x900.png) | [768](screenshots/after-projects-768x1024.png) | [390](screenshots/after-projects-390x844.png) | [Full](screenshots/full-projects-390x4081.png) |
| Skills | [1440](screenshots/after-skills-1440x900.png) | [768](screenshots/after-skills-768x1024.png) | [390](screenshots/after-skills-390x844.png) | [Full](screenshots/full-skills-390x1714.png) |
| Contact | [1440](screenshots/after-contact-1440x900.png) | [768](screenshots/after-contact-768x1024.png) | [390](screenshots/after-contact-390x844.png) | [Full](screenshots/full-contact-390x844.png) |

[Focus after resize](screenshots/after-breakpoint-focus-1440x900.png) · [Open menu after narrowing](screenshots/after-mobile-menu-390x820.png) · [Forced colors](screenshots/forced-colors-focus-1440x900.png) · [Safe-area Contact](screenshots/safe-area-contact-390x844.png) · [Landscape Contact](screenshots/landscape-contact-844x390.png) · [Short desktop](screenshots/short-desktop-about-1440x559.png) · [200% zoom](screenshots/zoom-200-contact-1440x900.png)
