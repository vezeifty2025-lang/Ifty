import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
const R = (n: string) => staticFile(`renders/${n}.png`);

// Earth stop: diagonal split. Left: Earth with a giant STOP sign. Right: stacked speed readout on a hot-pink slab. Font: Bitter 900 (slab serif)
export const ThumbEarthStop: React.FC = () => (
  <AbsoluteFill style={{ background: "#020A12", overflow: "hidden" }}>
    <Img src={R("earth")} style={{ position: "absolute", left: -260, top: 0, width: 1920, height: 1080, filter: "saturate(1.3) contrast(1.1)" }} />
    <div style={{ position: "absolute", left: 1000, top: -200, width: 1400, height: 1600, background: "#FF2E63", transform: "rotate(14deg)", boxShadow: "-30px 0 0 #000, -40px 0 60px #FF2E6388" }} />
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <g transform="translate(560 470)">
        <polygon points="-230,-95 -95,-230 95,-230 230,-95 230,95 95,230 -95,230 -230,95" fill="#E3122E" stroke="#fff" strokeWidth={20} style={{ filter: "drop-shadow(0 20px 30px #000)" }} />
        <text x={0} y={52} textAnchor="middle" fill="#fff" fontFamily="Bitter" fontWeight={900} fontSize={150}>STOP</text>
      </g>
    </svg>
    <div style={{ position: "absolute", right: 50, top: 90, textAlign: "right", fontFamily: "Bitter", fontWeight: 900, color: "#fff", lineHeight: 0.95 }}>
      <div style={{ fontSize: 230, color: "#FFD23D", textShadow: "0 8px 0 #000" }}>1,670</div>
      <div style={{ fontSize: 120, textShadow: "0 6px 0 #000" }}>km/h</div>
      <div style={{ fontSize: 150, marginTop: 50, textShadow: "0 6px 0 #000" }}>FOR 1</div>
      <div style={{ fontSize: 150, textShadow: "0 6px 0 #000" }}>SECOND?</div>
    </div>
    <div style={{ position: "absolute", left: 60, bottom: 60, padding: "10px 24px", borderRadius: 10, background: "#3DF2FF", fontFamily: "DejaVu Sans Mono", fontWeight: 700, color: "#000", fontSize: 34, letterSpacing: 4 }}>AI SIMULATION</div>
  </AbsoluteFill>
);

// Moon: centered empty dashed outline where the Moon was, small glitching moon fragments, serif italic headline top-left + "DELETED" stamp. Font: Lora 700 italic
export const ThumbMoon: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 60% 50%, #2A1E5A 0%, #05040E 70%)", overflow: "hidden" }}>
    <svg width={1920} height={1080} style={{ position: "absolute" }}>{Array.from({ length: 140 }).map((_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 211) % 760} r={1 + (i % 3)} fill="#fff" opacity={0.3 + (i % 5) / 8} />)}<path d="M0 900 Q 300 800 620 880 T 1300 860 T 1920 840 L 1920 1080 L 0 1080 Z" fill="#0B0820" /><path d="M0 980 Q 500 900 1000 970 T 1920 950 L 1920 1080 L 0 1080 Z" fill="#05040E" /></svg>
    <div style={{ position: "absolute", left: 1220 - 330, top: 420 - 330, width: 660, height: 660, borderRadius: 330, border: "10px dashed #B9A8FF", boxShadow: "0 0 80px #B9A8FF66, inset 0 0 80px #B9A8FF33" }} />
    {[0, 1, 2].map((i) => (
      <div key={i} style={{ position: "absolute", left: 1220 - 330 + i * 70 + 40, top: 420 - 330 + i * 200, width: 660, height: 120, overflow: "hidden", transform: `translateX(${[-120, 160, -60][i]}px)`, opacity: 0.95, mixBlendMode: "screen" }}>
        <Img src={R("wf/moon")} style={{ position: "absolute", left: -330 + 0, top: -i * 200 - 60, width: 1320, height: 742 }} />
      </div>
    ))}
    <div style={{ position: "absolute", left: 70, top: 120, fontFamily: "Lora", fontStyle: "italic", fontWeight: 700, fontSize: 150, color: "#F7F5FF", lineHeight: 1, textShadow: "0 8px 0 #000" }}>
      Where's<br />the Moon?
    </div>
    <div style={{ position: "absolute", left: 90, top: 520, padding: "8px 34px", border: "8px solid #FF4F79", color: "#FF4F79", fontFamily: "DejaVu Sans Mono", fontWeight: 700, fontSize: 96, letterSpacing: 10, transform: "rotate(-6deg)", background: "rgba(0,0,0,0.5)" }}>DELETED</div>
    <div style={{ position: "absolute", left: 70, bottom: 60, fontFamily: "Lora", fontWeight: 700, fontSize: 56, color: "#FFE7A8", textShadow: "0 4px 0 #000" }}>1 night vs 1,000,000 years</div>
  </AbsoluteFill>
);
