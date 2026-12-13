import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing, random, Img } from "remotion";
import caps from "./data/moon_captions.json";
import { s2f, ease, clamp, Theme, usePop, WhipIn, Plate, R, mkKeyword, mkLabel, mkDarkBG, mkGauge, mkCaptions, mkFollow } from "./common";
import { mkHud, mkStageSlam, Shake, Flash, Grade } from "./whatif_hud";

// THEME: moonlit silver and violet night, coral sunset for tides (Inter Display Black headlines)
const T: Theme = { bg0: "#05040E", bg1: "#1A1438", accent: "#B9A8FF", accent2: "#FF9C7A", hot: "#FFE7A8", danger: "#FF4F79", white: "#F7F5FF", soft: "#ABA4C9",
  head: "Inter Display Black, Inter Display, Inter, sans-serif", body: "Inter, sans-serif", mono: "DejaVu Sans Mono, monospace", flash: "#EDE6FF" };
const Keyword = mkKeyword(T), Label = mkLabel(T), DarkBG = mkDarkBG(T), Gauge = mkGauge(T), Follow = mkFollow(T), StageSlam = mkStageSlam(T);
const Captions = mkCaptions(T, caps as any, {});

export const MOON_SCENES = [
  { id: "hook", a: 0, b: 1.5 }, { id: "vs", a: 1.5, b: 3.6 }, { id: "l1", a: 3.6, b: 5.1 }, { id: "dark", a: 5.1, b: 6.3 },
  { id: "bright", a: 6.3, b: 10.9 }, { id: "animals", a: 10.9, b: 17.0 }, { id: "l2", a: 17.0, b: 19.1 }, { id: "tides", a: 19.1, b: 23.4 },
  { id: "crabs", a: 23.4, b: 26.8 }, { id: "l3", a: 26.8, b: 28.35 }, { id: "what", a: 28.35, b: 30.0 }, { id: "wobble", a: 30.0, b: 34.9 },
  { id: "swing", a: 34.9, b: 39.9 }, { id: "end", a: 39.9, b: 42.0 }, { id: "follow", a: 42.0, b: 45.2 },
];
export const MOON_FRAMES = s2f(45.2);

const Hud = mkHud(T, [
  { at: 0, level: 0, clock: "MOON: DELETED", label: "TARGET" },
  { at: 3.6, level: 1, clock: "NIGHT 1", label: "SIM CLOCK" },
  { at: 17.0, level: 2, clock: "DAY 7", label: "SIM CLOCK" },
  { at: 26.8, level: 3, clock: "1,000,000 YRS", label: "SIM CLOCK" },
], 42.0);

// moon image with a glitch-delete effect: slices shift out, then fade
const MoonDisc: React.FC<{ x: number; y: number; w: number; del?: number; delay?: number }> = ({ x, y, w, del = 1e9, delay = 0 }) => {
  const f = useCurrentFrame(); const p = usePop(delay, 12);
  const g = interpolate(f, [del, del + 18], [0, 1], clamp);
  const slices = 12; const h = w * 9 / 16;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `scale(${0.9 + 0.1 * p})`, opacity: Math.min(1, p * 1.4) * (1 - g * 0.98), mixBlendMode: "screen", WebkitMaskImage: "radial-gradient(ellipse 50% 50% at 50% 50%, #000 70%, transparent 100%)" }}>
      {Array.from({ length: slices }).map((_, i) => {
        const off = g > 0 ? (random(`s${i}${Math.floor(f / 2)}`) - 0.5) * 260 * g : 0;
        return <div key={i} style={{ position: "absolute", left: off, top: (h / slices) * i, width: w, height: h / slices + 1, overflow: "hidden" }}>
          <Img src={R("wf/moon")} style={{ position: "absolute", top: -(h / slices) * i, width: w, height: h, filter: g > 0.2 && i % 3 === 0 ? `hue-rotate(${200 * g}deg) saturate(3)` : "none" }} />
        </div>;
      })}
    </div>
  );
};

