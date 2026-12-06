# Future Android TV launcher publication guide

The project registry (`src/data/projects.ts`) and navigation contract (`src/lib/dex-navigation.ts`) already support adding the upcoming Android TV launcher entry cleanly as a featured project once its rebranding and assets are finalized.

## Steps to stage and publish

1. **Prepare approved assets**
   - Place up to 5 approved screenshots (PNG/WebP) in `public/projects/`, e.g. `/projects/<slug>-1.png` through `/projects/<slug>-5.png`.
   - Record each image's intrinsic `width` and `height` and concise `alt` text (plus optional `caption` and `focalPosition` for the first image's 16:9 card thumbnail).

2. **Add the entry to `src/data/projects.ts`**
   - Insert the `Project` record at the desired featured position in `projects` (typically at or near the top alongside `ScrapeFlow`, `MeetAI`, and `TradeSafe` — note that inserting before existing projects will renumber subsequent `ENTRY / 00x` numbers sequentially, whereas appending or staging with `draft: true` leaves existing `#001`–`#011` untouched while in draft).
   - Set `group: "featured"` so it appears in both About (`Selected projects`) and Projectdex (`Featured projects`).
   - While assets or copy are still under review, set `draft: true`. Draft entries are completely excluded from `projectEntries`, public cards, search, category chips, project counts, sibling navigation, `sitemap.xml`, and `generateStaticParams` (direct visits return HTTP `404`).

3. **Publish when ready**
   - Remove `draft: true` (or set `draft: false`) in `src/data/projects.ts`.
   - Verify any new `categories` or `tech` entries (e.g. `Android`, `Kotlin`, `Android TV`) map cleanly in `src/lib/project-technology.ts` (`Android and networking` and `Languages and tooling` already include `Android`, `Android TV`, and `Kotlin`).
   - Run `npx tsc --noEmit --incremental false`, `npm run lint`, and `npm run build`, and verify `/about`, `/projects`, `/projects/<slug>`, `/sitemap.xml`, and the multi-image gallery + fullscreen viewer in both light and dark display modes.
