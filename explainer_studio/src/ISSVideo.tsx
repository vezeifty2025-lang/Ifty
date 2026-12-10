import React from "react";
import {
  AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig, Easing, random,
} from "remotion";
import captions from "./data/iss_captions.json";

const FPS = 30;
const C = { navy: "#050B18", cyan: "#00E0FF", teal: "#17A5A8", orange: "#FF7A1A", red: "#FF3B4E", gold: "#F5C84A", white: "#F4F8FF" };
const HEAD = "Archivo Black, Anton, sans-serif";
const BODY = "Fira Sans, DejaVu Sans, sans-serif";
const MONO = "DejaVu Sans Mono, monospace";
const s2f = (s: number) => Math.round(s * FPS);
const R = (n: string) => staticFile(`renders/${n}.png`);
const ease = Easing.bezier(0.16, 1, 0.3, 1);

// scene table (seconds, from word timestamps)
export const SCENES = [
  { id: "hook", a: 0, b: 5.6 }, { id: "stats", a: 5.6, b: 9.5 }, { id: "gravity", a: 9.5, b: 13.2 }, { id: "why", a: 13.2, b: 15.0 },
  { id: "what", a: 15.0, b: 19.8 }, { id: "speed", a: 19.8, b: 23.3 }, { id: "newton", a: 23.3, b: 28.9 }, { id: "sunrise", a: 28.9, b: 31.6 },
  { id: "astro", a: 31.6, b: 36.9 }, { id: "follow", a: 36.9, b: 42.0 },
];

// ---------- shared pieces ----------
const usePop = (delay = 0, damping = 11) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping, stiffness: 170, mass: 0.7 } });
};

const WhipIn: React.FC<{ children: React.ReactNode; dur?: number }> = ({ children, dur = 9 }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [0, dur], [0, 1], { extrapolateRight: "clamp", easing: ease });
  const flash = interpolate(f, [0, 2, 7], [0.55, 0.25, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ transform: `scale(${1.18 - 0.18 * t})`, filter: `blur(${(1 - t) * 14}px)` }}>
      {children}
      <AbsoluteFill style={{ background: "#BFF8FF", opacity: flash, mixBlendMode: "screen" }} />
    </AbsoluteFill>
  );
};

const Bloom: React.FC<{ src: string; style?: React.CSSProperties; amount?: number }> = ({ src, style, amount = 0.5 }) => (
  <div style={{ position: "absolute", ...style }}>
    <Img src={src} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
    <Img src={src} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain",
      filter: "blur(18px) brightness(1.5) saturate(1.6)", mixBlendMode: "screen", opacity: amount }} />
  </div>
);

// Hero: pose image, spring pop-in, breathing squash & stretch, blink swap
const Hero: React.FC<{ pose: string; blink?: string; x: number; y: number; h: number; delay?: number; flip?: boolean; shake?: number }> =
  ({ pose, blink, x, y, h, delay = 0, flip, shake = 0 }) => {
    const f = useCurrentFrame();
    const pop = usePop(delay, 9);
    const breath = Math.sin((f / FPS) * Math.PI * 1.6);
    const sy = 1 + breath * 0.012, sx = 1 - breath * 0.008;
    const blinking = blink && (f % 84 > 78);
    const sh = shake ? (random(`s${f}`) - 0.5) * shake : 0;
    const w = h * 16 / 9;
    return (
      <div style={{ position: "absolute", left: x - w / 2 + sh, top: y - h, width: w, height: h, transformOrigin: "50% 92%",
        transform: `scale(${pop * sx}, ${pop * sy}) ${flip ? "scaleX(-1)" : ""}`, opacity: Math.min(1, pop * 2) }}>
        <Bloom src={R(blinking ? blink! : pose)} style={{ inset: 0 }} amount={0.35} />
      </div>
    );
  };

