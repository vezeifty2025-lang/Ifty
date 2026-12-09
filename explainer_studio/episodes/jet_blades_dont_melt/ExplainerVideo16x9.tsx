import React from "react";
import {
  AbsoluteFill, Audio, Img, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig, Easing, random,
} from "remotion";
import captions from "./data/captions.json";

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
  { id: "hook", a: 0, b: 6.0 },
  { id: "rpm", a: 6.0, b: 10.6 },
  { id: "bus", a: 10.6, b: 14.8 },
  { id: "flame", a: 14.8, b: 16.9 },
  { id: "melt", a: 16.9, b: 19.2 },
  { id: "what", a: 19.2, b: 21.5 },
  { id: "crystal", a: 21.5, b: 26.1 },
  { id: "ceramic", a: 26.1, b: 28.0 },
  { id: "hollow", a: 28.0, b: 33.2 },
  { id: "film", a: 33.2, b: 39.1 },
  { id: "soup", a: 39.1, b: 47.0 },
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

// ---------- scenes ----------
const Apron: React.FC<{ dur: number; zoomTo?: number; ox?: string; dim?: number }> = ({ dur, zoomTo = 1.1, ox = "30% 45%", dim = 0 }) => (
  <PushIn dur={dur} to={zoomTo} ox={ox}>
    <Img src={R("apron")} style={{ width: 1920, height: 1080 }} />
    <AbsoluteFill style={{ background: `rgba(5,11,24,${dim})` }} />
    {/* heat shimmer haze */}
    <AbsoluteFill style={{ background: "linear-gradient(180deg, transparent 40%, rgba(255,140,80,0.10) 60%, transparent 75%)" }} />
  </PushIn>
);

const SHook: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Apron dur={dur} />
    <Hero pose="hero_wave" blink="hero_wave_blink" x={1330} y={1170} h={1000} delay={3} />
    <Keyword text={"FIRE HOTTER\nTHAN METAL"} x={960} y={70} size={84} color={C.white} delay={22} />
    <Keyword text="?!" x={1590} y={150} size={120} color={C.orange} delay={34} rot={8} />
  </AbsoluteFill>
);

const Turbine: React.FC<{ cx: number; cy: number; r: number; speed: number; glow?: string }> = ({ cx, cy, r, speed, glow = C.cyan }) => {
  const f = useCurrentFrame();
  const ang = f * speed;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs>
        <radialGradient id="hub"><stop offset="0%" stopColor="#3A6BA8" /><stop offset="100%" stopColor="#0D2B52" /></radialGradient>
        <filter id="gl"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      </defs>
      <circle cx={cx} cy={cy} r={r + 26} fill="none" stroke={glow} strokeWidth={4} opacity={0.8} filter="url(#gl)" />
      <circle cx={cx} cy={cy} r={r + 60} fill="none" stroke={glow} strokeWidth={1.5} strokeDasharray="6 14" opacity={0.5} />
      <g transform={`rotate(${ang} ${cx} ${cy})`} filter="url(#gl)">
        {Array.from({ length: 36 }).map((_, i) => (
          <path key={i} transform={`rotate(${i * 10} ${cx} ${cy})`}
            d={`M ${cx - 8} ${cy - r * 0.32} Q ${cx + 22} ${cy - r * 0.66} ${cx + 10} ${cy - r} L ${cx - 6} ${cy - r} Q ${cx + 2} ${cy - r * 0.66} ${cx - 18} ${cy - r * 0.32} Z`}
            fill="rgba(0,224,255,0.16)" stroke={glow} strokeWidth={2} />
        ))}
      </g>
      <circle cx={cx} cy={cy} r={r * 0.3} fill="url(#hub)" stroke={glow} strokeWidth={3} />
    </svg>
  );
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

const SRpm: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [6, dur - 30], [0, 10000], { easing: Easing.out(Easing.cubic), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <DarkBG />
      <PushIn dur={dur} to={1.05}>
        <Turbine cx={640} cy={560} r={330} speed={2 + v / 300} />
        <Gauge x={1380} y={560} value={v} max={12000} label="TURBINE SPEED" unit="RPM" />
        <Label text="▸ X-RAY: TURBINE STAGE" x={110} y={110} />
        <Keyword text={v >= 9990 ? "10,000+ RPM" : ""} x={1380} y={150} size={70} align="center" color={C.cyan} delay={dur - 30} />
      </PushIn>
    </AbsoluteFill>
  );
};

