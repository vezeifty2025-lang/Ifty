import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing, random } from "remotion";
import caps from "./data/elev_captions.json";
import { FPS, s2f, R, ease, clamp, Theme, usePop, WhipIn, Bloom, Plate, mkKeyword, mkLabel, mkDarkBG, mkGauge, mkCaptions, mkFollow } from "./common";

// THEME: industrial night shaft — amber work-lights, hazard yellow, steel blue
const T: Theme = { bg0: "#0A0806", bg1: "#2A1A08", accent: "#FFB347", accent2: "#9EC2FF", hot: "#FFD23F", danger: "#FF3B30", white: "#FFF8EE", soft: "#C9B79A",
  head: "Anton, Archivo Black, sans-serif", body: "Inter, Fira Sans, sans-serif", mono: "DejaVu Sans Mono, monospace", flash: "#FFE2B0" };
const Keyword = mkKeyword(T), Label = mkLabel(T), DarkBG = mkDarkBG(T), Gauge = mkGauge(T), Follow = mkFollow(T);
const Captions = mkCaptions(T, caps as any, { "snapped.": "snaps." });

export const ELEV_SCENES = [
  { id: "hook", a: 0, b: 5.8 }, { id: "box", a: 5.8, b: 11.1 }, { id: "snap", a: 11.1, b: 12.55 }, { id: "what", a: 12.55, b: 16.1 },
  { id: "gov", a: 16.1, b: 22.2 }, { id: "fly", a: 22.2, b: 27.85 }, { id: "wedge", a: 27.85, b: 33.5 }, { id: "ropes", a: 33.5, b: 38.7 },
  { id: "otis", a: 38.7, b: 42.8 }, { id: "outro", a: 42.8, b: 47.9 }, { id: "follow", a: 47.9, b: 51.0 },
];

const Car: React.FC<{ x: number; y: number; w: number; shake?: number; drop?: number; delay?: number }> = ({ x, y, w, shake = 0, drop = 0, delay = 0 }) => {
  const f = useCurrentFrame(); const p = usePop(delay, 14);
  const sh = shake ? (random(`c${f}`) - 0.5) * shake : 0; const h = w * 9 / 16;
  return <div style={{ position: "absolute", left: x - w / 2 + sh, top: y - h / 2 + drop + Math.sin(f / 20) * 3, width: w, height: h, opacity: Math.min(1, p * 1.4), transform: `scale(${0.85 + 0.15 * p})` }}>
    <Bloom src={R("car")} style={{ inset: 0 }} amount={0.2} />
  </div>;
};

const SHook: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="shaft" dur={dur} from={1.0} to={1.22} ox="52% 52%" />
    <Keyword text={"EVERY CABLE\nSNAPS?"} x={110} y={110} size={120} delay={14} />
    <Label text="▼ ELEVATOR SHAFT · 30 FLOORS" x={115} y={380} delay={34} size={30} />
  </AbsoluteFill>
);

const SBox: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const fl = Math.round(interpolate(f, [30, dur - 20], [0, 30], { ...clamp, easing: Easing.out(Easing.cubic) }));
  return (
    <AbsoluteFill>
      <DarkBG grid={0.08} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {Array.from({ length: 31 }).map((_, i) => <g key={i} opacity={i <= fl ? 1 : 0.15}>
          <line x1={1480} y1={140 + i * 24} x2={i % 5 === 0 ? 1560 : 1530} y2={140 + i * 24} stroke={i % 5 === 0 ? T.hot : T.accent} strokeWidth={i % 5 === 0 ? 5 : 3} />
        </g>)}
      </svg>
      <Label text="DEPTH BELOW YOU" x={1290} y={70} color={T.soft} delay={0} size={28} />
      <div style={{ position: "absolute", left: 1600, top: 120 + fl * 20, fontFamily: T.head, fontSize: 90, color: T.hot, textShadow: `0 0 30px ${T.hot}` }}>{fl}</div>
      <Car x={680} y={560} w={1750} delay={0} />
      <Label text="FLOORS" x={1720} y={160 + fl * 20} color={T.white} delay={20} size={28} />
    </AbsoluteFill>
  );
};

