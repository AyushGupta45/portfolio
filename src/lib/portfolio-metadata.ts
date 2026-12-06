import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { BAG_ITEMS, type BagItemId } from "@/lib/bag-items";
import { sectionPath } from "@/lib/dex-navigation";

export const SITE_URL = "https://ayush-pokedex.vercel.app";
export const homeTitle = `${profile.name} — ${profile.role}`;
export const homeDescription = "Ayush Gupta’s Pokédex portfolio, with projects, professional experience, education, skills and ways to get in touch.";

export function portfolioMetadata(title: string, description: string, path: string, index = true): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title, description, siteName: profile.name, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description, images: ["/twitter-image"] },
    robots: { index, follow: true, googleBot: { index, follow: true } },
  };
}

export function sectionMetadata(section: BagItemId, description: string) {
  const item = BAG_ITEMS.find(({ id }) => id === section);
  return portfolioMetadata(`${item?.label ?? section} — ${profile.name}`, description, sectionPath(section));
}
