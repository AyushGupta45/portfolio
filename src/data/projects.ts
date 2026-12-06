export type ProjectCategory =
  | "Robotics"
  | "Computer Vision"
  | "Embedded Systems"
  | "AI / ML"
  | "Automation"
  | "Android"
  | "Machine learning"
  | "Infrastructure"
  | "Web Development";

export type ProjectGroupId = "featured" | "additional" | "earlier";

export const MAX_PROJECT_IMAGES = 5;

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  /** Optional CSS object-position for 16:9 card thumbnails (e.g. "50% 15%"). */
  focalPosition?: string;
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  /** Concise summary displayed before the detailed overview. */
  lead?: string;
  description: string;
  categories: ProjectCategory[];
  tech: string[];
  achievements: string[];
  implementation?: string;
  /** Zero to five gallery images. The first image is used as the default card thumbnail. */
  images?: ProjectImage[];
  /** Live demo URL (e.g., https://meetai-steel.vercel.app). Optional — if omitted,
   * only the GitHub repo button will be rendered. */
  demo?: string;
  /** Repo URL — leave undefined for private/off-GitHub projects and the
   * "view source" link disappears from the UI automatically. */
  github?: string;
  period: string;
  status: "Active" | "Shipped" | "Published";
  /** Optional Projectdex grouping; defaults to "additional" when omitted. */
  group?: ProjectGroupId;
  /** true = unpublished draft excluded from public cards, search, filters, counts,
   * sibling navigation, sitemap, and public detail routes. */
  draft?: boolean;
  /** false = hidden from the curated Projectdex. Defaults to true. */
  showInDex?: boolean;
}

export function getProjectImages(project: Pick<Project, "images">): ProjectImage[] {
  return (project.images ?? []).slice(0, MAX_PROJECT_IMAGES);
}

/* Sourced from github.com/AyushGupta45 (public repos + READMEs), Aug 2026.
 * Set showInDex: false to keep a repo out of the curated list. */

