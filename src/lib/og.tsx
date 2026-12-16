import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const fontDir = (pkg: string) => join(process.cwd(), "node_modules", "@fontsource", pkg, "files");

async function fonts() {
  const [sans, mono] = await Promise.all([
    readFile(join(fontDir("sora"), "sora-latin-600-normal.woff")),
    readFile(join(fontDir("jetbrains-mono"), "jetbrains-mono-latin-400-normal.woff")),
  ]);
  return [
    { name: "Sora", data: sans, weight: 600 as const, style: "normal" as const },
    { name: "JetBrains Mono", data: mono, weight: 400 as const, style: "normal" as const },
  ];
}

const INK = "#06080F";
const BONE = "#F3F4F8";
const MUTED = "#A3A8B8";
const AURORA = "linear-gradient(100deg, #B7ABFF 0%, #7FF3E8 48%, #FFB0D6 100%)";

/** Open Graph card in the Aurora Glass palette: midnight, glow, gradient phrase. */
export async function ogImage({ label, title, emphasis }: { label: string; title: string; emphasis?: string }) {
  const long = (title + (emphasis ?? "")).length > 30;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: INK,
          color: BONE,
          padding: "60px 72px",
          fontFamily: "Sora",
          position: "relative",
        }}
      >
        {/* aurora glow + orb */}
        <div style={{ position: "absolute", right: -140, top: -120, width: 620, height: 620, borderRadius: 9999, background: "radial-gradient(circle at 50% 50%, rgba(142,124,255,0.55), rgba(67,240,224,0.18) 45%, rgba(6,8,15,0) 70%)", display: "flex" }} />
        <div style={{ position: "absolute", right: 90, top: 120, width: 300, height: 300, borderRadius: 9999, background: "linear-gradient(140deg, #B7ABFF 0%, #43F0E0 50%, #FF8CC6 100%)", boxShadow: "0 40px 140px rgba(110,91,255,0.5)", display: "flex" }} />
        <div style={{ position: "absolute", right: 170, top: 150, width: 110, height: 80, borderRadius: 9999, background: "rgba(255,255,255,0.55)", filter: "blur(18px)", display: "flex" }} />

        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: "JetBrains Mono", fontSize: 22, letterSpacing: 2, color: MUTED, textTransform: "uppercase" }}>
          <div style={{ width: 44, height: 44, borderRadius: 9999, background: AURORA, color: INK, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Sora", fontSize: 17, letterSpacing: 0 }}>RS</div>
          <span>{label}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 820, fontSize: long ? 78 : 96, lineHeight: 1.02, letterSpacing: -4 }}>
          {title.split("\n").map((row, i) => (
            <span key={i}>{row}</span>
          ))}
          {emphasis && <span style={{ backgroundImage: AURORA, backgroundClip: "text", color: "transparent" }}>{emphasis}</span>}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "JetBrains Mono", fontSize: 20, letterSpacing: 2, color: MUTED, textTransform: "uppercase" }}>
          <span>Ritam Sarkar · Web design · SEO · AEO · GEO</span>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}
