import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing, random, Img } from "remotion";
import caps from "./data/rings_captions.json";
import { s2f, ease, clamp, Theme, usePop, WhipIn, Plate, R, mkKeyword, mkLabel, mkDarkBG, mkCaptions, mkFollow } from "./common";
import { mkHud, mkStageSlam, Shake, Flash, Grade } from "./whatif_hud";

// THEME (2026-12-14 A): Saturn gold + cream bands on deep teal space, Archivo Black headlines
const T: Theme = { bg0: "#020A0E", bg1: "#0D2A33", accent: "#F2C46D", accent2: "#5FE0D0", hot: "#FFE9B0", danger: "#FF5A4E", white: "#FFF8EC", soft: "#B9C7C4",
  head: "Archivo Black, Inter, sans-serif", body: "Inter, sans-serif", mono: "DejaVu Sans Mono, monospace", flash: "#FFF3D6" };
const Keyword = mkKeyword(T), Label = mkLabel(T), DarkBG = mkDarkBG(T), Follow = mkFollow(T), StageSlam = mkStageSlam(T);
const Captions = mkCaptions(T, caps as any, {});

export const RINGS_SCENES = [
  { id: "hook", a: 0, b: 3.05 }, { id: "saturn", a: 3.05, b: 5.15 }, { id: "l1", a: 5.15, b: 6.95 }, { id: "lookup", a: 6.95, b: 10.95 },
  { id: "story", a: 10.95, b: 12.55 }, { id: "sunlit", a: 12.55, b: 14.55 }, { id: "l2", a: 14.55, b: 16.45 }, { id: "arch", a: 16.45, b: 19.25 },
  { id: "never", a: 19.25, b: 22.05 }, { id: "bulb", a: 22.05, b: 26.15 }, { id: "nights", a: 26.15, b: 28.55 }, { id: "l3", a: 28.55, b: 30.95 },
  { id: "what", a: 30.95, b: 31.85 }, { id: "shadow", a: 31.85, b: 37.85 }, { id: "iss", a: 37.85, b: 40.75 }, { id: "end", a: 40.75, b: 43.4 },
  { id: "follow", a: 43.4, b: 46.6 },
];
export const RINGS_FRAMES = s2f(46.6);

const Hud = mkHud(T, [
  { at: 0, level: 0, clock: "RINGS: ON", label: "TARGET · EARTH" },
  { at: 5.15, level: 1, clock: "LAT 0°", label: "THE EQUATOR" },
  { at: 14.55, level: 2, clock: "40.7°N", label: "NEW YORK" },
  { at: 28.55, level: 3, clock: "JANUARY", label: "SIM CLOCK" },
], 43.4);

const Stars: React.FC<{ n: number; seed: string; op?: number; h?: number }> = ({ n, seed, op = 1, h = 1080 }) => {
  const f = useCurrentFrame();
  return <svg width={1920} height={1080} style={{ position: "absolute" }}>
    {Array.from({ length: n }).map((_, i) => <circle key={i} cx={random(`${seed}x${i}`) * 1920} cy={random(`${seed}y${i}`) * h} r={0.8 + random(`${seed}r${i}`) * 2}
      fill="#fff" opacity={op * (0.4 + 0.6 * Math.abs(Math.sin(f / 20 + i)))} />)}
  </svg>;
};

const Emo: React.FC<{ e: string; x: number; y: number; s: number; delay?: number }> = ({ e, x, y, s, delay = 0 }) => {
  const p = usePop(delay, 10);
  return <div style={{ position: "absolute", left: x, top: y, fontSize: s, transform: `translate(-50%,-50%) scale(${p})`, fontFamily: "Noto Color Emoji" }}>{e}</div>;
};

