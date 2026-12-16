import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Ritam Sarkar: sites with a point of view, search with a purpose.";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return ogImage({ label: "Portfolio", title: "Websites that", emphasis: "get found." });
}
