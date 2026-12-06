import { ContentPanel } from "@/components/bag/content-panel";
import { sectionMetadata } from "@/lib/portfolio-metadata";

export const metadata = sectionMetadata("experience", "Professional experience and career milestones.");

export default function Page() {
  return <ContentPanel section="experience" />;
}
