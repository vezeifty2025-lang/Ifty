import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Easing, random } from "remotion";

export const FPS = 30;
export const s2f = (s: number) => Math.round(s * FPS);
export const R = (n: string) => staticFile(`renders/${n}.png`);
export const ease = Easing.bezier(0.16, 1, 0.3, 1);
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type Theme = { bg0: string; bg1: string; accent: string; accent2: string; hot: string; danger: string; white: string; soft: string; head: string; body: string; mono: string; flash: string };

export const usePop = (delay = 0, damping = 11) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping, stiffness: 170, mass: 0.7 } });
};

export const WhipIn: React.FC<{ children: React.ReactNode; dur?: number; flash: string }> = ({ children, dur = 9, flash }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, dur], [0, 1], { extrapolateRight: "clamp", easing: ease });
  const fl = interpolate(f, [0, 2, 7], [0.5, 0.22, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ transform: `scale(${1.16 - 0.16 * t})`, filter: `blur(${(1 - t) * 12}px)` }}>
      {children}
      <AbsoluteFill style={{ background: flash, opacity: fl, mixBlendMode: "screen" }} />
    </AbsoluteFill>
  );
};

export const Bloom: React.FC<{ src: string; style?: React.CSSProperties; amount?: number; filter?: string }> = ({ src, style, amount = 0.4, filter = "" }) => (
  <div style={{ position: "absolute", ...style }}>
    <Img src={src} style={{ width: "100%", height: "100%", objectFit: "contain", filter }} />
    <Img src={src} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain",
      filter: `${filter} blur(18px) brightness(1.5) saturate(1.5)`, mixBlendMode: "screen", opacity: amount }} />
  </div>
);

export const Plate: React.FC<{ name: string; dur: number; from?: number; to?: number; ox?: string; dim?: number; x0?: number; x1?: number; shake?: number; filter?: string }> =
  ({ name, dur, from = 1, to = 1.1, ox = "50% 50%", dim = 0, x0 = 0, x1 = 0, shake = 0, filter = "" }) => {
    const f = useCurrentFrame();
    const s = interpolate(f, [0, dur], [from, to], { easing: Easing.inOut(Easing.sin), extrapolateRight: "clamp" });
    const x = interpolate(f, [0, dur], [x0, x1], { easing: Easing.inOut(Easing.sin), extrapolateRight: "clamp" });
    const sh = shake ? (random(`p${f}`) - 0.5) * shake : 0, sv = shake ? (random(`q${f}`) - 0.5) * shake : 0;
    return (
      <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
        <AbsoluteFill style={{ transform: `translate(${x + sh}px, ${sv}px) scale(${s})`, transformOrigin: ox }}>
          <Img src={R(name)} style={{ width: 1920, height: 1080, filter }} />
        </AbsoluteFill>
        <AbsoluteFill style={{ background: `rgba(0,0,0,${dim})` }} />
      </AbsoluteFill>
    );
  };

export const mkKeyword = (T: Theme) => {
  const Keyword: React.FC<{ text: string; x: number; y: number; size?: number; color?: string; delay?: number; align?: "left" | "center" | "right"; rot?: number }> =
    ({ text, x, y, size = 96, color = T.white, delay = 4, align = "left", rot = 0 }) => {
      const p = usePop(delay, 10);
      const tx = align === "center" ? "-50%" : align === "right" ? "-100%" : "0";
      const ox = align === "center" ? "center" : align === "right" ? "right" : "left";
      return (
        <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${tx}) scale(${p}) rotate(${rot}deg)`, transformOrigin: `${ox} center`,
          fontFamily: T.head, fontSize: size, color, letterSpacing: 1, lineHeight: 1.0, whiteSpace: "pre", textAlign: align,
          textShadow: `0 6px 0 rgba(0,0,0,0.5), 0 0 34px ${color}88` }}>{text}</div>
      );
    };
  return Keyword;
};

export const mkLabel = (T: Theme) => {
  const Label: React.FC<{ text: string; x: number; y: number; color?: string; delay?: number; size?: number; align?: "left" | "center" }> = ({ text, x, y, color = T.accent, delay = 8, size = 34, align = "left" }) => {
    const f = useCurrentFrame(); const o = interpolate(f, [delay, delay + 8], [0, 1], clamp);
    return <div style={{ position: "absolute", left: x, top: y, fontFamily: T.mono, fontWeight: 700, fontSize: size, color, opacity: o,
      transform: `translate(${align === "center" ? "-50%" : "0"}, ${(1 - o) * 14}px)`, letterSpacing: 2, textShadow: `0 0 14px ${color}, 0 3px 0 #000`, whiteSpace: "pre" }}>{text}</div>;
  };
  return Label;
};

