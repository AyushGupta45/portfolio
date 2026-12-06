# Production baseline findings

The approved Phase 06 server on localhost port 3198 was inspected before source changes. Chrome loaded all six main sections, all eleven details, Intro, Boot, Not Found, Mobile Menu and both Konami outcomes. The verification harness measured the document, display and enclosure separately. [Before screenshots](08-VISUAL-VERIFICATION.md)

| finding | Classification | Evidence |
|---|---|---|
| About had simultaneous document and display scrolling | Confirmed functional defect | At 1440×900 the document scrollHeight was 992px, while the display measured 758px inside an 852px enclosure. Two decorative or assistive dialogue spans used the enclosure as their absolute containing block. The scrollHeight fell to 900px when a positioning context was applied to the display in the live probe. Changing the display to overflow hidden did not fix the document overflow. |
| Contextual project return appeared twice | Confirmed visual inconsistency | ScrapeFlow at 1440×900 had two rendered return links with identical destination. At 390×844 the one in the detail had a purpose. |
| Open mobile menu crossing to desktop lost navigation focus | Accessibility defect | The dialog closed at the desktop breakpoint and the active element became body, with no visible navigation target. |
| Skills evidence used a diagonal external-style glyph | Visual affordance inconsistency | The links follow internal canonical detail routes. |
| Résumé row implied view through the row icon | Accessibility and visual clarity | Its download sibling was named visibly. Open needed equally direct text. |
| Portrait transfer and unused font declaration | Performance and cleanup | A cold visit transferred 236,699 bytes for the portrait request. VT323 had no active consumers. |
| All contextual visible siblings prefetch automatically | Performance | ScrapeFlow made ten sibling detail prefetches and one useful catalogue prefetch. |
| Dense or short individual records | Intentional | Natural Skills card heights, short Experience and Contact content, and native document flow under the responsive thresholds are approved. |
| Audio and motion | Intentional with one interaction correction | Keep existing timings and sound character. Native Escape and link return shared a destination but previously had no shared repeat guard. |
| Handheld Konami notice was outside the viewport | Confirmed visual defect | At the top of 390×844 About, the notice’s top edge measured y2022. The legacy panel rule overrode the utility’s fixed positioning. |
| Not Found was missing a page heading and had a low-contrast recovery control | Accessibility issue | The 404 label was a paragraph. In the rendered fallback, dark red link text sat on a green fill. |
