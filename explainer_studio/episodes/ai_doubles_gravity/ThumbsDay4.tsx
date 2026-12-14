import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
const R = (n: string) => staticFile(`renders/${n}.png`);
// 2026-12-14 thumbnails: new layouts + new fonts (Montserrat Black Italic diagonal ribbon / Poppins Bold stacked panel)
export const ThumbRings: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Img src={R("wf/ringearth_hero")} style={{ width: 1920, height: 1080, transform: "scale(1.22)", transformOrigin: "42% 50%" }} />
    <div style={{ position: "absolute", left: -100, top: 760, width: 2200, height: 230, background: "#F2C46D", transform: "rotate(-6deg)", boxShadow: "0 20px 60px #000" }} />
    <div style={{ position: "absolute", left: 90, top: 770, transform: "rotate(-6deg)", fontFamily: "Montserrat", fontWeight: 900, fontStyle: "italic", fontSize: 150, color: "#14110B", letterSpacing: -2 }}>AI GAVE EARTH RINGS</div>
    <div style={{ position: "absolute", right: 110, top: 110, width: 300, height: 300, borderRadius: 150, border: "12px solid #FF5A4E", background: "rgba(0,0,0,0.6)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 0 50px #FF5A4E" }}>
      <div style={{ fontFamily: "Montserrat", fontWeight: 900, fontStyle: "italic", fontSize: 120, color: "#fff", lineHeight: 1 }}>10m</div>
      <div style={{ fontFamily: "Montserrat", fontWeight: 900, fontSize: 44, color: "#FF5A4E" }}>THIN?!</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 70, padding: "10px 24px", border: "3px solid #F2C46D", borderRadius: 10, background: "rgba(0,0,0,0.6)", fontFamily: "DejaVu Sans Mono", fontWeight: 700, fontSize: 40, color: "#FFF8EC", letterSpacing: 4 }}>● AI SIMULATION</div>
  </AbsoluteFill>
);
export const ThumbGravity: React.FC = () => (
  <AbsoluteFill style={{ background: "#120607" }}>
    <Img src={R("wf/runway")} style={{ position: "absolute", left: 640, top: 0, width: 1280, height: 1080, objectFit: "cover", filter: "saturate(1.2) sepia(0.25)" }} />
    <Img src={R("wf/jet")} style={{ position: "absolute", left: 760, top: 330, width: 1200 }} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 700, height: 1080, background: "linear-gradient(90deg, #2A0E10 80%, transparent)" }} />
    <div style={{ position: "absolute", left: 70, top: 110, fontFamily: "Poppins", fontWeight: 700, fontSize: 90, color: "#FFF6F0", lineHeight: 1 }}>GRAVITY</div>
    <div style={{ position: "absolute", left: 60, top: 190, fontFamily: "Poppins", fontWeight: 700, fontSize: 380, color: "#FF3D3D", lineHeight: 1, textShadow: "0 0 60px #FF3D3D" }}>×2</div>
    <div style={{ position: "absolute", left: 70, top: 640, padding: "16px 30px", background: "#FFD23F", borderRadius: 14, fontFamily: "Poppins", fontWeight: 700, fontSize: 64, color: "#1A0505" }}>JUMP ÷ 2</div>
    <div style={{ position: "absolute", left: 70, top: 790, padding: "16px 30px", background: "#FF2A55", borderRadius: 14, fontFamily: "Poppins", fontWeight: 700, fontSize: 64, color: "#fff" }}>RUNWAY ×4</div>
    <div style={{ position: "absolute", right: 60, top: 60, fontFamily: "DejaVu Sans Mono", fontWeight: 700, fontSize: 38, color: "#FFD23F", letterSpacing: 4, padding: "8px 20px", background: "rgba(0,0,0,0.6)", borderRadius: 8 }}>AI SIMULATION</div>
  </AbsoluteFill>
);