const PushIn: React.FC<{ children: React.ReactNode; from?: number; to?: number; dur: number; ox?: string }> = ({ children, from = 1, to = 1.08, dur, ox = "50% 50%" }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [from, to], { easing: Easing.inOut(Easing.sin), extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: ox }}>{children}</AbsoluteFill>;
};

const Keyword: React.FC<{ text: string; x: number; y: number; size?: number; color?: string; delay?: number; align?: "left" | "center" | "right"; rot?: number }> =
  ({ text, x, y, size = 96, color = C.white, delay = 4, align = "left", rot = 0 }) => {
    const p = usePop(delay, 10);
    const tx = align === "center" ? "-50%" : align === "right" ? "-100%" : "0";
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `translateX(${tx}) scale(${p}) rotate(${rot}deg)`, transformOrigin: "left center",
        fontFamily: HEAD, fontSize: size, color, letterSpacing: 1, lineHeight: 1.0, whiteSpace: "pre", textAlign: align,
        textShadow: `0 6px 0 rgba(0,0,0,0.45), 0 0 34px ${color}88` }}>{text}</div>
    );
  };

const DarkBG: React.FC<{ tint?: string }> = ({ tint = C.cyan }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 45%, #0C1D3A 0%, ${C.navy} 70%)` }}>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: 0.18 }}>
        {Array.from({ length: 33 }).map((_, i) => <line key={i} x1={i * 60} y1={0} x2={i * 60} y2={1080} stroke={tint} strokeWidth={1} />)}
        {Array.from({ length: 19 }).map((_, i) => <line key={`h${i}`} x1={0} y1={i * 60} x2={1920} y2={i * 60} stroke={tint} strokeWidth={1} />)}
      </svg>
      {Array.from({ length: 40 }).map((_, i) => {
        const x = random(`px${i}`) * 1920, y0 = random(`py${i}`) * 1080, sp = 0.3 + random(`ps${i}`) * 0.8;
        const y = (y0 - f * sp * 2 + 1080) % 1080;
        return <div key={i} style={{ position: "absolute", left: x, top: y, width: 3, height: 3, borderRadius: 2, background: tint, opacity: 0.35, boxShadow: `0 0 8px ${tint}` }} />;
      })}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.6) 100%)" }} />
    </AbsoluteFill>
  );
};

const Label: React.FC<{ text: string; x: number; y: number; color?: string; delay?: number; size?: number }> = ({ text, x, y, color = C.cyan, delay = 8, size = 34 }) => {
  const f = useCurrentFrame(); const o = interpolate(f, [delay, delay + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ position: "absolute", left: x, top: y, fontFamily: MONO, fontWeight: 700, fontSize: size, color, opacity: o,
    transform: `translateY(${(1 - o) * 14}px)`, letterSpacing: 2, textShadow: `0 0 14px ${color}` }}>{text}</div>;
};

const Gauge: React.FC<{ x: number; y: number; value: number; max: number; label: string; unit: string; color?: string; redline?: number }> = ({ x, y, value, max, label, unit, color = C.cyan, redline }) => {
  const r = 190, a0 = -220, a1 = 40;
  const ang = (v: number) => (a0 + (a1 - a0) * (v / max)) * Math.PI / 180;
  const pt = (v: number, rr: number) => [x + Math.cos(ang(v)) * rr, y + Math.sin(ang(v)) * rr];
  const arc = (v0: number, v1: number, rr: number) => { const [sx, sy] = pt(v0, rr), [ex, ey] = pt(v1, rr); const large = (v1 - v0) / max * 260 > 180 ? 1 : 0; return `M ${sx} ${sy} A ${rr} ${rr} 0 ${large} 1 ${ex} ${ey}`; };
  const [nx, ny] = pt(value, r - 30);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <path d={arc(0, max, r)} stroke="#1A2B4A" strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d={arc(0, Math.max(0.001, value), r)} stroke={color} strokeWidth={26} fill="none" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${color})` }} />
      {redline !== undefined && <path d={arc(redline, max, r + 34)} stroke={C.red} strokeWidth={8} fill="none" />}
      {Array.from({ length: 11 }).map((_, i) => { const [a, b] = pt(max * i / 10, r - 40); const [c, d] = pt(max * i / 10, r - 58); return <line key={i} x1={a} y1={b} x2={c} y2={d} stroke="#7FA6D8" strokeWidth={3} />; })}
      <line x1={x} y1={y} x2={nx} y2={ny} stroke={C.white} strokeWidth={7} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 8px ${color})` }} />
      <circle cx={x} cy={y} r={16} fill={C.white} />
      <text x={x} y={y + 110} fill={C.white} fontFamily={MONO} fontWeight={700} fontSize={64} textAnchor="middle">{Math.round(value).toLocaleString("en-US")}</text>
      <text x={x} y={y + 160} fill={color} fontFamily={MONO} fontSize={30} textAnchor="middle" letterSpacing={4}>{unit}</text>
      <text x={x} y={y - r - 60} fill="#9EC2FF" fontFamily={MONO} fontSize={30} textAnchor="middle" letterSpacing={4}>{label}</text>
    </svg>
  );
};


