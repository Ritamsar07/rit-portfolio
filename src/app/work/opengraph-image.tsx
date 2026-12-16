import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Selected work by Ritam Sarkar: websites and SEO, AEO and GEO projects.";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return ogImage({ label: "Portfolio", title: "Selected", emphasis: "work." });
}
