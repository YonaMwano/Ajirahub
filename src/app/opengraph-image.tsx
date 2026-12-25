import { ImageResponse } from "next/og";

export const alt = "AjiraHub – Nafasi za Kazi Tanzania";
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A0A0A",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 110,
              height: 110,
              borderRadius: 28,
              backgroundColor: "#00A651",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 72,
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div style={{ fontSize: 92, fontWeight: 700 }}>AjiraHub</div>
        </div>
        <div style={{ marginTop: 36, fontSize: 44, color: "#d4d4d4" }}>
          Nafasi za Kazi Tanzania – Leo
        </div>
        <div style={{ marginTop: 18, fontSize: 32, color: "#00A651" }}>
          Jobs updated daily · Applying is always free
        </div>
      </div>
    ),
    { ...size }
  );
}
