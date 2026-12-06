import { ContentPanel } from "@/components/bag/content-panel";
import { sectionMetadata } from "@/lib/portfolio-metadata";

export const metadata = sectionMetadata("education", "Academic qualifications, institutions and results.");

export default function Page() {
  return <ContentPanel section="education" />;
}
