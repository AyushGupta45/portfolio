import type { MetadataRoute } from "next";
import { BAG_ITEMS } from "@/lib/bag-items";
import { canIndexProject, projectEntries, projectPath, sectionPath } from "@/lib/dex-navigation";
import { SITE_URL } from "@/lib/portfolio-metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    ...BAG_ITEMS.map(({ id }) => sectionPath(id)),
    ...projectEntries.filter(({ slug }) => canIndexProject(slug)).map(({ slug }) => projectPath(slug)),
  ].map((path) => ({ url: new URL(path, SITE_URL).href }));
}
