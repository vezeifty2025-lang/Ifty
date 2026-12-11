import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
const R = (n: string) => staticFile(`renders/${n}.png`);

// Elevator: diagonal hazard band across the frame (Anton, condensed), car falling behind, speed streaks
export const ThumbElevator: React.FC = () => (
  <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
    <Img src={R("shaft")} style={{ position: "absolute", width: 1920, height: 1080, transform: "scale(1.5)", transformOrigin: "52% 52%", filter: "brightness(1.2)" }} />
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      {Array.from({ length: 18 }).map((_, i) => <line key={i} x1={1180 + (i % 6) * 70} y1={40 + i * 20} x2={1180 + (i % 6) * 70} y2={260 + i * 20} stroke="#FFD9A8" strokeWidth={4} opacity={0.5} />)}
    </svg>
    <div style={{ position: "absolute", left: 1000, top: 120, width: 980, height: 551, transform: "rotate(9deg)", filter: "drop-shadow(0 0 40px #FF9A3D)" }}>
      <Img src={R("car")} style={{ width: "100%", height: "100%" }} />
    </div>
    <div style={{ position: "absolute", left: -200, top: 560, width: 2400, height: 300, transform: "rotate(-7deg)",
      background: "repeating-linear-gradient(45deg, #FFD23F 0 70px, #111 70px 140px)", boxShadow: "0 20px 60px #000" }}>
      <div style={{ position: "absolute", left: 260, top: 30, padding: "4px 40px", background: "#111", fontFamily: "Anton", fontSize: 200, lineHeight: 1.12, color: "#FFD23F", letterSpacing: 2 }}>IF CABLES SNAP?</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 60, fontFamily: "Anton", fontSize: 150, color: "#fff", lineHeight: 0.95, textShadow: "0 10px 0 #000, 0 0 40px #FF7A1A" }}>WHAT<br />REALLY<br />HAPPENS</div>
  </AbsoluteFill>
);

// Lightning: bolt down the middle onto the nose, outline text bottom-left (Inter Display Black), stat bubble top-right
export const ThumbLightning: React.FC = () => (
  <AbsoluteFill style={{ background: "#07061A", overflow: "hidden" }}>
    <Img src={R("storm")} style={{ position: "absolute", width: 1920, height: 1080, filter: "brightness(1.15) saturate(1.3) hue-rotate(15deg)" }} />
    <AbsoluteFill style={{ background: "radial-gradient(circle at 78% 30%, rgba(200,170,255,0.55), transparent 40%)", mixBlendMode: "screen" }} />
    <div style={{ position: "absolute", left: 500, top: 140, width: 1500, height: 844, filter: "drop-shadow(0 0 30px #B48CFF)" }}>
      <Img src={R("jet")} style={{ width: "100%", height: "100%" }} />
    </div>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <path d="M 1720 -20 L 1640 180 L 1730 200 L 1640 420 L 1720 430 L 1600 690" stroke="#B48CFF" strokeWidth={60} fill="none" opacity={0.5} style={{ filter: "blur(14px)" }} />
      <path d="M 1720 -20 L 1640 180 L 1730 200 L 1640 420 L 1720 430 L 1600 690" stroke="#fff" strokeWidth={16} fill="none" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 20px #FFF27A)" }} />
      <circle cx={1600} cy={690} r={70} fill="#FFF27A" opacity={0.6} style={{ filter: "blur(20px)" }} />
    </svg>
    <div style={{ position: "absolute", left: 60, bottom: 60, fontFamily: "Inter Display", fontWeight: 900, lineHeight: 0.9 }}>
      <div style={{ fontSize: 120, color: "transparent", WebkitTextStroke: "5px #fff" }}>HIT EVERY</div>
      <div style={{ fontSize: 210, color: "#FFF27A", textShadow: "0 0 40px #FFC800, 0 10px 0 #000" }}>YEAR ⚡</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 70, padding: "18px 34px", borderRadius: 40, background: "#fff", color: "#1E1550", fontFamily: "Inter Display", fontWeight: 800, fontSize: 52 }}>…and nobody panics?</div>
  </AbsoluteFill>
);
