import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Per-page metadata: unique title, description and canonical, plus matching
 * Open Graph / Twitter fields (otherwise pages would inherit the home og:title).
 * The og:image comes from each route's opengraph-image.tsx.
 */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: path, title: fullTitle, description },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