const SBus: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const drop = spring({ frame: f - 14, fps: FPS, config: { damping: 7, stiffness: 120 } });
  const busY = interpolate(drop, [0, 1], [-300, 620]);
  const sway = Math.sin(f / 9) * 3 * drop;
  return (
    <AbsoluteFill>
      <Apron dur={dur} zoomTo={1.04} ox="50% 30%" dim={0.55} />
      <Hero pose="hero_strain" x={560} y={1110} h={880} shake={f > 20 ? 6 : 0} />
      <div style={{ position: "absolute", left: 1030, top: -150, width: 900, height: 506, transform: "scaleY(-1)" }}>
        <Bloom src={R("blade")} style={{ inset: 0 }} amount={0.3} />
      </div>
      <div style={{ position: "absolute", left: 1480, top: 250, width: 0, height: 0, transform: `rotate(${sway}deg)`, transformOrigin: "0 0" }}>
        <div style={{ position: "absolute", left: -4, top: 0, width: 8, height: Math.max(0, busY - 260), background: "linear-gradient(#e6edf7,#7d8aa0)", boxShadow: "0 0 8px #9EC2FF" }} />
        <Img src={R("bus")} style={{ position: "absolute", left: -400, top: busY - 420, width: 800, height: 450 }} />
      </div>
      <Keyword text={"1 BLADE ="} x={110} y={90} size={78} delay={10} />
      <Keyword text={"1 BUS"} x={110} y={180} size={120} color={C.red} delay={40} />
      <Label text="~ PER BLADE, AT FULL SPEED" x={110} y={320} color={C.gold} delay={50} size={28} />
    </AbsoluteFill>
  );
};

const Flame: React.FC<{ x0: number; x1: number; y: number; h: number; intensity: number; deflect?: number }> = ({ x0, x1, y, h, intensity, deflect = 0 }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs><filter id="fb"><feGaussianBlur stdDeviation="5" /></filter></defs>
      {Array.from({ length: 90 }).map((_, i) => {
        const sp = 0.6 + random(`fs${i}`) * 0.8;
        const t = ((f * 0.022 * sp + random(`f${i}`)) % 1);
        const yy = y + (random(`fy${i}`) - 0.5) * h;
        let x = x0 + (x1 - x0) * t;
        let dy = 0;
        if (deflect && t > 0.75) dy = (yy > y ? 1 : -1) * (t - 0.75) * deflect * 4;
        const r = 10 + random(`fr${i}`) * 26 * (1 - t * 0.4);
        const col = t < 0.4 ? "#FFE08A" : t < 0.7 ? C.orange : C.red;
        return <circle key={i} cx={x} cy={yy + dy} r={r} fill={col} opacity={(0.55 - t * 0.35) * intensity} filter="url(#fb)" />;
      })}
    </svg>
  );
};

const SFlame: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const i = interpolate(f, [0, 20], [0.2, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <DarkBG tint={C.orange} />
      <PushIn dur={dur} to={1.08} ox="65% 50%">
        <Flame x0={-100} x1={1250} y={520} h={520} intensity={i} />
        <Bloom src={R("blade")} style={{ left: 640, top: -20, width: 1700, height: 956 }} amount={0.35} />
        <Label text="COMBUSTION GAS →" x={140} y={190} color={C.orange} delay={2} size={40} />
      </PushIn>
    </AbsoluteFill>
  );
};

const SMelt: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [4, dur - 12], [400, 1700], { easing: Easing.out(Easing.quad), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const over = v > 1500;
  return (
    <AbsoluteFill>
      <DarkBG tint={over ? C.red : C.orange} />
      <AbsoluteFill style={{ background: C.red, opacity: over ? 0.12 + 0.06 * Math.sin(f) : 0 }} />
      <Gauge x={760} y={580} value={v} max={2000} label="GAS TEMPERATURE" unit="°C (APPROX.)" color={over ? C.red : C.orange} redline={1500} />
      <Label text="━━ METAL MELTS HERE" x={1170} y={250} color={C.red} delay={6} size={36} />
      <Keyword text={over ? "GAS > MELTING\nPOINT" : ""} x={1170} y={420} size={72} color={over ? C.red : C.white} delay={0} />
    </AbsoluteFill>
  );
};