// banded ring arch seen from mid-latitudes: concentric elliptical arcs spanning the sky
const RingArch: React.FC<{ draw: number; glow?: number; cy?: number }> = ({ draw, glow = 1, cy = 1250 }) => {
  const bands = [
    { rx: 1150, ry: 900, w: 26, c: "#8C7C64", o: 0.55 }, { rx: 1120, ry: 875, w: 34, c: "#E9D8B4", o: 0.85 }, { rx: 1085, ry: 845, w: 40, c: "#F4E6C6", o: 0.95 },
    { rx: 1052, ry: 818, w: 8, c: "#1A1610", o: 0.4 }, { rx: 1030, ry: 800, w: 30, c: "#CDB894", o: 0.8 }, { rx: 1000, ry: 776, w: 18, c: "#A8957A", o: 0.6 },
  ];
  return (
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <defs><filter id="rg"><feGaussianBlur stdDeviation="10" /></filter></defs>
      {bands.map((b, i) => {
        const len = Math.PI * (b.rx + b.ry) / 2 * 1.02;
        const d = `M ${960 - b.rx} ${cy} A ${b.rx} ${b.ry} 0 0 1 ${960 + b.rx} ${cy}`;
        return <g key={i}>
          <path d={d} stroke={b.c} strokeWidth={b.w + 30} fill="none" opacity={0.18 * glow} filter="url(#rg)" strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
          <path d={d} stroke={b.c} strokeWidth={b.w} fill="none" opacity={b.o} strokeDasharray={len} strokeDashoffset={len * (1 - draw)} />
        </g>;
      })}
    </svg>
  );
};

// ---------- scenes ----------
const SHook: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="wf/ringearth_hero" dur={dur} from={1.18} to={1.04} ox="45% 50%" />
    <Keyword text={"RINGS"} x={1180} y={300} size={170} color={T.accent} delay={0} />
    <Keyword text={"10 m THIN"} x={1185} y={490} size={96} color={T.white} delay={8} />
  </AbsoluteFill>
);

const SSaturn: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="wf/ringearth_edge" dur={dur} from={1.0} to={1.08} />
    <Grade color="#020A0E" amount={0.2} />
    <Keyword text={"SATURN'S RINGS"} x={960} y={140} size={110} align="center" color={T.accent} delay={0} />
    <Label text="NOW ORBITING EARTH 🌍" x={960} y={830} color={T.accent2} delay={14} size={44} align="center" />
  </AbsoluteFill>
);

const SL1: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="wf/coast" dur={dur} from={1.04} to={1.1} />
    <StageSlam level="LEVEL 1" sub="THE EQUATOR" color={T.accent} y={300} />
  </AbsoluteFill>
);

// edge-on ring: thin glowing line rising straight up from the horizon
const EdgeLine: React.FC<{ draw: number; glow: number }> = ({ draw, glow }) => {
  const top = interpolate(draw, [0, 1], [560, -40]);
  return <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <defs><linearGradient id="el" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FFF4D8" /><stop offset="1" stopColor="#F2C46D" stopOpacity={0.6} /></linearGradient></defs>
    <line x1={960} y1={560} x2={960} y2={top} stroke="#FFE9B0" strokeWidth={40 * glow} opacity={0.18} />
    <line x1={960} y1={560} x2={960} y2={top} stroke="#FFF4D8" strokeWidth={7} style={{ filter: `drop-shadow(0 0 ${10 + 20 * glow}px #FFE9B0)` }} />
  </svg>;
};

const SLookup: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const d = interpolate(f, [6, 50], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <Plate name="wf/coast" dur={dur} from={1.1} to={1.16} ox="50% 40%" />
      <EdgeLine draw={d} glow={0.6} />
      <Label text="RINGS SEEN EDGE-ON" x={1010} y={250} color={T.hot} delay={30} size={40} />
      <Sequence from={60}><Keyword text={"RAZOR-THIN"} x={120} y={300} size={120} color={T.white} delay={0} /></Sequence>
    </AbsoluteFill>
  );
};

const SStory: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const h = interpolate(f, [0, 20], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <DarkBG tint={T.accent} grid={0.1} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {[0, 1, 2].map((i) => <g key={i} opacity={h}>
          <rect x={1180} y={760 - (i + 1) * 130 * h} width={300} height={124 * h} fill="#1E3A44" stroke={T.accent2} strokeWidth={4} />
          <rect x={1220} y={790 - (i + 1) * 130 * h} width={60} height={50 * h} fill={T.hot} opacity={0.8} />
          <rect x={1380} y={790 - (i + 1) * 130 * h} width={60} height={50 * h} fill={T.hot} opacity={0.8} />
        </g>)}
        <line x1={150} y1={762} x2={1780} y2={762} stroke={T.soft} strokeWidth={3} />
        <rect x={150} y={762 - 390 * h} width={900} height={390 * h} fill={T.accent} opacity={0.85} style={{ filter: `drop-shadow(0 0 20px ${T.accent})` }} />
        <line x1={1100} y1={372} x2={1100} y2={762} stroke={T.white} strokeWidth={4} />
        <text x={1120} y={340} fill={T.white} fontFamily={T.mono} fontWeight={700} fontSize={40}>≈10 m</text>
      </svg>
      <Label text="RING THICKNESS (SATURN, NASA)" x={170} y={800} color={T.accent} delay={10} size={34} />
      <Keyword text={"3-STORY BUILDING"} x={1330} y={130} size={70} align="center" color={T.accent2} delay={12} />
    </AbsoluteFill>
  );
};

