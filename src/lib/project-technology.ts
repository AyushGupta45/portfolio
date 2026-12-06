const stackGroups = [
  { name: "Frontend", tools: ["React", "React 19", "ReactFlow", "Next.js", "Angular", "Tailwind CSS", "shadcn/ui", "Redux Toolkit", "Recharts", "EJS", "HTML", "CSS", "DOM", "Event Handling", "Game Logic", "Spotify"] },
  { name: "Backend and APIs", tools: ["Node.js", "Express", "Spring Boot", "tRPC", "REST API", "Puppeteer", "Cheerio", "Multer", "Cloudinary", "Polar"] },
  { name: "Data and storage", tools: ["PostgreSQL", "Prisma", "Drizzle ORM", "MongoDB", "Mongoose", "Supabase", "Cricsheet"] },
  { name: "AI and machine learning", tools: ["Groq LLMs", "Groq", "OpenRouter", "NVIDIA", "Llama 3 70B", "Pandas", "Scikit-learn", "Random Forest", "Streamlit", "Matplotlib", "LangChain", "Ollama", "Llama", "RAG", "Guardrails"] },
  { name: "Android and networking", tools: ["Android", "Android TV", "ADB", "Android Studio", "DNS"] },
  { name: "Authentication", tools: ["Better Auth", "BetterAuth", "JWT"] },
  { name: "Languages and tooling", tools: ["TypeScript", "JavaScript", "Java", "Python", "Kotlin", "Zod", "Vite", "Vercel"] },
];

export function groupProjectTechnology(tech: string[]) {
  const remaining = new Set(tech);
  const groups = stackGroups.flatMap(({ name, tools }) => {
    const values = tech.filter((tool) => tools.includes(tool) && remaining.delete(tool));
    return values.length ? [{ name, values }] : [];
  });

  if (remaining.size) groups.push({ name: "Other tools", values: [...remaining] });
  return groups;
}
