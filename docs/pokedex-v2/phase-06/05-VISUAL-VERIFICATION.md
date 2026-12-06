# Visual verification

All eight sizes were rendered in production Chrome. Widths below are CSS pixels. Skill card width is the first card’s client width. Contact surface width is the email card’s client width. The grid uses available display width to change composition.

| Viewport | Skills display | Skill card width | Columns | Contact surface | Selectable email width |
|---|---:|---:|---:|---:|---:|
| 1920 × 1080 | 1184 | 550 | 2 | 990 | 422 |
| 1440 × 900 | 1088 | 502 | 2 | 990 | 422 |
| 1366 × 768 | 1070 | 501 | 2 | 990 | 422 |
| 1280 × 720 | 984 | 458 | 2 | 934 | 422 |
| 1024 × 768 | 728 | 330 | 2 | 678 | 422 |
| 768 × 1024 | 682 | 307 | 2 | 642 | 422 |
| 390 × 844 | 354 | 320 | 1 | 320 | 240 |
| 360 × 800 | 324 | 290 | 1 | 290 | 210 |

The checked content and controls did not overlap or extend horizontally. The Contact address now breaks at the domain boundary instead of mid-word. Contact’s email buttons and Skills project links measure 44px high. All primary controls and the final résumé row remain reachable at 360px and 390px. Native zoom at 125% and 200% preserved readable labels and focus. At 390px with a simulated 34px bottom safe area, the last Contact content ended at y698 and the dock began at y757. The 28px top inset applied to the stage.

The Skills cards share a consistent heading row, with labels and native evidence links flowing below. The Contact email surface leads the professional links visibly at all sizes. Existing token contrast is 12.80:1 for body ink on ivory, 5.17:1 for secondary text on ivory and 6.77:1 for the blue focus color against ivory. Success and error states have distinct text and icon cues in addition to color.

The earlier sections were reviewed after the shared CSS cleanup. Experience and Education captures match the Phase 05 content pixels, with a difference in the sound button’s visible mute setting. The About capture shows the narrow outer scrollbar already observed in the Phase 05 matrix. Retain that scoping for a future scroll-model review. The selected images, catalogue and representative detail remain in their established compositions.

## Screenshot index

| Surface | Evidence |
|---|---|
| Skills | [Desktop](screenshots/skills-1440x900.png) · [Compact desktop](screenshots/skills-1280x720.png) · [Tablet](screenshots/skills-768x1024.png) · [390px](screenshots/skills-390x844.png) · [360px](screenshots/skills-360x800.png) · [Full content](screenshots/skills-full-840x1114.png) |
| Contact | [Desktop](screenshots/contact-1440x900.png) · [Compact desktop](screenshots/contact-1280x720.png) · [Tablet](screenshots/contact-768x1024.png) · [390px](screenshots/contact-390x844.png) · [360px](screenshots/contact-360x800.png) · [Emulated safe area](screenshots/contact-safe-area-390x844.png) |
| Focus and status | [Skills link focus](screenshots/skills-keyboard-focus-1440x900.png) · [Copy button focus](screenshots/contact-keyboard-focus-1440x900.png) · [Clipboard success](screenshots/contact-clipboard-success-1440x900.png) · [Clipboard rejection](screenshots/contact-clipboard-denied-1440x900.png) |
| Regression | [About](screenshots/regression-about-1440x900.png) · [Experience](screenshots/regression-experience-1440x900.png) · [Education](screenshots/regression-education-1440x900.png) · [Projectdex](screenshots/regression-projects-1440x900.png) · [ScrapeFlow](screenshots/regression-projects-scrapeflow-1440x900.png) · [Mobile menu](screenshots/regression-mobile-menu-390x844.png) · [Konami hardware](screenshots/regression-konami-1440x900.png) |
