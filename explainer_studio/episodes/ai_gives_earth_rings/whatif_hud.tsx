import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, random } from "remotion";
import { Theme, clamp, usePop, FPS } from "./common";

// Persistent "AI SIMULATION" HUD for the What-If series (2026-12-12)
export type Stage = { at: number; level: number; clock: string; label: string };

export const mkHud = (T: Theme, stages: Stage[], endAt: number) => {
  const Hud: React.FC = () => {
    const f = useCurrentFrame(); const t = f / FPS;
    if (t > endAt) return null;
    const cur = [...stages].reverse().find((s) => t >= s.at) ?? stages[0];
    const since = f - Math.round(cur.at * FPS);
    const flick = since < 8 ? (since % 2 === 0 ? 0.35 : 1) : 1;
    const blink = Math.floor(f / 15) % 2 === 0;
    const scan = (f * 6) % 1080;
    return (
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {/* corner brackets */}
        <svg width={1920} height={1080} style={{ position: "absolute" }}>
          {[[40, 40, 1, 1], [1880, 40, -1, 1], [40, 1040, 1, -1], [1880, 1040, -1, -1]].map(([x, y, sx, sy], i) => (
            <path key={i} d={`M ${x} ${y + 70 * sy} L ${x} ${y} L ${x + 70 * sx} ${y}`} stroke={T.accent} strokeWidth={4} fill="none" opacity={0.85} style={{ filter: `drop-shadow(0 0 6px ${T.accent})` }} />
          ))}
          <line x1={0} y1={scan} x2={1920} y2={scan} stroke={T.accent} strokeWidth={2} opacity={0.07} />
        </svg>
        {/* badge */}
        <div style={{ position: "absolute", left: 70, top: 62, display: "flex", alignItems: "center", gap: 14, padding: "10px 22px", borderRadius: 10,
          background: "rgba(0,0,0,0.55)", border: `2px solid ${T.accent}`, boxShadow: `0 0 20px ${T.accent}66` }}>
          <div style={{ width: 18, height: 18, borderRadius: 9, background: blink ? T.danger : "#551010", boxShadow: blink ? `0 0 12px ${T.danger}` : "none" }} />
          <div style={{ fontFamily: T.mono, fontWeight: 700, fontSize: 30, color: T.white, letterSpacing: 4 }}>AI SIMULATION</div>
        </div>
        {/* level pills */}
        <div style={{ position: "absolute", left: 960, top: 62, transform: "translateX(-50%)", display: "flex", gap: 12, opacity: cur.level ? 1 : 0.0 }}>
          {[1, 2, 3].map((l) => {
            const on = l <= cur.level; const now = l === cur.level;
            return <div key={l} style={{ padding: "8px 22px", borderRadius: 30, fontFamily: T.mono, fontWeight: 700, fontSize: 26, letterSpacing: 3,
              background: on ? (l === 3 ? T.danger : T.hot) : "rgba(0,0,0,0.5)", color: on ? "#000" : T.soft, border: `2px solid ${l === 3 ? T.danger : T.hot}`,
              transform: `scale(${now ? 1.12 : 1})`, boxShadow: now ? `0 0 24px ${l === 3 ? T.danger : T.hot}` : "none" }}>LVL {l}</div>;
          })}
        </div>
        {/* clock */}
        <div style={{ position: "absolute", right: 70, top: 58, textAlign: "right", opacity: flick }}>
          <div style={{ fontFamily: T.mono, fontSize: 22, color: T.soft, letterSpacing: 4 }}>{cur.label}</div>
          <div style={{ fontFamily: T.mono, fontWeight: 700, fontSize: 46, color: T.accent, letterSpacing: 2, textShadow: `0 0 16px ${T.accent}` }}>{cur.clock}</div>
        </div>
      </AbsoluteFill>
    );
  };
  return Hud;
};

// big stage title card that slams in at the start of a stage
export const mkStageSlam = (T: Theme) => {
  const StageSlam: React.FC<{ level: string; sub: string; color?: string; y?: number }> = ({ level, sub, color = T.hot, y = 300 }) => {
    const f = useCurrentFrame(); const p = usePop(0, 9);
    const o = interpolate(f, [0, 3, 40, 52], [0, 1, 1, 0], clamp);
    return (
      <div style={{ position: "absolute", left: 960, top: y, transform: `translate(-50%,0) scale(${0.6 + 0.4 * p})`, opacity: o, textAlign: "center" }}>
        <div style={{ fontFamily: T.head, fontSize: 150, color, lineHeight: 1, letterSpacing: 2, textShadow: `0 8px 0 #000, 0 0 50px ${color}` }}>{level}</div>
        <div style={{ fontFamily: T.mono, fontWeight: 700, fontSize: 44, color: T.white, letterSpacing: 8, marginTop: 8, textShadow: "0 3px 0 #000" }}>{sub}</div>
      </div>
    );
  };
  return StageSlam;
};

export const Shake: React.FC<{ amt: number; children: React.ReactNode; decay?: number }> = ({ amt, children, decay = 20 }) => {
  const f = useCurrentFrame(); const a = amt * Math.max(0, 1 - f / decay);
  return <AbsoluteFill style={{ transform: `translate(${(random(`x${f}`) - 0.5) * a}px, ${(random(`y${f}`) - 0.5) * a}px)` }}>{children}</AbsoluteFill>;
};

export const Flash: React.FC<{ color: string; dur?: number; peak?: number }> = ({ color, dur = 12, peak = 0.9 }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: color, opacity: interpolate(f, [0, 2, dur], [peak, peak * 0.7, 0], clamp), mixBlendMode: "screen" }} />;
};

export const Grade: React.FC<{ color: string; amount?: number }> = ({ color, amount = 0.25 }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at center, transparent 45%, ${color} 130%)`, opacity: amount * 3 }} />
);
