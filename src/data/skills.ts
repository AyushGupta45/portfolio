export interface SkillCategory {
  category: "Frontend" | "Backend & APIs" | "AI & Automation" | "Data & Storage" | "Languages" | "Developer Tools";
  skills: string[];
  evidence?: { slug: string; technology: string };
}

/* Merged from LinkedIn "Technical Skills" + stacks actually used across
 * github.com/AyushGupta45 repos. Project examples reference one exact
 * technology name from the corresponding typed project record. */
export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    skills: ["React.js", "Next.js", "Angular", "Tailwind CSS", "ShadCN UI", "ReactFlow", "Recharts", "Framer Motion", "GSAP", "Three.js"],
    evidence: { slug: "meetai", technology: "Next.js" },
  },
  {
    category: "Backend & APIs",
    skills: ["Node.js", "Express.js", "Spring Boot", "tRPC", "REST APIs", "Better Auth", "JWT"],
    evidence: { slug: "assignmenthub", technology: "JWT" },
  },
  {
    category: "AI & Automation",
    skills: ["Agentic AI", "Agentic Workflows", "RAG", "LangChain", "Multi-Agent Systems", "Puppeteer", "Cheerio"],
    evidence: { slug: "scrapeflow", technology: "Puppeteer" },
  },
  {
    category: "Data & Storage",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Drizzle ORM", "Prisma", "NeonDb"],
  },
  {
    category: "Languages",
    skills: ["JavaScript", "TypeScript", "Python", "Java"],
  },
  {
    category: "Developer Tools",
    skills: ["Git & GitHub", "Postman", "Vercel", "Zod", "AWS", "Docker", "Figma"],
  },
];

