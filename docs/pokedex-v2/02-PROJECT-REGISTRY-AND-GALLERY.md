# Project registry and image gallery

All projects are defined in [`src/data/projects.ts`](../../src/data/projects.ts) and curated by [`src/lib/dex-navigation.ts`](../../src/lib/dex-navigation.ts).

## Adding a new project

Add an object to `projects` in `src/data/projects.ts`:

```ts
{
  slug: "my-project",
  name: "My Project",
  tagline: "concise summary for metadata and fallbacks",
  lead: "Short sentence shown on cards and the detail header.",
  description: "Full project overview paragraph.",
  categories: ["Android", "Automation"],
  tech: ["Kotlin", "Android TV", "Jetpack Compose"],
  achievements: [
    "Key feature or outcome one",
    "Key feature or outcome two",
  ],
  implementation: "Optional technical architecture details.",
  images: [
    {
      src: "/projects/my-project-1.png",
      width: 1920,
      height: 1080,
      alt: "Descriptive alt text for screen readers",
      caption: "Optional caption shown below the gallery and in the fullscreen viewer.",
      focalPosition: "50% 25%",
    },
  ],
  demo: "https://example.com",
  github: "https://github.com/AyushGupta45/my-project",
  period: "2026",
  status: "Active", // "Active" | "Shipped" | "Published"
  group: "featured", // Optional: "featured" | "additional" | "earlier" (defaults to "additional")
}
```

- **Entry numbers**: `projectNumber(slug)` derives `001`..`011` from published `projectEntries` order. Placing an entry earlier in `projects` updates subsequent entry numbers sequentially.
- **Categories & filters**: Projectdex filter chips are derived automatically from `projectEntries` (`All` + unique categories with at least one published project). Technology stack grouping on detail pages is configured in [`src/lib/project-technology.ts`](../../src/lib/project-technology.ts).
- **Zero-image projects**: Omit `images` (or pass `[]`). Cards fall back to text-only layout and detail pages omit the gallery section cleanly.

## Configuring up to five gallery images & focal positions

- Place approved PNG/WebP assets under `public/projects/` and reference them with leading-slash paths (`/projects/...`). `withBasePath()` handles optional `NEXT_PUBLIC_BASE_PATH` prefixes automatically.
- `getProjectImages(project)` caps rendered gallery images at `MAX_PROJECT_IMAGES = 5`.
- **Card thumbnails**: `ProjectCard` always uses `images[0]` inside a `16:9` frame with `object-fit: cover`. Add `focalPosition` (any CSS `object-position`, e.g. `"0% 50%"` or `"50% 15%"`) on `images[0]` to prevent clipping logos or top headings when the source aspect ratio differs from `16:9`.
- **Detail gallery (`ProjectGallery`)**:
  - `1` image: renders uncropped at natural proportions; carousel controls, counter, and thumbnails stay hidden; `Fullscreen` button appears below the image.
  - `2–5` images: renders inside a fixed-aspect `.project-gallery-stage-multi` (`object-fit: contain`, zero layout shift across slides) with `Prev`/`Next`, `01 / 05` counter, lazy-loaded 16:9 thumbnails, gallery-scoped arrow/Home/End keys, and horizontal touch/pointer swipe gestures.
- **Fullscreen viewer**: Clicking the image or `Fullscreen` opens a modal `<dialog className="project-lightbox">` (`showModal()`) preserving native aspect ratio, original screenshot colors, keyboard/swipe controls, `Escape` dismissal, background scroll locking, and focus restoration.
- **In-page section navigation**: `ProjectSectionNav` automatically renders anchors (`#project-gallery`, `#project-overview`, `#project-features`, `#project-implementation`, `#project-stack`) only for sections present on the project.

## Staging and publishing a draft project (e.g. Android TV launcher)

1. Add the new entry to `src/data/projects.ts` with `draft: true` and `group: "featured"` while rebranding, copy, or assets are pending.
2. While `draft: true` is set, `projectEntries` excludes the entry completely from About, Projectdex cards, search, category chips, project counts, sibling navigation, `sitemap.xml`, and `generateStaticParams` (direct visits to `/projects/<slug>` return HTTP `404`).
3. Once branding, copy, and approved screenshots (`0–5` items under `public/projects/`) are finalized, remove `draft: true` (or set `draft: false`), verify any new stack labels in `src/lib/project-technology.ts`, and run `npx tsc --noEmit --incremental false`, `npm run lint`, and `npm run build`.