// ---------- ISS scenes ----------
const Space: React.FC<{ dur: number; from?: number; to?: number; ox?: string; rot?: number; dim?: number }> = ({ dur, from = 1, to = 1.1, ox = "50% 70%", rot = 0, dim = 0 }) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, dur], [from, to], { easing: Easing.inOut(Easing.sin), extrapolateRight: "clamp" });
  const r = interpolate(f, [0, dur], [0, rot], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ transform: `scale(${s}) rotate(${r}deg)`, transformOrigin: ox }}>
        <Img src={R("earth")} style={{ width: 1920, height: 1080 }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `rgba(0,4,14,${dim})` }} />
    </AbsoluteFill>
  );
};

const ISS: React.FC<{ x: number; y: number; w: number; drift?: number; delay?: number; shake?: number }> = ({ x, y, w, drift = 60, delay = 0, shake = 0 }) => {
  const f = useCurrentFrame();
  const pop = usePop(delay, 14);
  const dx = f * drift / 120, bob = Math.sin(f / 25) * 6;
  const sh = shake ? (random(`i${f}`) - 0.5) * shake : 0;
  const h = w * 9 / 16;
  return <div style={{ position: "absolute", left: x - w / 2 + dx + sh, top: y - h / 2 + bob, width: w, height: h, transform: `scale(${0.6 + 0.4 * pop}) rotate(${-6 + f * 0.02}deg)`, opacity: Math.min(1, pop * 1.5) }}>
    <Bloom src={R("iss")} style={{ inset: 0 }} amount={0.25} />
  </div>;
};

const SHookISS: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Space dur={dur} to={1.12} />
    <ISS x={1180} y={330} w={1100} delay={2} drift={90} />
    <Keyword text={"WHY DOESN'T IT\nCRASH?"} x={110} y={90} size={86} delay={20} />
    <Label text="ISS · LIVE ORBIT" x={115} y={300} color={C.cyan} delay={34} size={30} />
  </AbsoluteFill>
);

