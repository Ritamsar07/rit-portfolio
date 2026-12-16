import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Studio monogram. */
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, #B7ABFF 0%, #7FF3E8 55%, #FFB0D6 100%)", color: "#06080F", fontSize: 84, fontWeight: 700, letterSpacing: -6 }}>RS</div>
    ),
    size,
  );
}
