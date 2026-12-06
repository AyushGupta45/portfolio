"use client";

import { createContext, useContext, type Dispatch, type SetStateAction } from "react";

export const CatalogueContext = createContext<{ query: string; setQuery: Dispatch<SetStateAction<string>> } | null>(null);

export function useCatalogueSearch() {
  const value = useContext(CatalogueContext);
  if (!value) throw new Error("Projectdex must be rendered inside the device display.");
  return value;
}
