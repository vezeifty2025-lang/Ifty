import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing, random } from "remotion";
import caps from "./data/earthstop_captions.json";
import { s2f, ease, clamp, Theme, usePop, WhipIn, Plate, mkKeyword, mkLabel, mkDarkBG, mkGauge, mkCaptions, mkFollow } from "./common";
import { mkHud, mkStageSlam, Shake, Flash, Grade } from "./whatif_hud";

// THEME: arctic ice to tropical noon. Cyan HUD, sun-yellow numbers, hot pink danger (Anton headlines)
const T: Theme = { bg0: "#020A12", bg1: "#0B2236", accent: "#3DF2FF", accent2: "#7CFFB2", hot: "#FFD23D", danger: "#FF2E63", white: "#F2FBFF", soft: "#9FC3D6",
  head: "Anton, Inter, sans-serif", body: "Inter, sans-serif", mono: "DejaVu Sans Mono, monospace", flash: "#E6FBFF" };
const Keyword = mkKeyword(T), Label = mkLabel(T), DarkBG = mkDarkBG(T), Gauge = mkGauge(T), Follow = mkFollow(T), StageSlam = mkStageSlam(T);
const Captions = mkCaptions(T, caps as any, {});

export const EARTHSTOP_SCENES = [
  { id: "hook", a: 0, b: 2.65 }, { id: "survive", a: 2.65, b: 5.05 }, { id: "l1", a: 5.05, b: 6.7 }, { id: "l1b", a: 6.7, b: 12.05 },
  { id: "l2", a: 12.05, b: 14.15 }, { id: "l2b", a: 14.15, b: 18.4 }, { id: "l2c", a: 18.4, b: 20.25 }, { id: "l3", a: 20.25, b: 21.95 },
  { id: "l3b", a: 21.95, b: 24.75 }, { id: "what", a: 24.75, b: 25.6 }, { id: "air", a: 25.6, b: 31.25 }, { id: "ocean", a: 31.25, b: 36.2 },
  { id: "brk", a: 36.2, b: 38.3 }, { id: "relax", a: 38.3, b: 40.1 }, { id: "follow", a: 40.1, b: 43.3 },
];
export const EARTHSTOP_FRAMES = s2f(43.3);

const Hud = mkHud(T, [
  { at: 0, level: 0, clock: "STOP: 1 SEC", label: "EARTH SPIN" },
  { at: 5.05, level: 1, clock: "0 km/h", label: "GROUND SPEED" },
  { at: 12.05, level: 2, clock: "1,180 km/h", label: "GROUND SPEED" },
  { at: 20.25, level: 3, clock: "1,670 km/h", label: "GROUND SPEED" },
  { at: 38.3, level: 0, clock: "SPINNING ✓", label: "EARTH" },
], 40.1);

// 2.5D globe with latitude rings, optional pins and a spin arrow
const Globe: React.FC<{ x: number; y: number; r: number; spin?: number; pins?: number[]; hi?: number; arrow?: boolean }> = ({ x, y, r, spin = 0, pins = [], hi = -1, arrow = true }) => {
  const f = useCurrentFrame();
  const lats = [-60, -30, 0, 30, 60];
  return (
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <defs>
        <radialGradient id="gl" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#2F8FD8" /><stop offset="0.6" stopColor="#0C3A6A" /><stop offset="1" stopColor="#020A18" /></radialGradient>
        <clipPath id="gc"><circle cx={x} cy={y} r={r} /></clipPath>
      </defs>
      <circle cx={x} cy={y} r={r + 18} fill="none" stroke={T.accent} strokeWidth={2} opacity={0.35} />
      <circle cx={x} cy={y} r={r} fill="url(#gl)" style={{ filter: `drop-shadow(0 0 40px ${T.accent}55)` }} />
      <g clipPath="url(#gc)">
        {Array.from({ length: 8 }).map((_, i) => { // meridians drift with spin
          const ph = ((i / 8) + spin) % 1; const k = Math.cos(ph * Math.PI * 2); const rx = Math.abs(k) * r;
          return <ellipse key={i} cx={x} cy={y} rx={rx} ry={r} fill="none" stroke={T.accent} strokeWidth={1.5} opacity={k > 0 ? 0.45 : 0.12} />;
        })}
        {lats.map((l) => { const yy = y - Math.sin(l * Math.PI / 180) * r; const rr = Math.cos(l * Math.PI / 180) * r;
          return <ellipse key={l} cx={x} cy={yy} rx={rr} ry={rr * 0.16} fill="none" stroke={l === 0 ? T.hot : T.accent} strokeWidth={l === 0 ? 4 : 1.5} opacity={l === 0 ? 0.95 : 0.4} />; })}
      </g>
      <line x1={x} y1={y - r - 70} x2={x} y2={y + r + 70} stroke={T.white} strokeWidth={3} strokeDasharray="10 10" opacity={0.6} />
      {arrow && <path d={`M ${x - r * 0.75} ${y - r - 40} A ${r * 0.8} ${r * 0.18} 0 0 0 ${x + r * 0.75} ${y - r - 40}`} stroke={T.hot} strokeWidth={8} fill="none" markerEnd="url(#ar)" opacity={0.9} />}
      <defs><marker id="ar" markerWidth={6} markerHeight={6} refX={3} refY={3} orient="auto"><path d="M0 0 L6 3 L0 6 Z" fill={T.hot} /></marker></defs>
      {pins.map((lat, i) => {
        const yy = y - Math.sin(lat * Math.PI / 180) * r; const xx = x - Math.cos(lat * Math.PI / 180) * r * 0.25;
        const on = i === hi; const pulse = on ? 1 + 0.25 * Math.sin(f / 4) : 1;
        const col = lat >= 89 ? T.accent : lat > 20 ? T.hot : T.danger;
        return <g key={i}><circle cx={xx} cy={yy} r={16 * pulse} fill={col} stroke="#000" strokeWidth={4} style={{ filter: `drop-shadow(0 0 ${on ? 22 : 8}px ${col})` }} />
          <text x={xx + 34} y={yy + 12} fill={T.white} fontFamily={T.mono} fontWeight={700} fontSize={30} style={{ paintOrder: "stroke", stroke: "#000", strokeWidth: 6 }}>{lat >= 89 ? "90°N" : `${lat}°`}</text></g>;
      })}
    </svg>
  );
};