const Stars: React.FC<{ n: number; seed: string; op?: number }> = ({ n, seed, op = 1 }) => {
  const f = useCurrentFrame();
  return <svg width={1920} height={1080} style={{ position: "absolute" }}>
    {Array.from({ length: n }).map((_, i) => <circle key={i} cx={random(`${seed}x${i}`) * 1920} cy={random(`${seed}y${i}`) * 700} r={0.8 + random(`${seed}r${i}`) * 2.2}
      fill="#fff" opacity={op * (0.4 + 0.6 * Math.abs(Math.sin(f / 20 + i)))} />)}
  </svg>;
};

const Emo: React.FC<{ e: string; x: number; y: number; s: number; delay?: number; op?: number; rot?: number }> = ({ e, x, y, s, delay = 0, op = 1, rot = 0 }) => {
  const p = usePop(delay, 10);
  return <div style={{ position: "absolute", left: x, top: y, fontSize: s, transform: `translate(-50%,-50%) scale(${p}) rotate(${rot}deg)`, opacity: op, fontFamily: "Noto Color Emoji" }}>{e}</div>;
};

// ---------- scenes ----------
const SHook: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill style={{ background: "#020208" }}>
    <Stars n={160} seed="hk" />
    <MoonDisc x={1180} y={540} w={1500} del={18} />
    <Keyword text={"DELETED"} x={110} y={400} size={180} color={T.danger} delay={16} rot={-3} />
  </AbsoluteFill>
);

const SVs: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <DarkBG tint={T.accent} grid={0.1} />
    <div style={{ position: "absolute", left: 0, top: 0, width: 940, height: 1080, overflow: "hidden" }}><Plate name="wf/nightland_dark" dur={dur} from={1.1} to={1.0} /><Stars n={120} seed="vs" /></div>
    <div style={{ position: "absolute", left: 980, top: 0, width: 940, height: 1080, overflow: "hidden" }}><Plate name="earth" dur={dur} from={1.0} to={1.1} ox="30% 50%" /></div>
    <div style={{ position: "absolute", left: 950, top: 0, width: 20, height: 1080, background: T.accent, boxShadow: `0 0 30px ${T.accent}` }} />
    <Keyword text={"1 NIGHT"} x={470} y={430} size={140} align="center" delay={0} />
    <Keyword text={"1,000,000\nYEARS"} x={1450} y={360} size={130} align="center" color={T.hot} delay={10} />
    <div style={{ position: "absolute", left: 960, top: 470, transform: `translate(-50%,0) scale(${usePop(6, 9)})`, width: 120, height: 120, borderRadius: 60, background: T.danger, color: "#fff", fontFamily: T.head, fontSize: 56, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 0 40px ${T.danger}` }}>VS</div>
  </AbsoluteFill>
);

const SL1: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="wf/nightland_moon" dur={dur} from={1.05} to={1.12} filter="brightness(1.4)" />
    <StageSlam level="LEVEL 1" sub="THE FIRST NIGHT" color={T.accent} y={300} />
  </AbsoluteFill>
);

const SDark: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, 14], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ opacity: o }}><Plate name="wf/nightland_moon" dur={dur} from={1.12} to={1.14} filter="brightness(1.4)" /></AbsoluteFill>
      <Stars n={260} seed="dk" op={1 - o} />
      <Keyword text={"DARK."} x={960} y={420} size={200} align="center" color={T.soft} delay={4} />
    </AbsoluteFill>
  );
};

const SBright: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const g = interpolate(f, [10, 60], [0, 1], { ...clamp, easing: ease });
  const x = Math.round(interpolate(f, [10, 60], [1, 2000], { ...clamp, easing: ease }));
  return (
    <AbsoluteFill>
      <DarkBG tint={T.accent} grid={0.08} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={1000} y={300} width={820 * g} height={120} rx={20} fill={T.hot} style={{ filter: `drop-shadow(0 0 30px ${T.hot})` }} />
        <rect x={1000} y={560} width={6} height={120} rx={4} fill={T.accent} />
        <text x={1000} y={280} fill={T.white} fontFamily={T.mono} fontWeight={700} fontSize={34}>🌕 FULL MOON</text>
        <text x={1000} y={540} fill={T.white} fontFamily={T.mono} fontWeight={700} fontSize={34}>✦ VENUS (AT ITS BRIGHTEST)</text>
      </svg>
      <div style={{ position: "absolute", left: 110, top: 300, fontFamily: T.head, fontSize: 160, color: T.hot, lineHeight: 1, textShadow: `0 8px 0 #000, 0 0 40px ${T.hot}` }}>≈{x.toLocaleString("en-US")}×</div>
      <Label text="BRIGHTER" x={118} y={520} color={T.white} delay={12} size={44} />
      <Sequence from={100}><Keyword text={"GONE."} x={110} y={640} size={140} color={T.danger} delay={0} /></Sequence>
    </AbsoluteFill>
  );
};

