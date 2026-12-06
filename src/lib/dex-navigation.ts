import { BAG_ITEMS, type BagItemId } from "@/lib/bag-items";
import { projects } from "@/data/projects";

export const projectEntries = projects.filter((project) => project.showInDex !== false);
const featured = new Set(["scrapeflow", "meetai", "tradesafe"]);
const earlier = new Set(["spotify-clone", "wanderlust", "simonsays"]);
export const featuredProjects = projectEntries.filter(({ slug }) => featured.has(slug));
export const projectGroups = [
  { id: "featured", title: "Featured projects", entries: featuredProjects },
  { id: "additional", title: "Additional projects", entries: projectEntries.filter(({ slug }) => !featured.has(slug) && !earlier.has(slug)) },
  { id: "earlier", title: "Earlier projects", entries: projectEntries.filter(({ slug }) => earlier.has(slug)) },
] as const;
const projectsAwaitingClearance = new Set(["edutract", "bank-fraud-chatbot"]);

export function projectNumber(slug: string) {
  return String(projects.findIndex((project) => project.slug === slug) + 1).padStart(3, "0");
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