const SSnap: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [8, dur], [0, 160], { ...clamp, easing: Easing.in(Easing.quad) });
  const red = interpolate(f, [0, 3, 14], [0.7, 0.5, 0.1], clamp);
  return (
    <AbsoluteFill>
      <DarkBG tint={T.danger} grid={0.1} />
      <Car x={960} y={470} w={1300} shake={22} drop={drop} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${880 + i * 32} ${70 + drop * 0.3} q ${(i - 2.5) * 40} -40 ${(i - 2.5) * 90} -110`} stroke={T.hot} strokeWidth={5} fill="none" style={{ filter: `drop-shadow(0 0 10px ${T.hot})` }} />)}
      </svg>
      <AbsoluteFill style={{ background: T.danger, opacity: red, mixBlendMode: "screen" }} />
      <Keyword text="SNAP!" x={960} y={360} size={300} align="center" color={T.white} delay={0} rot={-8} />
    </AbsoluteFill>
  );
};

const SWhat: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Plate name="shaft" dur={dur} from={1.35} to={1.5} ox="52% 52%" dim={0.35} shake={f < 10 ? 18 : 0} />
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: interpolate(f, [0, 12], [0.7, 0.1], clamp) }}>
        {Array.from({ length: 28 }).map((_, i) => { const a = i / 28 * Math.PI * 2; return <line key={i} x1={960 + Math.cos(a) * 480} y1={540 + Math.sin(a) * 330} x2={960 + Math.cos(a) * 1400} y2={540 + Math.sin(a) * 1000} stroke="#fff" strokeWidth={4} />; })}
      </svg>
      <Keyword text="WAIT..." x={130} y={120} size={130} delay={0} />
      <Keyword text="WHAT?!" x={1060} y={110} size={150} color={T.hot} delay={16} rot={-6} />
      {f > 34 ? <Keyword text={"THE FALL\nSAVES YOU"} x={960} y={520} size={130} color={T.accent} delay={34} align="center" /> : null}
    </AbsoluteFill>
  );
};

const SGov: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const spin = f * 6;
  return (
    <AbsoluteFill>
      <Plate name="governor" dur={dur} from={1.12} to={1.0} ox="45% 45%" />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <circle cx={880} cy={470} r={330} fill="none" stroke={T.hot} strokeWidth={4} strokeDasharray="22 18" transform={`rotate(${spin} 880 470)`} opacity={interpolate(f, [10, 25], [0, 0.7], clamp)} style={{ filter: `drop-shadow(0 0 10px ${T.hot})` }} />
        <path d="M 1230 470 L 1400 330 L 1720 330" stroke={T.white} strokeWidth={3} fill="none" opacity={interpolate(f, [20, 30], [0, 1], clamp)} />
      </svg>
      <Keyword text="GOVERNOR" x={1420} y={230} size={92} color={T.hot} delay={22} />
      <Label text={"SPEED SENSOR\nTOP OF THE SHAFT\nTIED TO THE CAR\nBY ITS OWN ROPE"} x={1420} y={350} color={T.white} delay={60} size={28} />
    </AbsoluteFill>
  );
};

const SFly: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const speed = interpolate(f, [0, 70], [2, 9.5], { ...clamp, easing: Easing.in(Easing.quad) });
  const out = interpolate(f, [70, 100], [0, 1], { ...clamp, easing: ease });
  const locked = f > 112;
  const rot = locked ? 0 : (f * f * 0.12) % 360;
  const cx = 600, cy = 520;
  return (
    <AbsoluteFill>
      <DarkBG />
      <Label text="▸ X-RAY: INSIDE THE GOVERNOR" x={110} y={80} delay={0} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <defs><filter id="gl"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
        {/* ratchet ring (fixed) */}
        <circle cx={cx} cy={cy} r={300} fill="none" stroke={T.soft} strokeWidth={4} opacity={0.6} />
        {Array.from({ length: 24 }).map((_, i) => { const a = i / 24 * Math.PI * 2; return <path key={i} d={`M ${cx + Math.cos(a) * 300} ${cy + Math.sin(a) * 300} L ${cx + Math.cos(a + 0.1) * 270} ${cy + Math.sin(a + 0.1) * 270} L ${cx + Math.cos(a + 0.26) * 300} ${cy + Math.sin(a + 0.26) * 300}`} fill={T.soft} opacity={0.5} />; })}
        <g transform={`rotate(${rot} ${cx} ${cy})`} filter="url(#gl)">
          <circle cx={cx} cy={cy} r={240} fill="rgba(255,179,71,0.06)" stroke={T.accent} strokeWidth={6} />
          {[0, 1, 2, 3].map((k) => <line key={k} x1={cx} y1={cy} x2={cx + Math.cos(k * Math.PI / 2) * 240} y2={cy + Math.sin(k * Math.PI / 2) * 240} stroke={T.accent} strokeWidth={4} opacity={0.6} />)}
          {[-1, 1].map((s) => <g key={s}>
            <rect x={cx + s * (70 + out * 120) - 50} y={cy - 28} width={100} height={56} rx={10} fill={locked ? T.danger : T.hot} />
            <line x1={cx} y1={cy} x2={cx + s * (70 + out * 120)} y2={cy} stroke={T.white} strokeWidth={5} />
          </g>)}
          <circle cx={cx} cy={cy} r={26} fill={T.white} />
        </g>
        {out > 0.2 && [-1, 1].map((s) => <path key={s} d={`M ${cx + s * 150} ${cy - 70} l ${s * 40} -30 M ${cx + s * 150} ${cy + 70} l ${s * 40} 30`} stroke={T.hot} strokeWidth={6} opacity={out} />)}
      </svg>
      <Gauge x={1430} y={480} value={speed} max={10} label="CAR SPEED" unit="M/S" redline={6} color={T.accent} />
      {f > 66 ? <Keyword text={"WEIGHTS\nFLY OUT"} x={1180} y={740} size={74} color={T.hot} delay={66} /> : null}
      {locked ? <Keyword text="🔒 LOCKED" x={400} y={128} size={76} color={T.danger} delay={112} /> : null}
    </AbsoluteFill>
  );
};

const SWedge: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const stopF = 80;
  const y = f < stopF ? interpolate(f, [0, stopF], [-200, 120], { easing: Easing.in(Easing.quad) }) : 120 + Math.sin((f - stopF) * 0.9) * 10 * Math.exp(-(f - stopF) / 8);
  const wedge = interpolate(f, [55, stopF], [0, 1], { ...clamp, easing: ease });
  const railL = 640, railR = 1280;
  return (
    <AbsoluteFill>
      <DarkBG tint={T.accent2} />
      <Label text="▸ X-RAY: SAFETY GEAR" x={110} y={80} delay={0} color={T.accent2} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <defs><filter id="gw"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
        {[railL, railR].map((x) => <g key={x}><rect x={x - 14} y={0} width={28} height={1080} fill="#56616E" /><rect x={x - 6} y={0} width={12} height={1080} fill="#9AA6B4" /></g>)}
        {Array.from({ length: 14 }).map((_, i) => { const yy = ((i * 90 - (f < stopF ? f * 14 : stopF * 14)) % 1260 + 1260) % 1260 - 90; return f < stopF ? <line key={i} x1={railL + 40} y1={yy} x2={railL + 40} y2={yy + 60} stroke={T.accent2} strokeWidth={3} opacity={0.5} /> : null; })}
        <g transform={`translate(0 ${y})`}>
          <rect x={railL + 30} y={160} width={railR - railL - 60} height={430} rx={16} fill="rgba(158,194,255,0.07)" stroke={T.accent2} strokeWidth={5} filter="url(#gw)" />
          <line x1={960} y1={160} x2={960} y2={-400} stroke={T.soft} strokeWidth={4} strokeDasharray="12 10" />
          {[-1, 1].map((s) => { const x = s < 0 ? railL : railR; return <g key={s}>
            <rect x={x - 70 * (s < 0 ? 0 : 1) - (s < 0 ? 0 : 0)} y={560} width={70} height={90} fill="#3A3F48" stroke={T.soft} strokeWidth={3} transform={s < 0 ? "" : ""} />
            <polygon points={`${x + s * 16},${680 - wedge * 90} ${x + s * 70},${680 - wedge * 90} ${x + s * 16},${530 - wedge * 90}`} fill={T.hot} filter="url(#gw)" />
          </g>; })}
        </g>
        {f >= stopF - 4 && f < stopF + 25 && Array.from({ length: 20 }).map((_, i) => { const s = i % 2 ? 1 : -1; const x0 = s < 0 ? railL : railR; const t = (f - stopF + 4) / 25; const a = random(`sp${i}`) * Math.PI - Math.PI; return <circle key={i} cx={x0 + Math.cos(a) * 200 * t * (0.5 + random(`r${i}`))} cy={y + 520 + Math.sin(a) * 180 * t + 200 * t * t} r={5} fill={T.hot} opacity={1 - t} />; })}
      </svg>
      <Label text="GUIDE RAIL" x={railL - 280} y={330} color={T.accent2} delay={10} size={28} />
      <Label text="STEEL WEDGE ↑" x={railR + 70} y={560} color={T.hot} delay={55} size={30} />
      {f > stopF ? <Keyword text="BITE." x={1500} y={170} size={150} color={T.hot} delay={stopF} rot={-5} /> : null}
      {f > stopF + 30 ? <Keyword text="CAR STOPS" x={1450} y={360} size={80} color={T.white} delay={stopF + 30} /> : null}
    </AbsoluteFill>
  );
};

const SRopes: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const lit = Math.floor(interpolate(f, [30, 90], [0, 6], clamp));
  return (
    <AbsoluteFill>
      <Plate name="shaft" dur={dur} from={1.15} to={1.3} ox="50% 30%" dim={0.55} />
      <Car x={700} y={600} w={1100} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {Array.from({ length: 6 }).map((_, i) => <line key={i} x1={1300 + i * 60} y1={200} x2={1300 + i * 60} y2={720} stroke={i < lit ? T.hot : "#555"} strokeWidth={14} strokeLinecap="round" style={{ filter: i < lit ? `drop-shadow(0 0 14px ${T.hot})` : "none" }} />)}
      </svg>
      <Label text="STEEL HOIST ROPES" x={1290} y={130} color={T.white} delay={0} size={30} />
      <Keyword text={"FAR MORE\nTHAN NEEDED"} x={1450} y={760} size={70} color={T.hot} delay={70} align="center" />
    </AbsoluteFill>
  );
};

const SOtis: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cut = f > 40;
  const dy = cut ? interpolate(f, [40, 50], [0, 26], { ...clamp, easing: Easing.in(Easing.quad) }) : 0;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 40%, #6B5536, #241A0E 75%)" }}>
      <AbsoluteFill style={{ filter: "sepia(0.6)", opacity: 0.25, background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.15) 0 2px, transparent 2px 5px)" }} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <rect x={720} y={80} width={24} height={780} fill="#2A1E10" /><rect x={1176} y={80} width={24} height={780} fill="#2A1E10" />
        {Array.from({ length: 26 }).map((_, i) => <g key={i}><rect x={744} y={110 + i * 28} width={12} height={8} fill="#3D2C16" /><rect x={1164} y={110 + i * 28} width={12} height={8} fill="#3D2C16" /></g>)}
        <rect x={700} y={60} width={520} height={30} fill="#2A1E10" />
        {!cut ? <line x1={960} y1={90} x2={960} y2={420} stroke="#1A120A" strokeWidth={8} /> : <><line x1={960} y1={90} x2={960} y2={200} stroke="#1A120A" strokeWidth={8} /><line x1={960} y1={250 + dy} x2={960} y2={420 + dy} stroke="#1A120A" strokeWidth={8} /></>}
        <g transform={`translate(0 ${dy})`}>
          <rect x={760} y={420} width={400} height={24} fill="#3D2C16" />
          <circle cx={960} cy={340} r={26} fill="#1A120A" /><rect x={940} y={366} width={40} height={54} fill="#1A120A" />
          <rect x={920} y={300} width={80} height={14} fill="#1A120A" /><rect x={935} y={262} width={50} height={40} fill="#1A120A" />
        </g>
        {Array.from({ length: 22 }).map((_, i) => <g key={i} fill="#1A120A"><circle cx={80 + i * 85} cy={930 - (i % 3) * 12} r={30} /><rect x={55 + i * 85} y={955 - (i % 3) * 12} width={50} height={200} rx={20} /></g>)}
      </svg>
      {f > 30 && f < 48 ? <div style={{ position: "absolute", left: 1000, top: 190, fontSize: 90 }}>✂️</div> : null}
      <Keyword text="1854" x={120} y={110} size={170} color={T.hot} delay={0} />
      <Label text="NEW YORK · CRYSTAL PALACE" x={125} y={300} color="#FFE2B0" delay={10} size={30} />
      {cut ? <Keyword text={"ROPE CUT.\nIT HELD."} x={1300} y={300} size={96} color="#FFE2B0" delay={48} /> : null}
    </AbsoluteFill>
  );
};

const SOutro: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="shaft" dur={dur} from={1.0} to={1.35} ox="52% 52%" dim={0.2} />
    <Keyword text={"THE SAFEST MOMENT…"} x={960} y={140} size={104} align="center" delay={4} />
    <Keyword text={"IS WHEN IT\nSTARTS TO FALL"} x={960} y={560} size={120} align="center" color={T.hot} delay={70} />
  </AbsoluteFill>
);

const SFollow: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="shaft" dur={dur} from={1.35} to={1.45} ox="52% 52%" dim={0.62} filter="blur(4px)" />
    <Follow teaserTop="NEXT · LATER TODAY" teaser={"LIGHTNING vs YOUR PLANE ⚡"} />
  </AbsoluteFill>
);

const MAP: Record<string, React.FC<{ dur: number }>> = { hook: SHook, box: SBox, snap: SSnap, what: SWhat, gov: SGov, fly: SFly, wedge: SWedge, ropes: SRopes, otis: SOtis, outro: SOutro, follow: SFollow };

const SFX: { f: number; s: string; v?: number }[] = [];
ELEV_SCENES.forEach((sc, i) => { if (i > 0 && sc.id !== "snap") SFX.push({ f: s2f(sc.a) - 3, s: "whoosh" }); });
SFX.push({ f: 14, s: "pop" }, { f: s2f(11.1), s: "thud", v: 0.7 }, { f: s2f(11.1) + 2, s: "riser" }, { f: s2f(12.55), s: "thud" }, { f: s2f(12.55) + 16, s: "pop" },
  { f: s2f(16.1) + 22, s: "pop" }, { f: s2f(22.2) + 70, s: "tick" }, { f: s2f(22.2) + 112, s: "thud" }, { f: s2f(27.85) + 80, s: "thud", v: 0.7 },
  { f: s2f(33.5) + 70, s: "pop" }, { f: s2f(38.7) + 40, s: "tick" }, { f: s2f(42.8) + 70, s: "pop" }, { f: s2f(47.9) + 44, s: "tick" });

export const ElevatorVideo: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {ELEV_SCENES.map((sc) => {
        const from = s2f(sc.a); const dur = Math.min(s2f(sc.b), durationInFrames) - from;
        const Comp = MAP[sc.id];
        return <Sequence key={sc.id} from={from} durationInFrames={dur} name={sc.id}><WhipIn flash={T.flash}><Comp dur={dur} /></WhipIn></Sequence>;
      })}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.4) 100%)", pointerEvents: "none" }} />
      <Captions hideAfterMs={47900} />
      <Audio src={staticFile("audio/elev_vo.wav")} volume={1} />
      <Audio src={staticFile("sfx/bgm_bed.wav")} loop volume={(f) => 0.14 * interpolate(f, [0, 20, durationInFrames - 40, durationInFrames], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      {SFX.map((x, i) => <Sequence key={i} from={Math.max(0, x.f)} durationInFrames={60}><Audio src={staticFile(`sfx/${x.s}.wav`)} volume={x.v ?? 0.45} /></Sequence>)}
    </AbsoluteFill>
  );
};