const SAnimals: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Plate name="wf/nightland_dark" dur={dur} from={1.0} to={1.1} filter="brightness(3) saturate(0.6)" />
      <Stars n={200} seed="an" />
      <Emo e="🦉" x={420} y={430} s={200} delay={0} />
      <Emo e="🦁" x={820} y={470} s={200} delay={8} />
      <Sequence from={55}><Emo e="❌" x={420} y={430} s={140} /><Emo e="❌" x={820} y={470} s={140} delay={4} /></Sequence>
      <Label text="NIGHT HUNTERS · MISS" x={260} y={640} color={T.danger} delay={50} size={40} />
      <Sequence from={105}>
        {Array.from({ length: 6 }).map((_, i) => <Emo key={i} e="🐭" x={1250 + (i % 3) * 170} y={380 + Math.floor(i / 3) * 190 + Math.sin(f / 4 + i) * 14} s={130} delay={i * 3} />)}
        <Emo e="🎉" x={1700} y={250} s={150} delay={14} />
        <Label text="MICE · PARTY" x={1290} y={760} color={T.hot} delay={10} size={40} />
      </Sequence>
    </AbsoluteFill>
  );
};

const SL2: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="wf/beach" dur={dur} from={1.12} to={1.04} />
    <StageSlam level="LEVEL 2" sub="DAY 7" color={T.accent2} y={300} />
  </AbsoluteFill>
);

const STides: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [20, 70], [0, 1], clamp);
  const h = interpolate(f, [20, 80], [1, 0.33], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <Plate name="wf/beach" dur={dur} from={1.04} to={1.1} />
      <AbsoluteFill style={{ opacity: o }}><Plate name="wf/beach_low" dur={dur} from={1.04} to={1.1} /></AbsoluteFill>
      <div style={{ position: "absolute", right: 120, top: 220, width: 220, height: 560, borderRadius: 24, background: "rgba(0,0,0,0.6)", border: `4px solid ${T.accent2}` }}>
        <div style={{ position: "absolute", left: 16, right: 16, bottom: 16, height: 528 * h, borderRadius: 14, background: "linear-gradient(#7FE0FF, #0A6E96)" }} />
        <div style={{ position: "absolute", left: -6, right: -6, top: 16 + 528 * (1 - 0.33), height: 4, background: T.white, opacity: 0.6 }} />
      </div>
      <Label text="TIDE HEIGHT" x={1580} y={180} color={T.white} delay={0} size={30} />
      <Keyword text={"TIDES: ⅓"} x={110} y={260} size={150} color={T.hot} delay={10} />
      <Sequence from={45}><Label text="ONLY THE SUN IS PULLING ☀️" x={115} y={460} color={T.white} delay={0} size={40} /></Sequence>
    </AbsoluteFill>
  );
};

