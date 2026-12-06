import { notFound } from "next/navigation";
import { ContentPanel } from "@/components/bag/content-panel";
import { profile } from "@/data/profile";
import { canIndexProject, projectEntries, projectPath } from "@/lib/dex-navigation";
import { portfolioMetadata } from "@/lib/portfolio-metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectEntries.map(({ slug }) => ({ slug }));
}

async function getProject(params: Props["params"]) {
  const { slug } = await params;
  const project = projectEntries.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: Props) {
  const project = await getProject(params);
  return portfolioMetadata(`${project.name} — ${profile.name}`, project.lead ?? project.tagline, projectPath(project.slug), canIndexProject(project.slug));
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  return <ContentPanel section="projects" project={project} />;
}
