import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig, Easing, random } from "remotion";
import caps from "./data/stomach_captions.json";
import { FPS, s2f, R, ease, clamp, Theme, usePop, WhipIn, Bloom, Plate, mkKeyword, mkLabel, mkDarkBG, mkCaptions, mkFollow } from "./common";
import { mkHud, mkStageSlam, Shake, Flash, Grade } from "./whatif_hud";

// THEME: bio-lab — wet pink tissue, acid lime, mint HUD (Archivo Black headlines)
const T: Theme = { bg0: "#09040A", bg1: "#2B0A1E", accent: "#47F5D0", accent2: "#FF7AA2", hot: "#C6FF3D", danger: "#FF3355", white: "#FFF5F8", soft: "#D9AFC0",
  head: "Archivo Black, Anton, sans-serif", body: "Inter, Fira Sans, sans-serif", mono: "DejaVu Sans Mono, monospace", flash: "#FFD0DC" };
const Keyword = mkKeyword(T), Label = mkLabel(T), DarkBG = mkDarkBG(T), Follow = mkFollow(T), StageSlam = mkStageSlam(T);
const Captions = mkCaptions(T, caps as any, {});

export const STOMACH_SCENES = [
  { id: "hook", a: 0, b: 2.75 }, { id: "acid", a: 2.75, b: 8.35 }, { id: "slime", a: 8.35, b: 12.9 }, { id: "zero", a: 12.9, b: 14.8 },
  { id: "s1", a: 14.8, b: 18.5 }, { id: "s2", a: 18.5, b: 22.95 }, { id: "wall", a: 22.95, b: 24.5 }, { id: "s3", a: 24.5, b: 25.75 },
  { id: "what", a: 25.75, b: 27.15 }, { id: "self", a: 27.15, b: 28.95 }, { id: "real", a: 28.95, b: 31.35 }, { id: "outro", a: 31.35, b: 34.0 },
  { id: "follow", a: 34.0, b: 37.2 },
];
export const STOMACH_FRAMES = s2f(37.2);

const Hud = mkHud(T, [
  { at: 0, level: 0, clock: "T+00:00:00", label: "SIM TIME" },
  { at: 14.8, level: 1, clock: "T+00:01:00", label: "SIM TIME · ESTIMATE" },
  { at: 18.5, level: 2, clock: "T+01:00:00", label: "SIM TIME · ESTIMATE" },
  { at: 24.5, level: 3, clock: "T+24:00:00", label: "SIM TIME · ESTIMATE" },
  { at: 28.95, level: 0, clock: "REAL LIFE", label: "BACK TO" },
], 34.0);

// ---------- pieces ----------
const StomachHero: React.FC<{ x?: number; y?: number; w?: number; filter?: string; delay?: number }> = ({ x = 1180, y = 560, w = 1500, filter = "", delay = 0 }) => {
  const f = useCurrentFrame(); const p = usePop(delay, 14); const h = w * 9 / 16;
  return <div style={{ position: "absolute", left: x - w / 2, top: y - h / 2 + Math.sin(f / 18) * 8, width: w, height: h, transform: `scale(${0.9 + 0.1 * p}) rotate(${Math.sin(f / 40) * 1.5}deg)`, opacity: Math.min(1, p * 1.5) }}>
    <Bloom src={R("stomach")} style={{ inset: 0 }} amount={0.35} filter={filter} />
  </div>;
};

