"use client";

import { SearchInput } from "@/components/dex2/search-input";
import { SectionHeader } from "@/components/dex2/primitives";
import { projectEntries, projectGroups } from "@/lib/dex-navigation";
import { useDisplayNavigation } from "../display-navigation";
import { ProjectCard } from "./project-card";

export function ProjectCatalogue() {
  const { query, setQuery } = useDisplayNavigation();
  const term = query.trim().toLowerCase();
  const matched = new Set(projectEntries.filter((project) =>
    [project.name, project.tagline, ...project.tech, ...project.categories]
      .some((value) => value.toLowerCase().includes(term))));

  return (
    <article className="project-catalogue" aria-labelledby="projectdex-title">
      <header className="project-catalogue-header">
        <div className="project-heading">
          <p className="dex2-metadata">04 / PROJECT INDEX</p>
          <h1 id="projectdex-title" className="dex2-page-heading">Projectdex</h1>
          <p className="dex2-body">A collection of applications, experiments and engineering projects.</p>
        </div>
        <div className="project-search">
          <SearchInput label="Search projects" value={query} onValueChange={setQuery} placeholder="Name, technology or category" />
          <p className="dex2-metadata project-search-status" role="status">
            {term ? `${matched.size} of ${projectEntries.length} projects` : `${projectEntries.length} registered projects`}
          </p>
        </div>
      </header>
      {matched.size === 0 && (
        <div className="project-empty">
          <h2 className="dex2-section-heading">No matching projects</h2>
          <p className="dex2-body">Try a project name, a technology such as React, or clear the search to see all entries.</p>
        </div>
      )}
      {projectGroups.map(({ id, title, entries }) => {
        const visible = entries.filter((entry) => matched.has(entry));
        if (visible.length === 0) return null;

        return (
          <section className="project-group" key={id} aria-labelledby={`project-group-${id}`}>
            <SectionHeader title={title} id={`project-group-${id}`} />
            <ul className="project-card-grid" data-group={id} role="list">
              {visible.map((project) => (
                <li key={project.slug}><ProjectCard project={project} variant={id === "featured" ? "featured" : "standard"} /></li>
              ))}
            </ul>
          </section>
        );
      })}
    </article>
  );
}