const SStats: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const t1 = interpolate(f, [4, 40], [0, 420], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const t2 = interpolate(f, [55, 90], [0, 400], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const lift = interpolate(f, [55, 95], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  return (
    <AbsoluteFill>
      <DarkBG />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <defs><filter id="gs"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
        <path d="M -100 1000 Q 960 640 2020 1000" fill="#0B3D7A" stroke="#4FA8FF" strokeWidth={6} filter="url(#gs)" />
        <path d="M -100 1000 Q 960 610 2020 1000" fill="none" stroke="#4FA8FF" strokeWidth={22} opacity={0.18} />
        <line x1={1300} y1={790 - 0} x2={1300} y2={790 - 420 * lift} stroke={C.cyan} strokeWidth={4} strokeDasharray="10 10" />
        <circle cx={1300} cy={790 - 420 * lift} r={14} fill={C.white} filter="url(#gs)" />
      </svg>
      <div style={{ position: "absolute", left: 1210, top: 270 - 0 + (1 - lift) * 420, width: 360, height: 202, opacity: lift }}><Img src={R("iss")} style={{ width: "100%", height: "100%" }} /></div>
      <div style={{ position: "absolute", left: 140, top: 170, fontFamily: MONO, color: C.white }}>
        <div style={{ fontSize: 40, color: "#9EC2FF", letterSpacing: 4 }}>MASS</div>
        <div style={{ fontSize: 120, fontWeight: 700, textShadow: `0 0 30px ${C.cyan}` }}>{Math.round(t1)}+ <span style={{ fontSize: 60 }}>TONS</span></div>
        <div style={{ fontSize: 40, color: "#9EC2FF", letterSpacing: 4, marginTop: 30, opacity: f > 50 ? 1 : 0 }}>ALTITUDE</div>
        <div style={{ fontSize: 120, fontWeight: 700, textShadow: `0 0 30px ${C.cyan}`, opacity: f > 50 ? 1 : 0 }}>{Math.round(t2)} <span style={{ fontSize: 60 }}>KM</span></div>
      </div>
    </AbsoluteFill>
  );
};

const SGravity: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const g1 = interpolate(f, [5, 35], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const g2 = interpolate(f, [40, 75], [0, 90], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const Bar = ({ x, v, label, col }: { x: number; v: number; label: string; col: string }) => (
    <div style={{ position: "absolute", left: x, top: 210, width: 300, height: 520 }}>
      <div style={{ position: "absolute", bottom: 0, width: 300, height: 520, borderRadius: 30, border: `3px solid ${col}55`, background: "#0A1730" }} />
      <div style={{ position: "absolute", bottom: 0, width: 300, height: 520 * v / 100, borderRadius: 30, background: `linear-gradient(0deg, ${col}, ${col}66)`, boxShadow: `0 0 40px ${col}` }} />
      <div style={{ position: "absolute", top: -110, width: 300, textAlign: "center", fontFamily: MONO, fontWeight: 700, fontSize: 80, color: C.white }}>{Math.round(v)}%</div>
      <div style={{ position: "absolute", bottom: -70, width: 300, textAlign: "center", fontFamily: MONO, fontSize: 32, color: col, letterSpacing: 3 }}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <DarkBG />
      <Bar x={520} v={g1} label="ON THE GROUND" col="#4FA8FF" />
      <Bar x={1100} v={g2} label="AT THE ISS" col={C.cyan} />
      <Label text="GRAVITY PULL" x={830} y={110} color="#9EC2FF" delay={0} size={36} />
    </AbsoluteFill>
  );
};

const SWhy: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Space dur={dur} from={1.15} to={1.25} ox="50% 60%" dim={0.15} />
    <ISS x={960} y={420} w={900} drift={20} />
    <Keyword text="?" x={1480} y={150} size={260} color={C.orange} delay={4} rot={10} />
  </AbsoluteFill>
);

const SWhatISS: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const z = spring({ frame: f, fps: FPS, config: { damping: 12, stiffness: 220 } });
  const fall = interpolate(f, [60, dur], [0, 140], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.quad) });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${1 + 0.2 * z})`, transformOrigin: "50% 40%" }}>
        <Space dur={dur} to={1.05} dim={0.2} />
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${fall}px)` }}><ISS x={960} y={420} w={1000} drift={0} shake={f > 60 ? 8 : 0} /></div>
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: interpolate(f, [0, 12], [0.8, 0.12], { extrapolateRight: "clamp" }) }}>
        {Array.from({ length: 28 }).map((_, i) => { const a = i / 28 * Math.PI * 2; return <line key={i} x1={960 + Math.cos(a) * 520} y1={440 + Math.sin(a) * 380} x2={960 + Math.cos(a) * 1400} y2={440 + Math.sin(a) * 1000} stroke="#fff" strokeWidth={4} />; })}
      </svg>
      <Keyword text="WAIT..." x={120} y={110} size={110} delay={0} />
      <Keyword text="WHAT?!" x={1250} y={110} size={140} color={C.cyan} delay={20} rot={-6} />
      {f > 60 ? <Keyword text={"IT IS\nFALLING ↓"} x={120} y={560} size={120} color={C.red} delay={60} /> : null}
    </AbsoluteFill>
  );
};