const SWhat: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const z = spring({ frame: f, fps: FPS, config: { damping: 12, stiffness: 220 } });
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${1 + 0.35 * z})`, transformOrigin: "50% 40%" }}>
        <Apron dur={dur} zoomTo={1.0} dim={0.35} />
        <Hero pose="hero_shock" x={960} y={1130} h={1000} delay={0} />
      </div>
      {/* speed lines */}
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: interpolate(f, [0, 12], [0.8, 0.15], { extrapolateRight: "clamp" }) }}>
        {Array.from({ length: 28 }).map((_, i) => { const a = i / 28 * Math.PI * 2; return <line key={i} x1={960 + Math.cos(a) * 520} y1={440 + Math.sin(a) * 380} x2={960 + Math.cos(a) * 1400} y2={440 + Math.sin(a) * 1000} stroke="#fff" strokeWidth={4} />; })}
      </svg>
      <Keyword text="WAIT..." x={130} y={140} size={110} delay={0} />
      <Keyword text="WHAT?!" x={1260} y={140} size={140} color={C.cyan} delay={14} rot={-6} />
    </AbsoluteFill>
  );
};

const SCrystal: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const crack = interpolate(f, [40, 90], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cells = Array.from({ length: 42 }).map((_, i) => ({ x: 170 + (i % 6) * 95 + random(`cx${i}`) * 40, y: 280 + Math.floor(i / 6) * 85 + random(`cy${i}`) * 30 }));
  return (
    <AbsoluteFill>
      <DarkBG />
      <PushIn dur={dur} to={1.04}>
        <svg width={1920} height={1080} style={{ position: "absolute", transform: "translateY(-90px) scale(0.92)" }}>
          <defs><filter id="g2"><feGaussianBlur stdDeviation="4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
          {/* ordinary metal: grains */}
          <rect x={150} y={260} width={620} height={620} rx={40} fill="#0E2140" stroke="#5E7FB0" strokeWidth={3} />
          {cells.map((c, i) => <polygon key={i} points={`${c.x},${c.y} ${c.x + 70},${c.y + 10} ${c.x + 80},${c.y + 70} ${c.x + 10},${c.y + 80}`} fill={`hsl(${205 + random(`h${i}`) * 25},45%,${22 + random(`l${i}`) * 14}%)`} stroke="#7FA6D8" strokeWidth={2} />)}
          <path d="M 300 270 L 360 420 L 330 520 L 420 640 L 390 870" stroke={C.red} strokeWidth={7} fill="none" strokeDasharray={900} strokeDashoffset={900 * (1 - crack)} filter="url(#g2)" />
          {/* single crystal */}
          <rect x={1150} y={260} width={620} height={620} rx={40} fill="url(#xtal)" stroke={C.cyan} strokeWidth={4} filter="url(#g2)" />
          <defs><linearGradient id="xtal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#1B4F7A" /><stop offset={`${(f % 60) / 60 * 100}%`} stopColor="#5FE9FF" /><stop offset="100%" stopColor="#0D2B52" /></linearGradient></defs>
          {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={1150 + i * 80} y1={260} x2={1150 + i * 80} y2={880} stroke="#9EF6FF" strokeOpacity={0.25} strokeWidth={2} />)}
        </svg>
        <Label text="ORDINARY METAL: MANY GRAINS" x={190} y={110} color="#9EC2FF" delay={4} size={32} />
        <Label text="WEAK SEAMS CRACK" x={190} y={760} color={C.red} delay={50} size={32} />
        <Label text="TURBINE BLADE: ONE SINGLE CRYSTAL" x={1135} y={110} color={C.cyan} delay={28} size={32} />
        <Label text="NO SEAMS ✓" x={1135} y={760} color={C.cyan} delay={95} size={32} />
      </PushIn>
    </AbsoluteFill>
  );
};

const SCeramic: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const coat = spring({ frame: f - 6, fps: FPS, config: { damping: 14 } });
  return (
    <AbsoluteFill>
      <DarkBG tint={C.orange} />
      <Flame x0={-100} x1={900} y={540} h={600} intensity={0.9} deflect={60} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={1060} y={180} width={560} height={720} rx={60} fill="#C9A866" />
        <rect x={1060 - 70 * coat} y={180 - 30 * coat} width={560 + 70 * coat} height={720 + 60 * coat} rx={80} fill="none" stroke="#F4EEE2" strokeWidth={60 * coat} opacity={0.95} />
        <rect x={1020 - 70 * coat} y={150 - 30 * coat} width={600 + 70 * coat} height={780 + 60 * coat} rx={90} fill="none" stroke={C.cyan} strokeWidth={4} opacity={coat} style={{ filter: `drop-shadow(0 0 12px ${C.cyan})` }} />
      </svg>
      <Label text="CERAMIC HEAT SHIELD" x={1010} y={70} color={C.white} delay={12} size={40} />
      <Label text="SUPERALLOY" x={1210} y={520} color="#3A2A10" delay={4} size={34} />
    </AbsoluteFill>
  );
};

const BladeXray: React.FC<{ showFilm?: boolean; channels: number; holesOn: number }> = ({ showFilm, channels, holesOn }) => {
  const f = useCurrentFrame();
  const paths = ["M 960 980 C 950 800 900 600 880 300", "M 1010 980 C 1010 780 990 560 990 280", "M 1060 980 C 1080 800 1080 600 1100 320"];
  return (
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <defs>
        <filter id="g3"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <path id="bladeShape" d="M 820 990 C 760 760 780 420 840 210 C 900 160 1120 150 1180 220 C 1200 450 1190 760 1150 990 Z" />
      </defs>
      <use href="#bladeShape" fill="rgba(217,184,122,0.10)" stroke="#D9B87A" strokeWidth={5} filter="url(#g3)" />
      {paths.map((d, i) => <path key={i} d={d} stroke="#2E7FB8" strokeWidth={34} fill="none" strokeLinecap="round" opacity={channels} />)}
      {paths.map((d, pi) => Array.from({ length: 14 }).map((_, k) => {
        const t = ((f * 0.025 + k / 14 + pi * 0.11) % 1);
        // approximate along cubic: sample by lerp of control points
        const nums = d.match(/-?\d+/g)!.map(Number);
        const [x0, y0, c1x, c1y, c2x, c2y, x1, y1] = nums;
        const u = 1 - t;
        const x = u * u * u * x0 + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * x1;
        const y = u * u * u * y0 + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * y1;
        return <circle key={`${pi}-${k}`} cx={x} cy={y} r={9} fill={C.cyan} opacity={channels} filter="url(#g3)" />;
      }))}
      {/* cooling holes on leading edge + film streams */}
      {Array.from({ length: 9 }).map((_, i) => {
        const hy = 300 + i * 75, hx = 815 + Math.sin(i / 2) * 14;
        return (
          <g key={i} opacity={holesOn}>
            <circle cx={hx} cy={hy} r={9} fill="#E6FDFF" filter="url(#g3)" />
            {showFilm && Array.from({ length: 6 }).map((_, k) => {
              const t = ((f * 0.04 + k / 6 + i * 0.07) % 1);
              const x = hx - 30 * t - 10, y = hy - 30 + t * 0 + Math.sin(t * 3) * 6;
              return <ellipse key={k} cx={x + Math.cos(t * 3.2) * 0} cy={y + t * 60} rx={30 * (0.4 + t)} ry={10} fill={C.cyan} opacity={0.5 * (1 - t)} filter="url(#g3)" />;
            })}
          </g>
        );
      })}
      {showFilm && <use href="#bladeShape" fill="none" stroke={C.cyan} strokeWidth={26} opacity={0.35 + 0.1 * Math.sin(f / 6)} filter="url(#g3)" transform="translate(-10 0)" />}
    </svg>
  );
};

const SHollow: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const ch = interpolate(f, [30, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const holes = interpolate(f, [125, 140], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <DarkBG />
      <PushIn dur={dur} to={1.07} ox="50% 60%">
        <BladeXray channels={ch} holesOn={holes} />
        <Label text="▸ X-RAY VIEW" x={110} y={110} delay={0} />
        <Keyword text="IT'S HOLLOW!" x={1250} y={260} size={68} color={C.cyan} delay={45} />
        <Label text="COMPRESSOR AIR ↑" x={1260} y={420} color="#9EC2FF" delay={70} size={32} />
        <Label text="LASER-DRILLED HOLES" x={1260} y={480} color={C.white} delay={135} size={32} />
      </PushIn>
      <Hero pose="hero_think" x={300} y={1120} h={640} delay={60} />
    </AbsoluteFill>
  );
};

const SFilm: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <DarkBG tint={C.orange} />
    <Flame x0={-100} x1={820} y={560} h={760} intensity={1} deflect={90} />
    <PushIn dur={dur} to={1.06}>
      <BladeXray showFilm channels={1} holesOn={1} />
      <Keyword text={"A BLANKET\nOF COOLER AIR"} x={1250} y={220} size={64} color={C.cyan} delay={60} />
      <Label text="FILM COOLING" x={1270} y={130} color={C.white} delay={10} size={34} />
    </PushIn>
  </AbsoluteFill>
);

const Steam: React.FC<{ x: number; y: number; blow: number }> = ({ x, y, blow }) => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <defs><filter id="st"><feGaussianBlur stdDeviation="9" /></filter></defs>
      {Array.from({ length: 14 }).map((_, i) => {
        const t = ((f * 0.02 + i / 14) % 1);
        const px = x + Math.sin(t * 6 + i) * 30 + blow * t * 260, py = y - t * 260;
        return <circle key={i} cx={px} cy={py} r={18 + t * 30} fill="#E8F2FF" opacity={0.35 * (1 - t)} filter="url(#st)" />;
      })}
    </svg>
  );
};

const SSoup: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const blowOn = f > 120 ? 1 : 0;
  return (
    <AbsoluteFill>
      <Apron dur={dur} zoomTo={1.12} ox="25% 45%" />
      <Hero pose={blowOn ? "hero_blow" : "hero_present"} blink="hero_present_blink" x={1240} y={1150} h={1000} />
      {blowOn ? <>
        <Steam x={1170} y={560} blow={-1} />
        <div style={{ position: "absolute", left: 1040, top: 470, width: 380, height: 214 }}><Img src={R("soup")} style={{ width: "100%", height: "100%" }} /></div>
      </> : null}
      <Keyword text={"HOT SOUP?"} x={160} y={140} size={88} delay={40} />
      {blowOn ? <Keyword text={"IT BLOWS\nON IT."} x={160} y={300} size={130} color={C.cyan} delay={150} /> : null}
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

// ---------- master ----------
const MAP: Record<string, React.FC<{ dur: number }>> = {
  hook: SHook, rpm: SRpm, bus: SBus, flame: SFlame, melt: SMelt, what: SWhat, crystal: SCrystal, ceramic: SCeramic, hollow: SHollow, film: SFilm, soup: SSoup,
};
const SFX: { f: number; s: string; v?: number }[] = [];
SCENES.forEach((sc, i) => { if (i > 0) SFX.push({ f: s2f(sc.a) - 3, s: i % 2 ? "whoosh" : "whoosh" }); });
SFX.push({ f: 3, s: "pop" }, { f: 25, s: "pop" }, { f: s2f(10.6) + 30, s: "thud" }, { f: s2f(16.9) - 40, s: "riser" }, { f: s2f(19.2), s: "thud" },
  { f: s2f(19.9), s: "pop" }, { f: s2f(24.9), s: "tick" }, { f: s2f(27.6), s: "pop" }, { f: s2f(29.5), s: "pop" }, { f: s2f(35.4), s: "tick" },
  { f: s2f(43.0), s: "pop" }, { f: s2f(44.6), s: "whoosh" });

export const ExplainerVideo16x9: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      {SCENES.map((sc) => {
        const from = s2f(sc.a); const dur = Math.min(s2f(sc.b), durationInFrames) - from;
        const Comp = MAP[sc.id];
        return (
          <Sequence key={sc.id} from={from} durationInFrames={dur} name={sc.id}>
            <WhipIn><Comp dur={dur} /></WhipIn>
          </Sequence>
        );
      })}
      {/* global grade: subtle warm/cool split + vignette + grain-free */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 60%, rgba(2,6,16,0.45) 100%)", pointerEvents: "none" }} />
      <Captions />
      <Audio src={staticFile("audio/voiceover.wav")} volume={1} />
      <Audio src={staticFile("sfx/bgm_bed.wav")} volume={(f) => 0.14 * interpolate(f, [0, 20, durationInFrames - 40, durationInFrames], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      {SFX.map((x, i) => (
        <Sequence key={i} from={Math.max(0, x.f)} durationInFrames={60}><Audio src={staticFile(`sfx/${x.s}.wav`)} volume={0.45} /></Sequence>
      ))}
    </AbsoluteFill>
  );
};
