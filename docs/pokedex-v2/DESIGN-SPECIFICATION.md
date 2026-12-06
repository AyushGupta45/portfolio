# Pokédex 2.0 design specification

## Direction

Build a contemporary electronic Pokédex with enough character to read as a Pokémon-inspired device. The balance is approximately 80% modern and 20% retro. Matte red hardware, warm ivory displays, a blue lens, two small LEDs and sparse physical details establish the identity. Let the portfolio content carry the screen. Use clear alignment, rectangular controls, readable content, quiet separators and enough space between distinct groups.

The [foundation tokens](phase-01/01-DESIGN-TOKENS.md) underpin the shell, encounter, boot and all six sections. The Phase 08 and [Phase 09](phase-09/00-IMPLEMENTATION-SUMMARY.md) reports record the refinements, dark display theme, multi-image gallery and production checks.

## Palette and hierarchy

| Role | Values |
|---|---|
| Hardware | Shell #B92D35, inner hardware #D03D43, recess #92272D |
| Display (Light) | Main #F5F2E9, sidebar #E8E4D9, secondary #EAE6DA, divider #D4CEC0 |
| Display (Dark) | Main #202322, sidebar #292D2B, raised #303532, border #444B45, strong border #7C847D |
| Ink (Light / Dark) | Light: primary #282B27, secondary #66665E · Dark: primary #F0EEE7, secondary #A9AEA6 |
| Indicators | Lens #429ACD, amber #F2CB61, green #8CC995 |
| Type labels | Fire #E8C4B4, Water #C7D8E2, Grass #D5DFCD, Electric #E9DFB4, Psychic #DDD2E4, Steel #D3D9DC, Ground #DFCEB8, Normal #DFD9D0 |

Use shell red for the main physical enclosure, primary action and current destination. Ink on ivory (light) or light ink on warm graphite (dark) is the default content treatment while keeping the matte red shell, lens and LEDs constant. Use labels and illustrations for muted type colors. Semantic hover, pressed, disabled, strong border, focus and status roles derive where practical from the palette. Focus uses #235978 on ivory, #7EC2EA on dark graphite, and an offset ivory outline on red hardware. The main `.dex-display` scroll container itself suppresses any outer focus ring while preserving keyboard focusability and inner control rings. Success, warning and error have icon and text cues. The [measured pairings](phase-01/01-DESIGN-TOKENS.md#contrast) and [dark theme tokens](phase-09/03-THEME-TOKENS-AND-BEHAVIOR.md) define accessible applications.

Surface hierarchy proceeds from the matte outer shell through the inset hardware and display recess into main and secondary ivory content. Reserve a low, neutral shadow for hardware and from-the-edge inset depth for the display recess. Cards stay flat. Standard borders are 1px. Use a strong border when the boundary needs to identify a control, and the subtle divider for content separation.

## Typography and spacing

| Role | Desktop size / weight / line height | Typeface |
|---|---|---|
| Intro name | 48px / 600 / 1.1 | Geist |
| About name | 40px / 600 / 1.15 | Geist |
| Page heading | 32px / 600 / 1.2 | Geist |
| Section heading | 22px / 600 / 1.3 | Geist |
| Project detail title | 42px / 600 / 1.15 | Geist |
| Project card title | 18–20px / 600 / 1.25 | Geist |
| Card heading | 16px / 600 / 1.4 | Geist |
| Body | 15px / 400 / 1.65 | Geist |
| Navigation | 14px / 500 / 1.4 | Geist |
| Button | 13px / 500 / 1.4 | Geist |
| Secondary | 13px / 400 / 1.5 | Geist |
| Metadata | 11–12px / 400 / 1.5 | Geist Mono |
| Signature | 12–16px / native 400 / 1.5 | Press Start 2P |

Use -0.035em for intro and About names, -0.03em for project detail titles, -0.025em for the page heading and -0.015em for subsection headings. Metadata may use 0.08em and uppercase where useful. Ordinary content and controls use normal tracking. Keep pixel lettering for the wordmark, boot and selected Easter eggs at native weight. On handheld use approximately 36px for Intro, 32px for About, 30px for project detail titles, 28px for page headings and 20px for subsections, with 15px body. Use rem-sized type and preserve semantic heading order.