const SpeedLines: React.FC<{ n: number; seed: string; speed?: number; color?: string; y0?: number; y1?: number; thick?: number }> = ({ n, seed, speed = 60, color = "#FFFFFF", y0 = 120, y1 = 900, thick = 5 }) => {
  const f = useCurrentFrame();
  return <svg width={1920} height={1080} style={{ position: "absolute" }}>
    {Array.from({ length: n }).map((_, i) => {
      const y = y0 + random(`${seed}y${i}`) * (y1 - y0); const L = 160 + random(`${seed}l${i}`) * 420; const off = random(`${seed}o${i}`) * 2400;
      const x = ((f * speed * (0.7 + random(`${seed}s${i}`) * 0.6) + off) % 2600) - 400;
      return <line key={i} x1={x} y1={y} x2={x - L} y2={y} stroke={color} strokeWidth={thick * (0.5 + random(`${seed}w${i}`))} strokeLinecap="round" opacity={0.25 + random(`${seed}a${i}`) * 0.5} />;
    })}
  </svg>;
};

// ---------- scenes ----------
const SHook: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const stop = interpolate(f, [10, 40], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <Plate name="earth" dur={dur} from={1.12} to={1.0} x0={-60} x1={0} filter="saturate(1.2)" />
      <SpeedLines n={18} seed="hk" speed={90 * (1 - stop)} color={T.accent} y0={80} y1={420} thick={4} />
      <div style={{ position: "absolute", left: 960, top: 210, transform: `translate(-50%,0) scale(${0.7 + 0.3 * usePop(2, 9)})`, display: "flex", alignItems: "center", gap: 30 }}>
        <div style={{ width: 150, height: 150, borderRadius: 75, background: T.danger, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 60px ${T.danger}` }}>
          <div style={{ width: 56, height: 56, background: "#fff", borderRadius: 8 }} />
        </div>
        <div style={{ fontFamily: T.head, fontSize: 170, color: T.white, lineHeight: 1, whiteSpace: "nowrap", textShadow: "0 8px 0 #000" }}>EARTH: STOP</div>
      </div>
      <Keyword text={"FOR 1 SECOND"} x={960} y={520} size={110} align="center" color={T.hot} delay={12} />
    </AbsoluteFill>
  );
};

const SSurvive: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const hi = Math.min(2, Math.floor(interpolate(f, [16, 60], [0, 3], clamp)));
  return (
    <AbsoluteFill>
      <DarkBG tint={T.accent} grid={0.1} />
      <Globe x={1300} y={560} r={330} spin={f / 300} pins={[90, 45, 0]} hi={hi} />
      <Keyword text={"COULD YOU\nSURVIVE?"} x={110} y={300} size={140} delay={0} />
      <Label text="DEPENDS WHERE YOU STAND" x={115} y={640} color={T.hot} delay={30} size={36} />
    </AbsoluteFill>
  );
};

const SL1: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="wf/pole" dur={dur} from={1.15} to={1.05} filter="brightness(1.05) saturate(1.2)" />
    <Grade color="#001830" amount={0.25} />
    <StageSlam level="LEVEL 1" sub="THE NORTH POLE · 90°N" color={T.accent} y={300} />
  </AbsoluteFill>
);

const SL1b: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const rot = interpolate(f, [0, 70, 110], [0, 40, 44], { ...clamp, easing: Easing.out(Easing.quad) });
  const nudge = f > 110 && f < 130 ? Math.sin((f - 110) / 2) * 6 * (1 - (f - 110) / 20) : 0;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", inset: 0, transform: `translateX(${nudge}px)` }}><Plate name="wf/pole" dur={dur} from={1.05} to={1.12} /></div>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform="translate(1000 560)">
          <ellipse cx={0} cy={0} rx={260} ry={70} fill="none" stroke={T.accent} strokeWidth={6} strokeDasharray="30 16" strokeDashoffset={-rot * 6} style={{ filter: `drop-shadow(0 0 10px ${T.accent})` }} />
        </g>
        <text x={1000} y={470} textAnchor="middle" fill={T.white} fontFamily={T.mono} fontWeight={700} fontSize={34} style={{ paintOrder: "stroke", stroke: "#000", strokeWidth: 6 }}>1 TURN / DAY · IN PLACE</text>
      </svg>
      <Gauge x={1560} y={760} value={0} max={1700} label="GROUND SPEED" unit="km/h" color={T.accent} r={170} />
      <Sequence from={100}><Keyword text={"BARELY\nA NUDGE"} x={110} y={330} size={130} color={T.accent2} delay={0} /></Sequence>
    </AbsoluteFill>
  );
};

const SL2: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <DarkBG tint={T.hot} grid={0.08} />
      <Globe x={1340} y={560} r={330} spin={f / 200} pins={[90, 45, 0]} hi={1} />
      <StageSlam level="LEVEL 2" sub="HALFWAY · 45°" color={T.hot} y={330} />
    </AbsoluteFill>
  );
};

const SL2b: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [6, 70], [0, 1180], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <Plate name="wf/coast" dur={dur} from={1.0} to={1.1} x0={40} x1={-40} filter="hue-rotate(-12deg) saturate(0.9) brightness(0.85)" dim={0.25} />
      <SpeedLines n={24} seed="l2" speed={70} color={T.hot} y0={150} y1={800} />
      <Gauge x={1400} y={560} value={v} max={1700} label="GROUND SPEED" unit="km/h" color={T.hot} r={230} />
      <div style={{ position: "absolute", left: 110, top: 330, fontFamily: T.head, fontSize: 190, color: T.hot, lineHeight: 1, textShadow: `0 8px 0 #000, 0 0 40px ${T.hot}` }}>{Math.round(v).toLocaleString("en-US")}</div>
      <Label text="KM/H · YOU, RIGHT NOW" x={118} y={540} color={T.white} delay={20} size={38} />
    </AbsoluteFill>
  );
};

const SL2c: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const slide = interpolate(f, [20, 55], [0, 900], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <AbsoluteFill>
      <DarkBG tint={T.danger} grid={0.08} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={0} y={760} width={1920} height={20} fill={T.accent} opacity={0.8} />
        <text x={300} y={820} fill={T.accent} fontFamily={T.mono} fontSize={30} fontWeight={700}>GROUND: 0 km/h</text>
        <g transform={`translate(${760 + slide} 560) rotate(${interpolate(f, [20, 55], [0, 50], clamp)})`}>
          <circle cx={0} cy={-120} r={42} fill={T.white} />
          <rect x={-34} y={-76} width={68} height={140} rx={30} fill={T.white} />
          <rect x={-30} y={60} width={24} height={140} rx={12} fill={T.white} /><rect x={6} y={60} width={24} height={140} rx={12} fill={T.white} />
        </g>
        {f > 20 && <g opacity={0.7}>{[0, 1, 2, 3].map((i) => <line key={i} x1={700 + slide - 80 - i * 50} y1={480 + i * 50} x2={700 + slide - 320 - i * 50} y2={480 + i * 50} stroke={T.danger} strokeWidth={8} strokeLinecap="round" />)}</g>}
      </svg>
      <Keyword text={"GROUND STOPS."} x={110} y={180} size={110} delay={0} />
      <Keyword text={"YOU DON'T."} x={110} y={320} size={130} color={T.danger} delay={22} />
    </AbsoluteFill>
  );
};

