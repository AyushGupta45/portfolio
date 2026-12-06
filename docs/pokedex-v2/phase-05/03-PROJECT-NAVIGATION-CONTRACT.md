# Project navigation contract

Catalogue and About cards are native links to canonical detail routes. An ordinary in-app card activation records the source route and card on the new detail history entry. Modified clicks, middle-click and copied URLs preserve native behaviors and enter as direct links in the destination tab. Search stays in the mounted shell.

| Entry | Explicit return, including Escape | Restoration |
|---|---|---|
| Catalogue card | Back to Projectdex traverses to the source entry. | Restore the saved catalogue display or document position, search query and originating card focus. |
| About card | Back to About traverses to the source entry. | Restore the saved About position and original Selected projects card focus. |
| Skills project example | Back to Skills traverses to the source entry. | Restore the saved Skills position and originating project link focus. |
| Direct detail, reload or legacy link | Back to Projectdex opens the catalogue. | Start at the top of the catalogue. |
| Sibling project | Retain the detail history slot and original entry context. | Replace the current detail slot, preserving the ability to return to its source. Browser Forward reopens the most recently viewed sibling in that slot. |

Native Back and Forward remain browser actions. The history marker is scoped to the current shell lifetime. The shell stores the latest scroll position per destination, and uses a prevent-scroll focus transfer so focus restoration does not change that position. A missing origin card falls back to the main landmark. Sibling navigation uses stable registry ordering, independent of group placement and search.

The desktop contextual navigator occupies the existing sidebar and keeps Trainer File. Its return link precedes all eleven entries in registry order. The current project is marked with the existing selected style and aria-current. Ordinary arrow navigation uses the shared sidebar behavior. Since Phase 07, a single return action appears in the sidebar on desktop or in the detail header on handheld and short windows. Previous and Next project links appear below the detail. The sidebar automatically prefetches adjacent projects. Mobile retains Profile, Work and Menu. An open native dialog or editable field takes priority over Escape, and repeat events do not queue another return. The catalogue keeps the original six-section desktop sidebar.

The contextual system makes no canonical route, query string or sitemap changes. About, Projectdex and Skills preserve their origin through sibling navigation.

Since Phase 08 the contextual list scrolls independently while its return action stays above the list. The selected entry is revealed inside that list when entering a detail or switching siblings. The main display and document keep their scroll positions during that reveal.
