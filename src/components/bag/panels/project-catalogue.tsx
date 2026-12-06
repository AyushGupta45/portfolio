"use client";

import { useRef } from "react";
import { SearchInput } from "@/components/dex2/search-input";
import { Button, SectionHeader } from "@/components/dex2/primitives";
import { projectCategories, projectEntries, projectGroups } from "@/lib/dex-navigation";
import { sfx } from "@/lib/sfx";
import { useDisplayNavigation } from "../display-navigation";
import { ProjectCard } from "./project-card";

export function ProjectCatalogue() {
  const { query, setQuery, selectedCategory, setSelectedCategory } = useDisplayNavigation();
  const allChipRef = useRef<HTMLButtonElement>(null);
  const term = query.trim().toLowerCase();
  const isFiltered = Boolean(term || selectedCategory);

  const matched = new Set(
    projectEntries.filter((project) => {
      if (selectedCategory && !project.categories.includes(selectedCategory)) return false;
      if (!term) return true;
      return [project.name, project.tagline, project.lead ?? "", ...project.tech, ...project.categories]
        .some((value) => value.toLowerCase().includes(term));
    })
  );

  function resetFilters() {
    sfx.nav();
    setQuery("");
    setSelectedCategory(null);
    window.requestAnimationFrame(() => {
      allChipRef.current?.focus({ preventScroll: true });
    });
  }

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
            {isFiltered ? `${matched.size} of ${projectEntries.length} projects` : `${projectEntries.length} registered projects`}
          </p>
        </div>
        <div className="project-filters" role="group" aria-label="Filter projects by category">
          <button
            ref={allChipRef}
            type="button"
            className="project-filter-chip dex2-button"
            aria-pressed={selectedCategory === null}
            onClick={() => {
              if (selectedCategory !== null) {
                sfx.nav();
                setSelectedCategory(null);
              }
            }}
          >
            All
          </button>
          {projectCategories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                className="project-filter-chip dex2-button"
                aria-pressed={active}
                onClick={() => {
                  sfx.nav();
                  setSelectedCategory(active ? null : category);
                }}
              >
                {category}
              </button>
            );
          })}
        </div>
      </header>
      {matched.size === 0 && (
        <div className="project-empty">
          <h2 className="dex2-section-heading">No matching projects</h2>
          <p className="dex2-body">Try a different search term, switch categories, or reset the filters to view all registered projects.</p>
          <div className="project-empty-actions">
            <Button variant="secondary" onClick={resetFilters}>Reset filters</Button>
          </div>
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
