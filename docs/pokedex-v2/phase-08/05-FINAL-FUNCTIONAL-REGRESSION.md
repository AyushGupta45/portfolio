# Final functional regression

The production build was exercised through standard browser inputs. Internal navigation used actual anchor elements. Tests also verified direct requests, status codes and the generated route registry.

| Flow | Checked |
|---|---|
| Intro and Boot | Keyboard entry, Boot, Escape Skip, focus handoff, reduced-motion startup, direct-route bypass and recognized legacy fragment migration. The final visual sample measured 837ms for standard boot and 32ms under reduced motion. |
| Routes and navigation | Six main sections, all 11 details, real 404 recovery link, sidebar arrow/Enter operation, handheld dock, menu close and menu destination selection. |
| Projectdex and history | Native project links, text search, clearing and empty results. About, Projectdex and Skills restore originating focus. Catalogue restores the query and exact saved display offset. Direct links fall back to Projectdex. Sibling selection retains history context and native Back/Forward. Escape returns once, and editable fields and the open menu take priority. |
| Trainer dialogue | All five approved lines, character-by-character reveal, stable 107px dialogue region at 390×844, polite announcements, synthesized blips and immediate reveal under reduced motion. |
| Contact | Trusted keyboard activation of the configured mail link, exact clipboard value, denied clipboard fallback, separate native PDF tab and file download, and GitHub and LinkedIn destination handling. Headless activation of the mail link was captured without opening a local mail client. No email was sent. The GitHub page is independently reachable. LinkedIn profile content remains unverified. |
| Sound and Easter egg | Matching sound-toggle dimensions, colors and border across mute states, different icons and accessible pressed state, persisted preference, startup/navigation/dialogue/Konami events and both Konami theme outcomes. The notice stays above the mobile dock and does not block touch. |

Sound verification observed the application’s events during user-triggered interactions. Actual audio output and local OS mail handling remain unverified. [Accessibility coverage](04-RESPONSIVE-AND-ACCESSIBILITY-VERIFICATION.md) · [Contact GitHub destination](https://github.com/AyushGupta45)
