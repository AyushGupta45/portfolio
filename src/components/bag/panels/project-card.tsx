import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getProjectImages, type Project } from "@/data/projects";
import { Icon } from "@/components/dex2/primitives";
import { withBasePath } from "@/lib/base-path";
import { projectNumber, projectPath } from "@/lib/dex-navigation";
import "./projectdex.css";

export function ProjectCard({ project, variant = "standard" }: {
  project: Project;
  variant?: "featured" | "standard" | "compact";
}) {
  const href = projectPath(project.slug);
  const titleId = `project-card-${project.slug}`;
  const thumbnail = getProjectImages(project)[0];

  return (
    <Link href={href} scroll={false} className="project-card" data-variant={variant}
      data-project-card={href} aria-labelledby={titleId}>
      {thumbnail && (
        <div className="project-card-media">
          <Image
            src={withBasePath(thumbnail.src)}
            alt=""
            fill
            loading={variant === "compact" ? "lazy" : "eager"}
            sizes="(max-width: 600px) 90vw, (max-width: 1100px) 45vw, 360px"
            style={thumbnail.focalPosition ? { objectPosition: thumbnail.focalPosition } : undefined}
          />
        </div>
      )}
      <div className="project-card-content">
        <p className="dex2-metadata project-card-id">ENTRY / {projectNumber(project.slug)}</p>
        <h3 id={titleId}>{project.name}</h3>
        <p className="dex2-secondary">{project.lead ?? project.tagline}</p>
        <div className="project-card-footer">
          <ul className="project-labels" aria-label="Technical categories">
            {project.categories.slice(0, variant === "compact" ? 2 : 3).map((category) =>
              <li key={category}>{category}</li>)}
          </ul>
          <Icon><ArrowRight /></Icon>
        </div>
      </div>
    </Link>
  );
}
