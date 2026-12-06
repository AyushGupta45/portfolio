import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import Link from "next/link";
import { ActionLink, Icon, SectionHeader, Surface } from "@/components/dex2/primitives";
import { PixelAvatar } from "@/components/pixel/pixel-avatar";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { withBasePath } from "@/lib/base-path";
import { projectEntries, projectPath } from "@/lib/dex-navigation";
import { TrainerDialogue } from "./trainer-dialogue";
import "./trainer-profile.css";

const currentJob = experience.find(({ current }) => current);
const discipline = education[0]?.degree.split(" in ").at(-1);
const academicField = discipline === "AI & Data Science" ? "Artificial Intelligence and Data Science" : discipline;
const background = currentJob
  ? `Currently a ${currentJob.role} at ${currentJob.company}${academicField ? `, with an academic background in ${academicField}` : ""}.`
  : academicField && `My academic background is in ${academicField}.`;
const featuredSlugs = ["scrapeflow", "meetai", "tradesafe"];
const selectedProjects = featuredSlugs.flatMap((slug) => {
  const project = projectEntries.find((entry) => entry.slug === slug);
  return project ? [project] : [];
});

const highlights = [
  { label: "Registered projects", value: projectEntries.length },
  { label: "Current employer", value: currentJob?.company === "Tata Consultancy Services" ? "TCS" : currentJob?.company },
  { label: "Academic field", value: discipline === "AI & Data Science" ? "AI & DS" : discipline },
];

export function TrainerProfilePanel() {
  return (
    <article className="trainer-profile-content" aria-labelledby="trainer-name">
      <section className="trainer-hero" aria-labelledby="trainer-name">
        <p className="dex2-metadata trainer-eyebrow" data-uppercase>Trainer Profile</p>
        <figure className="trainer-portrait">
          <PixelAvatar priority />
          <figcaption className="dex2-metadata" data-compact>ID / 001</figcaption>
        </figure>
        <div className="trainer-identity">
          <h1 id="trainer-name" className="dex2-about-name">{profile.name}</h1>
          <p className="trainer-role">{profile.role}</p>
          <p className="trainer-location dex2-secondary">
            <Icon><MapPin /></Icon>
            {profile.location.split(",")[0]}
          </p>
          <p className="trainer-summary dex2-body">
            I build applications at the intersection of full-stack development, AI and automation. {background}
          </p>
          <div className="trainer-actions">
            <ActionLink href={withBasePath(profile.links.resume)} variant="primary" target="_blank" rel="noopener"
              aria-label="View résumé (opens in a new tab)" trailingIcon={<ExternalLink />}>
              View résumé
            </ActionLink>
            <ActionLink href="/contact" clientNavigation scroll={false} trailingIcon={<ArrowRight />}>
              Contact
            </ActionLink>
          </div>
        </div>
      </section>

      <Surface tone="secondary" className="trainer-highlights">
        <dl aria-label="Profile highlights">
          {highlights.filter(({ value }) => value !== undefined).map(({ label, value }) => (
            <div key={label}>
              <dt className="dex2-metadata" data-uppercase>{label}</dt>
              <dd className="dex2-section-heading">{value}</dd>
            </div>
          ))}
        </dl>
      </Surface>

      <section className="trainer-projects" aria-labelledby="selected-projects-title">
        <SectionHeader title="Selected projects" id="selected-projects-title"
          action={<ActionLink href="/projects" clientNavigation scroll={false} variant="quiet" trailingIcon={<ArrowRight />}>View all projects</ActionLink>} />
        <ul role="list">
          {selectedProjects.map((project) => (
            <li key={project.slug}>
              <Link href={projectPath(project.slug)} scroll={false} className="trainer-project-link">
                <span>{project.name}</span>
                <span className="dex2-secondary">{project.lead ?? project.tagline}</span>
                <Icon><ArrowRight /></Icon>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <TrainerDialogue />
    </article>
  );
}