export const mkDarkBG = (T: Theme) => {
  const DarkBG: React.FC<{ tint?: string; grid?: number }> = ({ tint = T.accent, grid = 0.14 }) => {
    const f = useCurrentFrame();
    return (
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, ${T.bg1} 0%, ${T.bg0} 72%)` }}>
        <svg width={1920} height={1080} style={{ position: "absolute", opacity: grid }}>
          {Array.from({ length: 33 }).map((_, i) => <line key={i} x1={i * 60} y1={0} x2={i * 60} y2={1080} stroke={tint} strokeWidth={1} />)}
          {Array.from({ length: 19 }).map((_, i) => <line key={`h${i}`} x1={0} y1={i * 60} x2={1920} y2={i * 60} stroke={tint} strokeWidth={1} />)}
        </svg>
        {Array.from({ length: 36 }).map((_, i) => {
          const x = random(`px${i}`) * 1920, y0 = random(`py${i}`) * 1080, sp = 0.3 + random(`ps${i}`) * 0.8;
          const y = (y0 - f * sp * 2 + 1080) % 1080;
          return <div key={i} style={{ position: "absolute", left: x, top: y, width: 3, height: 3, borderRadius: 2, background: tint, opacity: 0.35, boxShadow: `0 0 8px ${tint}` }} />;
        })}
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.6) 100%)" }} />
      </AbsoluteFill>
    );
  };
  return DarkBG;
};

export const mkGauge = (T: Theme) => {
  const Gauge: React.FC<{ x: number; y: number; value: number; max: number; label: string; unit: string; color?: string; redline?: number; r?: number }> = ({ x, y, value, max, label, unit, color = T.accent, redline, r = 190 }) => {
    const a0 = -220, a1 = 40;
    const ang = (v: number) => (a0 + (a1 - a0) * (v / max)) * Math.PI / 180;
    const pt = (v: number, rr: number) => [x + Math.cos(ang(v)) * rr, y + Math.sin(ang(v)) * rr];
    const arc = (v0: number, v1: number, rr: number) => { const [sx, sy] = pt(v0, rr), [ex, ey] = pt(v1, rr); const large = (v1 - v0) / max * 260 > 180 ? 1 : 0; return `M ${sx} ${sy} A ${rr} ${rr} 0 ${large} 1 ${ex} ${ey}`; };
    const [nx, ny] = pt(value, r - 30);
    const over = redline !== undefined && value > redline;
    const col = over ? T.danger : color;
    return (
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        <path d={arc(0, max, r)} stroke="#222" strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d={arc(0, Math.max(0.001, value), r)} stroke={col} strokeWidth={26} fill="none" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${col})` }} />
        {redline !== undefined && <path d={arc(redline, max, r + 34)} stroke={T.danger} strokeWidth={8} fill="none" />}
        {Array.from({ length: 11 }).map((_, i) => { const [a, b] = pt(max * i / 10, r - 40); const [c, d] = pt(max * i / 10, r - 58); return <line key={i} x1={a} y1={b} x2={c} y2={d} stroke={T.soft} strokeWidth={3} />; })}
        <line x1={x} y1={y} x2={nx} y2={ny} stroke={T.white} strokeWidth={7} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${col})` }} />
        <circle cx={x} cy={y} r={16} fill={T.white} />
        <text x={x} y={y + 110} fill={T.white} fontFamily={T.mono} fontWeight={700} fontSize={60} textAnchor="middle">{Math.round(value).toLocaleString("en-US")}</text>
        <text x={x} y={y + 156} fill={col} fontFamily={T.mono} fontSize={28} textAnchor="middle" letterSpacing={4}>{unit}</text>
        <text x={x} y={y - r - 60} fill={T.soft} fontFamily={T.mono} fontSize={30} textAnchor="middle" letterSpacing={4}>{label}</text>
      </svg>
    );
  };
  return Gauge;
};

type Cap = { text: string; startMs: number; endMs: number };
export const mkCaptions = (T: Theme, caps: Cap[], fixes: Record<string, string> = {}) => {
  const pages: Cap[][] = [];
  let cur: Cap[] = [];
  caps.forEach((c, i) => {
    cur.push({ ...c, text: fixes[c.text] ?? c.text });
    const endPunct = /[.?!,]$/.test(c.text.trim());
    if (cur.length >= 4 || (endPunct && cur.length >= 2) || i === caps.length - 1) { pages.push(cur); cur = []; }
  });
  const Captions: React.FC<{ hideAfterMs?: number }> = ({ hideAfterMs = 1e9 }) => {
    const f = useCurrentFrame(); const ms = (f / FPS) * 1000;
    if (ms > hideAfterMs) return null;
    const page = pages.find((p, i) => ms >= p[0].startMs - 80 && ms < (pages[i + 1]?.[0].startMs ?? p[p.length - 1].endMs + 500) - 80);
    if (!page) return null;
    const st = s2f(page[0].startMs / 1000);
    const pop = spring({ frame: f - st + 3, fps: FPS, config: { damping: 14, stiffness: 260 } });
    return (
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 70, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `scale(${0.85 + 0.15 * pop})`, padding: "12px 32px", borderRadius: 18, background: "rgba(0,0,0,0.55)",
          fontFamily: T.body, fontWeight: 900, fontSize: 60, letterSpacing: 0.5, display: "flex", gap: 24 }}>
          {page.map((w, i) => {
            const active = ms >= w.startMs - 40 && ms < w.endMs + 60;
            return <span key={i} style={{ color: active ? T.hot : T.white, textShadow: active ? `0 0 22px ${T.hot}, 0 4px 0 #000` : "0 4px 0 #000",
              transform: active ? "translateY(-4px) scale(1.06)" : "none", display: "inline-block" }}>{w.text.trim().toUpperCase()}</span>;
          })}
        </div>
      </div>
    );
  };
  return Captions;
};