const SSpeed: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [6, dur - 20], [0, 28000], { easing: Easing.out(Easing.cubic), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <DarkBG />
      <Gauge x={720} y={560} value={v} max={32000} label="SIDEWAYS SPEED" unit="KM/H" />
      {Array.from({ length: 12 }).map((_, i) => { const y = 260 + i * 50; const x = ((f * 40 + i * 170) % 900); return <div key={i} style={{ position: "absolute", left: 1150 + x * 0.6, top: y, width: 160, height: 4, background: `linear-gradient(90deg, transparent, ${C.cyan})`, opacity: 0.6 }} />; })}
      <div style={{ position: "absolute", left: 1230, top: 390, width: 520, height: 292 }}><Img src={R("iss")} style={{ width: "100%", height: "100%" }} /></div>
      <Label text="≈ 8 KM EVERY SECOND" x={1240} y={760} color={C.gold} delay={50} size={34} />
    </AbsoluteFill>
  );
};

const SNewton: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cx = 960, cy = 1450, R0 = 900;
  const shots = [0.55, 0.8, 1.0];
  return (
    <AbsoluteFill>
      <DarkBG />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <defs><filter id="gn"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          <radialGradient id="ea"><stop offset="0%" stopColor="#1F6FB8" /><stop offset="100%" stopColor="#0B3D7A" /></radialGradient></defs>
        <circle cx={cx} cy={cy} r={R0} fill="url(#ea)" stroke="#4FA8FF" strokeWidth={6} filter="url(#gn)" />
        {shots.map((sp, k) => {
          const st = 10 + k * 45; const t = interpolate(f, [st, st + 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          if (t <= 0) return null;
          const pts: string[] = []; const N = 60;
          const sweep = sp >= 1 ? Math.PI * 0.95 : sp * 0.7;
          for (let i = 0; i <= N * t; i++) {
            const a = (i / N) * sweep;
            const r = sp >= 1 ? R0 + 230 : R0 + 230 - (230 * Math.pow(i / N, 1.6));
            pts.push(`${cx + Math.sin(a) * r},${cy - Math.cos(a) * r}`);
          }
          const last = pts[pts.length - 1].split(",").map(Number);
          return <g key={k}>
            <polyline points={pts.join(" ")} fill="none" stroke={sp >= 1 ? C.cyan : C.orange} strokeWidth={6} strokeDasharray={sp >= 1 ? "" : "14 10"} filter="url(#gn)" />
            <circle cx={last[0]} cy={last[1]} r={16} fill={C.white} filter="url(#gn)" />
          </g>;
        })}
        {f > 110 && <circle cx={cx} cy={cy} r={R0 + 230} fill="none" stroke={C.cyan} strokeWidth={3} strokeDasharray="8 14" opacity={0.6} />}
      </svg>
      <Label text="SLOW → FALLS BACK" x={110} y={110} color={C.orange} delay={12} size={32} />
      <Label text="FAST ENOUGH → KEEPS MISSING" x={110} y={160} color={C.cyan} delay={100} size={32} />
      <Keyword text={"FALLING\n+ MISSING"} x={1400} y={110} size={78} color={C.cyan} delay={120} />
    </AbsoluteFill>
  );
};

const SSunrise: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const n = Math.min(16, Math.floor(interpolate(f, [5, dur - 10], [1, 16.99], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));
  const glow = (f % 10) / 10;
  return (
    <AbsoluteFill>
      <Space dur={dur} from={1.0} to={1.08} rot={-3} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 80% 38%, rgba(255,190,90,${0.45 + 0.2 * glow}), transparent 30%)`, mixBlendMode: "screen" }} />
      <div style={{ position: "absolute", left: 110, top: 100, fontFamily: HEAD, fontSize: 170, color: C.gold, textShadow: "0 0 40px #FFB040, 0 8px 0 #000" }}>{n}×</div>
      <Label text="SUNRISES EVERY DAY" x={120} y={300} color={C.white} delay={4} size={42} />
      <div style={{ position: "absolute", left: 120, top: 370, display: "flex", gap: 12 }}>
        {Array.from({ length: n }).map((_, i) => <div key={i} style={{ width: 34, height: 34, borderRadius: 20, background: "#FFC14D", boxShadow: "0 0 16px #FFB040" }} />)}
      </div>
    </AbsoluteFill>
  );
};

const SAstro: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const yrs = Math.round(interpolate(f, [30, 110], [0, 25], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const items = [{ x: 600, y: 420, e: "🔧" }, { x: 820, y: 560, e: "💧" }, { x: 1040, y: 440, e: "🍎" }, { x: 1250, y: 600, e: "📘" }];
  return (
    <AbsoluteFill>
      <DarkBG />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <defs><filter id="ga"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
        <rect x={380} y={300} width={1160} height={460} rx={230} fill="rgba(0,224,255,0.05)" stroke={C.cyan} strokeWidth={4} filter="url(#ga)" />
        {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={530 + i * 140} y1={305} x2={530 + i * 140} y2={755} stroke={C.cyan} strokeOpacity={0.2} strokeWidth={2} />)}
      </svg>
      {items.map((it, i) => <div key={i} style={{ position: "absolute", left: it.x, top: it.y + Math.sin(f / 18 + i) * 22, fontSize: 90, transform: `rotate(${f * (i % 2 ? 1 : -1) * 0.8}deg)`, filter: "drop-shadow(0 0 12px #00E0FF)" }}>{it.e}</div>)}
      <Label text="▸ X-RAY: INSIDE THE STATION" x={110} y={110} delay={0} />
      <Keyword text={`FALLING FOR ${yrs}+ YEARS`} x={960} y={150} size={72} align="center" color={C.cyan} delay={30} />
      <Label text="EVERYTHING FALLS TOGETHER → FEELS WEIGHTLESS" x={420} y={800} color={C.gold} delay={70} size={30} />
    </AbsoluteFill>
  );
};

const SFollow: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const press = f > 40 && f < 52;
  const followed = f >= 52;
  const btn = usePop(8, 9);
  return (
    <AbsoluteFill>
      <Space dur={dur} to={1.06} dim={0.45} />
      <ISS x={1500} y={260} w={700} drift={50} />
      <div style={{ position: "absolute", left: 960, top: 380, transform: `translate(-50%,0) scale(${btn * (press ? 0.92 : 1)})`, padding: "26px 90px", borderRadius: 26,
        background: followed ? "#1E2A40" : "linear-gradient(90deg,#00C8F0,#17A5A8)", border: followed ? "3px solid #9EC2FF" : "none",
        fontFamily: BODY, fontWeight: 900, fontSize: 72, color: C.white, boxShadow: followed ? "none" : "0 0 50px #00E0FF" }}>{followed ? "✓ FOLLOWING" : "+ FOLLOW"}</div>
      {f > 20 && f < 60 ? <div style={{ position: "absolute", left: 1050 + (f < 40 ? (40 - f) * 8 : 0), top: 450 + (f < 40 ? (40 - f) * 5 : 0), fontSize: 90 }}>👆</div> : null}
      <Label text="TOMORROW:" x={960 - 330} y={600} color={C.gold} delay={30} size={40} />
      <Keyword text={"EVERY ELEVATOR\nCABLE SNAPS 😱"} x={960} y={650} size={70} align="center" delay={36} />
    </AbsoluteFill>
  );
};
// ---------- captions (bottom lower-third, active word highlight) ----------
type Cap = { text: string; startMs: number; endMs: number };
const CAPS = captions as Cap[];
const pages: Cap[][] = [];
{
  let cur: Cap[] = [];
  CAPS.forEach((c, i) => {
    cur.push(c);
    const endPunct = /[.?!,]$/.test(c.text.trim());
    if (cur.length >= 4 || (endPunct && cur.length >= 2) || i === CAPS.length - 1) { pages.push(cur); cur = []; }
  });
}
const Captions: React.FC = () => {
  const f = useCurrentFrame(); const ms = (f / FPS) * 1000;
  const page = pages.find((p, i) => ms >= p[0].startMs - 80 && ms < (pages[i + 1]?.[0].startMs ?? p[p.length - 1].endMs + 600) - 80);
  if (!page) return null;
  const st = s2f(page[0].startMs / 1000);
  const pop = spring({ frame: f - st + 3, fps: FPS, config: { damping: 14, stiffness: 260 } });
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 105, display: "flex", justifyContent: "center" }}>
      <div style={{ transform: `scale(${0.85 + 0.15 * pop})`, padding: "14px 34px", borderRadius: 22, background: "rgba(5,11,24,0.55)",
        fontFamily: BODY, fontWeight: 900, fontSize: 64, letterSpacing: 0.5, display: "flex", gap: 18 }}>
        {page.map((w, i) => {
          const active = ms >= w.startMs - 40 && ms < w.endMs + 60;
          return <span key={i} style={{ color: active ? C.cyan : C.white, textShadow: active ? `0 0 22px ${C.cyan}, 0 4px 0 #000` : "0 4px 0 #000",
            transform: active ? "translateY(-4px) scale(1.06)" : "none", display: "inline-block" }}>{w.text.trim().toUpperCase()}</span>;
        })}
      </div>
    </div>
  );
};

