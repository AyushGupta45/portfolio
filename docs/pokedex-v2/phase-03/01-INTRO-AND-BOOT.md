# Intro and boot

## Encounter

The root uses its own compact presentation around the Phase 01 lens, amber and green LEDs, wordmark, Surface, button and keyboard hint primitives. The enclosure caps at 960px and is centered over the neutral secondary ivory. At wider widths the portrait bay and identity sit in two columns. At handheld sizes they stack and the Open Pokédex action spans the available content width. The footer’s Enter hint is shown on keyboard/pointer-oriented layouts and hidden when the primary input is coarse touch. The root browser theme follows the neutral background. This viewport setting is local to the root.

The 500×500 original portrait retains its transparent source and uses nearest-neighbor display. Pikachu and Lucario use pixel-identical first-frame extractions from the existing GIFs. Their smaller boxes use contain with bottom alignment, keeping their original shapes and the trainer portrait dominant. Lens and LEDs remain decorative; brand, heading and action have readable labels.

Intro headline uses the tokenized 48px Geist role on desktop, 40px at tablet and 36px handheld. The copy uses the verified name and existing Full-Stack Developer identity plus the approved brief summary. Repeated scanlines, cursor effects, HP, battle labels and typewriter effects were removed from the encounter.

## Motion and routing entitlement

The 200ms entrance moves the artwork 4px and raises opacity once, using the existing easing. The heading and button are stable and actionable immediately. Reduced motion suppresses the artwork movement.

Boot reuses the visible hardware and holds the same display dimensions while obscuring the encounter and making its controls inert. There is one Opening Trainer File status, an emblem, a quiet Skip startup action and a decorative timing line hidden from assistive technologies. The line is not a measured loading percentage. The timer derives from the actual --dex2-motion-boot token. Reduced motion resolves that token to 0ms and hands off immediately. Escape and other plain keys or background pointer presses can skip, and Tab plus the native Skip button retain browser behavior.

The client prefetches /about for a normal encounter. Legacy fragment prepaint and replacement are still in place. Manual entry pushes /about; direct content visits and refresh bypass the flow. Back can return from /about to the encounter, and Forward restores the content route. Duplicate activation and boot completion each have one guard. Keyboard initiation retains the main-landmark focus handoff. No alternate URL state was introduced.

## Audio

The unchanged Web Audio engine restores mute before playback. A trusted Open activation requests the existing boot jingle once; the timer and Next route handoff emit no second sound. The final jingle tone is scheduled ~300ms after activation and lasts 220ms before its stop margin, so the sequence is shorter than the standard 800ms visual. Skipping or reducing motion does not interrupt a tone already scheduled. Direct entry emits no boot sound. This was verified at the event and storage level, with audible output untested. [Functional measurements](03-FUNCTIONAL-VERIFICATION.md)