const SCrabs: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="wf/beach_low" dur={dur} from={1.1} to={1.2} ox="50% 80%" filter="saturate(1.2)" />
    <Grade color="#200818" amount={0.25} />
    <Emo e="🦀" x={520} y={700} s={180} delay={0} rot={-8} />
    <Emo e="🐚" x={900} y={760} s={150} delay={6} />
    <Emo e="⭐" x={1260} y={720} s={160} delay={12} rot={12} />
    <Keyword text={"RHYTHM LOST"} x={960} y={260} size={150} align="center" color={T.accent2} delay={20} />
  </AbsoluteFill>
);

const SL3: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="earth" dur={dur} from={1.0} to={1.08} />
    <StageSlam level="LEVEL 3" sub="1,000,000 YEARS" color={T.danger} y={300} />
  </AbsoluteFill>
);

const SWhat: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Shake amt={40} decay={30}><AbsoluteFill style={{ transform: "rotate(-8deg) scale(1.2)" }}><Plate name="earth" dur={dur} from={1.1} to={1.2} filter="saturate(1.4) hue-rotate(-20deg)" /></AbsoluteFill></Shake>
    <Flash color="#FFFFFF" dur={10} peak={0.85} />
    <Keyword text={"WAIT..."} x={960} y={250} size={130} align="center" delay={0} />
    <Keyword text={"WHAT?!"} x={960} y={420} size={240} align="center" color={T.danger} delay={10} />
  </AbsoluteFill>
);

const TiltGlobe: React.FC<{ x: number; y: number; r: number; tilt: number; col: string }> = ({ x, y, r, tilt, col }) => (
  <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <defs><radialGradient id="tg" cx="38%" cy="32%" r="75%"><stop offset="0" stopColor="#3A9AE0" /><stop offset="0.6" stopColor="#123E72" /><stop offset="1" stopColor="#030A18" /></radialGradient></defs>
    <line x1={x} y1={y - r - 120} x2={x} y2={y + r + 120} stroke={T.soft} strokeWidth={3} strokeDasharray="8 10" opacity={0.5} />
    <g transform={`rotate(${tilt} ${x} ${y})`}>
      <circle cx={x} cy={y} r={r} fill="url(#tg)" style={{ filter: `drop-shadow(0 0 40px ${col}66)` }} />
      <ellipse cx={x} cy={y} rx={r} ry={r * 0.14} fill="none" stroke={T.hot} strokeWidth={4} />
      <line x1={x} y1={y - r - 110} x2={x} y2={y + r + 110} stroke={col} strokeWidth={8} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${col})` }} />
    </g>
    <path d={`M ${x} ${y - r - 90} A ${r + 90} ${r + 90} 0 0 ${tilt > 0 ? 1 : 0} ${x + Math.sin(tilt * Math.PI / 180) * (r + 90)} ${y - Math.cos(tilt * Math.PI / 180) * (r + 90)}`} stroke={col} strokeWidth={5} fill="none" />
  </svg>
);

const SWobble: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const tilt = 23.5 + Math.sin(f / 9) * interpolate(f, [0, 60], [0, 6], clamp);
  return (
    <AbsoluteFill>
      <DarkBG tint={T.accent} grid={0.08} />
      <Stars n={120} seed="wb" />
      <TiltGlobe x={1320} y={560} r={300} tilt={tilt} col={T.accent} />
      <Keyword text={"WOBBLE"} x={110} y={280} size={160} color={T.accent} delay={0} />
      <Sequence from={55}>
        <div style={{ position: "absolute", left: 110, top: 480, fontFamily: T.head, fontSize: 170, color: T.hot, lineHeight: 1, textShadow: `0 8px 0 #000, 0 0 30px ${T.hot}` }}>23.5°</div>
        <Label text="YOUR TILT TODAY" x={118} y={670} color={T.white} delay={4} size={38} />
      </Sequence>
    </AbsoluteFill>
  );
};

