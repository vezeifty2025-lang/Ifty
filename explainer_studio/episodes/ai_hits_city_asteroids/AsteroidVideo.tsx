import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing, random } from "remotion";
import caps from "./data/asteroid_captions.json";
import { FPS, s2f, R, ease, clamp, Theme, usePop, WhipIn, Bloom, Plate, mkKeyword, mkLabel, mkDarkBG, mkGauge, mkCaptions, mkFollow } from "./common";
import { mkHud, mkStageSlam, Shake, Flash, Grade } from "./whatif_hud";

// THEME: deep space fire — ice-blue HUD, molten orange impacts (Fira Sans Black headlines)
const T: Theme = { bg0: "#03050C", bg1: "#0E1A33", accent: "#5FB8FF", accent2: "#FF9A3D", hot: "#FFC23D", danger: "#FF3B1F", white: "#F4F8FF", soft: "#A7B8D0",
  head: "Fira Sans Black, Fira Sans, sans-serif", body: "Inter, Fira Sans, sans-serif", mono: "DejaVu Sans Mono, monospace", flash: "#FFE0B8" };
const Keyword = mkKeyword(T), Label = mkLabel(T), DarkBG = mkDarkBG(T), Gauge = mkGauge(T), Follow = mkFollow(T), StageSlam = mkStageSlam(T);
const Captions = mkCaptions(T, caps as any, {});

export const ASTEROID_SCENES = [
  { id: "hook", a: 0, b: 3.55 }, { id: "a1", a: 3.55, b: 5.4 }, { id: "streak", a: 5.4, b: 10.65 }, { id: "a2", a: 10.65, b: 15.6 },
  { id: "kt", a: 15.6, b: 17.45 }, { id: "windows", a: 17.45, b: 21.95 }, { id: "a3", a: 21.95, b: 24.1 }, { id: "what", a: 24.1, b: 25.35 },
  { id: "past", a: 25.35, b: 28.5 }, { id: "crater", a: 28.5, b: 32.05 }, { id: "species", a: 32.05, b: 35.15 }, { id: "tiny", a: 35.15, b: 37.85 },
  { id: "fine", a: 37.85, b: 39.9 }, { id: "follow", a: 39.9, b: 43.1 },
];
export const ASTEROID_FRAMES = s2f(43.1);

const Hud = mkHud(T, [
  { at: 0, level: 0, clock: "YOUR CITY", label: "TARGET" },
  { at: 3.55, level: 1, clock: "1 m", label: "ASTEROID SIZE" },
  { at: 10.65, level: 2, clock: "20 m", label: "ASTEROID SIZE" },
  { at: 21.95, level: 3, clock: "10 km", label: "ASTEROID SIZE" },
  { at: 35.15, level: 0, clock: "1 m", label: "BACK TO" },
], 39.9);

const Rock: React.FC<{ x: number; y: number; w: number; hot?: boolean; rot?: number; delay?: number; trail?: number }> = ({ x, y, w, hot, rot = 0, delay = 0, trail = 0 }) => {
  const f = useCurrentFrame(); const p = usePop(delay, 14); const h = w * 9 / 16;
  return <>
    {trail > 0 && <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <defs><linearGradient id={`tr${Math.round(x)}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={T.hot} stopOpacity={0} /><stop offset="1" stopColor={T.accent2} stopOpacity={0.9} /></linearGradient></defs>
      <path d={`M ${x - trail} ${y - trail * 0.55} L ${x - w * 0.08} ${y - w * 0.08} L ${x + w * 0.04} ${y + w * 0.1} Z`} fill={`url(#tr${Math.round(x)})`} style={{ filter: "blur(16px)" }} />
    </svg>}
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `scale(${0.85 + 0.15 * p}) rotate(${rot + f * 0.3}deg)`, opacity: Math.min(1, p * 1.5) }}>
      <Bloom src={R(hot ? "rock_hot" : "rock")} style={{ inset: 0 }} amount={hot ? 0.6 : 0.25} />
    </div>
  </>;
};

