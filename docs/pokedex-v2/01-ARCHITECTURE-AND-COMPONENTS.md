# Architecture and components

## Routes

| Route | Source | Rendering | Purpose |
|---|---|---|---|
| `/` | `src/app/page.tsx` | Static | Encounter intro screen + boot sequence transitioning to `/about` (plus legacy root hash migration) |
| `/about` | `src/app/(dex)/about/page.tsx` | Static | Trainer profile, résumé/contact actions, featured projects, and 5-line trainer dialogue |
| `/experience` | `src/app/(dex)/experience/page.tsx` | Static | Chronological Professional Journey |
| `/education` | `src/app/(dex)/education/page.tsx` | Static | Degrees, diplomas, coursework, and earlier education |
| `/projects` | `src/app/(dex)/projects/page.tsx` | Static | Searchable, category-filterable Projectdex (`Featured`, `Additional`, `Earlier`) |
| `/projects/[slug]` | `src/app/(dex)/projects/[slug]/page.tsx` | SSG (`dynamicParams = false`) | Project detail, section navigation, 0–5 image gallery, stack grouping, and sibling links |
| `/skills` | `src/app/(dex)/skills/page.tsx` | Static | Six skill groups with Simple Icons and verified project example links |
| `/contact` | `src/app/(dex)/contact/page.tsx` | Static | Selectable direct email (send/copy with live status), GitHub, LinkedIn, and résumé PDF actions |
| `/not-found` | `src/app/not-found.tsx` | Static | Pixel-styled 404 fallback |
| `/sitemap.xml`, `/robots.txt` | `src/app/sitemap.ts`, `src/app/robots.ts` | Static | SEO sitemap (excluding drafts and restricted entries) and crawler policy |
| `/opengraph-image`, `/twitter-image` | `src/app/opengraph-image.tsx`, `src/app/twitter-image.tsx` | Static | Prerendered share preview images (`src/lib/og-image.tsx`) |

## Shell, scroll model & focus management

- **Shared layout**: `src/app/(dex)/layout.tsx` wraps all six sections and project details in `DeviceShell` (`src/components/bag/device-shell.tsx`).
- **Scroll owners**:
  - At every size the hardware fits the dynamic viewport, including safe-area insets. The hardware header and footer stay outside `.dex-display`, which owns content scrolling and history restoration.
  - Desktop (`(min-width: 1024px) and (min-height: 560px)`): `.dex-sidebar` / `.dex-project-links` can scroll independently. At smaller sizes, the Profile / Work / Menu dock overlays the bottom of the clipped display with reserved content padding. It slides away after 16px of downward movement and returns on upward movement, at scroll boundaries, and during keyboard or menu use.
  - Breakpoint transitions keep the same scroll element and move focus to the visible navigation equivalent when a control disappears. The gallery locks and restores that same element while its fullscreen dialog is open.
  - Reloading restores the display offset saved for the current URL in the tab. Direct project fragments position their target inside the display. The handheld Not Found device also bounds its content in an internal scrollport.
- **Navigation & return contract (`src/lib/dex-navigation.ts`)**:
  - Opening a project from `/about`, `/projects`, or `/skills` records `{ route, entry }` in `history.state.dexProjectOrigin`.
  - Clicking `Back to ...`, pressing `Escape` (when no modal `<dialog>` or editable input is active), or navigating browser Back restores the originating scroll position, Projectdex `query` + `selectedCategory`, and card/link focus.
  - Sibling navigation (`Previous` / `Next` or desktop `ProjectNavigator`) preserves the original return destination (`replace`) and resets detail scroll to the top.
  - `#main-content` (`.dex-display`) remains `tabIndex={-1}` focusable for skip links and fallback restoration while suppressing any outer rectangular focus ring (`outline: none`), preserving 2px focus outlines on sidebar items and interactive controls.
