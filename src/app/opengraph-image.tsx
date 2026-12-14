import { ImageResponse } from "next/og";

export const alt = "Ubaytech Solution: custom software, web and mobile app development";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0d0d0f",
          color: "#fff",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#e1232b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 36,
              fontWeight: 700,
            }}
          >
            U
          </div>
          <div style={{ fontSize: 30, letterSpacing: -0.5 }}>Ubaytech Solution</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02, maxWidth: 980 }}>
            We engineer the systems that run the business.
          </div>
          <div style={{ marginTop: 28, fontSize: 28, color: "#a1a0a6" }}>
            Custom software · Web & mobile apps · ERP · Integrations
          </div>
        </div>
        <div style={{ display: "flex", height: 6, width: 160, background: "#e1232b", borderRadius: 3 }} />
      </div>
    ),
    size,
  );
}
