# Phase 05 handoff

The project registry lives in `src/data/projects.ts`. `projectEntries` in `src/lib/dex-navigation.ts` filters curated entries and `projectPath(slug)` provides the canonical native path. `src/app/(dex)/projects/page.tsx` and `src/app/(dex)/projects/[slug]/page.tsx` remain the entry points. `pokedex-panel.tsx` still supplies search, catalogue and details. `display-navigation.tsx` and the shell manage catalogue query and return behavior.

About's temporary Selected projects is a compact list without image placeholders. It uses three explicit curated slugs, pulls name and lead/tagline from the registry, and links through the same path helper. A later reusable project card can replace the list presentation while retaining curation and links. Reuse the display container queries, native control behavior, technical date treatment and clean record hierarchy established in the Experience and Education panels. The terminal dialogue is independent of the project components.

Projects, detail, Skills and Contact retain the `.dex-legacy` compatibility scope. Remove that scope per destination only after its visual migration. Under a later approved Phase 05, record decisions for contextual navigation, detail sibling ordering, Back/Escape behavior from About versus the catalogue, and search/scroll restoration before changing navigation.

Confirm employer publication clearance before changing Edutract or Bank Fraud Chatbot copy, imagery or indexing. The nine project captures remain subject to owner provenance and attribution confirmation. Decide whether project type names, Projectdex, Pokédex, Poké Ball branding and the device resemblance should evolve in a separate approved branding effort. [Phase 04 provenance](03-ASSET-REMOVAL-AND-PROVENANCE.md)

The recommended sequence is owner approval, catalogue and detail scope confirmation, shared card and evidence decisions, native route and navigation contract, then scoped implementation and regression review. Phase 05 has not started.