const SL3: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="wf/coast" dur={dur} from={1.15} to={1.05} filter="saturate(1.25)" />
    <Grade color="#200010" amount={0.2} />
    <StageSlam level="LEVEL 3" sub="THE EQUATOR · 0°" color={T.danger} y={300} />
  </AbsoluteFill>
);

const SL3b: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [4, 60], [0, 1670], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <DarkBG tint={T.danger} grid={0.08} />
      <SpeedLines n={36} seed="l3" speed={110} color={T.danger} y0={120} y1={900} />
      <Gauge x={1400} y={560} value={v} max={1700} label="GROUND SPEED" unit="km/h" color={T.danger} redline={1235} r={240} />
      <div style={{ position: "absolute", left: 110, top: 330, fontFamily: T.head, fontSize: 210, color: T.danger, lineHeight: 1, textShadow: `0 8px 0 #000, 0 0 40px ${T.danger}` }}>{Math.round(v).toLocaleString("en-US")}</div>
      <Label text="KM/H AT THE EQUATOR" x={118} y={560} color={T.white} delay={16} size={38} />
    </AbsoluteFill>
  );
};

const SWhat: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Shake amt={44} decay={26}><Plate name="wf/coast" dur={dur} from={1.2} to={1.28} filter="saturate(1.5) contrast(1.2)" /></Shake>
    <Flash color="#FFFFFF" dur={9} peak={0.85} />
    <Grade color={T.danger} amount={0.25} />
    <Keyword text={"WAIT..."} x={960} y={260} size={130} align="center" delay={0} />
    <Keyword text={"WHAT?!"} x={960} y={420} size={240} align="center" color={T.danger} delay={8} />
  </AbsoluteFill>
);

