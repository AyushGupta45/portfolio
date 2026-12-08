# Release readiness and asset provenance

## Open owner decisions before public promotion

1. **Employer-associated project clearance (`EduTract`, `Guardian Bank Chatbot`)**: Both routes currently omit screenshots and outbound links, are excluded from `sitemap.xml`, and emit `noindex`, but still return HTTP `200` if visited directly. Confirm written employer clearance or withhold/protect those routes before public launch.
2. **Asset provenance & Pokédex branding**:
   - Confirm source attribution/publication rights for the personal pixel portrait (`public/me.webp`, visually lossless WebP derivative of the archived `me.png`) and third-party UI/marks visible inside the nine `public/projects/*.png` screenshots.
   - Confirm intended treatment of the retained `Pokédex` / `Projectdex` naming, Poké Ball emblem, favicon (`src/app/icon.svg`), cursor (`public/cursor-dex.svg`), and red hardware resemblance. (Active assets contain no third-party Pokémon character sprites.)
3. **Résumé & external links**: Confirm `public/Ayush_Gupta_Resume.pdf`, email, GitHub, LinkedIn profile visibility in an ordinary browser session, and final canonical domain (`SITE_URL` in `src/lib/portfolio-metadata.ts`).
4. **Pending Android TV launcher project**: Rebranding is separate and pending; do not publish until branding, copy, and approved assets are ready (use `draft: true` in `src/data/projects.ts` when staging).

## Dependency & verification status

- **Dependency advisories (`npm audit --omit=dev`)**: Reports 3 transitive advisories (`postcss` via `next@15.5.29`, and `sharp`). Remediating `postcss` requires a major upgrade to Next 16 (`npm audit fix --force`), which is intentionally excluded; assess against the actual Vercel/Node build and image-optimizer boundary before promotion.
- **Unverified in automated headless runs**: Physical touch hardware, Firefox desktop/mobile, WebKit re-verification (local `webkit-2388` binary vs cached `playwright-core` `2248` mismatch), spoken screen-reader output, and audible speaker playback of synthesized SFX.
