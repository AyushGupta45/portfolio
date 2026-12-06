# Legacy cleanup and consumers

| Scope | Decision and evidence |
|---|---|
| Production compatibility wrapper | Removed the wrapper from ContentPanel and removed its token overrides, link/cursor overrides and scrollbar selector from global and shell CSS. Repository searches found no remaining exact `.dex-legacy` class consumer after the migration. |
| Old Skills and Contact markup | Replaced MovesetPanel and PokegearPanel with dedicated SkillsPanel and ContactPanel. Removed static artificial rating, faux online indicator and battle framing. |
| Obsolete stat/panel CSS | Removed the now-unused StatBar, segmented stat selectors and animation, PP counters, signal bars, move-card/hover-lift styles, unused blinking critter and dormant call-modal styles. Searched for their selectors and component imports before removal. |
| Retained `.theme-pixel` | The existing not-found page uses the theme and pixel panel. Its panel CSS and custom cursor remain. Shared pixel panel and corner styles also support the Konami toast. |
| Legacy fragment migration | The prepaint ID `dex-legacy-prepaint` and legacy hash handling map old public URLs to canonical routes. These are separate from the retired compatibility class and remain necessary. |
| Other legacy utilities | Kept historical pixel primitives, dormant panel support, shared tokens, dev-preview specimens and remaining old hardware/boot styles. Broader dependency removal requires independent evidence across the root, not-found page and preview. |

Phase 06 removes the six-section compatibility layer. It does not replace the hardware or rename the root route. A production check also compares representative earlier sections against Phase 05. [Source dispatch](../../../src/components/bag/content-panel.tsx) · [Styles](../../../src/app/globals.css) · [Phase 05 navigation](../phase-05/03-PROJECT-NAVIGATION-CONTRACT.md)