const HexShield: React.FC<{ cx: number; cy: number; r: number; breakAt?: number; formAt?: number }> = ({ cx, cy, r, breakAt, formAt }) => {
  const f = useCurrentFrame();
  const broken = breakAt !== undefined && f >= breakAt;
  const form = formAt !== undefined ? interpolate(f, [formAt, formAt + 25], [0, 1], { ...clamp, easing: ease }) : 1;
  const hexes: [number, number][] = [];
  for (let i = -8; i <= 8; i++) for (let j = -6; j <= 6; j++) { const hx = cx + i * 66 + (j % 2 ? 33 : 0), hy = cy + j * 57; if (Math.hypot(hx - cx, (hy - cy) * 1.25) < r) hexes.push([hx, hy]); }
  const hexPath = (x: number, y: number, s: number) => Array.from({ length: 6 }).map((_, k) => { const a = Math.PI / 3 * k + Math.PI / 6; return `${k ? "L" : "M"} ${x + Math.cos(a) * s} ${y + Math.sin(a) * s}`; }).join(" ") + " Z";
  return (
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      {hexes.map(([hx, hy], i) => {
        const dt = broken ? f - (breakAt as number) : 0;
        const ang = Math.atan2(hy - cy, hx - cx), sp = 10 + random(`s${i}`) * 18;
        const dx = broken ? Math.cos(ang) * sp * dt : 0, dy = broken ? Math.sin(ang) * sp * dt + 0.8 * dt * dt : 0;
        const op = broken ? Math.max(0, 1 - dt / 22) : form * (0.55 + 0.25 * Math.sin(f / 6 + i));
        const show = random(`h${i}`) < form + 0.02;
        return show ? <path key={i} d={hexPath(hx + dx, hy + dy, 30)} fill={`${T.accent}22`} stroke={T.accent} strokeWidth={2.5} opacity={op}
          transform={broken ? `rotate(${dt * (random(`r${i}`) - 0.5) * 30} ${hx + dx} ${hy + dy})` : undefined} style={{ filter: `drop-shadow(0 0 6px ${T.accent})` }} /> : null;
      })}
    </svg>
  );
};

// cross-section: acid on top, mucus layer, cells at the bottom
const Layers: React.FC<{ mucus: number; cellDamage: number; drops?: boolean; neutralize?: boolean; showHCO3?: boolean; regen?: boolean }> = ({ mucus, cellDamage, drops = true, neutralize = true, showHCO3 = true, regen = false }) => {
  const f = useCurrentFrame();
  const top = 300, mucusH = 190 * mucus, cellTop = 650;
  const surface = cellTop - mucusH;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="acidg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={T.hot} stopOpacity={0.04} /><stop offset="1" stopColor={T.hot} stopOpacity={0.22} /></linearGradient>
        <linearGradient id="mucg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={T.accent} stopOpacity={0.55} /><stop offset="1" stopColor={T.accent} stopOpacity={0.25} /></linearGradient>
      </defs>
      <rect x={0} y={top} width={1920} height={surface - top} fill="url(#acidg)" />
      {mucus > 0.01 && <path d={`M 0 ${surface} ` + Array.from({ length: 33 }).map((_, i) => `L ${i * 60} ${surface + Math.sin(i * 0.7 + f / 8) * 8 * mucus}`).join(" ") + ` L 1920 ${cellTop} L 0 ${cellTop} Z`} fill="url(#mucg)" stroke={T.accent} strokeWidth={3} style={{ filter: `drop-shadow(0 0 10px ${T.accent})` }} />}
      {showHCO3 && mucus > 0.2 && Array.from({ length: 14 }).map((_, i) => {
        const x = (i * 140 + f * 1.2 + random(`hx${i}`) * 60) % 1920, y = surface + 30 + random(`hy${i}`) * Math.max(10, mucusH - 70);
        return <text key={i} x={x} y={y} fill={T.white} fontFamily={T.mono} fontSize={28} fontWeight={700} opacity={0.9}>HCO₃⁻</text>;
      })}
      {/* cells */}
      {Array.from({ length: 13 }).map((_, i) => {
        const x = 30 + i * 146; const dmg = Math.max(0, Math.min(1, cellDamage * 1.6 - random(`cd${i}`) * 0.6));
        const regenY = regen ? ((f * 3 + i * 40) % 160) : 0;
        const col = dmg > 0.5 ? "#3A0B12" : "#F08BA0";
        return <g key={i} transform={`translate(0 ${regen ? 0 : dmg * 18})`}>
          <rect x={x} y={cellTop + 8} width={132} height={170} rx={34} fill={col} opacity={1 - dmg * 0.35} stroke={dmg > 0.5 ? T.danger : "#FFC2D0"} strokeWidth={4} />
          <circle cx={x + 66} cy={cellTop + 95} r={26} fill={dmg > 0.5 ? "#1A0508" : "#B8456A"} />
          {regen && <rect x={x + 8} y={cellTop + 178 + 160 - regenY} width={116} height={60} rx={26} fill={T.accent} opacity={0.45} />}
        </g>;
      })}
      {/* acid drops */}
      {drops && Array.from({ length: 22 }).map((_, i) => {
        const period = 50 + random(`p${i}`) * 30; const ph = (f + random(`o${i}`) * period) % period; const x = 50 + random(`x${i}`) * 1820;
        const y = top + (ph / period) * (surface - top + 20);
        const hit = y >= surface - 6;
        const col = hit && neutralize && mucus > 0.2 ? T.white : T.hot;
        return <g key={i}>
          <circle cx={x} cy={Math.min(y, surface)} r={11} fill={col} opacity={hit ? 0.5 : 0.95} style={{ filter: `drop-shadow(0 0 10px ${col})` }} />
          <text x={x + 14} y={Math.min(y, surface) - 10} fill={T.hot} fontFamily={T.mono} fontSize={20} opacity={hit ? 0 : 0.85}>H⁺</text>
        </g>;
      })}
    </svg>
  );
};

