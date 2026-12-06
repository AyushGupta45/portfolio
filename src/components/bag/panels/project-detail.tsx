import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { getProjectImages, type Project } from "@/data/projects";
import { ActionLink, Icon, SectionHeader } from "@/components/dex2/primitives";
import { projectEntries, projectNumber, projectPath } from "@/lib/dex-navigation";
import { groupProjectTechnology } from "@/lib/project-technology";
import { ProjectReturnLink } from "../project-navigation";
import { ProjectGallery } from "./project-gallery";
import { ProjectSectionNav, type ProjectSectionLink } from "./project-section-nav";
import "./projectdex.css";

export function ProjectDetail({ project }: { project: Project }) {
  const index = projectEntries.findIndex(({ slug }) => slug === project.slug);
  const previous = projectEntries[index - 1];
  const next = projectEntries[index + 1];
  const stack = groupProjectTechnology(project.tech);
  const images = getProjectImages(project);

  const sections: ProjectSectionLink[] = [
    ...(images.length > 0 ? [{ id: "project-gallery", label: "Project gallery" }] : []),
    { id: "project-overview", label: "Overview" },
    ...(project.achievements.length > 0 ? [{ id: "project-features", label: "Key features" }] : []),
    ...(project.implementation ? [{ id: "project-implementation", label: "Implementation" }] : []),
    ...(stack.length > 0 ? [{ id: "project-stack", label: "Technology stack" }] : []),
  ];

  return (
    <article className="project-detail" aria-labelledby="project-title">
      <div className="project-detail-top"><ProjectReturnLink /></div>
      <header className="project-heading project-detail-hero">
        <p className="dex2-metadata project-detail-meta">
          <span>ENTRY / {projectNumber(project.slug)}</span>
          <span>{project.period}</span>
          {project.status !== "Active" && <span>{project.status}</span>}
        </p>
        <h1 id="project-title" className="dex2-project-title">{project.name}</h1>
        <p className="dex2-body">{project.lead ?? project.tagline}</p>
        <ul className="project-labels" aria-label="Technical categories">
          {project.categories.map((category) => <li key={category}>{category}</li>)}
        </ul>
        {(project.demo || project.github) && (
          <div className="project-actions">
            {project.demo && (
              <ActionLink href={project.demo} target="_blank" rel="noopener" variant="primary"
                aria-label="Live demo (opens in a new tab)" trailingIcon={<ExternalLink />}>
                Live demo
              </ActionLink>
            )}
            {project.github && (
              <ActionLink href={project.github} target="_blank" rel="noopener"
                aria-label="Source code (opens in a new tab)" trailingIcon={<ExternalLink />}>
                Source code
              </ActionLink>
            )}
          </div>
        )}
        <ProjectSectionNav sections={sections} />
      </header>

      <ProjectGallery key={project.slug} projectName={project.name} images={images} />

      <div className="project-detail-copy">
        <section id="project-overview" tabIndex={-1} data-section-target="" aria-labelledby="project-overview-heading">
          <SectionHeader title="Overview" id="project-overview-heading" />
          <p className="dex2-body">{project.description}</p>
        </section>
        {project.achievements.length > 0 && (
          <section id="project-features" tabIndex={-1} data-section-target="" aria-labelledby="project-features-heading">
            <SectionHeader title="Key features" id="project-features-heading" />
            <ul className="project-features">
              {project.achievements.map((feature) => <li key={feature} className="dex2-body">{feature}</li>)}
            </ul>
          </section>
        )}
        {project.implementation && (
          <section id="project-implementation" tabIndex={-1} data-section-target="" aria-labelledby="project-implementation-heading">
            <SectionHeader title="Technical implementation" id="project-implementation-heading" />
            <p className="dex2-body">{project.implementation}</p>
          </section>
        )}
        {stack.length > 0 && (
          <section id="project-stack" tabIndex={-1} data-section-target="" aria-labelledby="project-stack-heading">
            <SectionHeader title="Technology stack" id="project-stack-heading" />
            <dl className="project-stack">
              {stack.map(({ name, values }) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd className="dex2-secondary">{values.join(" · ")}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>

      {(previous || next) && (
        <nav className="project-siblings" aria-label="Adjacent projects">
          {previous && (
            <Link href={projectPath(previous.slug)} scroll={false} replace data-project-sibling="">
              <Icon><ArrowLeft /></Icon>
              <span>
                <small className="dex2-metadata">Previous · {projectNumber(previous.slug)}</small>
                {previous.name}
              </span>
            </Link>
          )}
          {next && (
            <Link href={projectPath(next.slug)} scroll={false} replace data-project-sibling="" data-direction="next">
              <span>
                <small className="dex2-metadata">Next · {projectNumber(next.slug)}</small>
                {next.name}
              </span>
              <Icon><ArrowRight /></Icon>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