const SAir: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Plate name="wf/coast" dur={dur} from={1.05} to={1.15} shake={16} filter="saturate(1.1) brightness(0.9)" />
      <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(255,255,255,0.0), rgba(220,240,255,0.35))" }} />
      <SpeedLines n={70} seed="air" speed={160} color="#FFFFFF" y0={60} y1={1000} thick={6} />
      <Keyword text={"AIR: 1,670 km/h"} x={110} y={260} size={120} color={T.white} delay={0} />
      <Sequence from={80}>
        <div style={{ position: "absolute", left: 110, top: 430, padding: "16px 28px", borderRadius: 14, background: "rgba(0,0,0,0.7)", border: `3px solid ${T.danger}` }}>
          <div style={{ fontFamily: T.mono, fontSize: 28, color: T.soft, letterSpacing: 4 }}>RECORD WIND ON EARTH</div>
          <div style={{ fontFamily: T.head, fontSize: 84, color: T.danger, lineHeight: 1.05 }}>BEATEN. EASILY.</div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};

const SOcean: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const wv = interpolate(f, [0, 70], [1080, 430], { ...clamp, easing: ease });
  const fall = interpolate(f, [80, 130], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <AbsoluteFill>
      <Shake amt={22} decay={400}>
        <AbsoluteFill style={{ transform: `rotate(${fall * 4}deg) translateY(${fall * 60}px)`, transformOrigin: "50% 100%" }}>
          <Plate name="wf/coast" dur={dur} from={1.1} to={1.2} filter={`brightness(${1 - fall * 0.3})`} />
        </AbsoluteFill>
      </Shake>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <defs><linearGradient id="wv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FE8FF" /><stop offset="0.25" stopColor="#0A8FB0" /><stop offset="1" stopColor="#023247" /></linearGradient></defs>
        <path d={`M 0 ${wv} ${Array.from({ length: 25 }).map((_, i) => `L ${i * 80} ${wv + Math.sin(i * 0.8 + f / 4) * 26}`).join(" ")} L 1920 1080 L 0 1080 Z`} fill="url(#wv)" opacity={0.92} />
        <path d={`M 0 ${wv} ${Array.from({ length: 25 }).map((_, i) => `L ${i * 80} ${wv + Math.sin(i * 0.8 + f / 4) * 26}`).join(" ")}`} stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.85} />
      </svg>
      {fall > 0 && <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 70%, rgba(190,170,150,${fall * 0.5}) 0%, transparent 70%)` }} />}
      <Keyword text={"OCEANS: OVER THE COAST"} x={110} y={200} size={96} color={T.accent} delay={4} />
      <Sequence from={84}><Keyword text={"BUILDINGS: DOWN"} x={110} y={330} size={96} color={T.danger} delay={0} /></Sequence>
    </AbsoluteFill>
  );
};

const SBrk: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sweep = interpolate(f, [0, 30], [0, 360], { ...clamp, easing: ease });
  const a = (sweep - 90) * Math.PI / 180;
  return (
    <AbsoluteFill>
      <DarkBG tint={T.accent} grid={0.08} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <circle cx={1350} cy={540} r={250} fill="rgba(0,0,0,0.5)" stroke={T.accent} strokeWidth={10} />
        <path d={`M 1350 540 L 1350 290 A 250 250 0 ${sweep > 180 ? 1 : 0} 1 ${1350 + Math.cos(a) * 250} ${540 + Math.sin(a) * 250} Z`} fill={T.accent} opacity={0.35} />
        <line x1={1350} y1={540} x2={1350 + Math.cos(a) * 220} y2={540 + Math.sin(a) * 220} stroke={T.white} strokeWidth={10} strokeLinecap="round" />
      </svg>
      <Keyword text={"ALL FROM"} x={110} y={330} size={100} delay={0} />
      <Keyword text={"1 SECOND"} x={110} y={450} size={180} color={T.hot} delay={8} />
    </AbsoluteFill>
  );
};

const SRelax: React.FC<{ dur: number }> = ({ dur }) => {
  const p = usePop(14, 10);
  return (
    <AbsoluteFill>
      <Plate name="earth" dur={dur} from={1.0} to={1.08} x0={0} x1={-60} />
      <SpeedLines n={10} seed="rl" speed={20} color={T.accent} y0={80} y1={380} thick={3} />
      <div style={{ position: "absolute", left: 960, top: 330, transform: `translate(-50%,0) scale(${p})`, padding: "24px 50px", borderRadius: 22, background: "rgba(0,0,0,0.72)", border: `4px solid ${T.accent2}`, textAlign: "center", boxShadow: `0 0 40px ${T.accent2}66` }}>
        <div style={{ fontFamily: T.mono, fontSize: 32, color: T.soft, letterSpacing: 6 }}>REAL EARTH</div>
        <div style={{ fontFamily: T.head, fontSize: 110, color: T.accent2, lineHeight: 1.05 }}>NEVER HITS STOP</div>
      </div>
    </AbsoluteFill>
  );
};

const SFollow: React.FC<{ dur: number }> = () => (
  <AbsoluteFill>
    <DarkBG tint={T.accent} grid={0.08} />
    <Follow teaserTop="NEXT · AI SIMULATION" teaser={"AI deletes the Moon 🌙"} />
  </AbsoluteFill>
);

const MAP: Record<string, React.FC<{ dur: number }>> = { hook: SHook, survive: SSurvive, l1: SL1, l1b: SL1b, l2: SL2, l2b: SL2b, l2c: SL2c, l3: SL3, l3b: SL3b, what: SWhat, air: SAir, ocean: SOcean, brk: SBrk, relax: SRelax, follow: SFollow };

const SFX: { f: number; s: string; v?: number }[] = [
  { f: 0, s: "thud", v: 0.6 }, { f: s2f(5.1), s: "tick", v: 0.5 }, { f: s2f(12.1), s: "tick", v: 0.5 }, { f: s2f(19.0), s: "thud", v: 0.7 },
  { f: s2f(20.3), s: "tick", v: 0.5 }, { f: s2f(23.4), s: "riser", v: 0.45 }, { f: s2f(24.75), s: "thud", v: 0.95 }, { f: s2f(34.0), s: "thud", v: 0.6 },
  { f: s2f(38.4), s: "pop", v: 0.5 }, { f: s2f(40.2), s: "pop", v: 0.5 },
];
EARTHSTOP_SCENES.forEach((sc, i) => { if (i > 0 && !["what"].includes(sc.id)) SFX.push({ f: s2f(sc.a) - 3, s: "whoosh", v: 0.33 }); });

export const EarthStopVideo: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {EARTHSTOP_SCENES.map((sc) => {
        const from = s2f(sc.a), dur = s2f(sc.b) - from; const Comp = MAP[sc.id];
        return <Sequence key={sc.id} from={from} durationInFrames={dur} name={sc.id}><WhipIn flash={T.flash}><Comp dur={dur} /></WhipIn></Sequence>;
      })}
      <Hud />
      <Captions hideAfterMs={40100} />
      <Audio src={staticFile("audio/earthstop_vo.wav")} volume={1} />
      <Audio src={staticFile("sfx/bgm_bed.wav")} loop volume={(f) => 0.14 * interpolate(f, [0, 20, durationInFrames - 40, durationInFrames], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      {SFX.map((x, i) => <Sequence key={i} from={Math.max(0, x.f)} durationInFrames={60}><Audio src={staticFile(`sfx/${x.s}.wav`)} volume={x.v ?? 0.45} /></Sequence>)}
    </AbsoluteFill>
  );
};