const PHBar: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const f = useCurrentFrame();
  const x0 = 1010, x1 = 1830, y = 560; const pos = (ph: number) => x0 + (x1 - x0) * ph / 14;
  const v = interpolate(f, [delay + 10, delay + 50], [7, 1], { ...clamp, easing: ease });
  const lemon = interpolate(f, [delay + 70, delay + 95], [0, 1], clamp);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute" }}>
      <defs><linearGradient id="phg" x1="0" x2="1"><stop offset="0" stopColor="#FF2A2A" /><stop offset="0.3" stopColor="#FFB01E" /><stop offset="0.5" stopColor="#4CFF6A" /><stop offset="0.75" stopColor="#2A9BFF" /><stop offset="1" stopColor="#7A3BFF" /></linearGradient></defs>
      <rect x={x0 - 30} y={y - 140} width={x1 - x0 + 60} height={330} rx={24} fill="rgba(0,0,0,0.62)" stroke={T.accent} strokeWidth={2} />
      <text x={x0} y={y - 90} fill={T.soft} fontFamily={T.mono} fontSize={28} letterSpacing={4}>pH SCALE</text>
      <rect x={x0} y={y - 30} width={x1 - x0} height={44} rx={22} fill="url(#phg)" />
      {[0, 2, 4, 7, 10, 14].map((n) => <text key={n} x={pos(n)} y={y + 50} fill={T.white} fontFamily={T.mono} fontSize={24} textAnchor="middle">{n}</text>)}
      <g opacity={lemon}><line x1={pos(2)} y1={y - 44} x2={pos(2)} y2={y + 26} stroke="#FFE45A" strokeWidth={5} />
        <text x={pos(2) + 20} y={y + 110} fill="#FFE45A" fontFamily={T.mono} fontWeight={700} fontSize={30}>🍋 LEMON ≈ 2</text></g>
      <polygon points={`${pos(v)},${y - 40} ${pos(v) - 20},${y - 76} ${pos(v) + 20},${y - 76}`} fill={T.hot} style={{ filter: `drop-shadow(0 0 10px ${T.hot})` }} />
      <text x={pos(v) + 30} y={y - 54} fill={T.hot} fontFamily={T.mono} fontWeight={700} fontSize={34}>STOMACH ≈ {v.toFixed(1)}</text>
    </svg>
  );
};

const Pepsin: React.FC<{ x: number; y: number; s?: number; t: number; color?: string }> = ({ x, y, s = 1, t, color = T.hot }) => {
  const m = 0.5 + 0.5 * Math.sin(t / 3);
  const a = 35 * m * Math.PI / 180;
  return <svg width={1920} height={1080} style={{ position: "absolute" }}>
    <path d={`M ${x} ${y} L ${x + Math.cos(a) * 70 * s} ${y - Math.sin(a) * 70 * s} A ${70 * s} ${70 * s} 0 1 0 ${x + Math.cos(a) * 70 * s} ${y + Math.sin(a) * 70 * s} Z`} fill={color} style={{ filter: `drop-shadow(0 0 14px ${color})` }} />
    <circle cx={x - 10 * s} cy={y - 34 * s} r={9 * s} fill="#000" />
  </svg>;
};