const SSunlit: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const g = interpolate(f, [0, 30], [0.6, 1.6], clamp);
  return (
    <AbsoluteFill>
      <Plate name="wf/coast" dur={dur} from={1.16} to={1.22} ox="50% 40%" filter="brightness(1.08)" />
      <EdgeLine draw={1} glow={g} />
      <Flash color="#FFF3D6" dur={16} peak={0.4} />
      <Keyword text={"GLOWING IN\nSUNLIGHT ☀️"} x={120} y={260} size={100} color={T.hot} delay={4} />
    </AbsoluteFill>
  );
};

const SL2: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="wf/skyline" dur={dur} from={1.04} to={1.1} ox="50% 90%" />
    <StageSlam level="LEVEL 2" sub="NEW YORK" color={T.accent2} y={260} />
  </AbsoluteFill>
);

const SArch: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const d = interpolate(f, [0, 45], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <Plate name="wf/skyline" dur={dur} from={1.1} to={1.04} ox="50% 90%" />
      <RingArch draw={d} />
      <AbsoluteFill style={{ WebkitMaskImage: "linear-gradient(to bottom, transparent 55%, #000 62%)" }}><Plate name="wf/skyline" dur={dur} from={1.1} to={1.04} ox="50% 90%" /></AbsoluteFill>
      <Keyword text={"A GIANT ARCH"} x={960} y={190} size={120} align="center" color={T.hot} delay={30} />
    </AbsoluteFill>
  );
};

const SkyArch: React.FC<{ dur: number; tint?: number; glow?: number }> = ({ dur, tint = 0, glow = 1 }) => (
  <AbsoluteFill>
    <Plate name="wf/skyline" dur={dur} from={1.04} to={1.08} ox="50% 90%" filter={`brightness(${1 - tint * 0.5})`} />
    <RingArch draw={1} glow={glow} />
    <AbsoluteFill style={{ WebkitMaskImage: "linear-gradient(to bottom, transparent 55%, #000 62%)" }}><Plate name="wf/skyline" dur={dur} from={1.04} to={1.08} ox="50% 90%" filter={`brightness(${1 - tint * 0.5})`} /></AbsoluteFill>
  </AbsoluteFill>
);

const SNever: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, dur], [-0.2, 1.2]);
  const sx = 200 + a * 1500, sy = 520 - Math.sin(Math.min(1, Math.max(0, a)) * Math.PI) * 380;
  return (
    <AbsoluteFill>
      <SkyArch dur={dur} />
      <div style={{ position: "absolute", left: sx, top: sy, fontSize: 110, transform: "translate(-50%,-50%)", fontFamily: "Noto Color Emoji" }}>{a < 0.55 ? "☀️" : "🌙"}</div>
      <Keyword text={"NEVER RISES."} x={110} y={170} size={92} color={T.white} delay={0} />
      <Sequence from={38}><Keyword text={"NEVER SETS."} x={110} y={290} size={92} color={T.accent} delay={0} /></Sequence>
    </AbsoluteFill>
  );
};

