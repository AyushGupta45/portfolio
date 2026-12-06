# Visual verification

Production Chrome on Windows was used for the eight viewport sizes. Content widths below are CSS pixels inside the display. The Experience column is the employment surface width. Education is the primary academic surface width. Intro measures the inner encounter before its panel padding. Native scrollbars can reduce the available width by 10px on a long route.

| Viewport | Intro | About | Experience | Education |
|---|---:|---:|---:|---:|
| 1920 × 1080 | 924 | 1120 | 880 | 1088 |
| 1440 × 900 | 924 | 1024 | 816 | 1024 |
| 1366 × 768 | 928 | 1012 | 814 | 1022 |
| 1280 × 720 | 928 | 926 | 728 | 936 |
| 1024 × 768 | 928 | 670 | 664 | 680 |
| 768 × 1024 | 692 | 644 | 628 | 634 |
| 390 × 844 | 354 | 322 | 306 | 322 |
| 360 × 800 | 324 | 292 | 276 | 292 |

No document, display or measured record had horizontal overflow. All four changed surfaces also fit at 125% and 200% native browser zoom. The Intro action and measured primary controls are 44 CSS px high. The titles use 32px desktop or 28px handheld on the records pages. Major academic grades use 30px on wider displays and 26px in the handheld layout. The degree's long institution name wraps onto multiple lines at 360px with the grade immediately below it. The mobile dock leaves the final content reachable in native document flow. On desktop, the records remain in the shell’s existing scrolling display.

The first browser pass showed missing list markers after the CSS reset and a slight difference in the two grade dividers' horizontal alignment. Explicit list-marker styling and a wider shared grade-track minimum resolved these. The portrait alone balanced the Intro artwork bay without additional illustrations. The short Experience history intentionally leaves display space after the last real record. Education uses smaller earlier-schooling records to preserve the page hierarchy.

## Approval captures

| Surface | Screenshots |
|---|---|
| Experience | [1440 × 900](screenshots/experience-1440x900.png) · [1280 × 720](screenshots/experience-1280x720.png) · [768 × 1024](screenshots/experience-768x1024.png) · [390 × 844](screenshots/experience-390x844.png) · [360 × 800](screenshots/experience-360x800.png) |
| Experience details | [Employment record](screenshots/experience-employment-record.png) · [Sidebar keyboard focus](screenshots/experience-keyboard-focus-1440x900.png) |
| Education | [1440 × 900](screenshots/education-1440x900.png) · [1280 × 720](screenshots/education-1280x720.png) · [768 × 1024](screenshots/education-768x1024.png) · [390 × 844](screenshots/education-390x844.png) · [360 × 800](screenshots/education-360x800.png) |
| Education details | [Full records](screenshots/education-full-records-1440x1120.png) · [Emblem and grade](screenshots/education-emblem-and-grade.png) · [Earlier education](screenshots/education-earlier-records.png) |
| Intro | [Desktop](screenshots/intro-1440x900.png) · [Mobile](screenshots/intro-390x844.png) |
| About | [Desktop](screenshots/about-1440x900.png) · [Mobile](screenshots/about-390x844.png) · [Selected projects](screenshots/about-selected-projects.png) · [Mobile projects and dialogue](screenshots/about-mobile-projects-and-dialogue-390x844.png) · [Dialogue keyboard focus](screenshots/about-dialogue-keyboard-1440x900.png) |
| Regression | [Catalogue](screenshots/regression-projects-1440x900.png) · [ScrapeFlow](screenshots/regression-projects-scrapeflow-1440x900.png) · [Skills](screenshots/regression-skills-1440x900.png) · [Contact](screenshots/regression-contact-1440x900.png) · [Alternate hardware](screenshots/regression-konami-hardware-1440x900.png) |

The Intro replacement-illustration capture is inapplicable because the portrait-only composition was selected. Physical mobile display and assistive-technology rendering were outside the browser matrix.
