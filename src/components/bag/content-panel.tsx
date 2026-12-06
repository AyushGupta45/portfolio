import type { BagItemId } from "@/lib/bag-items";
import type { Project } from "@/data/projects";
import { TrainerProfilePanel } from "./panels/trainer-profile-panel";
import { EducationPanel } from "./panels/education-panel";
import { JourneyPanel } from "./panels/journey-panel";
import { ProjectCatalogue } from "./panels/project-catalogue";
import { ProjectDetail } from "./panels/project-detail";
import { SkillsPanel } from "./panels/skills-panel";
import { ContactPanel } from "./panels/contact-panel";

export function ContentPanel({ section, project }: { section: BagItemId; project?: Project }) {
  if (section === "about") return <TrainerProfilePanel />;
  if (section === "experience") return <JourneyPanel />;
  if (section === "education") return <EducationPanel />;
  if (section === "projects") return project ? <ProjectDetail project={project} /> : <ProjectCatalogue />;

  if (section === "skills") return <SkillsPanel />;
  return <ContactPanel />;
}
