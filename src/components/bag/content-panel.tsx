import { BAG_ITEMS, type BagItemId } from "@/lib/bag-items";
import type { Project } from "@/data/projects";
import { TrainerProfilePanel } from "./panels/trainer-profile-panel";
import { EducationPanel } from "./panels/education-panel";
import { JourneyPanel } from "./panels/journey-panel";
import { ProjectCatalogue } from "./panels/project-catalogue";
import { ProjectDetail } from "./panels/project-detail";
import { MovesetPanel } from "./panels/moveset-panel";
import { PokegearPanel } from "./panels/pokegear-panel";

const PANELS = {
  skills: MovesetPanel,
  contact: PokegearPanel,
};

export function ContentPanel({ section, project }: { section: BagItemId; project?: Project }) {
  if (section === "about") return <TrainerProfilePanel />;
  if (section === "experience") return <JourneyPanel />;
  if (section === "education") return <EducationPanel />;
  if (section === "projects") return project ? <ProjectDetail project={project} /> : <ProjectCatalogue />;

  const item = BAG_ITEMS.find(({ id }) => id === section);
  const Panel = PANELS[section];

  return (
    <div className="theme-pixel dex-legacy">
      <h1 className="sr-only">{item?.label}</h1>
      <Panel />
    </div>
  );
}
