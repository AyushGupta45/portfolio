import { ContentPanel } from "@/components/bag/content-panel";
import { sectionMetadata } from "@/lib/portfolio-metadata";

export const metadata = sectionMetadata("contact", "Get in touch by email or find professional profiles and the résumé.");

export default function Page() {
  return <ContentPanel section="contact" />;
}