const MAP: Record<string, React.FC<{ dur: number }>> = {
  hook: SHookISS, stats: SStats, gravity: SGravity, why: SWhy, what: SWhatISS, speed: SSpeed, newton: SNewton, sunrise: SSunrise, astro: SAstro, follow: SFollow,
};
const SFX: { f: number; s: string }[] = [];
SCENES.forEach((sc, i) => { if (i > 0) SFX.push({ f: s2f(sc.a) - 3, s: "whoosh" }); });
SFX.push({ f: 22, s: "pop" }, { f: s2f(5.6) + 40, s: "tick" }, { f: s2f(13.2) + 4, s: "pop" }, { f: s2f(15.0) - 40, s: "riser" }, { f: s2f(15.0), s: "thud" },
  { f: s2f(17.1), s: "thud" }, { f: s2f(23.0), s: "pop" }, { f: s2f(27.0), s: "pop" }, { f: s2f(36.9) + 40, s: "pop" }, { f: s2f(36.9) + 52, s: "tick" });

export const ISSVideo: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {SCENES.map((sc) => {
        const from = s2f(sc.a); const dur = Math.min(s2f(sc.b), durationInFrames) - from;
        const Comp = MAP[sc.id];
        return <Sequence key={sc.id} from={from} durationInFrames={dur} name={sc.id}><WhipIn><Comp dur={dur} /></WhipIn></Sequence>;
      })}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 60%, rgba(2,6,16,0.45) 100%)", pointerEvents: "none" }} />
      <Captions />
      <Audio src={staticFile("audio/iss_vo.wav")} volume={1} />
      <Audio src={staticFile("sfx/bgm_bed.wav")} volume={(f) => 0.14 * interpolate(f, [0, 20, durationInFrames - 40, durationInFrames], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      {SFX.map((x, i) => <Sequence key={i} from={Math.max(0, x.f)} durationInFrames={60}><Audio src={staticFile(`sfx/${x.s}.wav`)} volume={0.45} /></Sequence>)}
    </AbsoluteFill>
  );
};
