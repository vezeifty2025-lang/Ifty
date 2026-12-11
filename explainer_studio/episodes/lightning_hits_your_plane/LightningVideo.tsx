import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing, random } from "remotion";
import caps from "./data/light_captions.json";
import { FPS, s2f, R, ease, clamp, Theme, usePop, WhipIn, Bloom, Plate, mkKeyword, mkLabel, mkDarkBG, mkCaptions, mkFollow } from "./common";

// THEME: night thunderstorm — violet sky, electric white-cyan, bolt yellow
const T: Theme = { bg0: "#07061A", bg1: "#1E1550", accent: "#B48CFF", accent2: "#7FE7FF", hot: "#FFF27A", danger: "#FF4D6D", white: "#F5F3FF", soft: "#A9A3D9",
  head: "Archivo Black, Anton, sans-serif", body: "Poppins, Inter, sans-serif", mono: "DejaVu Sans Mono, monospace", flash: "#E6E0FF" };
const Keyword = mkKeyword(T), Label = mkLabel(T), DarkBG = mkDarkBG(T), Follow = mkFollow(T);
const Captions = mkCaptions(T, caps as any, {});

export const LIGHT_SCENES = [
  { id: "hook", a: 0, b: 6.85 }, { id: "hot", a: 6.85, b: 10.95 }, { id: "year", a: 10.95, b: 15.1 }, { id: "what", a: 15.1, b: 17.1 },
  { id: "skin", a: 17.1, b: 23.0 }, { id: "path", a: 23.0, b: 29.45 }, { id: "cage", a: 29.45, b: 33.6 }, { id: "mesh", a: 33.6, b: 39.9 },
  { id: "pax", a: 39.9, b: 43.1 }, { id: "outro", a: 43.1, b: 49.0 }, { id: "follow", a: 49.0, b: 52.0 },
];

// jet.png key points in its own 1920x1080 frame
const NOSE = [1769, 677], TAIL = [520, 385], FIN = [345, 70], WTIP = [140, 632];

