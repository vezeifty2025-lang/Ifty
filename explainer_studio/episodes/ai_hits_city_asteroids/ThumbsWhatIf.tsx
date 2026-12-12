import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
const R = (n: string) => staticFile(`renders/${n}.png`);

// Stomach: centered organ inside a cracked hex shield, HUD warning box top-right, text in a lime "label tape" bottom-center (Archivo Black)
export const ThumbStomach: React.FC = () => {
  const hex = (x: number, y: number, s: number) => Array.from({ length: 6 }).map((_, k) => { const a = Math.PI / 3 * k + Math.PI / 6; return `${k ? "L" : "M"} ${x + Math.cos(a) * s} ${y + Math.sin(a) * s}`; }).join(" ") + " Z";
  const cells: [number, number, number][] = [];
  for (let i = -9; i <= 9; i++) for (let j = -6; j <= 6; j++) { const x = 960 + i * 78 + (j % 2 ? 39 : 0), y = 470 + j * 67; const d = Math.hypot(x - 960, (y - 470) * 1.2); if (d < 520 && d > 300) cells.push([x, y, d]); }
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, #3A0D24 0%, #09040A 70%)", overflow: "hidden" }}>
      <Img src={R("gut_burn")} style={{ position: "absolute", width: 1920, height: 1080, opacity: 0.35, filter: "blur(6px)" }} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {cells.map(([x, y], i) => { const broken = x > 1060; const dx = broken ? (x - 960) * 0.25 : 0, dy = broken ? (y - 470) * 0.15 + 30 : 0;
          return <path key={i} d={hex(x + dx, y + dy, 34)} fill="#47F5D022" stroke={broken ? "#FF3355" : "#47F5D0"} strokeWidth={3.5} opacity={broken ? 0.55 : 0.9} style={{ filter: `drop-shadow(0 0 8px ${broken ? "#FF3355" : "#47F5D0"})` }} />; })}
      </svg>
      <div style={{ position: "absolute", left: 360, top: 20, width: 1200, height: 675, filter: "drop-shadow(0 0 50px #FF5A8A)" }}>
        <Img src={R("stomach")} style={{ width: "100%", height: "100%", filter: "saturate(1.25) contrast(1.1)" }} />
      </div>
      <div style={{ position: "absolute", right: 60, top: 60, padding: "16px 28px", borderRadius: 14, background: "rgba(0,0,0,0.75)", border: "4px solid #FF3355", fontFamily: "DejaVu Sans Mono", fontWeight: 700, color: "#FF3355", fontSize: 44, letterSpacing: 3, boxShadow: "0 0 30px #FF335588" }}>SHIELD: 0%</div>
      <div style={{ position: "absolute", left: 60, top: 60, padding: "10px 22px", borderRadius: 10, background: "#47F5D0", fontFamily: "DejaVu Sans Mono", fontWeight: 700, color: "#000", fontSize: 34, letterSpacing: 4 }}>AI SIMULATION</div>
      <div style={{ position: "absolute", left: 960, bottom: 70, transform: "translateX(-50%) rotate(-2deg)", padding: "6px 46px 16px", background: "#C6FF3D", boxShadow: "0 18px 0 #000, 0 0 60px #C6FF3D88",
        fontFamily: "Archivo Black", fontSize: 150, lineHeight: 1.05, color: "#0A0A0A", whiteSpace: "nowrap" }}>IT EATS ITSELF</div>
    </AbsoluteFill>
  );
};

// Asteroid: three escalating vertical panels (1 m / 20 m / 10 km), rock grows panel to panel, last panel red (Fira Sans Black)
export const ThumbAsteroid: React.FC = () => {
  const panels = [
    { t: "1 m", w: 240, col: "#5FB8FF", bg: "#0B1A33", hot: false },
    { t: "20 m", w: 520, col: "#FFC23D", bg: "#2A1606", hot: true },
    { t: "10 km", w: 1300, col: "#FF3B1F", bg: "#3A0804", hot: true },
  ];
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      {panels.map((p, i) => (
        <div key={i} style={{ position: "absolute", left: i * 640, top: 0, width: 640, height: 1080, overflow: "hidden", background: `radial-gradient(ellipse at 50% 40%, ${p.bg} 0%, #020308 85%)`, borderRight: i < 2 ? "8px solid #000" : "none" }}>
          <Img src={R("city")} style={{ position: "absolute", left: -i * 640, top: 380, width: 1920, height: 1080, opacity: 0.85 }} />
          <div style={{ position: "absolute", left: 320 - p.w / 2, top: 360 - p.w * 9 / 32, width: p.w, height: p.w * 9 / 16, filter: `drop-shadow(0 0 ${20 + i * 25}px ${p.col})` }}>
            <Img src={R(p.hot ? "rock_hot" : "rock")} style={{ width: "100%", height: "100%" }} />
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 40, textAlign: "center", fontFamily: "Fira Sans Black", fontSize: i === 2 ? 170 : 150, color: p.col, textShadow: "0 10px 0 #000, 0 0 40px #000" }}>{p.t}</div>
        </div>
      ))}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 40, textAlign: "center", fontFamily: "Fira Sans Black", fontSize: 120, color: "#fff", textShadow: "0 10px 0 #000, 0 0 30px #000" }}>
        vs <span style={{ color: "#FFC23D" }}>YOUR CITY</span>
      </div>
    </AbsoluteFill>
  );
};