Use the 4, 8, 12, 16, 24, 32, 40, 48 and 64px spacing scale. Apply 8px for icon and text or metadata and title, 12px for title and description, 16px for related elements, 16–24px between cards, 16px sidebar padding, 24–32px desktop display padding and 32px separating related sections. Major separation can use 40–48px. Keep text within a comfortable measure.

| Radius role | Value |
|---|---|
| Outer shell | 18px |
| Inner hardware | 12px |
| Display | 8px |
| Card | 6px |
| Button and navigation item | 4px |
| Type label | 3px |
| Lens and LEDs | Circular |

## Layout, icons and artwork

The shell caps at 1440px and uses a 210px spacious or 190px compact sidebar. Header, footer and navigation rows start at 60px, 30px and 44px. Shell thickness is 14–16px desktop, 12px tablet and 8px handheld. Display padding starts at 16px on handheld. Desktop sidebar and internal display scroll activate from 1024px width and 560px height. The display establishes its own positioning context for assistive text and keeps a stable scrollbar gutter. Below either threshold, the Profile / Work / Menu dock accompanies native document scrolling with safe-area padding. On a breakpoint transition the visible scroll owner receives the saved content offset, and focus follows disappearing navigation controls to the visible equivalent. Available display width drives catalogue columns. [Measured layout](phase-02/01-SHELL-AND-LAYOUT.md) · [Phase 07 scroll refinement](phase-07/02-RESPONSIVE-AND-SCROLL-REFINEMENT.md)

Each section and project detail uses the same padded display width. Keep readable measure on paragraphs and lists. Contact surfaces, project media and technology records align to the display insets. Native inner scrollports use a matte-red thumb and warm-ivory track, with an 8px rounded thumb in Chromium and width controlled by the engine in standards-only implementations. Forced colors uses system scrollbars. Handheld document scrolling is browser-native.

Use Lucide functional icons at 16–20px and roughly 1.65px stroke. Name icon-only actions. The custom Poké Ball emblem has a matte red upper hemisphere, warm ivory lower hemisphere, dark divider and central button. Use it in Trainer File. The existing personal pixel portrait appears in Intro and About only and uses nearest-neighbor scaling. Phase 04 intentionally supersedes the earlier companion and Dream team requirements. Public screens omit Pokémon character imagery. Preserve the standalone dialogue as an accessible terminal-style interaction. Display project assets naturally, with actual screenshots and useful alternative text.

## Interaction and accessibility

Use native buttons for actions, links for destinations and an accessible label for inputs. Ordinary type meets 4.5:1, qualifying large type 3:1, and applicable control boundaries and focus states 3:1. Keep focus visibly separate from selection with a 2px outline, a 3px offset and the selected item’s position/weight/indicator. Ensure outlines remain inside unclipped space. Prefer targets of at least 44×44 CSS pixels. Disabled controls remain legible and use native disabled behavior. Icon status also has visible words. Preserve ordinary keyboard operations, editable focus, and meaningful browser history. Verify keyboard interaction, high zoom, text enlargement, mobile reflow and reduced motion throughout migration.

Use 100ms press, 120ms hover/tooltip, 160ms selection, 180ms project return, 200ms section and 220ms project open. Boot has a 600–1000ms range with 800ms as a starting point. Standard easing is cubic-bezier(0.2, 0, 0, 1), entrance cubic-bezier(0.16, 1, 0.3, 1), exit cubic-bezier(0.4, 0, 1, 1). Honor reduced motion with immediate state changes, clear focus and status cues. Keep move distances small and preserve keyboard responsiveness.

## Screen directions

