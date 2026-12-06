# Phase 02 handoff

## Entry points

- [Master visual specification](../DESIGN-SPECIFICATION.md)
- [Scoped tokens](../../../src/components/dex2/tokens.css) and [primitive CSS](../../../src/components/dex2/primitives.css)
- [React primitives](../../../src/components/dex2/primitives.tsx) and [controlled search](../../../src/components/dex2/search-input.tsx)
- [Tokens and contrast](01-DESIGN-TOKENS.md) · [Component API](02-COMPONENT-REFERENCE.md) · [Visual approval evidence](03-VISUAL-VERIFICATION.md)

When Phase 02 is authorized, import the shared styles into the existing app and put one .dex2 boundary around the new display. The layout's existing font variables already satisfy the contract. Apply the material tokens to the shell, slim upper hardware strip, Trainer File sidebar, display and footer. Compose the header from Lens, Led, IconButton and Status. Use NavItem as a native link or action as dictated by the navigation contract. Isolate incumbent content panels during staged migration and check their headings, link rules and inset colors. Center layout decisions on measured content width.

| Likely path | Expected work |
|---|---|
| src/app/layout.tsx, src/app/globals.css | Import and delimit the scoped system while legacy panels coexist. |
| src/components/bag/bag-app.tsx | Split the lifecycle from the new presentation, add hardware/header/footer. |
| src/components/bag/bag-provider.tsx | Establish one destination owner and scoped keyboard behavior once URL/history are agreed. |
| src/components/bag/bag-nav.tsx, player-card.tsx, content-panel.tsx | Compose sidebar, Trainer File emblem and content display. Remove the sidebar portrait within Phase 02. |
| src/components/bag/sfx-toggle.tsx; src/lib/sfx.ts | Adopt named icon control and prepare preference ownership when interaction changes are authorized. |
| src/lib/bag-items.ts | Preserve six visible IDs and their relationships. |
| src/components/pixel/konami-easter-egg.tsx; src/components/bag/bag-app.tsx | Preserve both Konami outcomes with the new hardware theme. |
| Candidate src/components/bag/device-shell.tsx and src/lib/dex-navigation.ts | Extract only if ownership and the chosen URL design justify a split. |

## Prerequisites

1. Approve the Phase 01 visual specimens and explicitly authorize Phase 02.
2. Confirm canonical URL, legacy fragment and indexing policy, plus whether static export/subpaths remain supported. Define the relationship between current session destination, history and project slug before connecting new nav.
3. Confirm the permanent Trainer File identifier and useful footer status. Decide on contextual project navigation before Phase 05.
4. Confirm employer publication clearance before enlarging the relevant project presentations. Decide focus, editable-key ownership, scroll restoration and return policy with the navigation contract.

Key integration risks include broad legacy CSS selectors, clipped focus rings, pre-existing viewport-height scroll locking, and per-panel accent re-scoping. Recheck the first mixed shell at 390, 768, 1024 and 1440px, including dark red hardware focus and the mobile toolbar. Preserve Intro, Boot and audio outcomes during migration. Phase 02 has not started.
