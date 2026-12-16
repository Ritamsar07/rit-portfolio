import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Start a project with Ritam Sarkar.";
export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return ogImage({ label: "Contact", title: "Start a", emphasis: "project." });
}
