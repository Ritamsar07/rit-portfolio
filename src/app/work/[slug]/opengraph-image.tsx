import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { getProject, projects } from "@/content/projects";

export const alt = "Case study by Ritam Sarkar";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

const kind = { build: "Website build", seo: "SEO · AEO · GEO", concept: "Concept build" } as const;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  return ogImage({ label: p ? `Case study · ${kind[p.kind]}` : "Case study", title: p?.name ?? "Case study" });
}