const ProteinChain: React.FC<{ y: number; eatenTo: number; x0?: number; n?: number }> = ({ y, eatenTo, x0 = 260, n = 18 }) => {
  const f = useCurrentFrame();
  return <svg width={1920} height={1080} style={{ position: "absolute" }}>
    {Array.from({ length: n }).map((_, i) => {
      const x = x0 + i * 82, yy = y + Math.sin(i * 0.9 + f / 10) * 22;
      if (x < eatenTo) return null;
      return <g key={i}>
        {i < n - 1 && <line x1={x} y1={yy} x2={x + 82} y2={y + Math.sin((i + 1) * 0.9 + f / 10) * 22} stroke={T.accent2} strokeWidth={8} />}
        <circle cx={x} cy={yy} r={26} fill={["#FF7AA2", "#FFB3C7", "#E0507A"][i % 3]} stroke="#fff" strokeWidth={3} />
      </g>;
    })}
  </svg>;
};

// ---------- scenes ----------
const SHook: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <DarkBG tint={T.accent} grid={0.1} />
    <StomachHero x={1230} y={560} w={1500} />
    <HexShield cx={1230} cy={560} r={420} breakAt={30} />
    <Sequence from={30}><Flash color={T.danger} dur={10} peak={0.5} /></Sequence>
    <Keyword text={"SHIELD"} x={110} y={300} size={150} color={T.accent} delay={2} />
    <Keyword text={"DELETED"} x={110} y={470} size={150} color={T.danger} delay={30} rot={-4} />
    <Label text="▲ STOMACH · LIVE MODEL" x={118} y={660} delay={10} size={30} />
  </AbsoluteFill>
);

const SAcid: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="gut" dur={dur} from={1.04} to={1.2} ox="45% 60%" />
    <Grade color="#000" amount={0.2} />
    <Keyword text={"ACID"} x={110} y={190} size={170} color={T.hot} delay={4} />
    <Keyword text={"10× MORE ACIDIC\nTHAN LEMON"} x={110} y={410} size={74} delay={95} />
    <PHBar delay={20} />
  </AbsoluteFill>
);

const SSlime: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <DarkBG tint={T.accent} grid={0.06} />
    <Layers mucus={1} cellDamage={0} />
    <Label text="STOMACH ACID (HCl)" x={80} y={220} color={T.hot} delay={2} size={32} />
    <Label text="MUCUS + BICARBONATE ▸ NEUTRALIZES ACID" x={80} y={600} color={T.white} delay={14} size={32} />
    <Label text="YOUR STOMACH LINING" x={80} y={860} color={T.accent2} delay={24} size={32} />
    <Keyword text={"SLIME."} x={1840} y={160} size={120} align="right" color={T.accent} delay={36} />
  </AbsoluteFill>
);

const SZero: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const m = interpolate(f, [8, 40], [1, 0], { ...clamp, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill>
      <DarkBG tint={T.danger} grid={0.08} />
      <Layers mucus={m} cellDamage={0} />
      <div style={{ position: "absolute", left: 1450, top: 160, padding: "18px 30px", borderRadius: 16, background: "rgba(0,0,0,0.7)", border: `3px solid ${m < 0.05 ? T.danger : T.accent}` }}>
        <div style={{ fontFamily: T.mono, fontSize: 26, color: T.soft, letterSpacing: 4 }}>MUCUS LAYER</div>
        <div style={{ fontFamily: T.head, fontSize: 96, color: m < 0.05 ? T.danger : T.accent, lineHeight: 1.05 }}>{Math.round(m * 100)}%</div>
      </div>
      <Keyword text={"SET TO 0"} x={90} y={170} size={120} color={T.danger} delay={34} />
      {f > 40 && <Flash color={T.danger} dur={10} peak={0.35} />}
    </AbsoluteFill>
  );
};

const SStage1: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const dmg = interpolate(f, [30, dur], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <DarkBG tint={T.hot} grid={0.06} />
      <Layers mucus={0} cellDamage={dmg} neutralize={false} />
      <StageSlam level="LEVEL 1" sub="T + 1 MINUTE" y={180} />
      <Sequence from={50}><Label text="ACID HITS BARE LINING ▼" x={80} y={430} color={T.hot} delay={0} size={34} /></Sequence>
      <Sequence from={75}><Keyword text={"CELLS DYING"} x={1840} y={440} size={96} align="right" color={T.danger} delay={0} /></Sequence>
    </AbsoluteFill>
  );
};

