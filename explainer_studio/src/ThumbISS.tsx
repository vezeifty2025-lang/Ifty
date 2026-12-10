import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
const R = (n: string) => staticFile(`renders/${n}.png`);
// layout: centered big ISS, diagonal red arrow down, text stacked on right in a condensed serif-free font
export const ThumbISS: React.FC = () => (
  <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
    <Img src={R("earth")} style={{ position: "absolute", width: 1920, height: 1080, transform: "scale(1.7) rotate(-8deg)", transformOrigin: "40% 70%" }} />
    <div style={{ position: "absolute", left: -120, top: 40, width: 1400, height: 788, transform: "rotate(-10deg)", filter: "drop-shadow(0 0 40px #4FA8FF)" }}>
      <Img src={R("iss")} style={{ width: "100%", height: "100%" }} />
    </div>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <path d="M 700 330 C 820 520 860 640 900 820" stroke="#FF3B4E" strokeWidth={28} fill="none" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 20px #FF3B4E)" }} />
      <path d="M 820 780 L 905 880 L 960 760" stroke="#FF3B4E" strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <div style={{ position: "absolute", right: 70, top: 150, textAlign: "right", fontFamily: "Montserrat, sans-serif", fontWeight: 900, fontStyle: "italic", lineHeight: 0.92 }}>
      <div style={{ fontSize: 130, color: "#fff", letterSpacing: 0, textShadow: "0 8px 0 #000" }}>IT'S</div>
      <div style={{ fontSize: 190, color: "#FFD23F", letterSpacing: 0, textShadow: "0 0 40px #FFB000, 0 10px 0 #000" }}>FALLING</div>
      <div style={{ fontSize: 100, color: "#fff", letterSpacing: 0, textShadow: "0 8px 0 #000" }}>RIGHT NOW</div>
    </div>
    <div style={{ position: "absolute", left: 60, bottom: 60, padding: "12px 26px", background: "#fff", color: "#000", fontFamily: "DejaVu Sans Mono", fontWeight: 700, fontSize: 44, borderRadius: 10 }}>28,000 KM/H</div>
  </AbsoluteFill>
);
