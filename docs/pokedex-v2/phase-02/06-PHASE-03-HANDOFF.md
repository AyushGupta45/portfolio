# Phase 03 handoff

The hardware and routes are wired through [the shared App Router layout](../../../src/app/(dex)/layout.tsx) and [DeviceShell](../../../src/components/bag/device-shell.tsx). The route group can keep its shared shell while the root encounter and About panel change. [Navigation contract](02-NAVIGATION-CONTRACT.md)

| Entry point | Phase 03 relevance |
|---|---|
| src/app/page.tsx | Root entry and prepaint support for old fragment links. |
| src/components/bag/bag-app.tsx | Intro orchestration, native routing after Boot, legacy client replacement and Intro-only ambient effects. |
| src/components/bag/intro-screen.tsx | Existing encounter composition, portrait, companions, animation and Enter behavior. |
| src/components/bag/boot-sequence.tsx | Preserved visual and existing timing. The host plays the one startup jingle during user activation. |
| src/app/(dex)/about/page.tsx | Canonical server entry and metadata. |
| src/components/bag/content-panel.tsx | Selects the existing panel and applies the temporary .theme-pixel.dex-legacy scope. |
| src/components/bag/panels/trainer-profile-panel.tsx and src/components/pixel/trainer-profile.tsx | Current About renderer, companion roster and clickable NPC dialogue. |
| src/components/pixel/pixel-avatar.tsx and src/data/dream-team.ts | Existing portrait and sprites. Reuse confirmed assets and preserve dialogue where applicable. |
| src/components/dex2/ | Approved tokens, type roles and controls. The production layout already loads the styles. The preview remains a separate app. |

Proposed Phase 03 sequence after approval:

1. Keep / as the encounter, preserve legacy prepaint/replacement, and keep direct /about and project links independent of Boot.
2. Replace the root encounter presentation while retaining the existing artwork and keyboard activation. Preserve sound preference bootstrap and the single audio trigger.
3. Apply the approved shorter boot experience only within Phase 03. Verify existing skip behavior and reduced motion.
4. Replace the About composition and remove its legacy scope once its children adopt the new tokens. Retain the sole About portrait and preserve companion/dialogue behavior.
5. Verify native navigation, Intro keyboard focus handoff, the 360/390 layouts and preserved Easter eggs.

The incumbent Intro motion and most legacy panel CSS remain intentional staging. Avoid removing shared legacy selectors while Experience, Education, Projects, Skills or Contact still consume them. Contextual project navigation and employer publication clearance are still open. Confirm the future Intro/Boot presentation, current résumé and professional summary before those are changed. Phase 03 has not started.
