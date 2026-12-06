import { BAG_ITEMS, type BagItemId } from "@/lib/bag-items";
import type { Project } from "@/data/projects";
import { TrainerProfilePanel } from "./panels/trainer-profile-panel";
import { EducationPanel } from "./panels/education-panel";
import { JourneyPanel } from "./panels/journey-panel";
import { PokedexPanel } from "./panels/pokedex-panel";
import { MovesetPanel } from "./panels/moveset-panel";
import { PokegearPanel } from "./panels/pokegear-panel";

const PANELS = {
  experience: JourneyPanel,
  education: EducationPanel,
  skills: MovesetPanel,
  contact: PokegearPanel,
};

export function ContentPanel({ section, project }: { section: BagItemId; project?: Project }) {
  if (section === "about") return <TrainerProfilePanel />;

  const item = BAG_ITEMS.find(({ id }) => id === section);
  const Panel = section === "projects" ? undefined : PANELS[section];

  return (
    <div className="theme-pixel dex-legacy">
      {!project && <h1 className="sr-only">{item?.label}</h1>}
      {Panel ? <Panel /> : <PokedexPanel selected={project} />}
    </div>
  );
}