| Screen | Approved direction |
|---|---|
| Intro | Centered compact red device with the existing portrait, Geist identity and Open Pokédex. The 800ms Trainer File transition preserves skip and reduced-motion entry. |
| Hardware shell | Slim matte red enclosure, blue lens, small LEDs, branding, light/dark display and sound toggles sharing one compact control treatment, ivory or graphite display and compact footer. |
| Sidebar | Poké Ball emblem, Trainer File, ID / 001 and six numbered destinations with clear active and focused states. Use the emblem as the only portrait-sized mark. |
| About | One personal portrait with name, professional identity, concise biography and native résumé and Contact actions. The portrait card and action row share a bottom edge in the two-column layout and reflow on narrow screens. A thin divider leads directly to three image-led project cards. The terminal dialogue follows, with a stable text area, five lines, character reveal and synthesized ticks, full text immediately under reduced motion, and a polite completion announcement. |
| Experience | Chronological Professional Journey with a quiet date rail and one secondary surface per employment record. The current TCS role precedes Freelance Developer, Self-employed, 2023–2025. Freelance copy describes disciplines without project counts. |
| Education | Primary degree and diploma milestones with original geometric category emblems, dates, schools, existing notes and distinct score types. A compact history groups HSC and SSC below. |
| Projects | Searchable Projectdex with category filter chips derived from the registry (`All` plus active engineering categories), grouped as Featured, Additional and Earlier. Stable entry numbers, edge-to-edge 16:9 cover thumbnails with optional focal positions and neutral technical labels. A shared card component also supplies About's compact variant. |
| Project details | Context-aware return, title, summary and conditional in-page section links (`Project gallery`, `Overview`, `Key features`, `Implementation`, `Technology stack`) precede real screenshot evidence. Supports 0–5 registry images with uncropped natural or fixed-stage presentation, carousel controls when multiple images exist, an accessible fullscreen `<dialog>` viewer, and entry-numbered previous/next sibling links. Restricted entries remain text-led with their existing permissions boundary. |
| Skills | A one- or two-column display grid groups the 41 existing technology labels into Frontend, Backend & APIs, AI & Automation, Data & Storage, Languages and Developer Tools. Muted icon-and-label chips wrap naturally. Three public project examples use exact technology matches. |
| Contact | Lead with a selectable email address and native Send and Copy actions in one secondary surface. Announce clipboard success or manual fallback inline. The online rows preserve GitHub, LinkedIn and separate résumé open and download actions. |
| Mobile | Recognizable handheld device, compact hardware, native document scrolling and accessible bottom navigation. |

Avoid excessive glass, neon, large gradients, generic dashboard scaffolding, pill-shaped controls, repeated oversized shadows, thick nested borders, misleading statistics, slow motion and pixel body text. Use typography, material and spacing to give each component its purpose.

## Finalized navigation and footer

The canonical origin is https://ayush-pokedex.vercel.app. The root renders the encounter; six primary sections and the eleven existing published project slugs have native routes (draft entries are excluded from public routes, cards, filters, counts, sibling navigation and sitemap). Exact recognized root fragments migrate by client replacement. The desktop footer shows System ready, sidebar arrow and Enter hints, and Escape on details. Tablet and handheld show System ready and the current section. Detail routes use a desktop project navigator in stable registry order. A single return appears in that sidebar on desktop or in the detail header on handheld and short windows. In-app detail return restores the Projectdex, About or Skills origin, including its scroll, search query, category filter and link focus. Modified or direct entries use Projectdex as the fallback. The two employer-associated entries retain their existing material and opt out of indexing and sitemap inclusion pending clearance. [URL and keyboard contract](phase-02/02-NAVIGATION-CONTRACT.md) · [Project navigation](phase-05/03-PROJECT-NAVIGATION-CONTRACT.md)

All six production panels now render within the shared display without the temporary legacy panel wrapper. Not Found and the Konami toast still use retained pixel styling. Exact legacy fragment entry retains the root prepaint safeguard. [Cleanup and consumers](phase-06/03-LEGACY-CLEANUP-AND-CONSUMERS.md)

## Decisions that remain open

- Static export and arbitrary subpath hosting are optional and outside Phase 02 verification.
- Confirm résumé currency before making any claim about its date or coverage.
- Employer-related publication clearance, attribution and approved project assets.
- Owner confirmation of the personal portrait and project-capture permissions, and the future treatment of the Pokédex name, Poké Ball emblem and device resemblance. [Phase 04 asset provenance](phase-04/03-ASSET-REMOVAL-AND-PROVENANCE.md)