const SStage2: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const px = interpolate(f, [45, dur], [120, 1500], clamp);
  return (
    <AbsoluteFill>
      <DarkBG tint={T.accent2} grid={0.07} />
      <StageSlam level="LEVEL 2" sub="T + 1 HOUR" y={170} />
      <ProteinChain y={660} eatenTo={px + 40} />
      <Pepsin x={px} y={660} s={1.3} t={f} />
      <Sequence from={50}><Keyword text={"PEPSIN"} x={110} y={380} size={120} color={T.hot} delay={0} /></Sequence>
      <Sequence from={70}><Label text="JOB: DIGEST PROTEIN" x={118} y={520} color={T.white} delay={0} size={34} /></Sequence>
      <Sequence from={45}><Label text="PROTEIN ●─●─●" x={1500} y={760} color={T.accent2} delay={0} size={30} /></Sequence>
    </AbsoluteFill>
  );
};

const SWall: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <DarkBG tint={T.accent2} grid={0.06} />
      <StomachHero x={1260} y={560} w={1600} />
      <Pepsin x={interpolate(f, [0, dur], [700, 860], clamp)} y={420} s={0.8} t={f} />
      <Pepsin x={interpolate(f, [0, dur], [1840, 1700], clamp)} y={720} s={0.7} t={f + 7} />
      <Keyword text={"WALL ="} x={100} y={330} size={110} delay={2} />
      <Keyword text={"PROTEIN"} x={100} y={470} size={130} color={T.accent2} delay={18} />
    </AbsoluteFill>
  );
};

const SStage3: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Plate name="gut_burn" dur={dur} from={1.0} to={1.1} />
    <Grade color={T.danger} amount={0.25} />
    <StageSlam level="LEVEL 3" sub="T + 1 DAY" color={T.danger} y={330} />
  </AbsoluteFill>
);

const SWhat: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <Shake amt={34} decay={30}>
      <Plate name="gut_burn" dur={dur} from={1.12} to={1.25} filter="saturate(1.4) contrast(1.1)" />
    </Shake>
    <Flash color="#FFFFFF" dur={10} peak={0.8} />
    <Keyword text={"WAIT..."} x={960} y={250} size={130} align="center" delay={0} />
    <Keyword text={"WHAT?!"} x={960} y={420} size={230} align="center" color={T.danger} delay={18} />
  </AbsoluteFill>
);

const SSelf: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const g = interpolate(f, [0, dur], [0.2, 1], clamp);
  const sores = [[1120, 470], [1330, 620], [980, 640], [1250, 380], [1440, 520], [1080, 760]];
  return (
    <AbsoluteFill>
      <DarkBG tint={T.danger} grid={0.06} />
      <StomachHero x={1220} y={560} w={1550} filter="saturate(1.2) hue-rotate(-12deg)" />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {sores.map(([x, y], i) => {
          const r = Math.max(0, (g - i * 0.1)) * 60;
          return <g key={i}><circle cx={x} cy={y} r={r * 1.4} fill={T.danger} opacity={0.35} style={{ filter: "blur(10px)" }} />
            <circle cx={x} cy={y} r={r * 0.7} fill="#1A0205" stroke={T.danger} strokeWidth={4} /></g>;
        })}
      </svg>
      <Keyword text={"DIGESTING\nITSELF"} x={90} y={300} size={110} color={T.danger} delay={4} />
      <Label text="SIMULATION · NOT A REAL TIMELINE" x={96} y={560} color={T.soft} delay={18} size={26} />
    </AbsoluteFill>
  );
};