export const projects: Project[] = [
  {
    slug: "scrapeflow",
    name: "ScrapeFlow",
    tagline:
      "build web-scraping pipelines on a node canvas — with AI that understands HTML",
    lead: "A visual workflow platform for web scraping and data processing.",
    description:
      "Drag and drop nodes like 'Launch Browser', 'Extract Data with AI', 'Filter Array', and 'Export CSV', then connect them into a pipeline for collecting and processing web data.",
    implementation:
      "Workflows can run on demand or on a schedule. An AI node accepts natural-language prompts for structured extraction, and a workflow can summarize results, analyze sentiment, produce charts and generate reports.",
    categories: ["Web Development", "AI / ML", "Automation"],
    tech: [
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      "Tailwind CSS",
      "shadcn/ui",
      "ReactFlow",
      "PostgreSQL",
      "Prisma",
      "Puppeteer",
      "Cheerio",
      "Zod",
    ],
    achievements: [
      "no-code pipeline builder — nodes on a canvas instead of brittle scraping scripts",
      "natural-language data extraction embedded as a pipeline node",
      "runs on demand or scheduled; exports straight to CSV",
    ],
    images: [
      {
        src: "/projects/scrapeflow.png",
        width: 1917,
        height: 907,
        alt: "ScrapeFlow workflow editor with connected scraping and data-processing nodes",
        focalPosition: "0% 50%",
      },
    ],
    demo: "https://scrape-flow-steel.vercel.app",
    github: "https://github.com/AyushGupta45/ScrapeFlow",
    period: "Aug 2025 — Apr 2026",
    status: "Active",
  },
  {
    slug: "meetai",
    name: "MeetAI",
    tagline:
      "mock one-on-ones with AI agents — transcripts, summaries & contextual chat",
    lead: "A full-stack mock-call meeting platform.",
    description:
      "Create AI agents, hold one-on-one meetings with them, and get detailed summaries, transcripts, and contextual chats afterwards.",
    implementation:
      "Next.js handles server-side rendering, with a tRPC API over Drizzle ORM and Neon PostgreSQL. Better Auth handles authentication, Polar handles monthly and yearly subscriptions, and Groq language models power agent responses.",
    categories: ["Web Development", "AI / ML"],
    tech: [
      "Next.js",
      "TypeScript",
      "React",
      "tRPC",
      "Drizzle ORM",
      "PostgreSQL",
      "Better Auth",
      "Polar",
      "Groq LLMs",
      "Tailwind CSS",
      "Zod",
      "Vercel",
    ],
    achievements: [
      "custom AI agents with editable name + instructions (10 on the free tier)",
      "post-meeting summaries, transcripts, and chats grounded in the conversation",
      "subscription billing wired through Polar",
      "live at meetai-steel.vercel.app",
    ],
    images: [
      {
        src: "/projects/meetai.png",
        width: 1458,
        height: 836,
        alt: "MeetAI landing page for meetings with configurable AI agents",
        focalPosition: "50% 25%",
      },
    ],
    demo: "https://meetai-steel.vercel.app",
    github: "https://github.com/AyushGupta45/Meetai",
    period: "Jun 2025 — Jun 2026",
    status: "Active",
  },
  {
    slug: "tradesafe",
    name: "TradeSafe",
    tagline:
      "crypto arbitrage scanner that makes LLM agents debate the trade first",
    lead: "An AI-assisted cryptocurrency arbitrage simulator.",
    description:
      "It detects price spreads across five exchanges (Binance, Kraken, KuCoin, Bybit, Gate.io), then runs a Bull / Bear / Mediator debate before simulating execution and logging the result in the portfolio.",
    implementation:
      "The debate uses Llama 3 70B with a Groq → OpenRouter → NVIDIA fallback. The app uses the Next.js 14 App Router, Drizzle ORM with Neon PostgreSQL, BetterAuth and Recharts dashboards.",
    categories: ["Web Development", "AI / ML", "Infrastructure"],
    tech: [
      "Next.js",
      "TypeScript",
      "React",
      "Drizzle ORM",
      "PostgreSQL",
      "BetterAuth",
      "Groq",
      "OpenRouter",
      "NVIDIA",
      "Llama 3 70B",
      "Recharts",
      "Tailwind CSS",
    ],
    achievements: [
      "live price-spread detection across 5 exchanges",
      "Bull/Bear/Mediator agent debate gates every simulated trade",
      "cascading LLM fallback: Groq → OpenRouter → NVIDIA",
      "portfolio analytics: win rate, drawdown, profit factor",
    ],
    images: [
      {
        src: "/projects/tradesafe.png",
        width: 1917,
        height: 906,
        alt: "TradeSafe dashboard with simulated portfolio data and a trade history",
        caption: "The dashboard shows simulated trading activity.",
        focalPosition: "0% 25%",
      },
    ],
    demo: "https://tradesafe-beta.vercel.app",
    github: "https://github.com/AyushGupta45/tradesafe",
    period: "Nov 2025 — Mar 2026",
    status: "Active",
  },
  {
    slug: "assignmenthub",
    name: "AssignmentHub",
    tagline:
      "role-based assignment platform — admins assign, students submit, work gets evaluated",
    lead: "A full-stack assignment management platform.",
    description:
      "Admins create assignments, students submit work, and admins evaluate submissions — with notifications, file uploads, and real-time dashboards. React 19 + Vite SPA (Tailwind v4, shadcn/ui, Redux Toolkit) on an Express + MongoDB API with httpOnly-cookie JWT auth, role-based access, and Multer→Cloudinary upload storage.",
    categories: ["Web Development"],
    tech: [
      "React 19",
      "Vite",
      "Redux Toolkit",
      "shadcn/ui",
      "Tailwind CSS",
      "Express",
      "MongoDB",
      "Mongoose",
      "JWT",
      "Cloudinary",
      "Multer",
    ],
    achievements: [
      "student/admin roles enforced via httpOnly-cookie JWT auth",
      "file uploads through Multer + Cloudinary (memory storage)",
      "dashboards and notifications for both sides of the workflow",
    ],
    github: "https://github.com/AyushGupta45/AssignmentHub",
    images: [
      {
        src: "/projects/assignment-hub.png",
        width: 1896,
        height: 902,
        alt: "AssignmentHub homepage introducing student submissions and assignment management",
      },
    ],
    period: "Feb 2024 — Mar 2026",
    status: "Active",
  },
  {
    slug: "dns-toggler",
    name: "DNS Toggler",
    tagline:
      "an Android TV app to set a custom ad-blocking DNS when the Settings UI isn't available",
    lead: "Bring custom DNS (and ad-blocking) to Android TV.",
    description:
      "Android lets you change your DNS in Settings, but Android TV hides that panel — so this Android Studio app restores the ability. After a one-time ADB setup from a PC/laptop to grant write-settings permission, you can point the TV at any custom DNS — e.g. AdGuard — to block ads inside streaming apps.",
    categories: ["Android", "Automation"],
    tech: ["Kotlin", "Android", "Android TV", "ADB", "DNS", "Android Studio"],
    achievements: [
      "restores DNS control that Android TV's Settings UI hides",
      "one-time ADB-based write-settings permission setup",
      "custom DNS (e.g. AdGuard) blocks ads in streaming apps",
    ],
    github: "https://github.com/AyushGupta45/DNS_toggler",
    images: [
      {
        src: "/projects/dns-toggler.png",
        width: 1920,
        height: 1080,
        alt: "DNS Toggler screen listing custom DNS providers and protection status",
      },
    ],
    period: "2024",
    status: "Shipped",
  },
  {
    slug: "cricklytics",
    name: "Cricklytics",
    tagline:
      "an IPL second-innings win predictor — Random Forest on current match state",
    lead: "A Streamlit app that estimates win probability from the state of play.",
    description:
      "For second-innings teams: pick the batting team, bowling team, city, target, current score, overs and wickets, and Cricklytics returns each side's win/loss percentage on a graph. A Random Forest model trained on Cricsheet data estimates the probabilities, and Streamlit displays the results.",
    categories: ["AI / ML", "Machine learning"],
    tech: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Random Forest",
      "Streamlit",
      "Cricsheet",
      "Matplotlib",
    ],
    achievements: [
      "Random Forest trained on Cricsheet match data",
      "live win/loss percentages from the current match state",
      "interactive Streamlit predictor with graph output",
    ],
    github: "https://github.com/AyushGupta45/Cricklytics",
    images: [
      {
        src: "/projects/cricklytics.png",
        width: 1153,
        height: 696,
        alt: "Cricklytics match predictor with match inputs and example win probabilities",
        focalPosition: "50% 15%",
      },
    ],
    period: "2024",
    status: "Published",
  },
  {
    slug: "spotify-clone",
    name: "Spotify Clone",
    tagline:
      "a Spotify homepage clone — add your own songs to a Supabase library and play them",
    lead: "A front-end-driven Spotify-inspired music player.",
    description:
      "Recreates the Spotify homepage with album cards backed by real Spotify embed iframes. Add your own songs into a Supabase (Postgres) library and play them straight from the home screen. Includes search that works across the songs you've added — a light, UI-first side project.",
    categories: ["Web Development"],
    tech: [
      "JavaScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Spotify",
      "HTML",
      "CSS",
    ],
    achievements: [
      "cloned the Spotify homepage with album cards and embeds",
      "custom song library stored in a Supabase Postgres DB",
      "working search across user-added songs",
    ],
    demo: "https://spotify-clone-ten-blue-11.vercel.app",
    images: [
      {
        src: "/projects/spotify-clone.png",
        width: 1917,
        height: 906,
        alt: "Spotify-inspired player with albums, playlists and a song library",
      },
    ],
    period: "2024",
    status: "Published",
  },
  {
    slug: "wanderlust",
    name: "Wanderlust",
    tagline:
      "a classic travel-listings site — add, review, edit & delete listings",
    lead: "A travel listings application with reviews and image uploads.",
    description:
      "A classic full-stack travel listings app following the MVC pattern. Users log in, add listings, browse a listings index, open individual listing pages, and leave, view, edit, and delete reviews. Basic builds with Cloudinary + Multer handling image uploads and EJS server-rendered views carrying the UI.",
    categories: ["Web Development"],
    tech: [
      "Node.js",
      "Express",
      "EJS",
      "MongoDB",
      "Mongoose",
      "Cloudinary",
      "Multer",
    ],
    achievements: [
      "full CRUD over listings and reviews",
      "image uploads wired through Cloudinary + Multer",
      "strict MVC separation — controllers, models, routes, middleware",
    ],
    github: "https://github.com/AyushGupta45/wanderlust",
    images: [
      {
        src: "/projects/wanderlust.png",
        width: 1892,
        height: 902,
        alt: "Wanderlust home page showing destinations and travel listing cards",
      },
    ],
    period: "Jan 2024",
    status: "Shipped",
  },
  {
    slug: "simonsays",
    name: "Simon Says",
    tagline:
      "my first HTML/JS project — follow the glowing 3×3 grid pattern, round after round",
    lead: "A memory game grid that glows one tile more each round.",
    description:
      "The very first project I built with HTML, CSS and JS. Start the game and a tile glows — click it. Another tile glows — click both in order. A third tile glows — click all three. The sequence grows every round, testing your memory across a simple 3×3 grid.",
    categories: ["Web Development"],
    tech: ["JavaScript", "HTML", "CSS", "DOM", "Event Handling", "Game Logic"],
    achievements: [
      "first-ever HTML/CSS/JS project",
      "gradually growing memory sequence on a 3×3 grid",
      "live and playable on Vercel",
    ],
    demo: "https://simon-says-theta-smoky.vercel.app/",
    github: "https://github.com/AyushGupta45/Simon-says",
    images: [
      {
        src: "/projects/simon-says.png",
        width: 1917,
        height: 908,
        alt: "Simon Says game screen with a three-by-three grid of colored tiles",
      },
    ],
    period: "2023",
    status: "Published",
  },
  {
    slug: "edutract",
    name: "EduTract",
    tagline:
      "enrollment & fee tracking for an offline coaching institute — Spring Boot + Angular",
    lead: "Course enrollment and fee-tracking system built in the TCS ILP program.",
    description:
      "A Spring Boot + Angular system for a private offline coaching institute with multiple batches and front-desk-collected fees. Admins manage students, faculty, courses, and enrollments and know exactly who owes what and when; faculty run their batch (attendance, materials, announcements); students see their own fee status, schedule, and batch updates. No online payments or self-registration — fees are recorded at the desk, matching how offline institutes actually work.",
    categories: ["Web Development"],
    tech: ["Java", "Spring Boot", "Angular", "PostgreSQL", "REST API"],
    achievements: [
      "role-aware workflow for admin, faculty, and students",
      "tracks exactly who owes what and when across batches",
      "built and demoed within the TCS ILP program",
    ],
    period: "TCS ILP",
    status: "Shipped",
  },
  {
    slug: "bank-fraud-chatbot",
    name: "Guardian Bank Chatbot",
    tagline: "a four-stage bank fraud assistant built at TCS AI Fridays",
    lead: "A guardrailed, RAG-backed banking assistant for fraud queries.",
    description:
      "Built across four stages at TCS AI Fridays. First, input sanitation and guardrails — a local Ollama LLM masks confidential data like card numbers and pins. Second, common actions (blocking a card, etc.) short-circuit straight to the API without an LLM. Third, a LangChain RAG over bank policies and actions grounds every answer. Fourth, the assistant returns the final response.",
    categories: ["AI / ML", "Automation"],
    tech: ["LangChain", "Ollama", "Llama", "RAG", "Python", "Guardrails"],
    achievements: [
      "local-model guardrails mask card numbers & pins in queries",
      "routine actions bypass the LLM straight to the API",
      "LangChain RAG grounded in bank policies and actions",
    ],
    period: "TCS AI Fridays",
    status: "Shipped",
  },
  /* Future featured entry template (see docs/pokedex-v2/phase-09/07-FUTURE-LAUNCHER-PUBLICATION.md):
   * Add with `draft: true` while staging assets/copy, then remove `draft` (or set `draft: false`)
   * and keep `group: "featured"` when ready to publish. */
];
