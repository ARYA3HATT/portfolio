import { ImageResponse } from "next/og";
import { highlights, meta } from "@/data";

export const alt = `${meta.name} — ${meta.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The preview card shown when the site is shared on LinkedIn, X, WhatsApp, Slack…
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
          padding: "72px 80px",
          background: "#07080b",
          backgroundImage: "radial-gradient(circle at 0% 0%, rgba(68,102,255,0.32), transparent 55%)",
          color: "#eef0f6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#9a9fad" }}>
          <div style={{ width: 12, height: 12, borderRadius: 6, background: "#4466ff" }} />
          {meta.availability}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 800, letterSpacing: -4, lineHeight: 1 }}>{meta.name}</div>
          <div style={{ marginTop: 20, fontSize: 40, color: "#b9bdc9" }}>{meta.title}</div>
        </div>
        <div style={{ display: "flex", gap: 64 }}>
          {highlights.map((h) => (
            <div key={h.projectId} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 48, fontWeight: 700 }}>{h.value}</div>
              <div style={{ fontSize: 20, color: "#8fa2ff", textTransform: "uppercase", letterSpacing: 2 }}>{h.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
