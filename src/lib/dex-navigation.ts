import { BAG_ITEMS, type BagItemId } from "@/lib/bag-items";
import { projects } from "@/data/projects";

export const projectEntries = projects.filter((project) => project.showInDex !== false);
const projectsAwaitingClearance = new Set(["edutract", "bank-fraud-chatbot"]);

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
