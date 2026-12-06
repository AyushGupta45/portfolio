import { ContentPanel } from "@/components/bag/content-panel";
import { sectionMetadata } from "@/lib/portfolio-metadata";

export const metadata = sectionMetadata("about", "Trainer profile, background and Pokémon companions.");

export default function Page() {
  return <ContentPanel section="about" />;
}
