import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";
import { ActionLink, Icon, SectionHeader } from "@/components/dex2/primitives";
import { withBasePath } from "@/lib/base-path";
import { projectEntries, projectNumber, projectPath } from "@/lib/dex-navigation";
import { groupProjectTechnology } from "@/lib/project-technology";
import { ProjectReturnLink } from "../project-navigation";
import "./projectdex.css";

export function ProjectDetail({ project }: { project: Project }) {
  const index = projectEntries.findIndex(({ slug }) => slug === project.slug);
  const previous = projectEntries[index - 1];
  const next = projectEntries[index + 1];
  const stack = groupProjectTechnology(project.tech);
  const image = project.image;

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
            {project.demo && <ActionLink href={project.demo} target="_blank" rel="noopener" variant="primary"
              aria-label="Live demo (opens in a new tab)" trailingIcon={<ExternalLink />}>Live demo</ActionLink>}
            {project.github && <ActionLink href={project.github} target="_blank" rel="noopener"
              aria-label="Source code (opens in a new tab)" trailingIcon={<ExternalLink />}>Source code</ActionLink>}
          </div>
        )}
      </header>
      {image && (
        <figure className="project-detail-media">
          <Image src={withBasePath(image.src)} alt={image.alt} width={image.width} height={image.height}
            sizes="(min-width: 1440px) and (min-height: 560px) min(calc(100vw - 414px), 1122px), (min-width: 1024px) and (min-height: 560px) calc(100vw - 342px), min(92vw, 1340px)" />
          {project.slug === "tradesafe" && <figcaption className="dex2-secondary">The dashboard shows simulated trading activity.</figcaption>}
        </figure>
      )}
      <div className="project-detail-copy">
        <section aria-labelledby="project-overview">
          <SectionHeader title="Overview" id="project-overview" />
          <p className="dex2-body">{project.description}</p>
        </section>
        {project.achievements.length > 0 && (
          <section aria-labelledby="project-features">
            <SectionHeader title="Key features" id="project-features" />
            <ul className="project-features">
              {project.achievements.map((feature) => <li key={feature} className="dex2-body">{feature}</li>)}
            </ul>
          </section>
        )}
        {project.implementation && (
          <section aria-labelledby="project-implementation">
            <SectionHeader title="Technical implementation" id="project-implementation" />
            <p className="dex2-body">{project.implementation}</p>
          </section>
        )}
        {stack.length > 0 && (
          <section aria-labelledby="project-stack">
            <SectionHeader title="Technology stack" id="project-stack" />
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
      {(previous || next) && <nav className="project-siblings" aria-label="Adjacent projects">
        {previous && <Link href={projectPath(previous.slug)} scroll={false} replace data-project-sibling="">
          <Icon><ArrowLeft /></Icon><span><small className="dex2-metadata">Previous project</small>{previous.name}</span>
        </Link>}
        {next && <Link href={projectPath(next.slug)} scroll={false} replace data-project-sibling="" data-direction="next">
          <span><small className="dex2-metadata">Next project</small>{next.name}</span><Icon><ArrowRight /></Icon>
        </Link>}
      </nav>}
    </article>
  );
}