const Streaks: React.FC<{ n: number; seed: string; big?: boolean }> = ({ n, seed, big }) => {
  const f = useCurrentFrame();
  return <svg width={1920} height={1080} style={{ position: "absolute" }}>
    {Array.from({ length: n }).map((_, i) => {
      const per = big ? 140 : 40 + random(`${seed}p${i}`) * 30; const off = random(`${seed}o${i}`) * per;
      const t = ((f + off) % per) / per;
      const x0 = 300 + random(`${seed}x${i}`) * 1500, y0 = 60 + random(`${seed}y${i}`) * 250;
      const L = big ? 900 : 260;
      const hx = x0 - t * L, hy = y0 + t * L * 0.45;
      const op = Math.sin(Math.min(1, t * 1.1) * Math.PI);
      return <g key={i} opacity={op}>
        <line x1={hx} y1={hy} x2={hx + (big ? 360 : 120)} y2={hy - (big ? 160 : 54)} stroke="#FFE8C2" strokeWidth={big ? 10 : 4} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 ${big ? 18 : 8}px ${T.hot})` }} />
        <circle cx={hx} cy={hy} r={big ? 12 : 5} fill="#fff" style={{ filter: `drop-shadow(0 0 14px #fff)` }} />
      </g>;
    })}
  </svg>;
};

const Fridge: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <rect x={x} y={y} width={h * 0.45} height={h} rx={14} fill="#DDE6F2" stroke="#fff" strokeWidth={4} />
    <line x1={x} y1={y + h * 0.36} x2={x + h * 0.45} y2={y + h * 0.36} stroke="#8796AA" strokeWidth={4} />
    <rect x={x + h * 0.36} y={y + h * 0.1} width={10} height={h * 0.16} rx={5} fill="#8796AA" />
    <rect x={x + h * 0.36} y={y + h * 0.46} width={10} height={h * 0.2} rx={5} fill="#8796AA" />
  </svg>
);

// ---------- scenes ----------
const SHook: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Plate name="city" dim={0.38} dur={dur} from={1.0} to={1.12} ox="50% 40%" />
      <Grade color="#000" amount={0.2} />
      <Rock x={interpolate(f, [0, dur], [1500, 1380], clamp)} y={interpolate(f, [0, dur], [150, 230], clamp)} w={150} delay={4} trail={120} />
      <Rock x={interpolate(f, [0, dur], [620, 560], clamp)} y={interpolate(f, [0, dur], [180, 260], clamp)} w={820} hot delay={26} trail={500} />
      <Keyword text={"1 m"} x={1320} y={330} size={110} color={T.accent} delay={2} />
      <Keyword text={"vs"} x={960} y={470} size={90} align="center" delay={8} />
      <Keyword text={"10 km"} x={240} y={560} size={150} color={T.danger} delay={14} />
    </AbsoluteFill>
  );
};

const SA1: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <DarkBG tint={T.accent} grid={0.1} />
    <StageSlam level="ASTEROID 1" sub="1 METER" color={T.accent} y={120} />
    <Rock x={760} y={640} w={900} delay={4} />
    <Fridge x={1300} y={420} h={430} />
    <Label text="≈ A FRIDGE" x={1300} y={880} color={T.white} delay={14} size={36} />
    <svg width={1920} height={1080} style={{ position: "absolute" }}><line x1={1250} y1={420} x2={1250} y2={850} stroke={T.accent} strokeWidth={4} /><text x={1210} y={650} fill={T.accent} fontFamily={T.mono} fontSize={30} textAnchor="end">1 m</text></svg>
  </AbsoluteFill>
);

const SStreak: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="city" dim={0.38} dur={dur} from={1.12} to={1.0} ox="50% 30%" />
    <Streaks n={1} seed="one" big />
    <Sequence from={40}><Keyword text={"BURNS UP"} x={110} y={330} size={120} color={T.hot} delay={0} /></Sequence>
    <Sequence from={110}><Keyword text={"NOBODY\nNOTICES"} x={110} y={480} size={96} delay={0} /></Sequence>
  </AbsoluteFill>
);

