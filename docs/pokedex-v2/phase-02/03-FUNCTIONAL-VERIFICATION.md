# Functional verification

Final checks used a local production build in headless Chrome 158.0.8127.108. They exercised actual URL changes, keyboard/mouse and emulated touch, CSS and DOM measurements, and real image decoding. Source checks were used for data integrity and missing browser/device evidence. [Build and commands](05-BUILD-AND-REGRESSION-RESULTS.md)

## Routing

| Check | Status | Evidence |
|---|---|---|
| Fresh root visit | PASS | / showed the preserved encounter and artwork. |
| Enter Pokédex | PASS | Native Enter activation started boot; pointer and touch entered as well. |
| Boot completion | PASS | Boot overlay appeared and handed off to /about. Reduced-motion path skipped the overlay. |
| All six canonical section routes | PASS | Native sidebar sequence and direct HTTP responses. |
| All eleven project-detail routes | PASS | All eleven opened with matching h1, canonical and expected imagery. |
| Direct section navigation | PASS | Local URL showed content with no Boot. |
| Direct project navigation | PASS | Direct project URLs selected the matching detail with no Boot. |
| Refresh by destination type | PASS | Root, regular section, catalogue and project detail were covered. |
| Browser Back | PASS | First entrance back to root; catalogue return and earlier canonical section restored. |
| Browser Forward | PASS | Forward to /about bypassed Boot; forward restored project content and its measured offset. |
| Recognized legacy section fragments | PASS | /#menu and all six section fragments migrated to their canonical routes. |
| Recognized legacy project fragments | PASS | All eleven registered slugs resolved. Issuing Back after a legacy URL returned to the previous canonical entry. |
| Invalid fragment handling | PASS | /#projects/unknown and the ordinary #main-content anchor stayed at / without a replacement. |
| Unknown project slug | PASS | /projects/unknown returned HTTP 404. |
| Active navigation synchronization | PASS | Active sidebar href matched each canonical section. Projects stayed active on detail. |
| Persistent shell | PASS | The same DOM enclosure instance persisted while clicking all six content destinations. |

## Keyboard and focus

| Check | Status | Evidence |
|---|---|---|
| Tab through hardware controls | PASS | Skip link then named sound control; focus ring ivory on matte red. |
| Tab through primary navigation | PASS | Six native links are focusable in the numbered order. |
| Sidebar arrows | PASS | ArrowDown moved focus from About to Experience while URL remained /about. |
| Native Enter | PASS | Sound button, project link and focused section link activated. |
| Native Space | PASS | Activated the narrow-layout Menu dialog through its native button. |
| Active versus focused | PASS | Captured a focused inactive row and a focused active red row. |
| Project-card keyboard accessibility | PASS | ScrapeFlow focused and opened through its native anchor. Keyboard entry focused main. |
| Search typing and arrow keys | PASS | Typed scrape. Arrows retained the value, input and canonical path. |
| Escape | PASS | Browser search retained its native clear behavior. Escape outside editable controls returned from detail. Escape in the open dialog dismissed only the dialog. |
| Project return focus | PASS | Escape and explicit return restored originating card when present. Direct project return focused the display. |
| Focus visibility on hardware | PASS | Computed ivory #F5F2E9 outline, 5.38:1 against primary shell red. |
| Mobile menu keyboard interaction | PASS | Enter and Space open the modal. Current section link receives focus; Escape restores focus to Menu. |

## Scroll

| Check | Status | Evidence |
|---|---|---|
| Primary section starts appropriately | PASS | Fresh direct and internal routes began at the top. |
| Project detail begins at top | PASS | Opened from a scrolled catalogue and measured detail scrollTop=0. Handheld detail also opened with window.scrollY=0. |
| Catalogue position restoration | PASS | Desktop restored 407px on Back/explicit return. Handheld restored document scroll to 2505px. |
| Catalogue search restoration | PASS | scrape survived ScrapeFlow entry and return. |
| Back and Forward restoration | PASS | Back restored the catalogue, and Forward restored the detail at 230px in the tested desktop flow. |
| Long desktop content | PASS | Main used its internal scrollport. The display start and footer remain accessible. |
| Native mobile scrolling | PASS | All six sections fit the 390px mobile width. Document moved and display remained overflow-y visible. |
| Dock clearance and safe area | PASS | Last project card was reachable above the dock. Emulated 28px top and 34px bottom insets produced 28px stage and 34px dock padding. |

## Sound

| Check | Status | Evidence |
|---|---|---|
| Sound toggle | PASS | Native Enter updated aria-pressed and persisted the preference. |
| Stored preference restoration | PASS | Reloaded app using stored mute and observed the muted button. |
| Muted reload | PASS | Direct entry after reload emitted zero dex-sfx events. |
| Muted intro and boot | PASS | The complete entry flow emitted zero dex-sfx events when muted. |
| Muted direct route | PASS | /about produced no sound events when the flag was stored. |
| Navigation without preference reset | PASS | Same shell instance retained the control state through content links. |
| Duplicate activation sounds | PASS | The unmuted encounter-to-About flow emitted exactly one boot event and zero separate select events. |
| Audible playback | NOT TESTED | Event and storage state verified. No listening test or physical Safari/iOS device. |

## Preserved content

| Check | Status | Evidence |
|---|---|---|
| Intro portrait and Pokémon companions | PASS | All three required images decoded before the Intro snapshot. |
| All six content panels | PASS | Visited desktop routes and all six at 390px. |
| Project search | PASS | Typing filtered to one card and navigation retained the query on return. |
| Existing project screenshots | PASS | All nine actual screenshots decoded. Existing fallback remains for two projects without images. |
| External links | PARTIAL | Existing GitHub and LinkedIn contact hrefs and project action links remain. External destinations and authenticated workflows were not re-tested. |
| Résumé access | PASS | Existing open/download anchor attributes and PDF HTTP 200 with application/pdf. |
| Both existing Konami outcomes | PASS | Gold appearance and toast activated together. Gold persisted through section navigation and toggled off. Editable input did not activate the sequence. |
| Existing content data | PASS | Project, profile, experience, education and skills datasets and public assets unchanged. |

## Metadata and isolation

| Check | Status | Evidence |
|---|---|---|
| Canonical origin | PASS | https://ayush-pokedex.vercel.app. |
| Canonical section URLs | PASS | Root plus six section canonicals resolve to their corresponding paths. |
| Canonical project URLs | PASS | All eleven detail canonicals validated. |
| Sitemap | PASS | Includes root, six sections and nine publicly appropriate details. |
| Open Graph | PASS | Route-specific URL and the existing OG image resolved on production. |
| Employer-related indexing | PASS | EduTract and Guardian Bank Chatbot rendered noindex and are absent from the sitemap. Noindex is not access control. |
| Preview production isolation | PASS | Three prevailing preview path guesses returned 404. Independent localhost preview still has noindex. |

Initial development testing exposed a hydration diagnostic when the fragment prepaint edited a hydrated attribute directly. It was corrected by applying prepaint through the stylesheet CSSOM. The final production browser matrix reports zero exceptions. The expected unknown-slug request produced a 404 request record. Legacy content visuals, physical-device interactions, external destination workflows, audible audio, screen-reader output and arbitrary subpath/static export remain outside the verified scope.
