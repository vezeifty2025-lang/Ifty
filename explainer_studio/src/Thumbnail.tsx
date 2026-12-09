import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
const R = (n: string) => staticFile(`renders/${n}.png`);
export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{ background: "#050B18", overflow: "hidden" }}>
    <Img src={R("apron")} style={{ position: "absolute", width: 1920, height: 1080, transform: "scale(1.25)", transformOrigin: "20% 40%", filter: "saturate(1.3) brightness(0.8)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(circle at 30% 45%, rgba(255,90,20,0.55), transparent 45%)", mixBlendMode: "screen" }} />
    <div style={{ position: "absolute", left: -80, top: -60, width: 1300, height: 731, filter: "drop-shadow(0 0 40px #FF7A1A)" }}>
      <Img src={R("blade")} style={{ width: "100%", height: "100%" }} />
    </div>
    <div style={{ position: "absolute", left: 980, top: 60, width: 1600, height: 900, transform: "translateX(-25%)" }}>
      <Img src={R("hero_shock")} style={{ width: "100%", height: "100%", filter: "drop-shadow(0 0 30px #00E0FF)" }} />
    </div>
    <div style={{ position: "absolute", left: 60, bottom: 70, transform: "rotate(-4deg)", fontFamily: "Anton, sans-serif", lineHeight: 0.95 }}>
      <div style={{ fontSize: 120, color: "#fff", textShadow: "0 8px 0 #000" }}>WHY DON'T THEY</div>
      <div style={{ fontSize: 230, color: "#FF7A1A", WebkitTextStroke: "6px #2A0A00", textShadow: "0 0 50px #FF5A12, 0 10px 0 #000" }}>MELT?!</div>
    </div>
    <div style={{ position: "absolute", right: 60, top: 60, padding: "16px 28px", borderRadius: 18, background: "#FF3B4E", fontFamily: "Archivo Black", fontSize: 56, color: "#fff", transform: "rotate(5deg)", boxShadow: "0 10px 0 #7A0E18" }}>+200°C</div>
  </AbsoluteFill>
);
