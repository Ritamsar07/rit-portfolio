import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  const page = (path: string, priority: number, changeFrequency: "monthly" | "yearly" = "monthly") => ({
    url: `${base}${path}`,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1),
    page("/work", 0.9),
    ...projects.map((p) => page(`/work/${p.slug}`, p.featured ? 0.8 : 0.6)),
    page("/about", 0.7, "yearly"),
    page("/contact", 0.8, "yearly"),
  ];
}
