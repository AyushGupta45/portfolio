# Phase 02 navigation contract

## Canonical paths

The App Router owns the destination. The root route renders the incumbent encounter. The (dex) route group mounts one DeviceShell layout for /about, /experience, /education, /projects, /skills, /contact and /projects/[slug]. Six server pages use the existing section registry. Detail pages use static params from the existing curated project data. Unknown project slugs return a 404. The shell derives its active item from usePathname; the project presenter receives the canonical route’s server-selected project. There is no second current-destination state.

| Projects | Slug |
|---|---|
| ScrapeFlow | scrapeflow |
| MeetAI | meetai |
| TradeSafe | tradesafe |
| AssignmentHub | assignmenthub |
| DNS Toggler | dns-toggler |
| Cricklytics | cricklytics |
| Spotify Clone | spotify-clone |
| Wanderlust | wanderlust |
| Simon Says | simonsays |
| EduTract | edutract |
| Guardian Bank Chatbot | bank-fraud-chatbot |

Each slug maps to /projects/{slug}. The last two preserve the existing portfolio presentations with noindex and no sitemap entries while publication clearance is pending. Noindex is not access control or confidentiality protection. [Routes](../../../src/app/(dex)) · [Registry](../../../src/lib/dex-navigation.ts)

## Root and legacy fragments

- Fresh / renders the existing encounter. Activating Open preserves the original boot timing, then pushes /about. Boot can still be skipped. Direct routes and route refreshes skip the encounter and boot. Browser Back from the first entry returns to the encounter and Forward goes straight to content.
- /#menu, /#about, /#experience, /#education, /#projects, /#skills and /#contact map to /about, /about, /experience, /education, /projects, /skills and /contact, respectively.
- /#projects/{slug} maps to /projects/{slug} for each of the eleven slugs above. Relative project-image paths normalize to root paths so nested URLs do not break images.
- The client replaces recognized legacy fragments in the same history entry and preserves any query string. A small prepaint style prevents the Intro from displaying while a recognized legacy link migrates. The server cannot read fragments. An unrelated or malformed fragment remains at / and renders the encounter; existing ordinary anchors keep native behavior.

## Controls, focus and scroll

Desktop sidebar focus moves with ↑ and ↓ and wraps between six native links. Enter follows the link. Tab, Shift+Tab, ordinary content scrolling, modified keys, editable controls and browser shortcuts keep native behavior. Navigation links use aria-current and the existing trailing marker. The shell contains a skip link and one focusable main landmark. Standard desktop navigation keeps focus on its link. Keyboard opening from Intro or a project card offers a main-landmark focus target. The narrow menu returns focus to the trigger when dismissed, or moves focus into the display after selection.

A wide viewport uses the display’s internal scrollbar, while the tablet and handheld layout use document scroll. Next links disable automatic route scrolling. The persistent shell stores positions by canonical pathname for the lifetime of the shell and tracks browser traversal. Fresh routes start at the top. Back/Forward restores the last position for that pathname in the mounted shell, and an explicit project return restores the originating catalogue position if one was captured. This is a per-destination cache, so repeated history entries for the same pathname share the latest position. Reload or remount resets this cache.

The shell also retains catalogue search while moving between a list and a detail. A return from a card restores focus to that card if present, otherwise to the display. A direct project visit returns to the start of the catalogue. Escape on a detail returns to /projects through an explicit route, and Escape in a native search field remains the browser’s editing command. There is no universal Escape-to-Intro shortcut.

On tablet and handheld, the fixed Profile / Work / Menu dock exposes /about, /projects and a native modal with all six canonical destinations. For another section, Menu shows its current section name. Escape, close button and backdrop dismiss the menu. The dialog has native modal focus behavior and safe-area padding. The shell keeps one navigation composition so a contextual project sidebar can replace only that region in a future approved phase. The current shell retains all six entries and Projects is active on a detail route.
