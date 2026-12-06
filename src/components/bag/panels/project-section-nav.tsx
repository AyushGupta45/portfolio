"use client";

import type { MouseEvent } from "react";
import { sfx } from "@/lib/sfx";

export interface ProjectSectionLink {
  id: string;
  label: string;
}

export function ProjectSectionNav({ sections }: { sections: ProjectSectionLink[] }) {
  if (sections.length < 2) return null;

  function navigateToSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    const section = document.getElementById(id);
    if (!section) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    try {
      history.replaceState(history.state, "", `#${id}`);
    } catch {
      // Ignore restricted history state environments.
    }
    const focusTarget = section.querySelector<HTMLElement>("[data-section-target]") ?? section;
    focusTarget.focus({ preventScroll: true });
    sfx.nav();
  }

  return (
    <nav className="project-section-nav" aria-label="On this page">
      <span className="dex2-metadata" data-uppercase aria-hidden="true">Jump to</span>
      <ul role="list">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`} className="project-section-link dex2-button" onClick={(event) => navigateToSection(event, id)}>
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
