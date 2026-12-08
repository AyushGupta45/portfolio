export type BagItemId =
  | "about"
  | "experience"
  | "education"
  | "projects"
  | "skills"
  | "contact";

interface BagItem {
  id: BagItemId;
  /** Nav list label. */
  label: string;
}

export const BAG_ITEMS: BagItem[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
