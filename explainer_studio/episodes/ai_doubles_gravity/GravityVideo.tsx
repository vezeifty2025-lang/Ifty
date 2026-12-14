import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing, random, Img } from "remotion";
import caps from "./data/gravity_captions.json";
import { s2f, ease, clamp, Theme, usePop, WhipIn, Plate, R, mkKeyword, mkLabel, mkDarkBG, mkGauge, mkCaptions, mkFollow } from "./common";
import { mkHud, mkStageSlam, Shake, Flash, Grade } from "./whatif_hud";

// THEME (2026-12-14 B): heavy-metal crimson + hazard amber on graphite, desert-noon runway, Anton headlines
const T: Theme = { bg0: "#0B0606", bg1: "#2A0E10", accent: "#FF3D3D", accent2: "#FFB020", hot: "#FFD23F", danger: "#FF2A55", white: "#FFF6F0", soft: "#C9B8B2",
  head: "Anton, Impact, sans-serif", body: "Inter, sans-serif", mono: "DejaVu Sans Mono, monospace", flash: "#FFE2D6" };
const Keyword = mkKeyword(T), Label = mkLabel(T), DarkBG = mkDarkBG(T), Gauge = mkGauge(T), Follow = mkFollow(T), StageSlam = mkStageSlam(T);
const Captions = mkCaptions(T, caps as any, {});

export const GRAV_SCENES = [
  { id: "hook", a: 0, b: 2.35 }, { id: "cut", a: 2.35, b: 4.15 }, { id: "l1", a: 4.15, b: 5.75 }, { id: "scale", a: 5.75, b: 9.35 },
  { id: "back", a: 9.35, b: 13.05 }, { id: "l2", a: 13.05, b: 14.55 }, { id: "jump", a: 14.55, b: 17.25 }, { id: "thirty", a: 17.25, b: 18.55 },
  { id: "l3", a: 18.55, b: 20.35 }, { id: "heavy", a: 20.35, b: 22.45 }, { id: "speed", a: 22.45, b: 26.05 }, { id: "what", a: 26.05, b: 26.8 },
  { id: "square", a: 26.8, b: 29.95 }, { id: "runway4", a: 29.95, b: 32.45 }, { id: "ends", a: 32.45, b: 34.75 }, { id: "end", a: 34.75, b: 38.6 },
  { id: "follow", a: 38.6, b: 41.8 },
];
export const GRAV_FRAMES = s2f(41.8);

const Hud = mkHud(T, [
  { at: 0, level: 0, clock: "g × 2", label: "TARGET · GRAVITY" },
  { at: 4.15, level: 1, clock: "19.6 m/s²", label: "YOUR BODY" },
  { at: 13.05, level: 2, clock: "19.6 m/s²", label: "YOUR JUMP" },
  { at: 18.55, level: 3, clock: "19.6 m/s²", label: "THE AIRPORT" },
], 38.6);

const Emo: React.FC<{ e: string; x: number; y: number; s: number; delay?: number; rot?: number }> = ({ e, x, y, s, delay = 0, rot = 0 }) => {
  const p = usePop(delay, 10);
  return <div style={{ position: "absolute", left: x, top: y, fontSize: s, transform: `translate(-50%,-50%) scale(${p}) rotate(${rot}deg)`, fontFamily: "Noto Color Emoji" }}>{e}</div>;
};

const Big: React.FC<{ v: string; x: number; y: number; size: number; color: string }> = ({ v, x, y, size, color }) => (
  <div style={{ position: "absolute", left: x, top: y, fontFamily: T.head, fontSize: size, color, lineHeight: 1, textShadow: `0 8px 0 #000, 0 0 40px ${color}` }}>{v}</div>
);

// ---------- scenes ----------
const SHook: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const g = interpolate(f, [8, 40], [1, 2], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <Shake amt={f > 36 && f < 60 ? 18 : 0} decay={24}><Plate name="earth" dur={dur} from={1.15} to={1.05} filter="saturate(1.2) hue-rotate(-10deg)" /></Shake>
      <Grade color="#3A0006" amount={0.25} />
      <Gauge x={1450} y={560} value={g * 100} max={300} label="GRAVITY" unit="% OF NORMAL" color={T.accent2} redline={150} r={210} />
      <Keyword text={"2× GRAVITY"} x={110} y={380} size={190} color={T.accent} delay={0} />
    </AbsoluteFill>
  );
};

