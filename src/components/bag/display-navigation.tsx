"use client";

import { createContext, useContext, type Dispatch, type SetStateAction } from "react";
import type { ProjectCategory } from "@/data/projects";

export const DisplayNavigationContext = createContext<{
  query: string;
  setQuery: Dispatch<SetStateAction<string>>;
  selectedCategory: ProjectCategory | null;
  setSelectedCategory: Dispatch<SetStateAction<ProjectCategory | null>>;
  projectReturnPath: "/about" | "/projects" | "/skills";
} | null>(null);

export function useDisplayNavigation() {
  const value = useContext(DisplayNavigationContext);
  if (!value) throw new Error("Project navigation requires the device display.");
  return value;
}
