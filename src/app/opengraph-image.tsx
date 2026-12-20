import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Ritam Sarkar, web developer and SEO specialist.";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return ogImage({ label: "Portfolio", title: "Ritam", emphasis: "Sarkar." });
}
