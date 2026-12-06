"use client";

import { ArrowLeft } from "lucide-react";
import { ActionLink } from "@/components/dex2/primitives";
import { useDisplayNavigation } from "./display-navigation";

export function ProjectReturnLink() {
  const { projectReturnPath } = useDisplayNavigation();
  const label = { "/about": "About", "/projects": "Projectdex", "/skills": "Skills" }[projectReturnPath];
  return (
    <ActionLink href={projectReturnPath} clientNavigation scroll={false} data-project-return=""
      variant="quiet" leadingIcon={<ArrowLeft />}>
      Back to {label}
    </ActionLink>
  );
}
