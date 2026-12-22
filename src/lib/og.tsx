import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export async function ogImage({ label, title, emphasis }: { label: string; title: string; emphasis?: string }) {
  const [mono, sans, art] = await Promise.all([
    readFile(join(process.cwd(), "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff")),
    readFile(join(process.cwd(), "node_modules/@fontsource/inter-tight/files/inter-tight-latin-500-normal.woff")),
    readFile(join(process.cwd(), "src/lib/portrait-preview.jpg")),
  ]);
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
      padding: 60, backgroundColor: "#f1f0eb", color: "#1c1c1a", fontFamily: "Inter",
    }}>
      <div style={{ position: "absolute", right: 0, top: 0, width: 625, height: 630,
        backgroundImage: `url(data:image/jpeg;base64,${art.toString("base64")})`, backgroundSize: "cover" }} />
      <div style={{ display: "flex", alignItems: "center", fontFamily: "Plex", fontSize: 19, textTransform: "uppercase" }}>
        <div style={{ height: 14, width: 14, marginRight: 16, background: "#ff501e" }}/>{label}
      </div>
      <div style={{ display: "flex", flexDirection: "column", width: 504,
        fontSize: title.length > 24 ? 64 : title.length > 10 ? 76 : 124, letterSpacing: "-0.055em", lineHeight: 1 }}>
        <span>{title}</span>
        {emphasis && <span>{emphasis}</span>}
      </div>
      <div style={{ display: "flex", fontSize: 26, letterSpacing: "-0.025em" }}>
        {title === "Ritam" ? "Web Developer & SEO Specialist" : "Ritam Sarkar"}
      </div>
    </div>,
    { ...ogSize, fonts: [
      { name: "Plex", data: mono, weight: 500, style: "normal" },
      { name: "Inter", data: sans, weight: 500, style: "normal" },
    ] },
  );
}
