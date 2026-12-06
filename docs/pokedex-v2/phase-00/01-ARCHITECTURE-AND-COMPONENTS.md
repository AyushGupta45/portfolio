# Architecture and components

All source paths and line ranges refer to commit 3497cff. Source findings describe the checked-out application. Future treatment is proposed.

## Application structure and state

Next.js 15.5.23 App Router has a single portfolio page at /, plus a 404 and file-based metadata endpoints. The server root owns fonts, metadata, JSON-LD, the skip link and main landmark. The server page renders the client BagApp. Intro HTML is prerendered. The fragment is read in an effect after hydration because fragments never reach the server. All six panel implementations are statically imported through the client graph, including components without a client directive. There is no app-level lazy import, API route, CMS, router-backed project route or external state library. Sources are [page](../../../src/app/page.tsx#L1-L5), [layout](../../../src/app/layout.tsx#L34-L123), [BagApp](../../../src/components/bag/bag-app.tsx#L165-L225) and [panel registry](../../../src/components/bag/content-panel.tsx#L1-L47).

~~~mermaid
flowchart TD
  Root["Server RootLayout"] --> Home["Server Home /"]
  Root --> Egg["Client Konami notification and console message"]
  Home --> App["Client BagApp · shiny theme and pointer effects"]
  App --> Provider["BagProvider · open, boot, section, mobile view"]
  URL["URL fragment and browser history"] <--> Provider
  Provider --> Gate["BagShell"]
  Gate --> Intro["IntroScreen · encounter and Open"]
  Gate --> Device["DeviceShell"]
  Device --> Boot["BootSequence"]
  Device --> Nav["PlayerCard and BagNav"]
  Device --> Header["Lens, LEDs, party, clock, SFX and Back"]
  Device --> Display["ContentPanel · persistent scrollport, keyed panel"]
  Display --> Sections["About | Experience | Education | Projects | Skills | Contact"]
  Sections --> Dex["Projects · query and selectedSlug"]
  URL <--> Dex
  Data["Typed local datasets and public assets"] --> Intro
  Data --> Sections
  Data --> Header
  Provider --> Audio["Web Audio singleton"]
  Boot --> Audio
  Audio --> Header
~~~

| State | Owner and synchronization | Boundaries |
|---|---|---|
| Intro, boot, active section, mobile menu/content | BagProvider local state. Fragment listener resolves recognized section first segment, menu, blank, and unknown values. Arrows change active section directly. Click and Enter write fragments. | [Provider](../../../src/components/bag/bag-provider.tsx#L43-L146). CSS chooses whether to hide menu or content. |
| Project selected and query | PokedexPanel derives selectedSlug from a second hash listener. Curated lookup determines detail vs grid. Query persists within the panel and resets on leaving Projects. | [PokedexPanel](../../../src/components/bag/panels/pokedex-panel.tsx#L51-L86), [ContentPanel key](../../../src/components/bag/content-panel.tsx#L39-L43). |
| Preferences and secrets | SFX singleton plus toggle UI state and localStorage. Shiny persists in sessionStorage. Konami notice uses local state. | [SFX](../../../src/lib/sfx.ts#L12-L56), [shiny](../../../src/components/bag/bag-app.tsx#L104-L145), [notice](../../../src/components/pixel/konami-easter-egg.tsx#L19-L57). |
| Render-local state | Intro time and height media query, boot timers, party hover and placement, local clock, avatar dialogue, screenshot error, stat breakdown, and clipboard feedback. | These effects begin on mount. Initial server render uses deterministic defaults. Re-entering the intro remounts its encounter effects. |

## Component inventory

Each path is relative to the repository root. Dependencies list the main runtime inputs and styling in addition to React and inherited global CSS. Phase numbers correspond to the roadmap.

| File and component | Current relationship, props and state | Dependencies and styling | Reuse / future treatment | Phase / risk |
|---|---|---|---|---|
| [src/app/layout.tsx](../../../src/app/layout.tsx#L1-L123) · RootLayout | Route children, main, skip link, global eggs. Server metadata and font declarations. | Next font/metadata, profile, globals | Retain boundary, refactor fonts and metadata | 01/08 · high |
| [src/app/page.tsx](../../../src/app/page.tsx#L1-L5) · Home | Server wrapper, BagApp child, no props/state | Next App Router | Retain | 02 · low |
| [src/app/not-found.tsx](../../../src/app/not-found.tsx#L1) · NotFound | Framework 404, standalone recovery link | Next Link, pixel classes | Retain recovery, restyle | 08 · low |
| [src/lib/og-image.tsx](../../../src/lib/og-image.tsx#L1) · OgImageContent | Shared static rendering called by both metadata image endpoints | profile, inline Satori styles | Reuse content, refactor graphic if approved | 08 · low |
| [src/components/bag/bag-app.tsx](../../../src/components/bag/bag-app.tsx#L18-L225) · BagApp, BagShell, DeviceShell, DeviceChrome, BackButton, ScreenGlare, CursorTrail | BagApp wraps provider and cosmetic effects. BagShell switches Intro / DeviceShell. DeviceShell takes booting/finishBoot and contains header, player, nav and display. Chrome screws are stateless. Back invokes context. Glare and trail subscribe to pointer. useSfxPulse observes events and useShinyMode owns theme listener. | CSS shell, profile, lucide, SFX, storage, DOM and RAF | Retain lifecycle orchestration, replace device presentation, preserve shiny and verify lens critter. Retire decorative pointer layers after confirming scope. | 02/07 · high |
| [src/components/bag/bag-provider.tsx](../../../src/components/bag/bag-provider.tsx#L15-L179) · BagProvider / useBag | Context children, five local states, URL synchronization, keyboard and SFX actions | BAG_ITEMS, browser/history, sfx | Refactor around shared navigation model | 02/07 · high |
| [src/components/bag/bag-nav.tsx](../../../src/components/bag/bag-nav.tsx#L5) · BagNav | DeviceShell child, optional className, context items and active ID, mapped buttons | lucide items, pixel-panel, item accent style | Replace UI, reuse registry and command semantics | 02 · high |
| [src/components/bag/player-card.tsx](../../../src/components/bag/player-card.tsx#L1-L14) · PlayerCard | Sidebar-only portrait, name and role, stateless | PixelAvatar, profile, pixel frame | Replace with Trainer File and custom emblem | 02 · medium |
| [src/components/bag/content-panel.tsx](../../../src/components/bag/content-panel.tsx#L15-L48) · ContentPanel | Shell child, className and context, renders active panel in PixelPanel, owns layout of persistent scrollport | Registry, back control, accent, CRT key | Retain registry behavior, refactor scroll and landmark, replace wrapper | 02/05/07 · high |
| [src/components/bag/intro-screen.tsx](../../../src/components/bag/intro-screen.tsx#L16-L257) · IntroScreen | Closed device child, local typewriter/time/compact state and Enter effect | GSAP, portrait, Pikachu/Lucario, type badge, project categories, Tailwind/CRT | Retain assets and entry action, replace composition | 03 · high |
| [src/components/bag/boot-sequence.tsx](../../../src/components/bag/boot-sequence.tsx#L7-L93) · BootSequence | Overlay with onDone, filled/flashing state, idempotence ref, skip listeners | timers, project count, Web Audio, boot CSS | Refactor lifetime and replace overlay presentation | 03 · high |
| [src/components/bag/sfx-toggle.tsx](../../../src/components/bag/sfx-toggle.tsx#L7-L34) · SfxToggle | Header button, local muted mirror, no props | lucide, SFX service, pixel-module | Reuse native button, refactor state owner and name | 02/07 · high |
| [src/components/bag/party-bar.tsx](../../../src/components/bag/party-bar.tsx#L8-L95) · PartyBar | Header child with className. Hover ID, measured popup coordinates, refs | DREAM_TEAM, GIFs, TypeBadge, fixed-position popup | Reuse roster in About, replace hover-only presentation | 03 · medium |
| [src/components/bag/companion-sprite.tsx](../../../src/components/bag/companion-sprite.tsx#L1) · CompanionSprite | TrainerProfile companion, cellSize/className for framed emblem | PixelPokeball, pixel frame | Reuse emblem source for sidebar candidate, simplify framing | 02/03 · low |
| [src/components/bag/panels/trainer-profile-panel.tsx](../../../src/components/bag/panels/trainer-profile-panel.tsx#L9) · TrainerProfilePanel | About map entry, TrainerProfile child plus team tiles | Profile, DREAM_TEAM, GIFs, TypeBadge | Replace composition, reuse data | 03 · medium |
| [src/components/pixel/trainer-profile.tsx](../../../src/components/pixel/trainer-profile.tsx#L30) · TrainerProfile | TrainerProfilePanel child, dialogue hook and click-only textbox plus portrait, companion and hardcoded skills | Simple Icons, TechIcon, Avatar, CompanionSprite, pixel/Tailwind | Replace composition, preserve dialogue action | 03 · high |
| [src/components/bag/panels/journey-panel.tsx](../../../src/components/bag/panels/journey-panel.tsx#L7) · JourneyPanel | Experience registry entry, stateless experience iteration | Charizard GIF, lucide, timeline styles | Replace presentation, retain factual rows | 04 · medium |
| [src/components/bag/panels/education-panel.tsx](../../../src/components/bag/panels/education-panel.tsx#L9-L135) · EducationPanel / EducationCard | Education entry, row and marker presentation, no local state | Bulbasaur, lucide, education, grid/timeline classes | Refactor cards and compact earlier milestones | 04 · medium |
| [src/components/bag/panels/pokedex-panel.tsx](../../../src/components/bag/panels/pokedex-panel.tsx#L18-L350) · PokedexPanel / OdometerNumber | Projects entry. Hash listener, local search, curated slug lookup, catalogue/detail conditional and stat chart. Odometer uses RAF-driven number. | projects, Next Image, thumbnails, TypeBadge, HexagonStats, hover CSS and lucide | Split components, reuse filter/data and ID convention; retire odometer/stat presentation | 05 · high |
| [src/components/bag/panels/moveset-panel.tsx](../../../src/components/bag/panels/moveset-panel.tsx#L19) · MovesetPanel | Skills entry, stateless category maps, tags | skills, Mewtwo GIF, lucide, accent variables and move CSS | Refactor into factual categories and icons | 06 · medium |
| [src/components/bag/panels/pokegear-panel.tsx](../../../src/components/bag/panels/pokegear-panel.tsx#L10-L170) · PokegearPanel | Contact entry, email copied state and reset timer, external and résumé actions | clipboard, profile, BrandIcons, Gengar, base-path helper | Replace presentation; retain links and copy with error handling | 06 · medium |
| [src/components/bag/panels/documents-panel.tsx](../../../src/components/bag/panels/documents-panel.tsx#L19) · DocumentsPanel | Unmounted legacy résumé summary, no state | profile, education, experience, PixelTag, StatRows, base-path | Reuse link patterns if useful; retire after reachability check | 06/08 · low |
| [src/components/bag/panels/pc-panel.tsx](../../../src/components/bag/panels/pc-panel.tsx#L6) · PcPanel | Unmounted legacy GitHub repo list, no state | projects, profile, BrandIcons and utility styling | Retire after verifying active Contact and Projects links | 08 · low |
| [src/components/bag/panels/trainer-id-panel.tsx](../../../src/components/bag/panels/trainer-id-panel.tsx#L8) · TrainerIdPanel / Row | Unmounted legacy LinkedIn card, Row label/value | profile, experience, BrandIcons | Retire after Contact migration; sidebar identifier is a separate approved requirement | 08 · low |
| [src/components/pixel/pixel-avatar.tsx](../../../src/components/pixel/pixel-avatar.tsx#L10-L134) · PixelAvatar | Intro, sidebar, About. className/cellSize/showDialogue/onClick. Internal dialogue and typing hooks execute before branch. | portrait, Next Image, sfx and px frame | Retain image wrapper and dialogue content; mount interactive logic only when needed | 03 · high |
| [src/components/pixel/pixel-panel.tsx](../../../src/components/pixel/pixel-panel.tsx#L4) · PixelPanel | ContentPanel child; children, title, className, stateless | cn, CSS token re-scope and titlebar | Replace enclosing visual; reuse scoped surface pattern | 01/02 · high |
| [src/components/pixel/pixel-clock.tsx](../../../src/components/pixel/pixel-clock.tsx#L5) · PixelClock | Header child, local formatted time and interval | browser Date, pixel-module | Optional compact system status ingredient | 02 · low |
| [src/components/pixel/dex-critter.tsx](../../../src/components/pixel/dex-critter.tsx#L8) · DexCritter | Lens silhouette, inline grid; header consumer | cn, SVG and blink CSS | Retain hidden lens personality in slimmer lens | 02 · low |
| [src/components/pixel/pokeball.tsx](../../../src/components/pixel/pokeball.tsx#L8) · PixelPokeball | CompanionSprite child, cellSize and SVG grid | inline literal colors | Reuse geometry for small emblem | 02 · low |
| [src/components/pixel/project-thumbnail.tsx](../../../src/components/pixel/project-thumbnail.tsx#L11-L90) · ProjectThumbnail | Catalogue/detail child, project, aspectRatio, className, image-error state | Next Image unoptimized, lucide, pixel clipping and inline color | Refactor real-image layout and explicit missing/error state | 05 · high |
| [src/components/pixel/type-badge.tsx](../../../src/components/pixel/type-badge.tsx#L6) · TypeBadge | Intro, Projects, Party, About. category/type/className, no state | type maps, cn, CSS badge variants | Reuse mapping, restyle color and labels | 01/05/06 · medium |
| [src/components/pixel/konami-easter-egg.tsx](../../../src/components/pixel/konami-easter-egg.tsx#L19-L57) · KonamiEasterEgg | Root child, transient notification state and sequence listener | lucide, role status and pixel panel | Consolidate trigger with shiny, preserve result | 02/07 · high |
| [src/components/pixel/console-easter-egg.tsx](../../../src/components/pixel/console-easter-egg.tsx#L6-L19) · ConsoleEasterEgg | Root child logs once per mount in production | profile, inline console palette | Retain | 08 · low |
| [src/components/shared/brand-icons.tsx](../../../src/components/shared/brand-icons.tsx#L3) · GithubIcon / LinkedinIcon | Contact and legacy panels, size/className | inline SVG | Reuse | 06 · low |
| [src/components/shared/tech-icons.tsx](../../../src/components/shared/tech-icons.tsx#L6) · TechIcon | About child, icon/size/className | SimpleIcon type, inline SVG/path/color | Reuse selectively in Skills | 06 · low |
| [src/components/shared/hexagon-stats.tsx](../../../src/components/shared/hexagon-stats.tsx#L22) · HexagonStats | Projects detail child, project, open/growth state and derived scores | SVG, CSS colors/motion | Retire generated ratings after replacing detail content | 05 · medium |
| [src/components/shared/pixel-tag.tsx](../../../src/components/shared/pixel-tag.tsx#L6) · PixelTag | Legacy Documents consumer, children/className | cn, pixel tag CSS | Reuse interface if useful, retire unused implementation after migration | 01/08 · low |
| [src/components/shared/stat-rows.tsx](../../../src/components/shared/stat-rows.tsx#L3) · StatRows | Legacy Documents consumer, rows of labels and values | pixel/Tailwind | Candidate for factual summary, replace visual | 03/08 · low |
| [src/components/shared/stat-bar.tsx](../../../src/components/shared/stat-bar.tsx#L1) · StatBar | No live importer found; label/value/hint | segmented CSS | Remove after dead-code check | 08 · low |

Other helpers are [cn](../../../src/lib/utils.ts#L1-L6) (clsx + tailwind-merge), [base-path](../../../src/lib/base-path.ts#L1-L14), [bag-items](../../../src/lib/bag-items.ts#L14-L86), [pixel-types](../../../src/lib/pixel-types.ts#L14), [gsap](../../../src/lib/gsap.ts#L1-L10) and [sfx](../../../src/lib/sfx.ts#L12-L143). No separate hook directory exists. Data relationships and deployment endpoints are covered in the content and baseline reports.