const SA2: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Plate name="city" dim={0.38} dur={dur} from={1.05} to={1.18} ox="60% 40%" filter="brightness(0.8)" />
      <StageSlam level="ASTEROID 2" sub="20 METERS" color={T.hot} y={130} />
      <Rock x={interpolate(f, [0, dur], [1650, 1180], clamp)} y={interpolate(f, [0, dur], [200, 380], clamp)} w={520} hot delay={6} trail={420} />
      <Sequence from={60}>
        <div style={{ position: "absolute", left: 110, top: 420, padding: "18px 30px", borderRadius: 16, background: "rgba(0,0,0,0.7)", border: `3px solid ${T.hot}` }}>
          <div style={{ fontFamily: T.mono, fontSize: 28, color: T.soft, letterSpacing: 4 }}>📍 REAL EVENT</div>
          <div style={{ fontFamily: T.head, fontSize: 76, color: T.white, lineHeight: 1.05 }}>CHELYABINSK</div>
          <div style={{ fontFamily: T.mono, fontWeight: 700, fontSize: 34, color: T.hot }}>RUSSIA · FEB 15, 2013</div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};

const SKt: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [4, 40], [0, 480], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <DarkBG tint={T.hot} grid={0.08} />
      <Gauge x={1350} y={560} value={v} max={500} label="AIRBURST ENERGY" unit="KILOTONS (EST.)" color={T.hot} r={220} />
      <Keyword text={"NEARLY"} x={110} y={330} size={90} delay={2} />
      <Keyword text={"500 kt"} x={110} y={440} size={170} color={T.hot} delay={10} />
    </AbsoluteFill>
  );
};

const SWindows: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [60, 110], [0, 1000], clamp));
  const cracks = Array.from({ length: 16 }).map((_, i) => { const a = i / 16 * Math.PI * 2 + random(`ca${i}`) * 0.3; return [Math.cos(a), Math.sin(a), 300 + random(`cl${i}`) * 700] as const; });
  return (
    <AbsoluteFill>
      <Shake amt={30} decay={40}><Plate name="city" dim={0.38} dur={dur} from={1.15} to={1.22} ox="50% 50%" filter="brightness(1.2) saturate(1.2)" /></Shake>
      <Flash color="#FFFFFF" dur={14} peak={0.85} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {cracks.map(([dx, dy, L], i) => { const g = interpolate(f, [2, 12], [0, 1], clamp); const mx = 960 + dx * L * 0.5 * g + (random(`m${i}`) - 0.5) * 60, my = 540 + dy * L * 0.5 * g + (random(`n${i}`) - 0.5) * 60;
          return <path key={i} d={`M 960 540 L ${mx} ${my} L ${960 + dx * L * g} ${540 + dy * L * g}`} stroke="#E8F4FF" strokeWidth={3} fill="none" opacity={0.85} style={{ filter: "drop-shadow(0 0 4px #fff)" }} />; })}
        <circle cx={960} cy={540} r={40} fill="none" stroke="#fff" strokeWidth={3} opacity={0.8} />
      </svg>
      <Keyword text={"6 CITIES"} x={110} y={200} size={120} color={T.accent} delay={10} />
      <Sequence from={55}>
        <div style={{ position: "absolute", right: 90, top: 640, textAlign: "right" }}>
          <div style={{ fontFamily: T.head, fontSize: 130, color: T.danger, lineHeight: 1, textShadow: `0 6px 0 #000, 0 0 30px ${T.danger}` }}>{n >= 1000 ? "1,000+" : n.toLocaleString("en-US")}</div>
          <div style={{ fontFamily: T.mono, fontWeight: 700, fontSize: 32, color: T.white, letterSpacing: 3 }}>PEOPLE TO HOSPITALS & CLINICS</div>
        </div>
      </Sequence>
    </AbsoluteFill>
  );
};

const SA3: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const w = interpolate(f, [0, dur], [900, 1500], { ...clamp, easing: Easing.in(Easing.quad) });
  return (
    <AbsoluteFill>
      <Plate name="earth" dur={dur} from={1.0} to={1.08} />
      <Rock x={interpolate(f, [0, dur], [1500, 1250], clamp)} y={interpolate(f, [0, dur], [240, 330], clamp)} w={w} hot delay={0} trail={700} />
      <StageSlam level="ASTEROID 3" sub="10 KILOMETERS" color={T.danger} y={560} />
      <Sequence from={30}><Label text="TALLER THAN MOUNT EVEREST" x={960} y={820} align="center" color={T.hot} delay={0} size={34} /></Sequence>
    </AbsoluteFill>
  );
};

