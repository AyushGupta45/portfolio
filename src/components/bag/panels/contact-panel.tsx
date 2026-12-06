import { Download, ExternalLink, FileText } from "lucide-react";
import type { ReactNode } from "react";
import { ActionLink, Icon, SectionHeader, Surface } from "@/components/dex2/primitives";
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons";
import { profile } from "@/data/profile";
import { withBasePath } from "@/lib/base-path";
import { ContactEmail } from "./contact-email";
import "./skills-contact.css";

function ContactDestination({ href, name, description, icon, download }: {
  href: string;
  name: string;
  description: string;
  icon: ReactNode;
  download?: boolean;
}) {
  return (
    <li className="contact-destination">
      <a className="contact-link" href={href} target="_blank" rel="noopener noreferrer">
        <span className="panel-emblem"><Icon>{icon}</Icon></span>
        <span className="contact-link-label">
          <strong>{name}</strong>
          <span className="dex2-secondary">{description}</span>
        </span>
        <span className="contact-link-action">
          {download && <span>View PDF</span>}
          <Icon><ExternalLink /></Icon>
        </span>
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      {download && <ActionLink href={href} download variant="quiet" className="contact-download"
        leadingIcon={<Download />}>Download PDF<span className="sr-only"> résumé</span></ActionLink>}
    </li>
  );
}

export function ContactPanel() {
  return (
    <article className="contact-panel" aria-labelledby="contact-title">
      <SectionHeader as="h1" id="contact-title" eyebrow="06 / COMMUNICATION"
        title="Let's connect." description="Have a project, an opportunity or something interesting to discuss?" />
      <ContactEmail email={profile.email} />
      <section className="contact-online" aria-labelledby="contact-online-title">
        <SectionHeader title="Find me online" id="contact-online-title" />
        <Surface tone="bordered" className="contact-online-surface">
          <ul className="contact-destinations" role="list">
            <ContactDestination href={profile.links.github} name="GitHub" description="Code & repositories" icon={<GithubIcon />} />
            <ContactDestination href={profile.links.linkedin} name="LinkedIn" description="Professional profile" icon={<LinkedinIcon />} />
            <ContactDestination href={withBasePath(profile.links.resume)} name="Résumé" description="Experience & qualifications" icon={<FileText />} download />
          </ul>
        </Surface>
      </section>
    </article>
  );
}
