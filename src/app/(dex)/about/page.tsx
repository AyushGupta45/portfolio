import { ContentPanel } from "@/components/bag/content-panel";
import { sectionMetadata } from "@/lib/portfolio-metadata";

export const metadata = sectionMetadata("about", "Trainer profile, professional background and selected projects.");

export default function Page() {
  return <ContentPanel section="about" />;
}