const SReal: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const ang = (f * 8) % 360;
  return (
    <AbsoluteFill>
      <DarkBG tint={T.accent} grid={0.08} />
      <Layers mucus={1} cellDamage={0} regen drops={false} />
      <div style={{ position: "absolute", left: 90, top: 170, padding: "10px 26px", borderRadius: 10, background: T.accent, fontFamily: T.mono, fontWeight: 700, fontSize: 34, color: "#000", letterSpacing: 4 }}>REAL LIFE</div>
      <Keyword text={"NEW LINING"} x={90} y={250} size={100} delay={6} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <circle cx={1600} cy={330} r={130} fill="rgba(0,0,0,0.6)" stroke="#333" strokeWidth={18} />
        <path d={`M 1600 200 A 130 130 0 ${ang > 180 ? 1 : 0} 1 ${1600 + 130 * Math.sin(ang * Math.PI / 180)} ${330 - 130 * Math.cos(ang * Math.PI / 180)}`} stroke={T.accent} strokeWidth={18} fill="none" style={{ filter: `drop-shadow(0 0 10px ${T.accent})` }} />
        <text x={1600} y={345} fill={T.white} fontFamily={T.head} fontSize={70} textAnchor="middle">3 DAYS</text>
      </svg>
      <Label text="EVERY" x={1600} y={140} align="center" color={T.accent} delay={10} size={34} />
    </AbsoluteFill>
  );
};

const SOutro: React.FC<{ dur: number }> = ({ dur }) => (
  <AbsoluteFill>
    <DarkBG tint={T.accent} grid={0.1} />
    <StomachHero x={1230} y={560} w={1500} />
    <HexShield cx={1230} cy={560} r={420} formAt={4} />
    <Keyword text={"TOUGHEST\nSHIELD?"} x={100} y={260} size={110} delay={2} />
    <Keyword text={"SLIME."} x={100} y={530} size={170} color={T.hot} delay={48} rot={-3} />
  </AbsoluteFill>
);

const SFollow: React.FC<{ dur: number }> = () => (
  <AbsoluteFill>
    <DarkBG tint={T.accent} grid={0.08} />
    <Follow teaserTop="NEXT AI SIMULATION" teaser={"AI hits your city\nwith 3 asteroids ☄️"} />
  </AbsoluteFill>
);

const MAP: Record<string, React.FC<{ dur: number }>> = { hook: SHook, acid: SAcid, slime: SSlime, zero: SZero, s1: SStage1, s2: SStage2, wall: SWall, s3: SStage3, what: SWhat, self: SSelf, real: SReal, outro: SOutro, follow: SFollow };

const SFX: { f: number; s: string; v?: number }[] = [
  { f: 0, s: "riser", v: 0.25 }, { f: 30, s: "thud", v: 0.6 }, { f: s2f(13.9), s: "thud", v: 0.5 },
  { f: s2f(14.8), s: "tick", v: 0.5 }, { f: s2f(18.5), s: "tick", v: 0.5 }, { f: s2f(24.5), s: "tick", v: 0.5 },
  { f: s2f(24.6), s: "riser", v: 0.4 }, { f: s2f(25.75), s: "thud", v: 0.8 }, { f: s2f(33.0), s: "pop", v: 0.5 }, { f: s2f(34.1), s: "pop", v: 0.5 },
];
STOMACH_SCENES.forEach((sc, i) => { if (i > 0 && sc.id !== "what") SFX.push({ f: s2f(sc.a) - 3, s: "whoosh", v: 0.35 }); });

export const StomachVideo: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {STOMACH_SCENES.map((sc) => {
        const from = s2f(sc.a), dur = s2f(sc.b) - from; const Comp = MAP[sc.id];
        return <Sequence key={sc.id} from={from} durationInFrames={dur} name={sc.id}><WhipIn flash={T.flash}><Comp dur={dur} /></WhipIn></Sequence>;
      })}
      <Hud />
      <Captions hideAfterMs={34000} />
      <Audio src={staticFile("audio/stomach_vo.wav")} volume={1} />
      <Audio src={staticFile("sfx/bgm_bed.wav")} loop volume={(f) => 0.14 * interpolate(f, [0, 20, durationInFrames - 40, durationInFrames], [0, 1, 1, 0], { extrapolateRight: "clamp" })} />
      {SFX.map((x, i) => <Sequence key={i} from={Math.max(0, x.f)} durationInFrames={60}><Audio src={staticFile(`sfx/${x.s}.wav`)} volume={x.v ?? 0.45} /></Sequence>)}
    </AbsoluteFill>
  );
};
