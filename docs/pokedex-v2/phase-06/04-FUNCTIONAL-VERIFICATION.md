# Functional verification

Production Chrome 158.0.8127.108 on Windows was used for native keyboard and pointer input, emulated touch, browser permission changes, the clipboard and zoom. Scope covers the migrated panels and targeted regressions.

| Check | Result | Evidence |
|---|---|---|
| Skills and Contact routes | PASS | Direct entry, refresh, sidebar Down Arrow and Enter, and browser Back and Forward. The same shell node persisted between panels. |
| Skills content | PASS | 41 unique labels match the pre-migration data. The six headings and 31 decorative logo marks rendered. No old proficiency labels were present. |
| Public project evidence | PASS | Native keyboard links reached MeetAI, AssignmentHub and ScrapeFlow. Browser Back returned to Skills. Each example has an exact technology match in both records. |
| Accessible Contact actions | PASS | Send and Copy email plus GitHub, LinkedIn and résumé actions are native controls. Copy retains focus, and status uses a persistent atomic live region. The address remains selectable. |
| Email invocation | PASS | Enter dispatched a trusted click on the native mailto link with the exact owner address. No external message was sent. |
| Exact copy, rejected and unavailable clipboard | PASS | Browser clipboard contents exactly matched the address after success. Real permission denial and the absent-API branch exposed the failure text without a success state. |
| Professional links | PARTIAL | Both links opened new tabs at the matching typed profile URLs and preserved Contact. GitHub returned HTTP 200. LinkedIn returned HTTP 999 to the automated network probe, so viewing the external profile is unverified. |
| PDF open and download | PASS | The preserved PDF opened in a separate tab. The native download matched the served PDF bytes. |
| Mobile Menu, mute and reduced motion | PASS | Touch selected Contact and closed the menu. A muted touch copy under reduced motion succeeded with no sound events or status animation. |
| Intro, Boot and legacy fragment | PASS | Enter opened the encounter, Escape skipped Boot, and direct entry bypassed Boot. Normal Boot took 831ms on the final browser pass. Muted startup was silent. Unmuted startup emitted one boot event. A legacy Contact fragment resolved to the canonical route. |
| Previous panels | PASS | About featured cards, all five dialogue lines, count-free Freelance Developer record and Education rendered. No changes to their authored source or data. |
| Project navigation and return | PASS | The catalogue search survived a sibling transition and explicit return. A deeper card returned its originating focus and saved scroll. About-origin TradeSafe returned to its original card. |
| Konami and release boundary | PASS | Alternate hardware and notice appeared, then toggled off. Both restricted details preserved noindex, no sitemap appearance, and absent public screenshots or source/demo actions. Production excluded the removed character assets and development preview URLs. |
| Browser zoom and target size | PASS | The eight requested sizes and native 125%/200% zoom showed no document or display overflow. Contact primary and Skills evidence controls met 44 CSS px. |
| Safe area, Not Found and dev isolation | PASS | Emulated 28px top and 34px bottom insets kept Contact reachable. The custom Not Found composition rendered on a deliberate 404. The isolated specimen still returned 200 with noindex and nofollow. |
| Physical devices, actual email delivery, audible playback and screen-reader speech | NOT TESTED | These checks are outside the automated evidence. Emulated touch, DOM accessibility and synthesized event behavior were verified. |

The first visual pass at 360px exposed an unattractive mid-domain wrap even though geometry checks passed. The final email renderer inserts a break opportunity before the domain and preserves exactly the same address and clipboard text. No application failures remained in the scoped browser run. [Visual results](05-VISUAL-VERIFICATION.md)