const JumpRig: React.FC<{ peak: number; color: string; label: string; start?: number }> = ({ peak, color, label, start = 0 }) => {
  const f = useCurrentFrame();
  const t = ((f - start) % 30) / 30; const hgt = f < start ? 0 : Math.sin(t * Math.PI) * peak;
  const px = (cm: number) => 860 - cm * 8.5;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <line x1={520} y1={860} x2={1400} y2={860} stroke={T.soft} strokeWidth={4} />
      <line x1={600} y1={860} x2={600} y2={px(80)} stroke={T.soft} strokeWidth={4} />
      {[0, 10, 20, 30, 40, 50, 60, 70, 80].map((c) => <g key={c}><line x1={590} y1={px(c)} x2={620} y2={px(c)} stroke={T.soft} strokeWidth={3} />
        <text x={575} y={px(c) + 10} fill={T.soft} fontFamily={T.mono} fontSize={28} textAnchor="end">{c}</text></g>)}
      <line x1={600} y1={px(peak)} x2={1400} y2={px(peak)} stroke={color} strokeWidth={4} strokeDasharray="14 10" style={{ filter: `drop-shadow(0 0 8px ${color})` }} />
      <text x={1410} y={px(peak) + 12} fill={color} fontFamily={T.mono} fontWeight={700} fontSize={40}>{label}</text>
      <circle cx={980} cy={px(hgt) - 46} r={46} fill={color} style={{ filter: `drop-shadow(0 0 20px ${color})` }} />
      <text x={600} y={px(80) - 24} fill={T.soft} fontFamily={T.mono} fontSize={26} textAnchor="middle">cm</text>
    </svg>
  );
};

const SCut: React.FC<{ dur: number }> = () => (
  <AbsoluteFill>
    <DarkBG tint={T.accent} grid={0.1} />
    <JumpRig peak={30} color={T.danger} label="½" />
    <Keyword text={"JUMP"} x={110} y={260} size={170} color={T.white} delay={0} />
    <Keyword text={"÷ 2"} x={120} y={450} size={170} color={T.danger} delay={14} />
  </AbsoluteFill>
);

const SL1: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="wf/scale" dur={dur} from={1.0} to={1.08} />
    <StageSlam level="LEVEL 1" sub="YOUR BODY" color={T.accent2} y={240} />
  </AbsoluteFill>
);

const SScale: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const kg = Math.round(interpolate(f, [30, 70], [70, 140], { ...clamp, easing: ease }));
  const hot = kg > 100;
  return (
    <AbsoluteFill>
      <Shake amt={f > 66 && f < 90 ? 14 : 0} decay={24}><Plate name="wf/scale" dur={dur} from={1.08} to={1.16} ox="62% 50%" /></Shake>
      <div style={{ position: "absolute", left: 110, top: 250, width: 640, padding: "30px 40px", borderRadius: 26, background: "#0B1A12", border: `6px solid ${hot ? T.danger : "#2FE08A"}`,
        boxShadow: `0 0 40px ${hot ? T.danger : "#2FE08A"}88`, fontFamily: T.mono, fontWeight: 700, fontSize: 190, color: hot ? T.danger : "#5CFFA8", textAlign: "right", lineHeight: 1 }}>
        {kg}<span style={{ fontSize: 70 }}> kg</span>
      </div>
      <Label text={hot ? "SCALE READING · 2× GRAVITY" : "SCALE READING · TODAY"} x={120} y={520} color={hot ? T.danger : T.soft} delay={0} size={34} />
    </AbsoluteFill>
  );
};

const SBack: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sink = interpolate(f, [0, 30], [0, 26], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <DarkBG tint={T.accent2} grid={0.08} />
      <Emo e="🧍" x={760} y={620 + sink} s={300} delay={0} />
      <Emo e="🧍" x={760} y={330 + sink} s={240} delay={10} rot={8} />
      <Label text="+70 kg · EVERY STEP" x={1000} y={420} color={T.accent2} delay={22} size={50} />
      <Keyword text={"A SECOND YOU\nON YOUR BACK"} x={1000} y={520} size={100} color={T.white} delay={30} />
    </AbsoluteFill>
  );
};

const SL2: React.FC<{ dur: number }> = () => (
  <AbsoluteFill>
    <DarkBG tint={T.accent2} grid={0.12} />
    <StageSlam level="LEVEL 2" sub="YOUR JUMP" color={T.accent2} y={300} />
  </AbsoluteFill>
);

const SJump: React.FC<{ dur: number }> = () => (
  <AbsoluteFill>
    <DarkBG tint={T.accent2} grid={0.1} />
    <JumpRig peak={60} color="#5CFFA8" label="60 cm · 1g" />
    <Keyword text={"NORMAL"} x={110} y={240} size={120} color="#5CFFA8" delay={0} />
  </AbsoluteFill>
);

