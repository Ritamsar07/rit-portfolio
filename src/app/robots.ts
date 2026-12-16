import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * Allow everything public, including AI crawlers (GEO: answer engines must be
 * able to read the site to cite it). Only the form endpoint is excluded.
 */
export default function robots(): MetadataRoute.Robots {
  const base = site.url.replace(/\/$/, "");
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
