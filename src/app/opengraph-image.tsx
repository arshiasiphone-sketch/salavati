import { ImageResponse } from "next/og";

export const alt = "Strategic Noir — Brand strategy, marketing, content architecture, and operations";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#090A0C", color: "#F3F0E9", padding: "70px 78px", position: "relative", overflow: "hidden", fontFamily: "Geist, Arial, sans-serif" }}>
      <div style={{ position: "absolute", right: -120, top: -140, width: 600, height: 600, borderRadius: "50%", border: "1px solid rgba(197,164,109,.28)", display: "flex" }} />
      <div style={{ position: "absolute", right: -20, top: -40, width: 420, height: 420, borderRadius: "50%", border: "1px solid rgba(197,164,109,.18)", display: "flex" }} />
      <div style={{ position: "absolute", right: 80, top: 85, width: 440, height: 220, borderRadius: "50%", border: "1px solid rgba(197,164,109,.32)", transform: "rotate(-38deg)", display: "flex" }} />
      <div style={{ position: "absolute", right: 270, top: 235, width: 120, height: 120, borderRadius: "50%", background: "#C5A46D", display: "flex", alignItems: "center", justifyContent: "center" }}><div style={{ width: 48, height: 48, borderRadius: "50%", background: "#090A0C", display: "flex" }} /></div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 18, letterSpacing: 4, color: "#C5A46D" }}><span style={{ fontSize: 45, color: "#F3F0E9", letterSpacing: -5 }}>S<span style={{ color: "#C5A46D" }}>.</span></span><span>STRATEGY / EXECUTION</span></div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 770 }}><div style={{ fontSize: 54, lineHeight: 1.15, fontWeight: 600 }}>From idea to strategy,</div><div style={{ fontSize: 54, lineHeight: 1.15, fontWeight: 600, color: "#C5A46D" }}>from strategy to execution.</div></div>
        <div style={{ display: "flex", fontSize: 18, color: "#A5A6A5", letterSpacing: 2 }}>BRAND STRATEGY · MARKETING · CONTENT OPERATIONS</div>
      </div>
    </div>,
    { ...size },
  );
}
