import { BAG_ITEMS, type BagItemId } from "@/lib/bag-items";
import { projects, type Project, type ProjectCategory, type ProjectGroupId } from "@/data/projects";

export const projectEntries = projects.filter((project) => project.draft !== true && project.showInDex !== false);
const defaultFeatured = new Set(["scrapeflow", "meetai", "tradesafe"]);
const defaultEarlier = new Set(["spotify-clone", "wanderlust", "simonsays"]);

function resolveProjectGroup(project: Project): ProjectGroupId {
  if (project.group) return project.group;
  if (defaultFeatured.has(project.slug)) return "featured";
  if (defaultEarlier.has(project.slug)) return "earlier";
  return "additional";
}

export const featuredProjects = projectEntries.filter((project) => resolveProjectGroup(project) === "featured");
export const projectGroups = [
  { id: "featured", title: "Featured projects", entries: featuredProjects },
  { id: "additional", title: "Additional projects", entries: projectEntries.filter((project) => resolveProjectGroup(project) === "additional") },
  { id: "earlier", title: "Earlier projects", entries: projectEntries.filter((project) => resolveProjectGroup(project) === "earlier") },
] as const;
export const projectCategories: ProjectCategory[] = Array.from(
  new Set(projectEntries.flatMap((project) => project.categories))
);
const projectsAwaitingClearance = new Set(["edutract", "bank-fraud-chatbot"]);

export function projectNumber(slug: string) {
  return String(projectEntries.findIndex((project) => project.slug === slug) + 1).padStart(3, "0");
}

export function canIndexProject(slug: string) {
  return !projectsAwaitingClearance.has(slug);
}

export function sectionPath(id: BagItemId) {
  return `/${id}` as const;
}

export function projectPath(slug: string) {
  return `/projects/${slug}` as const;
}

export function getDestination(pathname: string) {
  const [, section, slug] = pathname.split("/");
  const item = BAG_ITEMS.find(({ id }) => id === section);
  return {
    item,
    project: item?.id === "projects" && slug ? projectEntries.find((entry) => entry.slug === slug) : undefined,
  };
}

// The previous device stored its menu, active section and project in root fragments.
export const legacyDestinations = new Map<string, string>([
  ["menu", "/about"],
  ...BAG_ITEMS.map(({ id }) => [id, sectionPath(id)] as const),
  ...projectEntries.map(({ slug }) => [`projects/${slug}`, projectPath(slug)] as const),
]);

export function isEditable(target: EventTarget | null) {
  return target instanceof HTMLElement && (
    target.isContentEditable || !!target.closest('input, textarea, select, [role="textbox"], [role="combobox"]')
  );
}
