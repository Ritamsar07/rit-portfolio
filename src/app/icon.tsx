import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** Studio monogram. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #B7ABFF 0%, #7FF3E8 55%, #FFB0D6 100%)", color: "#06080F", fontSize: 15, fontWeight: 700, letterSpacing: -1, borderRadius: 8 }}>RS</div>
    ),
    size,
  );
}