const SBulb: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const w = Math.round(interpolate(f, [10, 60], [0, 130], { ...clamp, easing: ease }));
  const glow = interpolate(f, [10, 60], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <DarkBG tint={T.accent} grid={0.08} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={1180} y={300} width={420} height={420} fill="none" stroke={T.accent} strokeWidth={5} strokeDasharray="14 10" />
        <text x={1390} y={770} fill={T.soft} fontFamily={T.mono} fontSize={34} textAnchor="middle">1 m² OF RING</text>
        <circle cx={1390} cy={510} r={120 + glow * 60} fill={T.hot} opacity={0.18 * glow} />
      </svg>
      <div style={{ position: "absolute", left: 1390, top: 510, transform: "translate(-50%,-50%)", fontSize: 200, fontFamily: "Noto Color Emoji", filter: `drop-shadow(0 0 ${40 * glow}px #FFE9B0)` }}>💡</div>
      <div style={{ position: "absolute", left: 120, top: 300, fontFamily: T.head, fontSize: 210, color: T.hot, lineHeight: 1, textShadow: `0 8px 0 #000, 0 0 40px ${T.hot}` }}>{w} W</div>
      <Label text="SCIENTISTS' ESTIMATE*" x={128} y={540} color={T.accent2} delay={12} size={40} />
      <Label text="*if rings reflect ~10% of sunlight" x={128} y={600} color={T.soft} delay={20} size={26} />
    </AbsoluteFill>
  );
};

const SNights: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <SkyArch dur={dur} tint={0.6} glow={2} />
    <Keyword text={"NEVER TRULY\nDARK AGAIN"} x={960} y={150} size={110} align="center" color={T.white} delay={4} />
  </AbsoluteFill>
);

const SL3: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="wf/ringearth_hero" dur={dur} from={1.0} to={1.08} />
    <StageSlam level="LEVEL 3" sub="JANUARY ❄️" color={T.danger} y={300} />
  </AbsoluteFill>
);

const SWhat: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Shake amt={40} decay={24}><AbsoluteFill style={{ transform: "rotate(-6deg) scale(1.25)" }}><Plate name="wf/ringearth_hero" dur={dur} from={1.1} to={1.2} filter="saturate(1.5) hue-rotate(-15deg)" /></AbsoluteFill></Shake>
    <Flash color="#FFFFFF" dur={10} peak={0.85} />
    <Keyword text={"WAIT..."} x={960} y={250} size={130} align="center" delay={0} />
    <Keyword text={"WHAT?!"} x={960} y={420} size={240} align="center" color={T.danger} delay={8} />
  </AbsoluteFill>
);

// cutaway: sunlight from the left, ring plane through the equator, Earth tilted 23.4°, ring shadow on the winter (north) side
const SShadow: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sh = interpolate(f, [20, 70], [0, 1], { ...clamp, easing: ease });
  const cx = 1200, cy = 520, r = 230, tilt = 23.4;
  return (
    <AbsoluteFill>
      <DarkBG tint={T.accent2} grid={0.08} />
      <Stars n={80} seed="sh" op={0.5} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <defs>
          <radialGradient id="eg" cx="30%" cy="40%" r="80%"><stop offset="0" stopColor="#3A9AE0" /><stop offset="0.55" stopColor="#123E72" /><stop offset="1" stopColor="#030A18" /></radialGradient>
          <clipPath id="ec"><circle cx={cx} cy={cy} r={r} /></clipPath>
        </defs>
        <circle cx={140} cy={cy} r={90} fill="#FFE9B0" style={{ filter: "drop-shadow(0 0 60px #FFC46B)" }} />
        {[-200, -100, 0, 100, 200].map((dy, i) => <line key={i} x1={260} y1={cy + dy - 120} x2={cx - r - 40} y2={cy + dy - 120} stroke="#FFE9B0" strokeWidth={3} strokeDasharray="18 14" opacity={0.6} strokeDashoffset={-f * 3} />)}
        <circle cx={cx} cy={cy} r={r} fill="url(#eg)" />
        <g clipPath="url(#ec)" opacity={sh}><g transform={`rotate(${tilt} ${cx} ${cy})`}>
          <rect x={cx - r - 20} y={cy - r * 0.66} width={2 * r + 40} height={r * 0.44} fill="#000" opacity={0.8} />
          <rect x={cx - r - 20} y={cy - r * 0.66} width={2 * r + 40} height={r * 0.44} fill="none" stroke="#FF5A4E" strokeWidth={4} />
        </g></g>
        <g transform={`rotate(${tilt} ${cx} ${cy})`}>
          {/* shadow band cast by rings: falls on the upper (north) side when the sun shines from below the ring plane */}

          <ellipse cx={cx} cy={cy} rx={r * 2.2} ry={r * 0.18} fill="none" stroke="#F4E6C6" strokeWidth={16} opacity={0.85} />
          <ellipse cx={cx} cy={cy} rx={r * 1.7} ry={r * 0.13} fill="none" stroke="#CDB894" strokeWidth={12} opacity={0.8} />
          <line x1={cx} y1={cy - r - 60} x2={cx} y2={cy + r + 60} stroke={T.soft} strokeWidth={3} strokeDasharray="8 8" />
        </g>
      </svg>
      <Label text="RING SHADOW · NORTH IN JANUARY" x={1200} y={140} color={T.hot} delay={30} size={38} align="center" />
      <Sequence from={95}>
        <Keyword text={"COLDER\nWINTERS ❄️"} x={110} y={700} size={76} color={T.accent2} delay={0} />
        <Label text="SCIENTISTS THINK · HARSHER" x={720} y={790} color={T.soft} delay={6} size={30} />
      </Sequence>
    </AbsoluteFill>
  );
};