const SSwing: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [0, 40, 80, 120, 150], [23.5, 2, 60, 5, 55], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const cold = tilt > 30;
  return (
    <AbsoluteFill>
      <DarkBG tint={cold ? T.danger : T.accent} grid={0.08} />
      <TiltGlobe x={1320} y={560} r={300} tilt={tilt} col={T.danger} />
      <div style={{ position: "absolute", left: 110, top: 230, fontFamily: T.head, fontSize: 200, color: T.danger, lineHeight: 1, textShadow: `0 8px 0 #000, 0 0 40px ${T.danger}` }}>{Math.round(tilt)}°</div>
      <Label text="SCIENTISTS' ESTIMATE · OVER AGES" x={118} y={450} color={T.soft} delay={4} size={30} />
      <Sequence from={90}>
        <Keyword text={"WILD SEASONS"} x={110} y={560} size={120} color={T.hot} delay={0} />
        <Emo e="❄️" x={240} y={800} s={140} delay={6} /><Emo e="🔥" x={460} y={800} s={140} delay={10} />
      </Sequence>
    </AbsoluteFill>
  );
};

const SEnd: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill style={{ background: "#020208" }}>
    <Stars n={160} seed="end" />
    <MoonDisc x={960} y={520} w={1250} delay={0} del={36} />
    <Keyword text={"1 DELETED MOON"} x={960} y={780} size={120} align="center" color={T.white} delay={6} />
  </AbsoluteFill>
);

const SFollow: React.FC<{ dur: number }> = () => (
  <AbsoluteFill>
    <DarkBG tint={T.accent} grid={0.08} />
    <Follow teaserTop="TOMORROW · AI SIMULATION" teaser={"AI gives Earth\nSaturn's rings 🪐"} />
  </AbsoluteFill>
);

const MAP: Record<string, React.FC<{ dur: number }>> = { hook: SHook, vs: SVs, l1: SL1, dark: SDark, bright: SBright, animals: SAnimals, l2: SL2, tides: STides, crabs: SCrabs, l3: SL3, what: SWhat, wobble: SWobble, swing: SSwing, end: SEnd, follow: SFollow };

const SFX: { f: number; s: string; v?: number }[] = [
  { f: s2f(0.6), s: "thud", v: 0.6 }, { f: s2f(3.65), s: "tick", v: 0.5 }, { f: s2f(17.05), s: "tick", v: 0.5 }, { f: s2f(26.85), s: "tick", v: 0.5 },
  { f: s2f(27.2), s: "riser", v: 0.45 }, { f: s2f(28.35), s: "thud", v: 0.95 }, { f: s2f(14.5), s: "pop", v: 0.5 }, { f: s2f(41.1), s: "thud", v: 0.5 }, { f: s2f(42.1), s: "pop", v: 0.5 },
];
MOON_SCENES.forEach((sc, i) => { if (i > 0 && !["what"].includes(sc.id)) SFX.push({ f: s2f(sc.a) - 3, s: "whoosh", v: 0.33 }); });

export const MoonVideo: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {MOON_SCENES.map((sc) => {
        const from = s2f(sc.a), dur = s2f(sc.b) - from; const Comp = MAP[sc.id];
        return <Sequence key={sc.id} from={from} durationInFrames={dur} name={sc.id}><WhipIn flash={T.flash}><Comp dur={dur} /></WhipIn></Sequence>;
      })}
      <Hud />
      <Captions hideAfterMs={42000} />
      <Audio src={staticFile("audio/moon_vo.wav")} volume={1} />
      <Audio src={staticFile("sfx/bgm_bed.wav")} loop volume={(f) => 0.14 * interpolate(f, [0, 20, durationInFrames - 40, durationInFrames], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      {SFX.map((x, i) => <Sequence key={i} from={Math.max(0, x.f)} durationInFrames={60}><Audio src={staticFile(`sfx/${x.s}.wav`)} volume={x.v ?? 0.45} /></Sequence>)}
    </AbsoluteFill>
  );
};