// jagged bolt path between two points
const boltPath = (x0: number, y0: number, x1: number, y1: number, seed: string, segs = 12, jag = 60) => {
  let d = `M ${x0} ${y0}`;
  for (let i = 1; i < segs; i++) {
    const t = i / segs; const x = x0 + (x1 - x0) * t + (random(`${seed}x${i}`) - 0.5) * jag; const y = y0 + (y1 - y0) * t + (random(`${seed}y${i}`) - 0.5) * jag * 0.4;
    d += ` L ${x} ${y}`;
  }
  return d + ` L ${x1} ${y1}`;
};
const Bolt: React.FC<{ d: string; o: number; w?: number }> = ({ d, o, w = 10 }) => (
  <g opacity={o}>
    <path d={d} stroke={T.accent} strokeWidth={w * 4} fill="none" opacity={0.35} style={{ filter: "blur(10px)" }} strokeLinejoin="round" />
    <path d={d} stroke="#FFFFFF" strokeWidth={w} fill="none" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 14px ${T.hot})` }} />
  </g>
);

const Sky: React.FC<{ dur: number; flashAt?: number[]; from?: number; to?: number; dim?: number }> = ({ dur, flashAt = [], from = 1.0, to = 1.08, dim = 0 }) => {
  const f = useCurrentFrame();
  const fl = flashAt.reduce((m, t) => Math.max(m, interpolate(f, [t, t + 2, t + 10], [0, 0.85, 0], clamp)), 0);
  return (
    <AbsoluteFill>
      <Plate name="storm" dur={dur} from={from} to={to} ox="50% 60%" dim={dim} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(60,40,140,0.55) 0%, rgba(20,10,60,0.1) 45%, rgba(0,0,0,0) 70%)", mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: T.flash, opacity: fl * 0.6, mixBlendMode: "screen" }} />
    </AbsoluteFill>
  );
};

const Jet: React.FC<{ L: number; Tp: number; W: number; drift?: number; shake?: number; filter?: string; delay?: number }> = ({ L, Tp, W, drift = 0, shake = 0, filter = "", delay = 0 }) => {
  const f = useCurrentFrame(); const p = usePop(delay, 14);
  const sh = shake ? (random(`j${f}`) - 0.5) * shake : 0;
  return <div style={{ position: "absolute", left: L + f * drift + sh, top: Tp + Math.sin(f / 22) * 6, width: W, height: W * 9 / 16, opacity: Math.min(1, p * 1.5) }}>
    <Bloom src={R("jet")} style={{ inset: 0 }} amount={0.18} filter={filter} />
  </div>;
};
const jp = (pt: number[], L: number, Tp: number, W: number, dx = 0) => [L + dx + pt[0] * W / 1920, Tp + pt[1] * W / 1920];

const SHook: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky dur={dur} flashAt={[150]} to={1.12} />
      <Jet L={420} Tp={260} W={1500} drift={-0.6} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {f > 150 && f < 166 ? <Bolt d={boltPath(1500, -20, 1650, 520, "h", 14, 90)} o={1} /> : null}
      </svg>
      <Keyword text={"STRUCK BY\nLIGHTNING?"} x={100} y={90} size={110} delay={12} />
      <Label text="ALTITUDE 35,000 FT ▲" x={105} y={360} color={T.accent2} delay={40} size={30} />
    </AbsoluteFill>
  );
};

const SHot: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const a = interpolate(f, [4, 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const b = interpolate(f, [30, 80], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const Bar = ({ x, v, h, label, num, col }: { x: number; v: number; h: number; label: string; num: string; col: string }) => (
    <div style={{ position: "absolute", left: x, top: 180, width: 280, height: 600 }}>
      <div style={{ position: "absolute", bottom: 0, width: 280, height: 600, borderRadius: 140, border: `3px solid ${col}55`, background: "#0E0A2A" }} />
      <div style={{ position: "absolute", bottom: 0, width: 280, height: 600 * h * v, borderRadius: 140, background: `linear-gradient(0deg, ${col}, ${col}55)`, boxShadow: `0 0 50px ${col}` }} />
      <div style={{ position: "absolute", top: -96, width: 280, textAlign: "center", fontFamily: T.mono, fontWeight: 700, fontSize: 56, color: T.white, opacity: v }}>{num}</div>
      <div style={{ position: "absolute", bottom: -64, width: 280, textAlign: "center", fontFamily: T.mono, fontSize: 30, color: col, letterSpacing: 3 }}>{label}</div>
    </div>
  );
  return (
    <AbsoluteFill>
      <DarkBG />
      <Bar x={560} v={a} h={0.19} label="SUN SURFACE" num="≈5,500°C" col="#FF9F43" />
      <Bar x={1080} v={b} h={1} label="LIGHTNING" num="≈30,000°C" col={T.hot} />
      {f > 70 ? <Keyword text="5×" x={1460} y={330} size={220} color={T.hot} delay={70} rot={-6} /> : null}
    </AbsoluteFill>
  );
};

const SYear: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const n = Math.min(365, Math.floor(interpolate(f, [0, 70], [0, 365], { ...clamp, easing: Easing.in(Easing.cubic) })));
  return (
    <AbsoluteFill>
      <DarkBG tint={T.accent2} grid={0.06} />
      <div style={{ position: "absolute", left: 140, top: 150, width: 1110, display: "flex", flexWrap: "wrap", gap: 7 }}>
        {Array.from({ length: 365 }).map((_, i) => {
          const hit = i === 364 && n >= 365;
          return <div key={i} style={{ width: 38, height: 38, borderRadius: 7, background: hit ? T.hot : i < n ? "#3A3175" : "#15113A", boxShadow: hit ? `0 0 30px ${T.hot}` : "none",
            transform: hit ? `scale(${1 + 0.4 * Math.sin(f / 3)})` : "none" }} />;
        })}
      </div>
      <Label text="ONE AIRLINER · ONE YEAR" x={140} y={90} color={T.soft} delay={0} size={30} />
      <Keyword text={"≈1 STRIKE\nPER YEAR"} x={1300} y={330} size={86} color={T.hot} delay={70} />
      <Label text="(EVERY PLANE, ON AVERAGE)" x={1305} y={530} color={T.white} delay={85} size={24} />
    </AbsoluteFill>
  );
};

const SWhat: React.FC<{ dur: number }> = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Sky dur={60} flashAt={[0, 8]} from={1.3} to={1.4} dim={0.3} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {f < 14 ? <Bolt d={boltPath(960, -20, 900, 1100, "w", 16, 120)} o={1} w={14} /> : null}
      </svg>
      <Keyword text="WAIT..." x={130} y={130} size={130} delay={0} />
      <Keyword text={"WHAT?!"} x={1060} y={120} size={150} color={T.hot} delay={12} rot={-6} />
      <Keyword text="ONCE A YEAR?!" x={960} y={560} size={120} color={T.accent2} delay={26} align="center" />
    </AbsoluteFill>
  );
};

const SSkin: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = 260, Tp = 170, W = 1500;
  const [nx, ny] = jp(NOSE, L, Tp, W), [tx, ty] = jp(TAIL, L, Tp, W);
  const xr = interpolate(f, [20, 45], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <DarkBG tint={T.accent2} />
      <Jet L={L} Tp={Tp} W={W} filter={`saturate(${1 - 0.7 * xr}) brightness(${1 - 0.35 * xr}) hue-rotate(${xr * 30}deg)`} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {Array.from({ length: 16 }).map((_, i) => {
          const t = ((f * 0.025 + i / 16) % 1);
          const x = nx + (tx - nx) * t, y = ny + (ty - ny) * t - 10;
          return <circle key={i} cx={x} cy={y} r={9} fill={T.accent2} opacity={xr} style={{ filter: `drop-shadow(0 0 10px ${T.accent2})` }} />;
        })}
      </svg>
      <Label text="▸ X-RAY: THE SKIN" x={110} y={80} delay={0} color={T.accent2} />
      <Keyword text={"ALUMINUM\nSKIN"} x={110} y={700} size={100} color={T.white} delay={30} />
      <Keyword text="= ELECTRIC HIGHWAY" x={830} y={820} size={74} color={T.accent2} delay={110} />
    </AbsoluteFill>
  );
};

const SPath: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = 220, Tp = 200, W = 1500;
  const [nx, ny] = jp(NOSE, L, Tp, W), [tx, ty] = jp(TAIL, L, Tp, W), [wx, wy] = jp(WTIP, L, Tp, W);
  const hit = 8, travel = [40, 130], exit = 140;
  const t = interpolate(f, travel, [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  // path along the skin: nose -> mid -> tail
  const mx = (nx + tx) / 2, my = (ny + ty) / 2 - 30;
  const px = (1 - t) * (1 - t) * nx + 2 * (1 - t) * t * mx + t * t * tx, py = (1 - t) * (1 - t) * ny + 2 * (1 - t) * t * my + t * t * ty;
  const pts: string[] = []; for (let i = 0; i <= 40 * t; i++) { const u = i / 40; pts.push(`${(1 - u) * (1 - u) * nx + 2 * (1 - u) * u * mx + u * u * tx},${(1 - u) * (1 - u) * ny + 2 * (1 - u) * u * my + u * u * ty}`); }
  return (
    <AbsoluteFill>
      <Sky dur={dur} flashAt={[hit, exit]} to={1.06} dim={0.15} />
      <Jet L={L} Tp={Tp} W={W} shake={f > hit && f < hit + 10 ? 10 : 0} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {f >= hit && f < hit + 26 ? <Bolt d={boltPath(nx + 120, -30, nx, ny, "in", 14, 100)} o={interpolate(f, [hit, hit + 26], [1, 0], clamp)} w={12} /> : null}
        {f >= hit && f < hit + 40 ? <circle cx={nx} cy={ny} r={interpolate(f, [hit, hit + 40], [20, 120], clamp)} fill="none" stroke={T.hot} strokeWidth={6} opacity={interpolate(f, [hit, hit + 40], [1, 0], clamp)} /> : null}
        {t > 0 ? <polyline points={pts.join(" ")} fill="none" stroke={T.hot} strokeWidth={10} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 16px ${T.hot}) drop-shadow(0 0 30px ${T.accent})` }} /> : null}
        {t > 0 && t < 1 ? <circle cx={px} cy={py} r={22} fill="#fff" style={{ filter: `drop-shadow(0 0 24px ${T.hot})` }} /> : null}
        {f >= exit && f < exit + 30 ? <Bolt d={boltPath(tx, ty, tx - 420, 1100, "out", 14, 110)} o={interpolate(f, [exit, exit + 30], [1, 0], clamp)} w={12} /> : null}
      </svg>
      <Label text="IN: NOSE" x={nx - 120} y={ny + 70} color={T.hot} delay={hit + 4} size={30} />
      {f > exit ? <Label text="OUT: TAIL" x={tx - 100} y={ty - 110} color={T.hot} delay={exit} size={30} /> : null}
      <Label text="CURRENT STAYS ON THE OUTSIDE" x={960} y={110} color={T.white} delay={60} size={34} align="center" />
    </AbsoluteFill>
  );
};