const SISS: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, dur], [380, 1500]);
  return (
    <AbsoluteFill>
      <Plate name="wf/ringearth_hero" dur={dur} from={1.12} to={1.18} ox="45% 55%" />
      <Img src={R("iss")} style={{ position: "absolute", left: x - 140, top: 760 + Math.sin(f / 10) * 8, width: 280, filter: "drop-shadow(0 0 16px #5FE0D0)" }} />
      <Label text="ISS · ~400 km UP · UNDER THE RINGS" x={960} y={150} color={T.accent2} delay={6} size={40} align="center" />
    </AbsoluteFill>
  );
};

const SEnd: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="wf/ringearth_hero" dur={dur} from={1.15} to={0.98} />
    <Keyword text={"ONLY 10 METERS THIN"} x={960} y={170} size={110} align="center" color={T.accent} delay={8} />
  </AbsoluteFill>
);

const SFollow: React.FC<{ dur: number }> = () => (
  <AbsoluteFill>
    <DarkBG tint={T.accent} grid={0.08} />
    <Follow teaserTop="NEXT · AI SIMULATION" teaser={"AI doubles your\ngravity 🏋️"} />
  </AbsoluteFill>
);

const MAP: Record<string, React.FC<{ dur: number }>> = { hook: SHook, saturn: SSaturn, l1: SL1, lookup: SLookup, story: SStory, sunlit: SSunlit, l2: SL2, arch: SArch,
  never: SNever, bulb: SBulb, nights: SNights, l3: SL3, what: SWhat, shadow: SShadow, iss: SISS, end: SEnd, follow: SFollow };

const SFX: { f: number; s: string; v?: number }[] = [
  { f: s2f(0.2), s: "thud", v: 0.6 }, { f: s2f(5.2), s: "tick", v: 0.5 }, { f: s2f(14.6), s: "tick", v: 0.5 }, { f: s2f(28.6), s: "tick", v: 0.5 },
  { f: s2f(29.8), s: "riser", v: 0.45 }, { f: s2f(30.95), s: "thud", v: 0.95 }, { f: s2f(22.5), s: "pop", v: 0.5 }, { f: s2f(43.5), s: "pop", v: 0.5 },
];
RINGS_SCENES.forEach((sc, i) => { if (i > 0 && sc.id !== "what") SFX.push({ f: s2f(sc.a) - 3, s: "whoosh", v: 0.33 }); });

export const RingsVideo: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {RINGS_SCENES.map((sc) => {
        const from = s2f(sc.a), dur = s2f(sc.b) - from; const Comp = MAP[sc.id];
        return <Sequence key={sc.id} from={from} durationInFrames={dur} name={sc.id}><WhipIn flash={T.flash}><Comp dur={dur} /></WhipIn></Sequence>;
      })}
      <Hud />
      <Captions hideAfterMs={43300} />
      <Audio src={staticFile("audio/rings_vo.wav")} volume={1} />
      <Audio src={staticFile("sfx/bgm_bed.wav")} loop volume={(f) => 0.14 * interpolate(f, [0, 20, durationInFrames - 40, durationInFrames], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      {SFX.map((x, i) => <Sequence key={i} from={Math.max(0, x.f)} durationInFrames={60}><Audio src={staticFile(`sfx/${x.s}.wav`)} volume={x.v ?? 0.45} /></Sequence>)}
    </AbsoluteFill>
  );
};
