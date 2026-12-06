# Pokédex 2.0 design specification

## Direction

Build a contemporary electronic Pokédex with enough character to read as a Pokémon-inspired device. The balance is approximately 80% modern and 20% retro. Matte red hardware, warm ivory displays, a blue lens, two small LEDs and sparse physical details establish the identity. Let the portfolio content carry the screen. Use clear alignment, rectangular controls, readable content, quiet separators and enough space between distinct groups.

The [foundation tokens](phase-01/01-DESIGN-TOKENS.md) are the implementation source for exact values. The current portfolio uses its incumbent design until each migration phase is approved.

## Palette and hierarchy

| Role | Values |
|---|---|
| Hardware | Shell #B92D35, inner hardware #D03D43, recess #92272D |
| Display | Main #F5F2E9, sidebar #E8E4D9, secondary #EAE6DA, divider #D4CEC0 |
| Ink | Primary #282B27, secondary/metadata #66665E |
| Indicators | Lens #429ACD, amber #F2CB61, green #8CC995 |
| Type labels | Fire #E8C4B4, Water #C7D8E2, Grass #D5DFCD, Electric #E9DFB4, Psychic #DDD2E4, Steel #D3D9DC, Ground #DFCEB8, Normal #DFD9D0 |

Use shell red for the main physical enclosure, primary action and current destination. Ink on ivory is the default content treatment. Use labels and illustrations for muted type colors. Semantic hover, pressed, disabled, strong border, focus and status roles derive where practical from the palette. Focus on ivory uses #235978 and on red hardware uses an offset ivory outline. Success, warning and error have icon and text cues. The [measured pairings](phase-01/01-DESIGN-TOKENS.md#contrast) define accessible applications.

Surface hierarchy proceeds from the matte outer shell through the inset hardware and display recess into main and secondary ivory content. Reserve a low, neutral shadow for hardware and from-the-edge inset depth for the display recess. Cards stay flat. Standard borders are 1px. Use a strong border when the boundary needs to identify a control, and the subtle divider for content separation.

## Typography and spacing

| Role | Desktop size / weight / line height | Typeface |
|---|---|---|
| Intro name | 48px / 600 / 1.1 | Geist |
| About name | 40px / 600 / 1.15 | Geist |
| Page heading | 32px / 600 / 1.2 | Geist |
| Section heading | 22px / 600 / 1.3 | Geist |
| Project title | 20px / 600 / 1.3 | Geist |
| Card heading | 16px / 600 / 1.4 | Geist |
| Body | 15px / 400 / 1.65 | Geist |
| Navigation | 14px / 500 / 1.4 | Geist |
| Button | 13px / 500 / 1.4 | Geist |
| Secondary | 13px / 400 / 1.5 | Geist |
| Metadata | 11–12px / 400 / 1.5 | Geist Mono |
| Signature | 12–16px / native 400 / 1.5 | Press Start 2P |

Use -0.035em for the largest two roles, -0.025em for the page heading and -0.015em for section/project headings. Metadata may use 0.08em and uppercase where useful. Ordinary content and controls use normal tracking. Keep pixel lettering for the wordmark, boot and selected Easter eggs at native weight. On handheld use approximately 36px / 32px / 28px / 20px for the four largest heading roles, with 15px body. Use rem-sized type and preserve semantic heading order.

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

Use a 1440px maximum enclosure reference. Start with a 210px spacious sidebar and a 190px compact sidebar. Header 60px, footer 30px and navigation row 44px are starting points. Use 14–16px desktop shell thickness, 12px at tablet width and 8px handheld. Start mobile display padding at 16px. Use 1440px and up for spacious, 1024–1439px for compact, 768–1023px for tablet and below 768px for handheld. Final shell geometry will be measured during Phase 02. Let available content width drive catalogue columns. Plan for native mobile document scroll, bottom navigation and safe area insets.

Use Lucide functional icons at 16–20px and roughly 1.65px stroke. Name icon-only actions. The custom Poké Ball emblem has a matte red upper hemisphere, warm ivory lower hemisphere, dark divider and central button. Use it in Trainer File. The personal portrait appears in Intro and About only. Preserve existing pixel sprites where they carry character. Use nearest-neighbor scaling when appropriate for pixel sprites. Display photographic and project assets naturally, with actual screenshots and useful alternative text.

## Interaction and accessibility

Use native buttons for actions, links for destinations and an accessible label for inputs. Ordinary type meets 4.5:1, qualifying large type 3:1, and applicable control boundaries and focus states 3:1. Keep focus visibly separate from selection with a 2px outline, a 3px offset and the selected item’s position/weight/indicator. Ensure outlines remain inside unclipped space. Prefer targets of at least 44×44 CSS pixels. Disabled controls remain legible and use native disabled behavior. Icon status also has visible words. Preserve ordinary keyboard operations, editable focus, and meaningful browser history. Verify keyboard interaction, high zoom, text enlargement, mobile reflow and reduced motion throughout migration.

Use 100ms press, 120ms hover/tooltip, 160ms selection, 180ms project return, 200ms section and 220ms project open. Boot has a 600–1000ms range with 800ms as a starting point. Standard easing is cubic-bezier(0.2, 0, 0, 1), entrance cubic-bezier(0.16, 1, 0.3, 1), exit cubic-bezier(0.4, 0, 1, 1). Honor reduced motion with immediate state changes, clear focus and status cues. Keep move distances small and preserve keyboard responsiveness.

## Screen directions

| Screen | Approved direction |
|---|---|
| Intro | Premium startup encounter with existing portrait, Pokémon companions, prominent identity and Enter Pokédex action. |
| Hardware shell | Slim matte red enclosure, blue lens, small LEDs, branding, sound control, ivory display and compact footer. |
| Sidebar | Poké Ball emblem, Trainer File identity and six numbered destinations with clear active and focused states. Use the emblem as the only portrait-sized mark. |
| About | One personal portrait with name, professional identity, concise biography, résumé and contact actions, factual summary and companions. |
| Experience | Chronological journey emphasizing company, role, dates, responsibilities and verified achievements. |
| Education | Gym badge-inspired milestones with degree and diploma first. Preserve dates, institutions and results. |
| Projects | Numbered Projectdex, real project imagery, readable titles, concise descriptions, labels and search. |
| Project details | Lead with title and identifier, then real imagery and available overview, features, architecture and technologies. Keep source/demo actions conditional on known destinations. |
| Skills | Group factual abilities, muted labels and technology icons, with project associations where supported. |
| Contact | Lead with email and give GitHub, LinkedIn and résumé clearly named actions. |
| Mobile | Recognizable handheld device, compact hardware, native document scrolling and accessible bottom navigation. |

Avoid excessive glass, neon, large gradients, generic dashboard scaffolding, pill-shaped controls, repeated oversized shadows, thick nested borders, misleading statistics, slow motion and pixel body text. Use typography, material and spacing to give each component its purpose.

## Decisions that remain open

- Canonical domain, URL model, legacy fragments, indexing scope and static-export hosting support.
- Contextual project navigation, catalogue return and project sibling navigation behavior.
- Final Trainer File identifier, current résumé and summary facts.
- Employer-related publication clearance, attribution and approved project assets.
