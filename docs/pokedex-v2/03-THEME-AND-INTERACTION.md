# Theme and interaction

## Light and dark display tokens (`src/components/dex2/tokens.css`)

The physical red enclosure (`#B92D35` shell, `#D03D43` inset, `#92272D` recess), blue lens (`#429ACD`), and amber/green LEDs stay constant across display themes.

| Role | Light display | Dark display (`html[data-theme="dark"]`) |
|---|---|---|
| Outer stage surround | `#EAE6DA` | `#171918` |
| Main display (`--dex2-display`) | `#F5F2E9` | `#202322` |
| Sidebar (`--dex2-sidebar`) | `#E8E4D9` | `#292D2B` |
| Secondary / raised surface | `#EAE6DA` | `#303532` |
| Subtle divider (`--dex2-border`) | `#D4CEC0` | `#444B45` |
| Strong control border (`--dex2-border-strong`) | `#827C70` | `#7C847D` |
| Primary text (`--dex2-text`) | `#282B27` | `#F0EEE7` |
| Secondary text (`--dex2-text-secondary`) | `#66665E` | `#A9AEA6` |
| Focus outline (`--dex2-focus`) | `#235978` | `#7EC2EA` |
| Primary action (`--dex2-action-primary`) | `#B92D35` (`#F5F2E9` text) | `#C6353D` (`#F8F6F0` text) |
| Timeline / monogram accent (`--dex2-accent-text`) | `#92272D` | `#E6868A` |
| Status tints (`ready` / `warning` / `error`) | `#8CC995` / `#F2CB61` / `#E8C4B4` (`#282B27` text) | `#25402B` / `#47391C` / `#4C2926` (`#F0EEE7` text) |
| Native scrollbar thumb | `#B92D35` on `#E8E4D9` | `#D6454C` on `#292D2B` |

Original project screenshots retain natural colors without dark-mode filtering or inversion.

## Theme lifecycle & toggle (`src/lib/theme.ts`, `theme-toggle.tsx`, `layout.tsx`)

- **Pre-paint initialization**: `RootLayout` executes a synchronous inline `<script>` in `<head>` (paired with `suppressHydrationWarning` on `<html>`) reading `localStorage.getItem("dex-theme")` and falling back to `window.matchMedia("(prefers-color-scheme: dark)")` before first paint, preventing wrong-theme flashes on initial loads, direct project URLs, and refreshes.
- **Toggle control**: `ThemeToggle` sits beside `SfxToggle` in `.dex-hardware-actions` (`44×44` minimum target, `Sun`/`Moon` icons, `aria-pressed`), persists explicit selections to `dex-theme`, and syncs live with OS `prefers-color-scheme` changes when no explicit choice is stored.

## Golden Easter egg, sound & dialogue

- **Konami Code (`src/components/pixel/konami-easter-egg.tsx`)**: Entering `↑ ↑ ↓ ↓ ← → ← → B A` toggles `body.theme-shiny` (`sessionStorage` key `dex-shiny`), swapping hardware shell variables to gold (`#CFA54E` / `#DDBB67` / `#765317`, `#282B27` hardware ink), playing a synthesized fanfare, and showing the `"a shiny developer appeared!"` status toast. Hardware edition and light/dark display theme operate independently across all four combinations.
- **Console Easter egg (`src/components/pixel/console-easter-egg.tsx`)**: Prints the `AYUSH.EXE` devtools greeting and GitHub link once on mount.
- **SFX engine (`src/lib/sfx.ts`)**: Web Audio square-wave tones (`nav`, `select`, `back`, `boot`, `blip`, `fanfare`) created lazily inside user gestures; mute state persists in `localStorage` (`dex-sfx-muted`).
- **Trainer dialogue (`src/components/bag/panels/trainer-dialogue.tsx`)**: Cycles 5 lines with character-by-character reveal, synthesized blips, and immediate reveal + polite live announcements under `prefers-reduced-motion: reduce`.
