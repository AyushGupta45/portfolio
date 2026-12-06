# Responsive and scroll refinement

On About the dialogue's absolute screen-reader text used the outer positioned device for its containing block. That let the spans contribute to outer scroll overflow beyond the inner display. The display is now positioned relative to itself. This contains those spans with their own text, preserves their accessibility behavior, and keeps native scrollbars. No document overflow clamp was added. The desktop display keeps its stable scrollbar gutter. Forced-colors uses native scrollbar width and color.

| About viewport | Before document extent | After refinement |
|---|---:|---:|
| 1440 × 900 | 992px | 900px |
| 1280 × 720 | 963px | 720px |
| 1024 × 768 | 1335px | 768px |
| 1023 × 768 | 1085px | Natural document scroll |
| 1440 × 559 | 1166px | Natural document scroll |

The desktop breakpoint remains 1024px wide and 560px high. The shell transfers the last content-relative offset between the native display and document scroll owners when that breakpoint changes. The new owner clamps the offset to its available range. Because widths can reflow cards, this is an approximate content position across modes. Native Back and Forward and explicit project return retain their saved scroll behavior within each mode.

On a mode change the shell closes an open mobile dialog. If a focused navigation control disappears, the corresponding current navigation control receives focus, or the equivalent visible return link for a focused project return. Ordinary content focus is kept. Mobile still uses the native document and existing dock safe-area padding. [Interaction details](04-KEYBOARD-FOCUS-AND-INTERACTION.md) · [Visual comparison](08-VISUAL-VERIFICATION.md)
