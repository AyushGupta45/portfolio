# Dark display mode tokens and theme behavior

## Warm graphite dark tokens (`src/components/dex2/tokens.css`)

When `html[data-theme="dark"]` is active, the Pokédex hardware shell (`#B92D35` / `#D03D43` / `#92272D`), blue lens, LEDs, and hardware typography stay intact while display surfaces switch to the warm graphite palette:

| Role | Light value | Dark value | Contrast highlights (dark) |
|---|---|---|---|
| Stage surround | `#EAE6DA` | `#171918` | Grounded matte backdrop without pure black |
| Main display (`--dex2-display`) | `#F5F2E9` | `#202322` | Primary text `#F0EEE7` = 13.65:1; secondary `#A9AEA6` = 7.01:1 |
| Sidebar (`--dex2-sidebar`) | `#E8E4D9` | `#292D2B` | Primary text = 12.02:1; secondary = 6.18:1 |
| Raised surface (`--dex2-surface-secondary`) | `#EAE6DA` | `#303532` | Primary text = 10.76:1; secondary = 5.53:1 |
| Subtle divider (`--dex2-border`) | `#D4CEC0` | `#444B45` | Content separation |
| Strong control border (`--dex2-border-strong`) | `#827C70` | `#7C847D` | 4.12 / 3.62 / 3.24:1 across surfaces |
| Focus outline (`--dex2-focus`) | `#235978` | `#7EC2EA` | 8.15 / 7.17 / 6.42:1 across surfaces |
| Primary action (`--dex2-action-primary`) | `#B92D35` | `#C6353D` | `#F8F6F0` label = 4.89:1 |
| Status tints (`ready` / `warning` / `error`) | Pastel LED | `#25402B` / `#47391C` / `#4C2926` | Paired with `#F0EEE7` (`--dex2-status-text`) |
| Scrollbar thumb (`.dex-stage` dark) | `#B92D35` | `#D6454C` | 3.20:1 against `#292D2B` track |
| Timeline/monogram accent (`--dex2-accent-text`) | `#92272D` | `#E6868A` | 6.14:1 on `#202322`; 4.84:1 on `#303532` |

`PokeBallEmblem` strokes use `--dex2-ink` (`#282B27`) so the emblem's divider remains crisp on the ivory hemisphere in dark sidebars. `NotFound` and `.konami-toast` `.pixel-panel` containers also adapt to `html[data-theme="dark"]`. Original project screenshot colors are never inverted or filtered.

## Startup, persistence & toggle (`src/lib/theme.ts`, `theme-toggle.tsx`, `layout.tsx`)

- **Pre-paint initialization**: `RootLayout` injects a synchronous `<script>` in `<head>` (with `suppressHydrationWarning` on `<html>`) reading `localStorage.getItem("dex-theme")`, falling back to `window.matchMedia("(prefers-color-scheme: dark)")`, and applying `data-theme` and `colorScheme` before first paint to prevent startup or direct-route flashes.
- **Live system sync**: When no explicit choice is stored in `localStorage`, `ThemeToggle` listens for OS `prefers-color-scheme` changes.
- **Hardware toggle**: `ThemeToggle` sits beside `SfxToggle` in `.dex-hardware-actions`, sharing identical dimensions (`44×44` min target), border, hover, pressed, and focus treatments, using `Sun` / `Moon` icons and `aria-pressed`.

## Golden Easter egg & focus refinement

- `KonamiEasterEgg` (`body.theme-shiny`) overrides only hardware shell colors (`#CFA54E` / `#DDBB67` / `#765317`, dark hardware ink `#282B27`), keeping light/dark display themes independent across all four red/gold × light/dark combinations.
- `.dex-display:focus, .dex-display:focus-visible { outline: none; }` (including inside `@media (forced-colors: active)`) removes the rectangular focus ring around `#main-content` while preserving `tabIndex={-1}` focusability, scrolling, sidebar `ArrowUp`/`ArrowDown` blue focus rings, and `:focus-visible` indicators on all interactive controls.
