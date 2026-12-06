# Skills content and design

The new Skills screen uses a page-level SectionHeader and six secondary Surface cards. The first four groups follow application architecture, with Languages and Developer Tools below. Two columns start at 34rem of display width. On narrower displays the groups stack and labels wrap in native document flow. The grid aligns cards at their own heights. The chip text is selectable and informative. Native project links are the only interactive elements within the cards.

| Previous grouping | Current grouping | Exact skill labels |
|---|---|---|
| Frontend | Frontend | React.js, Next.js, Angular, Tailwind CSS, ShadCN UI, ReactFlow, Recharts, Framer Motion, GSAP, Three.js |
| Backend | Backend & APIs | Node.js, Express.js, Spring Boot, tRPC, REST APIs, Better Auth, JWT |
| AI & ML | AI & Automation | Agentic AI, Agentic Workflows, RAG, LangChain, Multi-Agent Systems, Puppeteer, Cheerio |
| Databases | Data & Storage | MySQL, PostgreSQL, MongoDB, Drizzle ORM, Prisma, NeonDb |
| Languages | Languages | JavaScript, TypeScript, Python, Java |
| Tools | Developer Tools | Git & GitHub, Postman, Vercel, Zod, AWS, Docker, Figma |

The sorted old and new label sets are identical, with 41 unique entries. DNS Toggler records Android technologies in its project stack. The Skills dataset contains no separate Android group, so the project’s technologies remain in Projectdex. Artificial PP counts, accuracy figures, power ratings and type names were retired. [Skill source](../../../src/data/skills.ts) · [Project registry](../../../src/data/projects.ts)

| Skill category | Public reference | Exact verified registry match |
|---|---|---|
| Frontend | MeetAI | Next.js |
| Backend & APIs | AssignmentHub | JWT |
| AI & Automation | ScrapeFlow | Puppeteer |

Examples use the canonical path helper and are rendered only when an eligible public project lists the specified technology. The employer-associated records are excluded from the examples. Project associations describe technologies in an entry and carry no proficiency rating.

Category emblems use the existing Lucide package. Thirty-one recognizable technology marks come from the installed Simple Icons 16.28.0 package, whose package metadata declares CC0-1.0. These are decorative monochrome SVGs with visible technology names. The remaining labels render as text. No logo assets were fetched. Brand marks and their usage remain separate from the package’s code and artwork licence. [Skill panel](../../../src/components/bag/panels/skills-panel.tsx)