const SCage: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const cx = 760, cy = 540, r = 330;
  return (
    <AbsoluteFill>
      <DarkBG />
      <Label text="▸ X-RAY: CROSS-SECTION" x={110} y={80} delay={0} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <circle cx={cx} cy={cy} r={r} fill="rgba(127,231,255,0.04)" stroke={T.soft} strokeWidth={14} />
        {Array.from({ length: 10 }).map((_, i) => { const a0 = (f * 0.08 + i * 0.63); return <path key={i} d={`M ${cx + Math.cos(a0) * (r + 6)} ${cy + Math.sin(a0) * (r + 6)} A ${r + 6} ${r + 6} 0 0 1 ${cx + Math.cos(a0 + 0.35) * (r + 6)} ${cy + Math.sin(a0 + 0.35) * (r + 6)}`} stroke={T.hot} strokeWidth={12} fill="none" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 14px ${T.hot})` }} />; })}
        <rect x={cx - 300} y={cy + 120} width={600} height={14} fill={T.soft} />
        {[-180, -60, 60, 180].map((dx) => <g key={dx}>
          <rect x={cx + dx - 40} y={cy + 20} width={80} height={100} rx={14} fill="#2B2466" stroke={T.accent} strokeWidth={3} />
          <circle cx={cx + dx} cy={cy - 20 + Math.sin(f / 15 + dx) * 3} r={30} fill={T.accent2} opacity={0.85} />
          <text x={cx + dx} y={cy - 10 + Math.sin(f / 15 + dx) * 3} fontSize={34} textAnchor="middle">🙂</text>
        </g>)}
      </svg>
      <Keyword text={"FARADAY\nCAGE"} x={1240} y={250} size={130} color={T.accent2} delay={44} />
      <Label text={"CHARGE FLOWS AROUND\nTHE OUTSIDE — CABIN STAYS CALM"} x={1245} y={560} color={T.white} delay={70} size={28} />
    </AbsoluteFill>
  );
};

const SMesh: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const reveal = interpolate(f, [30, 70], [0, 1], { ...clamp, easing: ease });
  const pulse = (f % 40) / 40;
  return (
    <AbsoluteFill>
      <DarkBG tint="#E8915A" grid={0.05} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform="translate(260 200) skewY(-8)">
          <rect x={0} y={0} width={900} height={560} fill="#14141A" />
          {Array.from({ length: 30 }).map((_, i) => <line key={i} x1={i * 32} y1={0} x2={i * 32 - 200} y2={560} stroke="#2A2A33" strokeWidth={14} />)}
          {Array.from({ length: 30 }).map((_, i) => <line key={`b${i}`} x1={i * 32 - 200} y1={0} x2={i * 32} y2={560} stroke="#22222A" strokeWidth={10} opacity={0.8} />)}
          <g opacity={reveal}>
            {Array.from({ length: 23 }).map((_, i) => <line key={`m${i}`} x1={i * 40} y1={0} x2={i * 40} y2={560} stroke="#E8915A" strokeWidth={3} />)}
            {Array.from({ length: 15 }).map((_, i) => <line key={`n${i}`} x1={0} y1={i * 40} x2={900} y2={i * 40} stroke="#E8915A" strokeWidth={3} />)}
            <circle cx={120 + pulse * 700} cy={280} r={pulse * 60 + 10} fill="none" stroke={T.hot} strokeWidth={5} opacity={1 - pulse} />
            <line x1={0} y1={280} x2={900 * Math.min(1, pulse * 1.3)} y2={280} stroke={T.hot} strokeWidth={8} style={{ filter: `drop-shadow(0 0 12px ${T.hot})` }} />
          </g>
        </g>
      </svg>
      <Label text="NEWER JETS · CARBON-FIBER SKIN" x={110} y={80} delay={0} color={T.soft} />
      <Keyword text={"+ HIDDEN\nMETAL MESH"} x={1230} y={300} size={84} color="#FFB27A" delay={40} />
      <Label text="SAME JOB: SPREAD THE CURRENT" x={1235} y={500} color={T.white} delay={80} size={26} />
    </AbsoluteFill>
  );
};

const SPax: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const fl = interpolate(f, [18, 20, 30], [0, 1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #3A3550, #1D1A2C)" }}>
      <div style={{ position: "absolute", left: 960 - 260, top: 170, width: 520, height: 640, borderRadius: 240, background: "#D8D4E6", boxShadow: "inset 0 0 60px #0006" }}>
        <div style={{ position: "absolute", left: 50, top: 50, width: 420, height: 540, borderRadius: 200, overflow: "hidden", background: "#0B0A1E" }}>
          <Img src={R("storm")} style={{ position: "absolute", left: -700, top: -420, width: 1600, height: 900, filter: "brightness(1.4)" }} />
          <div style={{ position: "absolute", inset: 0, background: "#fff", opacity: fl }} />
        </div>
      </div>
      <AbsoluteFill style={{ background: "#EDE7FF", opacity: fl * 0.35, mixBlendMode: "screen" }} />
      <Keyword text="FLASH." x={170} y={300} size={130} color={T.hot} delay={18} />
      <Keyword text="BANG." x={1330} y={300} size={130} color={T.white} delay={40} />
      <Keyword text="THAT'S IT." x={1330} y={480} size={90} color={T.accent2} delay={66} />
    </AbsoluteFill>
  );
};

const SOutro: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const L = 360, Tp = 330, W = 1300; const [nx, ny] = jp(NOSE, L, Tp, W, -0.4 * f);
  return (
    <AbsoluteFill>
      <Sky dur={dur} flashAt={[95, 150]} to={1.1} />
      <Jet L={L} Tp={Tp} W={W} drift={-0.4} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {(f > 95 && f < 108) || (f > 150 && f < 162) ? <Bolt d={boltPath(nx + 80, -30, nx, ny, `o${f > 140 ? 2 : 1}`, 14, 100)} o={1} /> : null}
      </svg>
      <Keyword text={"RELAX…"} x={110} y={80} size={110} delay={8} />
      <Keyword text={"WORLD'S MOST EXPENSIVE\nLIGHTNING ROD ⚡"} x={960} y={740} size={84} color={T.hot} delay={64} align="center" />
    </AbsoluteFill>
  );
};

const SFollow: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Sky dur={dur} from={1.15} to={1.2} dim={0.6} />
    <Follow teaserTop="TOMORROW" teaser={"WHY YOUR STOMACH\nDOESN'T DIGEST ITSELF"} />
  </AbsoluteFill>
);

const MAP: Record<string, React.FC<{ dur: number }>> = { hook: SHook, hot: SHot, year: SYear, what: SWhat, skin: SSkin, path: SPath, cage: SCage, mesh: SMesh, pax: SPax, outro: SOutro, follow: SFollow };

const SFX: { f: number; s: string; v?: number }[] = [];
LIGHT_SCENES.forEach((sc, i) => { if (i > 0) SFX.push({ f: s2f(sc.a) - 3, s: "whoosh" }); });
SFX.push({ f: 12, s: "pop" }, { f: 150, s: "thud", v: 0.8 }, { f: s2f(6.85) + 70, s: "pop" }, { f: s2f(10.95) + 70, s: "tick" }, { f: s2f(15.1), s: "thud", v: 0.8 },
  { f: s2f(23.0) + 8, s: "thud", v: 0.8 }, { f: s2f(23.0) + 38, s: "riser" }, { f: s2f(23.0) + 140, s: "thud", v: 0.6 }, { f: s2f(29.45) + 44, s: "pop" },
  { f: s2f(33.6) + 40, s: "pop" }, { f: s2f(39.9) + 18, s: "thud", v: 0.8 }, { f: s2f(39.9) + 40, s: "thud" }, { f: s2f(43.1) + 95, s: "thud", v: 0.6 }, { f: s2f(43.1) + 64, s: "pop" }, { f: s2f(49.0) + 44, s: "tick" });

export const LightningVideo: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {LIGHT_SCENES.map((sc) => {
        const from = s2f(sc.a); const dur = Math.min(s2f(sc.b), durationInFrames) - from;
        const Comp = MAP[sc.id];
        return <Sequence key={sc.id} from={from} durationInFrames={dur} name={sc.id}><WhipIn flash={T.flash}><Comp dur={dur} /></WhipIn></Sequence>;
      })}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.4) 100%)", pointerEvents: "none" }} />
      <Captions hideAfterMs={49000} />
      <Audio src={staticFile("audio/light_vo.wav")} volume={1} />
      <Audio src={staticFile("sfx/bgm_bed.wav")} loop volume={(f) => 0.13 * interpolate(f, [0, 20, durationInFrames - 40, durationInFrames], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      {SFX.map((x, i) => <Sequence key={i} from={Math.max(0, x.f)} durationInFrames={60}><Audio src={staticFile(`sfx/${x.s}.wav`)} volume={x.v ?? 0.45} /></Sequence>)}
    </AbsoluteFill>
  );
};
