import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "About Ritam Sarkar, freelance web developer and SEO, AEO, GEO specialist in India.";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return ogImage({ label: "About", title: "Design, code and", emphasis: "search." });
}
