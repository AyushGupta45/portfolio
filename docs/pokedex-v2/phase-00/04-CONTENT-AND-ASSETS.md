# Content and assets

This inventory records what the portfolio source says and ships. Current claims, permissions and licenses still need owner verification where identified.

## Structured content

| Source | Current material | Future use and gaps |
|---|---|---|
| [src/data/profile.ts](../../../src/data/profile.ts#L8-L55) | Name, professional identity, positioning, location, biography, contact links, console copy, stats and NPC lines | About/Intro identity and factual summary, Contact actions, dialogue. Confirm résumé currency, profile counts, URLs, current title and trainer identifier. Phone is placeholder; do not surface. |
| [src/data/experience.ts](../../../src/data/experience.ts#L14-L41) | One active Systems Engineer role at Tata Consultancy Services, Jun 2026–Present, domain and three points; commented freelance entry | Preserve role, dates and scope. Confirm achievements, employer wording and permitted related projects. Commented work stays unpublished unless approved. |
| [src/data/education.ts](../../../src/data/education.ts#L19-L62) | B.E. AI & Data Science, Vasantdada Patil Pratishthan's College of Engineering, Sept 2023–May 2026, 8.4 CGPA. Diploma Computer Engineering, S.H. Jondhale Polytechnic, Sept 2021–May 2023, 83.6%. HSC 2018–2020, 66.7%; SSC 2016–2018, 86%. Highlights and coursework for all four. | Degree/diploma are primary badges, earlier records compact. Preserve schools, dates and grades. Confirm badge art and keep coursework optional. |
| [src/data/skills.ts](../../../src/data/skills.ts#L9-L34) | Languages, frontend, backend, databases, AI & ML, tools; string lists | Keep categories. Normalize display aliases (React.js / React, Better Auth / BetterAuth) before connecting skills with projects. Source provides no proficiency levels and no explicit associations. |
| [src/data/dream-team.ts](../../../src/data/dream-team.ts#L18-L85) | Pikachu, Charizard, Greninja, Infernape, Gengar, Lucario, with sprites and character flavor | Companion signature on About and Intro pair. Preserve flavor as game flavor. Remove misleading numerical comparisons from professional facts. |

## Project catalogue data

The schema has slug, name, tagline, optional lead, description, categories, tech, achievements, optional screenshot/demo/GitHub, period, status, optional visibility. All 11 currently visible entries carry lead, status, category and achievements. Display numbers follow curated order. No architecture field, gallery, screenshot alt field, dates as structured values, contributor attribution or permission flags. Screenshot paths mix root-relative and bare relative values. Every project's detailed technology list, description and achievements are transcribed below in condensed form or directly linked with their exact record lines. Nine have one image. Internal-training entries have neither screenshots nor links. Use only substantiated detail, keep sections conditional, and get permission before expanding public employer-related material. [Schema](../../../src/data/projects.ts#L10-L37)

| No. / slug and title | Description and features in source | Tech and available architecture facts | Existing screenshot and destinations | Missing / verify |
|---|---|---|---|---|
| #001 [scrapeflow · ScrapeFlow](../../../src/data/projects.ts#L40-L73) | Visual scraping canvas, extraction/analytics nodes, schedules and CSV output | TypeScript, Next.js, React, Node.js, Tailwind, shadcn/ui, ReactFlow, PostgreSQL/Prisma, Puppeteer, Cheerio, Zod. Canvas → pipeline → extraction/export described. | /projects/scrapeflow.png, [Demo](https://scrape-flow-steel.vercel.app), [Source](https://github.com/AyushGupta45/ScrapeFlow) | Execution/deployment internals and gallery absent. |
| #002 [meetai · MeetAI](../../../src/data/projects.ts#L74-L108) | Custom AI mock-call agents, transcripts/summaries and contextual chat, Polar subscription options | Next.js SSR, TypeScript, React, tRPC, Drizzle/Neon PostgreSQL, Better Auth, Polar, Groq, Tailwind, Zod, Vercel. SSR → tRPC → ORM/DB described. | /projects/meetai.png, [Demo](https://meetai-steel.vercel.app), [Source](https://github.com/AyushGupta45/Meetai) | Verify current tier/billing claims, meeting transport and gallery. |
| #003 [tradesafe · TradeSafe](../../../src/data/projects.ts#L109-L143) | Five-exchange spread scanner with Bull/Bear/Mediator debate, simulated execution and analytics | Next.js 14 App Router, TypeScript, React, Drizzle/Neon PostgreSQL, BetterAuth, Groq/OpenRouter/NVIDIA, Llama 3 70B, Recharts, Tailwind. Cascade and simulation flow described. | /projects/tradesafe.png, [Demo](https://tradesafe-beta.vercel.app), [Source](https://github.com/AyushGupta45/tradesafe) | Confirm current exchange/model configuration. Preserve simulated status. |
| #004 [assignmenthub · AssignmentHub](../../../src/data/projects.ts#L144-L175) | Admin assignment/evaluation, student submissions, dashboards, notifications and file uploads | React 19, Vite, Redux Toolkit, shadcn/ui, Tailwind, Express, MongoDB/Mongoose, JWT, Cloudinary/Multer. SPA → role-aware API, cookie auth and upload path described. | projects/assignment-hub.png, [Source](https://github.com/AyushGupta45/AssignmentHub) | Demo and gallery absent; normalize path. |
| #005 [dns-toggler · DNS Toggler](../../../src/data/projects.ts#L176-L195) | Android TV custom DNS utility with one-time user permission setup | Kotlin, Android/TV, ADB, DNS, Android Studio. Platform and setup relationship described. | projects/dns-toggler.png, [Source](https://github.com/AyushGupta45/DNS_toggler) | Demo/installation link, UX screenshots and device coverage unspecified. |
| #006 [cricklytics · Cricklytics](../../../src/data/projects.ts#L196-L223) | IPL second-innings win-probability predictor with match inputs and graph | Python, Pandas, scikit-learn, Random Forest, Streamlit, Cricsheet, Matplotlib. Training-data source → model → Streamlit described. | projects/cricklytics.png, [Source](https://github.com/AyushGupta45/Cricklytics) | Demo, dataset snapshot and reproducible evaluation absent. |
| #007 [spotify-clone · Spotify Clone](../../../src/data/projects.ts#L224-L251) | Music-library UI with album embeds, custom Supabase entries and search | JavaScript, Tailwind, Supabase PostgreSQL, Spotify, HTML/CSS. Embed/player and library relationship described. | projects/spotify-clone.png, [Demo](https://spotify-clone-ten-blue-11.vercel.app) | Source link absent; verify screenshot and branding usage. |
| #008 [wanderlust · Wanderlust](../../../src/data/projects.ts#L252-L279) | Travel listing and review CRUD, login, image uploads | Node, Express, EJS, MongoDB/Mongoose, Cloudinary/Multer. MVC and server-rendered EJS views described. | projects/wanderlust.png, [Source](https://github.com/AyushGupta45/wanderlust) | Demo and gallery absent. Check image delivery cost. |
| #009 [simonsays · Simon Says](../../../src/data/projects.ts#L280-L300) | 3×3 tile memory sequence that grows each round | JavaScript, HTML, CSS, DOM, events/game logic. No further architecture documented. | projects/simon-says.png, [Demo](https://simon-says-theta-smoky.vercel.app/), [Source](https://github.com/AyushGupta45/Simon-says) | Additional screenshot and implementation details absent. |
| #010 [edutract · EduTract](../../../src/data/projects.ts#L301-L318) | Offline institute enrollment, fee records, batch-specific admin/faculty/student workflows | Java, Spring Boot, Angular, PostgreSQL, REST. Roles and stack described in prose. | No image, demo or source link | TCS ILP. Confirm permission, attribution, approved description and any sanitized screenshot. |
| #011 [bank-fraud-chatbot · Guardian Bank Chatbot](../../../src/data/projects.ts#L319-L335) | TCS AI Fridays training project with four-step fraud inquiry flow | LangChain, Ollama/Llama, RAG, Python, guardrails. Stages described in existing prose. | No image, demo or source link | Confirm employer permission, project/brand naming, approved public description and evidence before showing more. |

## Assets

Dimensions below read from repository files. GIF dimensions refer to a single frame and SVG dimensions to intrinsic size. Formats are identified by file extensions. Do not repeat the personal image in the persistent sidebar. Apply pixelated rendering selectively to small sprite art that needs nearest-neighbor scaling. Check the 500px portrait visually at target size before choosing interpolation; preserve the artwork.

| Exact file path | Dimensions / notes | Current and future use |
|---|---|---|
| public/me.png | PNG 500×500, 236 KB | PixelAvatar in Intro, About and sidebar now. Reusable in Intro and About only; source file adequate for proposed layout. |
| public/cursor-dex.svg | SVG 16×16 | Global custom pointer. Keep available, consider retiring the forced cursor to restore native text/link cues. |
| src/app/icon.svg | SVG 64×64 | Framework favicon. Reusable. Existing Poké Ball geometry is another candidate for the sidebar emblem, in src/components/pixel/pokeball.tsx. |
| public/Ayush_Gupta_Resume.pdf | PDF 153,700 bytes | Contact view/download and legacy Documents. Reuse after owner verifies currency. |
| public/pokemon/bulbasaur.gif | 45×49, 41 frames | Education mascot; reusable at small pixel-art scale. |
| public/pokemon/bulbasaur.svg | 226×218 | No active reference found; static character variant. |
| public/pokemon/charizard.gif | 133×140, 47 frames | Journey and team; reuse in companions. |
| public/pokemon/charizard.svg | 362×354 | Unreferenced static character variant. |
| public/pokemon/dragonite.gif | 85×98, 44 frames | Unreferenced alternate roster asset. |
| public/pokemon/dragonite.svg | 359×600 | Unreferenced static character variant. |
| public/pokemon/eevee.gif | 64×55, 25 frames | Unreferenced alternate roster asset. |
| public/pokemon/eevee.svg | 120×149 | Unreferenced static character variant. |
| public/pokemon/gengar.gif | 84×78, 39 frames | Contact mascot and team; reuse in companions. |
| public/pokemon/gengar.svg | 289×337 | Unreferenced static character variant. |
| public/pokemon/greninja.gif | 131×76, 39 frames | Projectdex mascot and team; reusable. |
| public/pokemon/greninja.svg | 675×643 | Unreferenced static character variant. |
| public/pokemon/infernape.gif | 98×119, 39 frames | Team; reusable. |
| public/pokemon/infernape.svg | 337×376 | Unreferenced static character variant. |
| public/pokemon/lucario.gif | 52×96, 59 frames | Intro and team, visibly upscaled in intro. Reuse at intentional scale. |
| public/pokemon/lucario.svg | 220×327 | Unreferenced static character variant. |
| public/pokemon/mewtwo.gif | 100×94, 90 frames | Skills mascot, largest GIF at about 130 KB. Reuse selectively. |
| public/pokemon/mewtwo.svg | 299×417 | Unreferenced static character variant. |
| public/pokemon/pikachu.gif | 60×60, 33 frames | Intro and team, visibly upscaled in intro. Reuse at intentional scale. |
| public/pokemon/pikachu.svg | 135×169 | Unreferenced static character variant. |
| public/projects/assignment-hub.png | 1896×902 | AssignmentHub screenshot. Reuse after checking whether capture represents full experience. |
| public/projects/cricklytics.png | 1153×696 | Cricklytics screenshot, smallest by width. Reuse; avoid oversized crop. |
| public/projects/dns-toggler.png | 1920×1080 | DNS Toggler screenshot. Verify whether program UI and setup are legible. |
| public/projects/meetai.png | 1458×836 | MeetAI screenshot. Reuse. |
| public/projects/scrapeflow.png | 1917×907 | ScrapeFlow screenshot, ~271 KB. Reuse. |
| public/projects/simon-says.png | 1917×908 | Simon Says screenshot. Reuse. |
| public/projects/spotify-clone.png | 1917×906 | Spotify Clone screenshot, ~268 KB. Reuse if approved. |
| public/projects/tradesafe.png | 1917×906 | TradeSafe screenshot. Reuse. |
| public/projects/wanderlust.png | 1892×902 | Wanderlust screenshot, ~1.19 MB. Reuse with size-aware delivery. |

Same-character GIF/SVG pairs represent alternate encodings/art styles. SHA-256 comparison found zero byte-identical files across the 33 inspected files, including public assets and the app icon. About and sidebar use the same portrait once each today; project catalogue and detail reuse the same image. No separate employer logos, badge illustration files, local font sources, social bitmap masters or audio files are in the tracked inventory. Badges use lucide and inline icons; provider code renders hardware in CSS; Poké Ball and lens critter are inline SVG; brand icons are local JSX; technology marks in About come from Simple Icons. Stat art and missing-project fallback are generated from code. OG/Twitter are both 1200×630 generated PNGs from [shared image content](../../../src/lib/og-image.tsx#L1), and chiptune audio is synthesized in [sfx.ts](../../../src/lib/sfx.ts#L59-L143). See [font inventory](02-STYLING-AND-DESIGN-SYSTEM.md#font-inventory).

The nine project PNGs were visually inspected as a contact sheet. AssignmentHub and MeetAI show landing pages, Wanderlust shows its listings landing screen, ScrapeFlow shows the workflow editor, TradeSafe shows its dashboard, Cricklytics shows the predictor form and sample outcome, DNS Toggler shows DNS controls, Spotify Clone shows the home library, and Simon Says shows its game board. Existing captures work as catalogue art. Additional workflow or secondary-state images would require approved evidence. The personal portrait is ready to reuse. The two TCS-related entries require approved evidence or a deliberate image-free presentation. Inventory had no sprite license/attribution manifest. Verify provenance and rules for existing marked assets before broadening their use, and assess static SVG variants for reduced-motion appearance and permission before swapping GIFs.
