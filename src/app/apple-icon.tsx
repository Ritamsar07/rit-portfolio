import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Studio monogram. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#1c1c1a", color: "#ff501e", fontSize: 84, fontWeight: 700, letterSpacing: -6 }}>RS</div>
    ),
    size,
  );
}