const SWhat: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Shake amt={40} decay={34}>
      <Plate name="earth" dur={dur} from={1.1} to={1.2} filter="saturate(1.3)" />
      <Rock x={1150} y={380} w={2000} hot />
    </Shake>
    <Flash color="#FFFFFF" dur={10} peak={0.85} />
    <Keyword text={"WAIT..."} x={960} y={250} size={130} align="center" delay={0} />
    <Keyword text={"WHAT?!"} x={960} y={420} size={230} align="center" color={T.danger} delay={14} />
  </AbsoluteFill>
);

const Dino: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#140A04" stroke={T.accent2} strokeWidth={3}>
      <path d="M -260 40 Q -120 -60 40 -20 Q 120 -10 150 -120 Q 170 -230 230 -250 Q 270 -255 270 -230 Q 240 -220 215 -120 Q 200 0 120 60 Q 20 110 -120 80 Q -200 70 -340 110 Q -300 70 -260 40 Z" />
      <rect x={-110} y={60} width={34} height={110} rx={12} /><rect x={-40} y={70} width={34} height={104} rx={12} />
      <rect x={30} y={60} width={34} height={110} rx={12} /><rect x={90} y={50} width={34} height={118} rx={12} />
    </g>
  </svg>
);

const SPast: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const yr = Math.round(interpolate(f, [8, 60], [0, 66000000], { ...clamp, easing: ease }));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 70% 30%, #FF8A3D 0%, #6A1E08 40%, #120604 80%)" }} />
      <Rock x={interpolate(f, [0, dur], [1500, 1380], clamp)} y={interpolate(f, [0, dur], [190, 260], clamp)} w={460} hot trail={360} />
      <Dino x={1180} y={790} s={1.1} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}><rect x={0} y={930} width={1920} height={150} fill="#0A0402" /></svg>
      <Label text="THIS ALREADY HAPPENED" x={110} y={250} color={T.hot} delay={0} size={36} />
      <div style={{ position: "absolute", left: 105, top: 320, fontFamily: T.head, fontSize: 130, color: T.white, textShadow: "0 6px 0 #000" }}>{yr.toLocaleString("en-US")}</div>
      <Label text="YEARS AGO" x={115} y={480} color={T.white} delay={20} size={44} />
    </AbsoluteFill>
  );
};

const SCrater: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const g = interpolate(f, [10, 40], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <Plate name="crater" dur={dur} from={1.0} to={1.12} ox="50% 60%" />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <line x1={960 - 700 * g} y1={560} x2={960 + 700 * g} y2={560} stroke={T.accent} strokeWidth={6} style={{ filter: `drop-shadow(0 0 10px ${T.accent})` }} />
        <line x1={960 - 700 * g} y1={530} x2={960 - 700 * g} y2={590} stroke={T.accent} strokeWidth={6} />
        <line x1={960 + 700 * g} y1={530} x2={960 + 700 * g} y2={590} stroke={T.accent} strokeWidth={6} />
      </svg>
      <Keyword text={"100+ km WIDE"} x={960} y={400} size={120} align="center" color={T.white} delay={30} />
      <Label text="CHICXULUB CRATER · MEXICO" x={960} y={620} align="center" color={T.hot} delay={46} size={32} />
    </AbsoluteFill>
  );
};

const SSpecies: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const k = Math.round(interpolate(f, [16, 70], [0, 70], clamp));
  const order = Array.from({ length: 100 }).map((_, i) => i).sort((a, b) => random(`o${a}`) - random(`o${b}`));
  const dead = new Set(order.slice(0, k));
  return (
    <AbsoluteFill>
      <DarkBG tint={T.danger} grid={0.06} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {Array.from({ length: 100 }).map((_, i) => {
          const x = 980 + (i % 10) * 82, y = 170 + Math.floor(i / 10) * 72; const d = dead.has(i);
          return <g key={i}><circle cx={x} cy={y} r={26} fill={d ? "#2A0A06" : T.accent} opacity={d ? 0.8 : 0.9} stroke={d ? T.danger : "none"} strokeWidth={3} />
            {d && <path d={`M ${x - 12} ${y - 12} L ${x + 12} ${y + 12} M ${x + 12} ${y - 12} L ${x - 12} ${y + 12}`} stroke={T.danger} strokeWidth={5} />}</g>;
        })}
      </svg>
      <div style={{ position: "absolute", left: 110, top: 300, fontFamily: T.head, fontSize: 220, color: T.danger, lineHeight: 1, textShadow: `0 8px 0 #000, 0 0 40px ${T.danger}` }}>≈{k}%</div>
      <Label text="OF ALL SPECIES · GONE" x={118} y={540} color={T.white} delay={10} size={40} />
      <Label text="(DINOSAURS INCLUDED)" x={118} y={600} color={T.soft} delay={40} size={30} />
    </AbsoluteFill>
  );
};

