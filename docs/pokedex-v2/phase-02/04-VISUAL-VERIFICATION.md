# Visual verification

Chromium on Windows rendered build screenshots at 1920×1080, 1440×900, 1366×768, 1280×720, 1024×768, 768×1024, 390×844 and 360×800. The 390 and 360 viewports use touch emulation. [Measured geometry](01-SHELL-AND-LAYOUT.md#measured-responsive-geometry)

## Review

The enclosure is matte and compact, with a recognizable optical lens, two understated LEDs, pixel wordmark and ivory display. The smaller sidebar creates a clear visual hierarchy for Trainer File and its six numbered rows. The dock and dialog give the tablet and small views an intentional handheld treatment. The inset display frame is singular and the scoped scrollbars are neutral. The typography, radius and shell palette retain the approved Phase 01 roles. Current content panels still contain their legacy pixel compositions. They are visible and usable in the screenshots and have their own later phases.

No horizontal page overflow was found in the eight tested About views. The catalogue was checked on desktop and handheld, and the project screenshot was decoded before capture. Focus outlines were visible against ivory, selected red navigation and red hardware. Ivory against the standard red hardware is 5.38:1, and dark blue against sidebar ivory is 5.96:1. Current destination also has an aria-current value, stronger type and an indicator. The solid muted sound icon/state also has a labelled toggle and changing action description.

The Impeccable source detector returned zero findings on DeviceShell, its styles and the changed Projectdex panel. Native Chrome zoom at 125% kept the desktop controls; 200% switched to the dock. Neither introduced horizontal overflow. Reduced motion removed shell transitions and skipped the boot overlay as before. Emulated 28px top and 34px bottom safe areas produced matching stage and dock padding. Native device browser and screen-reader behavior remain unverified.

## Approval screenshots

| Subject | Files |
|---|---|
| Wide and desktop shell | [1920 About](screenshots/shell-about-1920x1080.png) · [1440 About](screenshots/shell-about-1440x900.png) · [1366 About](screenshots/shell-about-1366x768.png) · [1280 About](screenshots/shell-about-1280x720.png) |
| Catalogue and detail | [Desktop Projects](screenshots/shell-projects-1440x900.png) · [Desktop ScrapeFlow](screenshots/shell-scrapeflow-1440x900.png) |
| Close-ups | [Hardware](screenshots/hardware-header-close-up.png) · [Trainer File](screenshots/trainer-file-sidebar-close-up.png) · [Active nav](screenshots/active-navigation-close-up.png) |
| Keyboard and sound | [Focus distinct from selection](screenshots/sidebar-keyboard-focus-1440x900.png) · [Active plus focus](screenshots/active-plus-keyboard-focus-1440x900.png) · [Muted hardware focus](screenshots/sound-muted-focus-1440x900.png) · [Gold shell](screenshots/konami-gold-shell-1440x900.png) |
| Tablet sizes | [1024](screenshots/shell-about-1024x768.png) · [768](screenshots/shell-about-768x1024.png) |
| Handheld content | [390 About / Profile](screenshots/shell-about-390x844.png) · [390 Projects / Work](screenshots/shell-projects-390x844.png) · [390 ScrapeFlow](screenshots/shell-scrapeflow-390x844.png) · [360 compact shell](screenshots/shell-about-360x800.png) |
| Handheld menu and scroll | [Menu open](screenshots/mobile-menu-open-390x844.png) · [Menu current section](screenshots/mobile-menu-active-contact-390x844.png) · [End of catalogue](screenshots/mobile-projects-end-of-scroll-390x844.png) |
| Preserved lifecycle | [Intro](screenshots/intro-1440x900.png) · [Boot](screenshots/boot-sequence-1440x900.png) · [Handoff](screenshots/transition-after-boot-1440x900.png) |