const SThirty: React.FC<{ dur: number }> = () => (
  <AbsoluteFill>
    <DarkBG tint={T.danger} grid={0.1} />
    <JumpRig peak={30} color={T.danger} label="30 cm · 2g" />
    <Keyword text={"BARELY 30"} x={110} y={240} size={120} color={T.danger} delay={0} />
  </AbsoluteFill>
);

const Jet: React.FC<{ x: number; y: number; w: number; flip?: boolean }> = ({ x, y, w, flip }) => (
  <Img src={R("wf/jet")} style={{ position: "absolute", left: x - w / 2, top: y - w * 9 / 32, width: w, transform: flip ? "scaleX(-1)" : "none", filter: "drop-shadow(0 30px 20px rgba(0,0,0,0.45))" }} />
);

const SL3: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="wf/runway" dur={dur} from={1.0} to={1.08} />
    <StageSlam level="LEVEL 3" sub="THE AIRPORT ✈️" color={T.danger} y={220} />
  </AbsoluteFill>
);

const SHeavy: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sq = interpolate(f, [8, 22], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill>
      <Plate name="wf/runway" dur={dur} from={1.05} to={1.1} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${sq * 18}px) scaleY(${1 - sq * 0.04})`, transformOrigin: "50% 90%" }}>
        <Jet x={980} y={660} w={1250} />
      </div>
      <Keyword text={"WEIGHT ×2"} x={110} y={140} size={150} color={T.accent} delay={6} />
    </AbsoluteFill>
  );
};

const SSpeed: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [10, 60], [100, 141], { ...clamp, easing: ease });
  const run = interpolate(f, [0, dur], [0, 1]);
  return (
    <AbsoluteFill>
      <Plate name="wf/runway" dur={dur} from={1.1} to={1.3} ox="50% 60%" />
      <Jet x={760 - run * 80} y={700} w={1000 + run * 140} />
      <Gauge x={1500} y={520} value={v} max={160} label="TAKEOFF SPEED" unit="% NEEDED" color={T.accent2} redline={100} r={200} />
      <Keyword text={"+41%"} x={110} y={150} size={190} color={T.hot} delay={30} />
      <Label text="LIFT ∝ SPEED² → SPEED ∝ √WEIGHT" x={120} y={360} color={T.white} delay={44} size={34} />
    </AbsoluteFill>
  );
};

const SWhat: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Shake amt={44} decay={20}><AbsoluteFill style={{ transform: "rotate(6deg) scale(1.25)" }}><Plate name="wf/runway" dur={dur} from={1.1} to={1.2} filter="saturate(1.6) sepia(0.4) hue-rotate(-20deg)" /></AbsoluteFill></Shake>
    <Flash color="#FFFFFF" dur={10} peak={0.85} />
    <Keyword text={"WAIT..."} x={960} y={250} size={130} align="center" delay={0} />
    <Keyword text={"WHAT?!"} x={960} y={420} size={240} align="center" color={T.danger} delay={6} />
  </AbsoluteFill>
);

const SSquare: React.FC<{ dur: number }> = () => (
  <AbsoluteFill>
    <DarkBG tint={T.accent2} grid={0.1} />
    <Label text="TAKEOFF DISTANCE GROWS WITH" x={960} y={220} color={T.soft} delay={0} size={40} align="center" />
    <Keyword text={"WEIGHT²"} x={960} y={300} size={230} align="center" color={T.accent2} delay={6} />
    <Sequence from={45}><Keyword text={"2² = 4"} x={960} y={600} size={170} align="center" color={T.danger} delay={0} /></Sequence>
  </AbsoluteFill>
);

const SRunway4: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 16], [0, 1], { ...clamp, easing: ease });
  const b = interpolate(f, [14, 54], [0, 1], { ...clamp, easing: ease });
  const unit = 380;
  return (
    <AbsoluteFill>
      <DarkBG tint={T.accent} grid={0.08} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={120} y={360} width={unit * a} height={90} rx={10} fill="#5CFFA8" />
        <text x={130} y={340} fill="#5CFFA8" fontFamily={T.mono} fontWeight={700} fontSize={40}>NORMAL GRAVITY · 1×</text>
        <rect x={120} y={600} width={unit * 4 * b} height={90} rx={10} fill={T.danger} style={{ filter: `drop-shadow(0 0 20px ${T.danger})` }} />
        {[1, 2, 3].map((i) => <line key={i} x1={120 + unit * i} y1={600} x2={120 + unit * i} y2={690} stroke="#000" strokeWidth={4} opacity={b * 0.6} />)}
        <text x={130} y={580} fill={T.danger} fontFamily={T.mono} fontWeight={700} fontSize={40}>2× GRAVITY · ≈4× RUNWAY (ESTIMATE)</text>
        {[0, 1, 2, 3].map((i) => <text key={i} x={120 + unit * i + unit / 2} y={660} fill="#fff" fontFamily={T.mono} fontWeight={700} fontSize={36} textAnchor="middle" opacity={b > (i + 0.5) / 4 ? 1 : 0}>✈️</text>)}
      </svg>
      <Keyword text={"4× RUNWAY"} x={960} y={720} size={105} align="center" color={T.hot} delay={40} />
    </AbsoluteFill>
  );
};

const SEnds: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Plate name="wf/runway" dur={dur} from={1.3} to={1.7} ox="50% 55%" />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={0} y={520} width={1920} height={30} fill={T.danger} opacity={interpolate(f, [10, 20], [0, 0.9], clamp)} />
        <text x={960} y={505} fill={T.danger} fontFamily={T.mono} fontWeight={700} fontSize={50} textAnchor="middle" opacity={interpolate(f, [12, 22], [0, 1], clamp)}>RUNWAY ENDS</text>
      </svg>
      <Emo e="⛔" x={960} y={760} s={200} delay={20} />
      <Keyword text={"NOT LONG ENOUGH"} x={960} y={130} size={120} align="center" color={T.white} delay={6} />
    </AbsoluteFill>
  );
};

const SEnd: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="wf/runway" dur={dur} from={1.0} to={1.06} filter="brightness(0.55) saturate(0.7)" />
    <Jet x={960} y={720} w={900} />
    <Keyword text={"2× GRAVITY"} x={960} y={170} size={110} align="center" color={T.accent} delay={0} />
    <Sequence from={24}><Keyword text={"½ JUMP"} x={960} y={300} size={110} align="center" color={T.accent2} delay={0} /></Sequence>
    <Sequence from={64}><Keyword text={"GROUNDED"} x={960} y={430} size={150} align="center" color={T.danger} delay={0} rot={-4} /></Sequence>
  </AbsoluteFill>
);

const SFollow: React.FC<{ dur: number }> = () => (
  <AbsoluteFill>
    <DarkBG tint={T.accent} grid={0.08} />
    <Follow teaserTop="TOMORROW · AI SIMULATION" teaser={"AI swaps the Moon\nfor Jupiter 🪐"} />
  </AbsoluteFill>
);

const MAP: Record<string, React.FC<{ dur: number }>> = { hook: SHook, cut: SCut, l1: SL1, scale: SScale, back: SBack, l2: SL2, jump: SJump, thirty: SThirty,
  l3: SL3, heavy: SHeavy, speed: SSpeed, what: SWhat, square: SSquare, runway4: SRunway4, ends: SEnds, end: SEnd, follow: SFollow };

const SFX: { f: number; s: string; v?: number }[] = [
  { f: s2f(1.2), s: "thud", v: 0.7 }, { f: s2f(4.2), s: "tick", v: 0.5 }, { f: s2f(13.1), s: "tick", v: 0.5 }, { f: s2f(18.6), s: "tick", v: 0.5 },
  { f: s2f(7.9), s: "thud", v: 0.6 }, { f: s2f(25.0), s: "riser", v: 0.45 }, { f: s2f(26.05), s: "thud", v: 0.95 }, { f: s2f(37.0), s: "thud", v: 0.6 }, { f: s2f(38.7), s: "pop", v: 0.5 },
];
GRAV_SCENES.forEach((sc, i) => { if (i > 0 && sc.id !== "what") SFX.push({ f: s2f(sc.a) - 3, s: "whoosh", v: 0.33 }); });

export const GravityVideo: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {GRAV_SCENES.map((sc) => {
        const from = s2f(sc.a), dur = s2f(sc.b) - from; const Comp = MAP[sc.id];
        return <Sequence key={sc.id} from={from} durationInFrames={dur} name={sc.id}><WhipIn flash={T.flash}><Comp dur={dur} /></WhipIn></Sequence>;
      })}
      <Hud />
      <Captions hideAfterMs={38500} />
      <Audio src={staticFile("audio/gravity_vo.wav")} volume={1} />
      <Audio src={staticFile("sfx/bgm_bed.wav")} loop volume={(f) => 0.14 * interpolate(f, [0, 20, durationInFrames - 40, durationInFrames], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      {SFX.map((x, i) => <Sequence key={i} from={Math.max(0, x.f)} durationInFrames={60}><Audio src={staticFile(`sfx/${x.s}.wav`)} volume={x.v ?? 0.45} /></Sequence>)}
    </AbsoluteFill>
  );
};
