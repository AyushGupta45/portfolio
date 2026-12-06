# Functional verification

Production Chrome 158 on Windows was used for pointer, keyboard, emulated touch and native browser zoom. Browser assertions inspect the mounted page, history behavior, responsive geometry and project assets.

| Check | Result | Evidence |
|---|---|---|
| Catalogue inventory and curation | PASS | All eleven card links rendered, with three featured entries and stable registry numbers. Search and group ordering retained the same detail numbering. |
| Search and no result | PASS | Name search for “scrape”, technology search for “PostgreSQL”, clear, empty state and count passed. ArrowDown in the search field kept input focus. No optional filters were implemented. |
| Card accessibility and native links | PASS | Keyboard Enter follows a named native link. Visible focus captured. The middle button opened a separate tab and left About in place. Cards have one interactive element each. |
| All detail routes | PASS | Direct URLs and refreshes showed the correct project with the expected number and canonical metadata. Nine real images decoded. The two text-led restricted records exposed no image or action. Titles precede images. No empty sections or project legacy wrapper were found. |
| External links | PASS | All 13 checked-in demo/source destinations returned HTTP 200. Present links use new-tab semantics. Internal behavior after opening external apps was outside scope. |
| Employer boundary | PASS | EduTract and Guardian Bank Chatbot retained noindex, follow, canonical paths and sitemap exclusions. No source, live link or screenshot was added. |
| Contextual navigation | PASS | Detail sidebar showed the active project and permitted sibling traversal. Down Arrow moved to the next link, and Enter followed it. Catalogue retained its normal six-section navigation. |
| Catalogue return | PASS | Query and originating focus survived a sibling transition and explicit Escape. Pointer return restored the measured 574px catalogue scroll position and its originating bottom card. |
| About return | PASS | After choosing MeetAI, navigating to TradeSafe and pressing Escape, About restored the original MeetAI card and its 237px scroll. Forward reopened TradeSafe with the same About context. Mobile touch entry and return restored the card as well. |
| Direct link and browser history | PASS | A direct detail returned to Projectdex. Native Back and Forward worked across siblings and source pages. Direct detail loads and refreshes bypassed boot. |
| About and dialogue | PASS | The three actual selected-project images rendered. Canonical links and Contact worked, and the existing PDF opened in a separate tab. The five dialogue phrases cycled, and reduced motion revealed a complete line immediately. |
| Employment | PASS | TCS remained current and first. Freelance Developer, Self-employed and 2023–2025 rendered in the second record with the exact count-free description. No client or outcome claim was added. |
| Startup flow, mute and legacy fragment | PASS | Keyboard activation measured 824ms from startup overlay mount to removal on the final build. Escape skip worked. One unmuted startup event was observed and the persisted mute suppressed startup events. Legacy ScrapeFlow fragment migrated directly to detail. |
| Responsive fit | PASS | All eight viewports and 125%/200% Chrome zoom. No measured page, display or card overflow. Primary interaction targets measured at least 44px high. |
| Education, Skills and Contact | PASS | All responded in production. Education's components and data are unchanged. Skills and Contact retain their legacy wrapper. Contact copied the address in the browser. Mobile Menu activation, Escape priority and close-on-selection passed. Konami applied the alternate hardware and restored standard hardware. |
| Character removal and preview isolation | PASS | Production excluded development preview paths and the removed Pikachu asset. No character assets were added. |
| Physical-device, screen-reader speech, audible audio and static export | NOT TESTED | Browser emulation, native focus, live-region markup and synthesized event timing define the observed scope. |

During the first full-page capture, Spotify Clone and Wanderlust remained undecoded at 900px and 1000px in Headless Chrome, even though desktop captures and both detail routes loaded. The catalogue now uses eager loading for its nine optimized screenshots. About and detail retain scoped lazy loading. The final full catalogue verified that all nine images decoded, and the main browser run reported no uncaught JavaScript exceptions or unexpected HTTP errors. Approved color tokens yield 12.80:1 for body ink on ivory, 5.17:1 for secondary ink on ivory, 4.64:1 for secondary ink on the featured surface, and 6.77:1 for blue focus on ivory. [Viewport report](06-VISUAL-VERIFICATION.md)