const STiny: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="city" dim={0.38} dur={dur} from={1.0} to={1.08} ox="50% 20%" />
    <Streaks n={9} seed="many" />
    <Keyword text={"DOZENS"} x={110} y={300} size={140} color={T.hot} delay={30} />
    <Keyword text={"EVERY YEAR"} x={110} y={460} size={90} delay={44} />
  </AbsoluteFill>
);

const SFine: React.FC<{ dur: number }> = ({ dur }) => {
  const p = usePop(16, 10);
  return (
    <AbsoluteFill>
      <Plate name="city" dim={0.38} dur={dur} from={1.08} to={1.0} />
      <Streaks n={2} seed="calm" />
      <div style={{ position: "absolute", left: 960, top: 330, transform: `translate(-50%,0) scale(${p})`, padding: "26px 50px", borderRadius: 22, background: "rgba(0,0,0,0.72)", border: "4px solid #3DFF8A", textAlign: "center", boxShadow: "0 0 40px #3DFF8A66" }}>
        <div style={{ fontFamily: T.mono, fontSize: 32, color: T.soft, letterSpacing: 6 }}>YOUR CITY</div>
        <div style={{ fontFamily: T.head, fontSize: 120, color: "#3DFF8A", lineHeight: 1.05 }}>✓ FINE</div>
      </div>
    </AbsoluteFill>
  );
};

const SFollow: React.FC<{ dur: number }> = () => (
  <AbsoluteFill>
    <DarkBG tint={T.accent} grid={0.08} />
    <Follow teaserTop="TOMORROW · AI SIMULATION" teaser={"AI stops Earth spinning\nfor 1 second 🌍"} />
  </AbsoluteFill>
);

const MAP: Record<string, React.FC<{ dur: number }>> = { hook: SHook, a1: SA1, streak: SStreak, a2: SA2, kt: SKt, windows: SWindows, a3: SA3, what: SWhat, past: SPast, crater: SCrater, species: SSpecies, tiny: STiny, fine: SFine, follow: SFollow };

const SFX: { f: number; s: string; v?: number }[] = [
  { f: 0, s: "riser", v: 0.3 }, { f: s2f(3.6), s: "tick", v: 0.5 }, { f: s2f(10.7), s: "tick", v: 0.5 }, { f: s2f(17.45), s: "thud", v: 0.9 },
  { f: s2f(22.0), s: "tick", v: 0.5 }, { f: s2f(22.6), s: "riser", v: 0.45 }, { f: s2f(24.1), s: "thud", v: 0.9 }, { f: s2f(37.9), s: "pop", v: 0.5 }, { f: s2f(40.0), s: "pop", v: 0.5 },
];
ASTEROID_SCENES.forEach((sc, i) => { if (i > 0 && !["what", "windows"].includes(sc.id)) SFX.push({ f: s2f(sc.a) - 3, s: "whoosh", v: 0.35 }); });

export const AsteroidVideo: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {ASTEROID_SCENES.map((sc) => {
        const from = s2f(sc.a), dur = s2f(sc.b) - from; const Comp = MAP[sc.id];
        return <Sequence key={sc.id} from={from} durationInFrames={dur} name={sc.id}><WhipIn flash={T.flash}><Comp dur={dur} /></WhipIn></Sequence>;
      })}
      <Hud />
      <Captions hideAfterMs={39900} />
      <Audio src={staticFile("audio/asteroid_vo.wav")} volume={1} />
      <Audio src={staticFile("sfx/bgm_bed.wav")} loop volume={(f) => 0.14 * interpolate(f, [0, 20, durationInFrames - 40, durationInFrames], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      {SFX.map((x, i) => <Sequence key={i} from={Math.max(0, x.f)} durationInFrames={60}><Audio src={staticFile(`sfx/${x.s}.wav`)} volume={x.v ?? 0.45} /></Sequence>)}
    </AbsoluteFill>
  );
};
