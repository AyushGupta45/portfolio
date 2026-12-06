# Asset removal and provenance

## Removed character imagery

Each bare filename in the GIF/SVG columns resolves under `public/pokemon/`. Each filename in the still column resolves under `public/pokemon/stills/`. Every listed file was removed from the active public directory. The original GIFs and SVGs entered together in commit `3ef238a`. The inspected repository contains no source URL, license manifest or recorded permission for them. The six PNGs are frame-zero extractions made in Phase 03 from those GIFs and inherit the origin uncertainty.

| Character | GIF | SVG | PNG still | Consumers before removal |
|---|---|---|---|---|
| Bulbasaur | `bulbasaur.gif` | `bulbasaur.svg` | — | Education banner GIF. Unreferenced SVG. |
| Charizard | `charizard.gif` | `charizard.svg` | `charizard.png` | Experience banner GIF, roster data and dormant party bar. About still. |
| Dragonite | `dragonite.gif` | `dragonite.svg` | — | No active consumer. |
| Eevee | `eevee.gif` | `eevee.svg` | — | No active consumer. |
| Gengar | `gengar.gif` | `gengar.svg` | `gengar.png` | Contact banner GIF, roster data and dormant party bar. About still. |
| Greninja | `greninja.gif` | `greninja.svg` | `greninja.png` | Projects shared banner GIF, roster data and dormant party bar. About still. |
| Infernape | `infernape.gif` | `infernape.svg` | `infernape.png` | Roster data and dormant party bar. About still. |
| Lucario | `lucario.gif` | `lucario.svg` | `lucario.png` | Roster data and dormant party bar. Intro and About still. |
| Mewtwo | `mewtwo.gif` | `mewtwo.svg` | — | Skills banner GIF. Unreferenced SVG. |
| Pikachu | `pikachu.gif` | `pikachu.svg` | `pikachu.png` | Dormant companion default, roster data and dormant party bar. Intro and About still. |

All SVG character alternatives were unreferenced. No remote character image URL or character CSS background was found in active source. The live About metadata now describes the profile and selected projects. The Open Graph and Twitter generator uses text and initials, and the development specimen app uses palette/type samples. Konami uses hardware colors, a toast, a console message and synthesized SFX. Phase 00–03 screenshots and reports are historical evidence, and the Phase 03 checkpoint preserves all original files.

The roster data, still renderer, unused companion renderer, dormant party bar, and unused original DexCritter renderer were removed. The raw character-type badge input was retired while the existing catalogue category lookup remains. The mascot alt text went with its image. Images in Projects, Skills and Contact banner slots are replaced with FolderCode, CPU and mail line icons from the existing Lucide package. Intro uses the existing portrait alone. The academic emblems and small dialogue indicator are new geometric SVGs written in the components.

## Retained material

| Material | Available evidence and open question |
|---|---|
| `public/me.png` | Existing personal pixel portrait. Source creator and usage permission are undocumented. Retained for Intro and About pending owner confirmation. |
| `src/lib/sfx.ts` | Existing in-code oscillator synthesis, with no imported track, sampled clip or sound file found. Dialogue reuses its existing typewriter blip and persisted mute setting. An attribution or composition clearance record is unavailable. Audio output was assessed at the event level. |
| `public/projects/*.png` | Nine repository captures previously inventoried. Product interfaces and marks visible within the screenshots may have third-party attribution or permissions considerations. The two employer-adjacent entries have no screenshot and use the existing generated treatment. |
| `public/cursor-dex.svg`, `src/app/icon.svg`, Poké Ball primitive, header wordmark and red enclosure | Cursor and geometry are checked-in source artwork. The remaining Pokédex name, ball motif and recognizable device styling have separate branding and resemblance questions for the owner. |
| Typed employment and project records | Existing work descriptions and the two employer-associated projects retain their current publication treatment. Employer clearance remains unresolved. |

The character asset cleanup has a narrower scope than the future branding decision. Existing generic game terminology, type treatments, wordmark, emblem and hardware remain in this phase. [Historical asset audit](../phase-00/04-CONTENT-AND-ASSETS.md)
