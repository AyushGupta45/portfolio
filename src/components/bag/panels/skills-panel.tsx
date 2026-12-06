import { ArrowRight, Code2, Database, Layout, Server, Sparkles, Wrench } from "lucide-react";
import {
  siAngular, siCheerio, siDocker, siDrizzle, siExpress, siFigma, siFramer, siGit,
  siGsap, siJavascript, siJsonwebtokens, siLangchain, siMongodb, siMysql, siNeon,
  siNextdotjs, siNodedotjs, siPostgresql, siPostman, siPrisma, siPuppeteer, siPython,
  siReact, siShadcnui, siSpringboot, siTailwindcss, siThreedotjs, siTrpc,
  siTypescript, siVercel, siZod, type SimpleIcon,
} from "simple-icons";
import { ActionLink, Icon, SectionHeader, Surface } from "@/components/dex2/primitives";
import { TechIcon } from "@/components/shared/tech-icons";
import { skills, type SkillCategory } from "@/data/skills";
import { canIndexProject, projectEntries, projectPath } from "@/lib/dex-navigation";
import "./skills-contact.css";

const categoryIcons = {
  Frontend: Layout,
  "Backend & APIs": Server,
  "AI & Automation": Sparkles,
  "Data & Storage": Database,
  Languages: Code2,
  "Developer Tools": Wrench,
};

const technologyIcons: Partial<Record<string, SimpleIcon>> = {
  "React.js": siReact,
  "Next.js": siNextdotjs,
  Angular: siAngular,
  "Tailwind CSS": siTailwindcss,
  "ShadCN UI": siShadcnui,
  "Framer Motion": siFramer,
  GSAP: siGsap,
  "Three.js": siThreedotjs,
  "Node.js": siNodedotjs,
  "Express.js": siExpress,
  "Spring Boot": siSpringboot,
  tRPC: siTrpc,
  JWT: siJsonwebtokens,
  LangChain: siLangchain,
  Puppeteer: siPuppeteer,
  Cheerio: siCheerio,
  MySQL: siMysql,
  PostgreSQL: siPostgresql,
  MongoDB: siMongodb,
  "Drizzle ORM": siDrizzle,
  Prisma: siPrisma,
  NeonDb: siNeon,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  Python: siPython,
  "Git & GitHub": siGit,
  Postman: siPostman,
  Vercel: siVercel,
  Zod: siZod,
  Docker: siDocker,
  Figma: siFigma,
};

function SkillGroup({ group }: { group: SkillCategory }) {
  const CategoryIcon = categoryIcons[group.category];
  const example = group.evidence;
  const evidence = example
    ? projectEntries.find(({ slug, tech }) => slug === example.slug &&
        canIndexProject(slug) && tech.includes(example.technology))
    : undefined;

  return (
    <Surface tone="secondary" className="skill-group">
      <div className="skill-group-heading">
        <span className="panel-emblem"><Icon><CategoryIcon /></Icon></span>
        <h2 className="dex2-section-heading">{group.category}</h2>
      </div>
      <ul className="skill-technologies" role="list">
        {group.skills.map((skill) => {
          const brand = technologyIcons[skill];
          return <li key={skill}>{brand && <TechIcon icon={brand} />}{skill}</li>;
        })}
      </ul>
      {evidence && (
        <div className="skill-evidence">
          <span className="dex2-metadata" data-uppercase>Project example</span>
          <ActionLink href={projectPath(evidence.slug)} clientNavigation scroll={false}
            data-project-entry={projectPath(evidence.slug)} variant="quiet" trailingIcon={<ArrowRight />}>{evidence.name}</ActionLink>
        </div>
      )}
    </Surface>
  );
}

export function SkillsPanel() {
  return (
    <article className="skills-panel" aria-labelledby="skills-title">
      <SectionHeader as="h1" id="skills-title" eyebrow="05 / TECHNICAL ABILITIES"
        title="Skills & technologies" description="Tools and technologies I use to build applications and systems." />
      <div className="skills-grid">
        {skills.map((group) => <SkillGroup key={group.category} group={group} />)}
      </div>
    </article>
  );
}