// platform-accurate-ish follow end card: YouTube Subscribe + Instagram/Facebook Follow chips
export const mkFollow = (T: Theme) => {
  const Follow: React.FC<{ teaserTop: string; teaser: string }> = ({ teaserTop, teaser }) => {
    const f = useCurrentFrame();
    const p = usePop(4, 10), p2 = usePop(14, 10), p3 = usePop(24, 12);
    const press = f > 40 && f < 50; const done = f >= 50;
    const handX = interpolate(f, [16, 40], [1350, 1110], { ...clamp, easing: ease }), handY = interpolate(f, [16, 40], [620, 430], { ...clamp, easing: ease });
    return (
      <AbsoluteFill>
        <div style={{ position: "absolute", left: 960, top: 300, transform: `translate(-50%,0) scale(${p * (press ? 0.93 : 1)})`, display: "flex", alignItems: "center", gap: 26,
          padding: "22px 44px 22px 30px", borderRadius: 60, background: done ? "#272727" : "#FF0000", boxShadow: done ? "0 10px 40px #000" : "0 0 50px #FF000088" }}>
          <svg width={86} height={60}><rect x={0} y={0} width={86} height={60} rx={16} fill="#fff" /><path d="M34 16 L58 30 L34 44 Z" fill={done ? "#272727" : "#FF0000"} /></svg>
          <div style={{ fontFamily: "Roboto, Inter, sans-serif", fontWeight: 700, fontSize: 64, color: "#fff" }}>{done ? "SUBSCRIBED ✓" : "SUBSCRIBE"}</div>
        </div>
        <div style={{ position: "absolute", left: 960, top: 455, transform: `translate(-50%,0) scale(${p2})`, display: "flex", gap: 30 }}>
          <div style={{ padding: "14px 40px", borderRadius: 14, background: done ? "#363636" : "#0095F6", color: "#fff", fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 40 }}>{done ? "Following" : "Follow"}</div>
          <div style={{ padding: "14px 40px", borderRadius: 14, background: done ? "#3A3B3C" : "#1877F2", color: "#fff", fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 40 }}>{done ? "✓ Following" : "+ Follow"}</div>
        </div>
        {f > 14 && f < 62 ? <div style={{ position: "absolute", left: handX, top: handY, fontSize: 96, transform: `scale(${press ? 0.9 : 1})` }}>👆</div> : null}
        <div style={{ position: "absolute", left: 960, top: 600, transform: `translate(-50%,0) scale(${p3})`, textAlign: "center" }}>
          <div style={{ fontFamily: T.mono, fontWeight: 700, fontSize: 40, color: T.hot, letterSpacing: 4, textShadow: `0 0 16px ${T.hot}` }}>{teaserTop}</div>
          <div style={{ fontFamily: T.head, fontSize: 78, color: T.white, marginTop: 10, whiteSpace: "pre", lineHeight: 1.05, textShadow: "0 6px 0 #000" }}>{teaser}</div>
        </div>
      </AbsoluteFill>
    );
  };
  return Follow;
};
