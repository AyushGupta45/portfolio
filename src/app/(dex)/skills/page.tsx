import { ContentPanel } from "@/components/bag/content-panel";
import { sectionMetadata } from "@/lib/portfolio-metadata";

export const metadata = sectionMetadata("skills", "Technical abilities and the tools used to build software.");

export default function Page() {
  return <ContentPanel section="skills" />;
}
