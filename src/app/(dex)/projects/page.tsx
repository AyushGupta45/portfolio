import { ContentPanel } from "@/components/bag/content-panel";
import { sectionMetadata } from "@/lib/portfolio-metadata";

export const metadata = sectionMetadata("projects", "Explore registered projects, source code and available demos.");

export default function Page() {
  return <ContentPanel section="projects" />;
}
