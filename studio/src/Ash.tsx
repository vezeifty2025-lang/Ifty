// DARK ASH PRO — 2D flat-vector trading drama (9:16). Data-driven by props (scene starts, texts, words).
import React from 'react';
import {AbsoluteFill, useCurrentFrame, Easing, interpolate, CalculateMetadataFunction} from 'remotion';
import {loadFonts} from './kit';
import {parseWords} from './Kit2';

const FPS = 30;
const CL = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const E = Easing.bezier(0.16, 1, 0.3, 1);
const k = (f: number, a: number, b: number, e = E) => interpolate(f, [a, b], [0, 1], {...CL, easing: e});
const sp = (f: number, a: number) => { const t = Math.max(0, f - a) / 6; return t <= 0 ? 0 : 1 - Math.exp(-t * 1.9) * Math.cos(t * 2.2); };
const s = (x: number) => Math.round(x * FPS);
const BG0 = '#090B0E', BG1 = '#111418', A1 = '#1B1F26', A2 = '#262B35', BRD = '#353C4A', SL = '#2F3542', FOG = '#475063';
const TX = '#E5E7EB', TX2 = '#9CA3AF', GR = '#22C55E', RD = '#EF4444', SKIN = '#C98B5F', SKIN2 = '#B4774D', OUT = '#0B0D10';
const F = 'Inter', MONO = 'JBMono';

export type AshProps = {
  dur: number; words: string; breaks: number[]; T: number[]; // 21 scene start times
  likeAt: number; likeEnd: number; seq?: {k: string; t: number; o?: {[key: string]: string}; n?: {[key: string]: number}}[];
  txt: {[key: string]: string};
  num: {[key: string]: number};
};
export const ashMeta: CalculateMetadataFunction<AshProps> = ({props}) => ({durationInFrames: Math.round(props.dur * FPS) + 10});

// ---------- shared ----------
const Bg: React.FC<{slate?: boolean; red?: number}> = ({slate, red = 0}) => { const f = useCurrentFrame(); return (<>
  <AbsoluteFill style={{background: slate ? `linear-gradient(180deg, ${FOG} 0%, ${SL} 55%, #232833 100%)` : `radial-gradient(ellipse 90% 60% at 50% 40%, ${BG1}, ${BG0} 75%)`}} />
  <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)', backgroundSize: '60px 60px', opacity: slate ? 0.4 : 1}} />
  <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)', backgroundSize: '5px 5px', opacity: 0.5 + 0.2 * Math.sin(f * 1.7)}} />
  {red > 0 && <AbsoluteFill style={{boxShadow: `inset 0 0 ${220 + 80 * Math.sin(f / 4)}px rgba(239,68,68,${0.55 * red})`}} />}
</>); };
const Card: React.FC<{x: number; y: number; w: number; h: number; children?: React.ReactNode; a?: number; glow?: string; r?: number}> = ({x, y, w, h, children, a = 1, glow, r = 34}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: `linear-gradient(160deg, ${A2}, ${A1})`, border: `2px solid ${BRD}`, borderRadius: r, boxShadow: `0 30px 70px rgba(0,0,0,0.6)${glow ? `, 0 0 70px ${glow}55` : ''}`, opacity: a, transform: `translateY(${(1 - a) * 40}px) scale(${0.95 + 0.05 * a})`, overflow: 'hidden', fontFamily: F, color: TX}}>{children}</div>);
const Txt: React.FC<{y: number; t: string; size?: number; c?: string; a?: number; glow?: boolean}> = ({y, t, size = 84, c = TX, a = 1, glow}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: size, color: c, opacity: a, transform: `scale(${0.85 + 0.15 * a})`, letterSpacing: -1, textTransform: 'uppercase', textShadow: glow ? `0 0 40px ${c}88, 0 6px 20px rgba(0,0,0,0.8)` : '0 6px 20px rgba(0,0,0,0.8)'}}>{t}</div>);
const Tap: React.FC<{x: number; y: number; at: number}> = ({x, y, at}) => { const f = useCurrentFrame(); const t = f - at; if (t < -14 || t > 16) return null; const press = t >= 0 ? 1 : 0; return (
  <div style={{position: 'absolute', left: x, top: y}}>
    {t >= 0 && <div style={{position: 'absolute', left: -70, top: -70, width: 140, height: 140, borderRadius: 70, border: `4px solid ${TX}`, opacity: 1 - t / 16, transform: `scale(${0.4 + t / 10})`}} />}
    <svg width={120} height={170} style={{position: 'absolute', left: -28, top: -10 + (t < 0 ? -t * 4 : 0) + press * 6}} viewBox="0 0 120 170"><path d="M38 10 a14 14 0 0 1 28 0 v62 l26 6 a16 16 0 0 1 14 18 l-8 52 a20 20 0 0 1 -20 18 h-36 a20 20 0 0 1 -16 -9 l-22 -36 a12 12 0 0 1 18 -14 l16 16 z" fill={SKIN} stroke={OUT} strokeWidth={5} strokeLinejoin="round" /><path d="M14 168 h80" stroke="#2A2E36" strokeWidth={30} /></svg>
  </div>); };

// ---------- character (flat vector) ----------
type Expr = 'neutral' | 'greedy' | 'smile' | 'worry' | 'shock' | 'cry' | 'smirk' | 'fear' | 'warn';
const Face: React.FC<{expr: Expr; look?: number; blink?: boolean}> = ({expr, look = 0, blink}) => {
  const f = useCurrentFrame();
  const bl = blink !== false && (f % 97 < 3);
  const big = expr === 'shock' || expr === 'fear';
  const ey = big ? 30 : 24;
  const brow = {neutral: [0, 0], greedy: [-14, 14], smile: [-4, 4], worry: [16, -16], shock: [-6, 6], cry: [18, -18], smirk: [-16, 4], fear: [18, -18], warn: [12, -12]}[expr];
  const mouth: {[k: string]: React.ReactNode} = {
    neutral: <path d="M172 268 q28 8 56 0" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />,
    greedy: <path d="M160 258 q40 40 80 0 z" fill="#5A1E1E" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />,
    smile: <path d="M162 258 q38 34 76 0" stroke={OUT} strokeWidth={7} fill="none" strokeLinecap="round" />,
    worry: <path d="M170 278 q30 -16 60 0" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />,
    shock: <ellipse cx={200} cy={278} rx={26} ry={34} fill="#3A1212" stroke={OUT} strokeWidth={6} />,
    fear: <path d="M166 280 q8 -14 17 0 q8 -14 17 0 q8 -14 17 0 q8 -14 17 0" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />,
    cry: <path d="M164 286 q36 -30 72 0" stroke={OUT} strokeWidth={7} fill="none" strokeLinecap="round" />,
    smirk: <path d="M168 270 q34 6 62 -16" stroke={OUT} strokeWidth={7} fill="none" strokeLinecap="round" />,
    warn: <ellipse cx={200} cy={272} rx={20} ry={14} fill="#3A1212" stroke={OUT} strokeWidth={6} />,
  };
  const eye = (cx: number) => bl ? <path d={`M${cx - 22} 200 q22 8 44 0`} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" /> : (<>
    <ellipse cx={cx} cy={200} rx={ey} ry={ey + 6} fill="#F4F4F0" stroke={OUT} strokeWidth={5} />
    <circle cx={cx + look * 8} cy={204} r={big ? 9 : 12} fill={OUT} />
    <circle cx={cx + look * 8 + 4} cy={199} r={4} fill="#fff" />
  </>);
  return (<>
    {eye(160)}{eye(240)}
    <path d={`M130 ${158 + brow[0]} L186 ${158 - brow[0] * 0.2}`} stroke={OUT} strokeWidth={9} strokeLinecap="round" />
    <path d={`M214 ${158 - brow[1] * 0.2} L270 ${158 + brow[1]}`} stroke={OUT} strokeWidth={9} strokeLinecap="round" />
    {mouth[expr]}
    {(expr === 'cry') && <><path d="M150 228 q-6 40 2 70" stroke="#7CC4FF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} /><path d="M250 228 q6 40 -2 70" stroke="#7CC4FF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} /></>}
  </>);
};
// pose: arms angles (deg) for upper/forearm; hold phone in right hand
const Arm: React.FC<{sx: number; sy: number; a1: number; a2: number; sleeve: string}> = ({sx, sy, a1, a2, sleeve}) => {
  const L = 115; const r1 = a1 * Math.PI / 180, r2 = (a1 + a2) * Math.PI / 180;
  const ex = sx + Math.sin(r1) * L, ey = sy + Math.cos(r1) * L; const hx = ex + Math.sin(r2) * L, hy = ey + Math.cos(r2) * L;
  return (<g>
    <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={OUT} strokeWidth={50} strokeLinecap="round" /><line x1={sx} y1={sy} x2={ex} y2={ey} stroke={sleeve} strokeWidth={40} strokeLinecap="round" />
    <line x1={ex} y1={ey} x2={hx} y2={hy} stroke={OUT} strokeWidth={46} strokeLinecap="round" /><line x1={ex} y1={ey} x2={hx} y2={hy} stroke={sleeve} strokeWidth={36} strokeLinecap="round" />
    <circle cx={ex} cy={ey} r={21} fill={sleeve} stroke={OUT} strokeWidth={5} />
    <circle cx={hx} cy={hy} r={27} fill={SKIN} stroke={OUT} strokeWidth={5} />
  </g>);
};
export const Guy: React.FC<{expr: Expr; x: number; y: number; sc?: number; look?: number; armL?: [number, number]; armR?: [number, number]; phone?: string; sweat?: boolean; fist?: boolean; hoodie?: string; hair?: 'spiky' | 'side'; shake?: number; lean?: number}> = ({expr, x, y, sc = 1, look = 0, armL = [10, 5], armR = [-10, -5], phone, sweat, hoodie = '#2A2E36', hair = 'spiky', shake = 0, lean = 0}) => {
  const f = useCurrentFrame(); const br = Math.sin(f / 14) * 3; const sh = shake ? Math.sin(f * 2.3) * shake : 0;
  return (<div style={{position: 'absolute', left: x - 200 * sc + sh, top: y, width: 400 * sc, height: 760 * sc, transform: `rotate(${lean}deg)`, transformOrigin: '50% 90%'}}>
    <svg viewBox="0 0 400 760" width={400 * sc} height={760 * sc} style={{overflow: 'visible'}}>
      {/* body */}
      <path d={`M60 ${760} L70 470 q10 -70 130 -78 q120 8 130 78 L340 760 z`} fill={hoodie} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <path d="M150 400 q50 40 100 0" stroke="#1A1D23" strokeWidth={10} fill="none" />
      <path d="M185 420 l-6 70 M215 420 l6 70" stroke={TX2} strokeWidth={5} strokeLinecap="round" />
      <Arm sx={95} sy={480} a1={armL[0]} a2={armL[1]} sleeve={hoodie} />
      {/* neck + head */}
      <rect x={176} y={318 + br} width={48} height={60} fill={SKIN2} stroke={OUT} strokeWidth={5} />
      <g transform={`translate(0 ${br})`}>
        <ellipse cx={200} cy={210} rx={118} ry={132} fill={SKIN} stroke={OUT} strokeWidth={6} />
        <ellipse cx={84} cy={220} rx={18} ry={28} fill={SKIN} stroke={OUT} strokeWidth={5} /><ellipse cx={316} cy={220} rx={18} ry={28} fill={SKIN} stroke={OUT} strokeWidth={5} />
        {hair === 'spiky'
          ? <path d="M84 170 q-6 -96 70 -112 l10 -30 l26 26 l22 -34 l18 32 l28 -24 l6 34 q70 22 62 108 q-30 -46 -84 -50 q-60 -4 -110 22 q-26 14 -48 28 z" fill="#15171B" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          : <path d="M84 176 q-10 -110 116 -116 q128 6 118 118 q-40 -60 -120 -58 q-50 0 -70 24 q-30 10 -44 32 z" fill="#1E1A17" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />}
        <Face expr={expr} look={look} />
        {sweat && <path d={`M300 ${130 + ((f * 3) % 60)} q12 22 0 32 q-12 -10 0 -32 z`} fill="#8ED1FF" stroke={OUT} strokeWidth={4} />}
        {sweat && <path d={`M96 ${150 + ((f * 2.4 + 20) % 60)} q10 18 0 26 q-10 -8 0 -26 z`} fill="#8ED1FF" stroke={OUT} strokeWidth={4} />}
      </g>
      <Arm sx={305} sy={480} a1={armR[0]} a2={armR[1]} sleeve={hoodie} />
      {phone && (() => { const r1 = armR[0] * Math.PI / 180, r2 = (armR[0] + armR[1]) * Math.PI / 180; const hx = 305 + Math.sin(r1) * 115 + Math.sin(r2) * 115, hy = 480 + Math.cos(r1) * 115 + Math.cos(r2) * 115; return (
        <g transform={`translate(${hx - 48} ${hy - 150})`}><rect x={0} y={0} width={96} height={170} rx={16} fill="#0D0F12" stroke={OUT} strokeWidth={5} /><rect x={8} y={12} width={80} height={146} rx={8} fill={phone} opacity={0.85} /><circle cx={48} cy={170} r={26} fill={SKIN} stroke={OUT} strokeWidth={5} /></g>); })()}
    </svg>
    {phone && <div style={{position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, background: `radial-gradient(circle at 75% 45%, ${phone}33, transparent 45%)`, pointerEvents: 'none'}} />}
  </div>);
};

// ---------- UI pieces ----------
const PhoneUI: React.FC<{x: number; y: number; w?: number; children: React.ReactNode; a?: number; glow?: string; tilt?: number}> = ({x, y, w = 640, children, a = 1, glow, tilt = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: w * 1.9, borderRadius: 70, background: '#050608', border: `10px solid #1F232B`, boxShadow: `0 50px 120px rgba(0,0,0,0.8)${glow ? `, 0 0 120px ${glow}66` : ''}`, opacity: a, transform: `perspective(1800px) rotateX(${tilt}deg) translateY(${(1 - a) * 80}px) scale(${0.92 + 0.08 * a})`, overflow: 'hidden', fontFamily: F, color: TX}}>
    <div style={{position: 'absolute', left: '50%', top: 18, width: 140, height: 34, marginLeft: -70, borderRadius: 20, background: '#000'}} />
    {children}
  </div>);
const Candles: React.FC<{n: number; seed: number; drawTo: number; trend?: number; crashFrom?: number; crashK?: number; swing?: number; w: number; h: number; red?: boolean}> = ({n, seed, drawTo, trend = 1, crashFrom = 999, crashK = 0, swing, w, h}) => {
  const cw = w / n; let p = 0.45; const out: React.ReactNode[] = [];
  for (let i = 0; i < n && i < drawTo; i++) {
    const r = Math.sin(seed * 12.9 + i * 78.2) * 43758.5; const rnd = r - Math.floor(r);
    let d = (rnd - 0.42) * 0.07 * trend; if (i >= crashFrom) d = -0.16 * crashK - rnd * 0.02;
    const o = p, c = Math.min(0.97, Math.max(0.03, p + d)); p = c;
    const hi = Math.max(o, c) + rnd * 0.03, lo = Math.min(o, c) - rnd * 0.03; const up = c >= o; const col = up ? GR : RD;
    const Y = (v: number) => h - v * h;
    out.push(<g key={i}><line x1={i * cw + cw / 2} x2={i * cw + cw / 2} y1={Y(hi)} y2={Y(lo)} stroke={col} strokeWidth={3} /><rect x={i * cw + cw * 0.18} y={Y(Math.max(o, c))} width={cw * 0.64} height={Math.max(4, Math.abs(Y(o) - Y(c)))} fill={col} rx={2} /></g>);
  }
  return <svg width={w} height={h} style={{overflow: 'visible'}}>{swing !== undefined && <><line x1={0} x2={w} y1={h - swing * h} y2={h - swing * h} stroke={RD} strokeWidth={4} strokeDasharray="16 12" /><text x={w - 10} y={h - swing * h - 14} fill={RD} fontFamily={MONO} fontSize={30} textAnchor="end">SWING HIGH</text></>}{out}</svg>;
};
const Bubble: React.FC<{x: number; y: number; w: number; t: string; a: number; tail?: 'l' | 'r'; light?: boolean}> = ({x, y, w, t, a, tail = 'l', light}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, padding: '30px 38px', borderRadius: 36, background: light ? '#D7DBE2' : 'rgba(27,31,38,0.92)', border: `3px solid ${light ? '#9CA3AF' : BRD}`, color: light ? '#111418' : TX, fontFamily: F, fontWeight: 800, fontSize: 46, lineHeight: 1.25, opacity: a, transform: `scale(${a})`, transformOrigin: tail === 'l' ? '10% 110%' : '90% 110%', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
    {t}<div style={{position: 'absolute', bottom: -26, [tail === 'l' ? 'left' : 'right']: 60, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: `28px solid ${light ? '#D7DBE2' : 'rgba(27,31,38,0.92)'}`}} /></div>);
const money = (v: number, cur: string) => `${cur}${Math.round(v).toLocaleString('en-IN')}`;

// ---------- captions (bottom) ----------
const GREEN_W = /(profit|double|paisa|paise|₹|\$|green|jeet|lakh|hazaar|plus)/i, RED_W = /(loss|khatam|stop|crash|nahi|news|trap|red|gaya|bacha|zero|maut|danger|khatarnak)/i;
const Caps: React.FC<{W: [number, string][]; breaks: number[]}> = ({W, breaks}) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const B = new Set(breaks); const G: [number, number][] = []; let st = 0;
  for (let i = 1; i <= W.length; i++) if (i === W.length || B.has(W[i][0]) || i - st >= 3) { G.push([st, i]); st = i; }
  let i = -1; W.forEach(([a], j) => { if (t >= a - 0.08) i = j; }); if (i < 0) return null;
  const g = G.find(([a, b]) => i >= a && i < b)!; const g0 = s(W[g[0]][0]); const a = Math.min(1, sp(f, g0 - 2));
  if (t > W[W.length - 1][0] + 1.2) return null;
  return (<div style={{position: 'absolute', left: 50, right: 50, top: 1520, textAlign: 'center', zIndex: 50, transform: `translateY(${(1 - a) * 18}px)`, opacity: a}}>
    {W.slice(g[0], g[1]).map(([, w], j) => { const cur = g[0] + j === i; const c = GREEN_W.test(w) ? GR : RED_W.test(w) ? RD : '#F3F4F6'; return (
      <span key={j} style={{display: 'inline-block', margin: '0 16px', fontFamily: F, fontWeight: 800, fontSize: 64, textTransform: 'uppercase', letterSpacing: -1, color: c, transform: `scale(${cur ? 1.12 : 1})`, textShadow: `0 6px 0 #000, 0 0 ${cur ? 30 : 0}px ${c}88`, WebkitTextStroke: '2px #05060a'}}>{w}</span>); })}
  </div>);
};
const LikePill: React.FC<{at: number; end: number; txt: string}> = ({at, end, txt}) => { const f = useCurrentFrame(); if (f < at - 5 || f > end + 10) return null; const a = Math.min(k(f, at - 5, at + 8), 1 - k(f, end, end + 10)); return (
  <div style={{position: 'absolute', left: 0, right: 0, top: 230, display: 'flex', justifyContent: 'center', zIndex: 60, opacity: a, transform: `translateY(${(1 - a) * -40}px) scale(${0.9 + 0.1 * a})`}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 22, padding: '22px 40px', borderRadius: 80, background: 'rgba(38,43,53,0.78)', border: '2px solid rgba(229,231,235,0.25)', boxShadow: '0 20px 60px rgba(0,0,0,0.6), inset 0 2px 0 rgba(255,255,255,0.15)', fontFamily: F, fontWeight: 800, fontSize: 38, color: TX}}>
      <span style={{fontSize: 52, transform: `scale(${1 + 0.25 * Math.max(0, Math.sin((f - at) / 4))})`, color: RD}}>♥</span>{txt}<span style={{background: '#E5E7EB', color: '#111418', padding: '8px 22px', borderRadius: 30, fontSize: 32}}>FOLLOW</span>
    </div></div>); };

// ---------- scenes ----------
type SP = {f0: number; f1: number; p: AshProps};
const S1: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); const t = f - f0; const flash = Math.floor(t / 4) % 2 === 0 && t < 40;
  const v = interpolate(t, [10, 45], [p.num.stake, p.num.left], {...CL, easing: E});
  return (<><Bg red={0.9} /><Guy expr="fear" x={540} y={700} sc={1.3} armR={[-30, -110]} phone={RD} sweat shake={4} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 150, color: flash ? RD : '#ff8a8a', textShadow: `0 0 60px ${RD}`, transform: `scale(${1 + 0.04 * Math.sin(t)})`}}>{money(v, p.txt.cur)}</div>
    <Txt y={460} t={p.txt.hookSub} size={52} c={TX2} a={k(f, f0 + 15, f0 + 25)} /></>); };
const S2: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); const t = f - f0; const v = interpolate(t, [5, 70], [0, p.num.demo], CL); return (<><Bg />
  <PhoneUI x={220} y={170} a={k(f, f0, f0 + 12)} glow={GR} tilt={6 - 6 * k(f, f0, f0 + 60)}>
    <div style={{position: 'absolute', left: 40, top: 90, fontSize: 34, color: TX2, fontWeight: 700}}>{p.txt.demoLabel || 'XAUUSD · DEMO'}</div>
    <div style={{position: 'absolute', left: 40, top: 140, fontFamily: MONO, fontSize: 96, color: GR, textShadow: `0 0 40px ${GR}`}}>+${v.toFixed(0)}</div>
    <div style={{position: 'absolute', left: 40, top: 300}}><Candles n={22} seed={3} drawTo={Math.floor(t / 2.5) + 4} trend={2.4} w={540} h={560} /></div>
    <div style={{position: 'absolute', left: 40, bottom: 60, right: 40, height: 100, borderRadius: 24, background: GR, color: '#03150a', fontWeight: 800, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{p.txt.demoBtn || 'DEMO ACCOUNT'}</div>
  </PhoneUI></>); };
const S3: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); return (<><Bg /><div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 45%, ${GR}22, transparent 50%)`}} />
  <Guy expr="greedy" x={540} y={520 - 30 * k(f, f0, f0 + 40)} sc={1.45} armR={[-210, -20]} armL={[20, 10]} look={0.5} />
  <Txt y={250} t={p.txt.boast} size={90} c={GR} a={k(f, f0 + 8, f0 + 18)} glow /></>); };
const S4: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); const a1 = k(f, f0 + 3, f0 + 15), a2 = k(f, f0 + 20, f0 + 32), box = k(f, f0 + 45, f0 + 65);
  return (<><Bg /><div style={{position: 'absolute', left: 0, right: 0, top: 1150, height: 770, background: `linear-gradient(${A2}, ${A1})`, borderTop: `3px solid ${BRD}`}} />
    <Card x={90} y={240} w={900} h={420} a={a1}><div style={{padding: 50}}><div style={{fontSize: 36, color: TX2, fontWeight: 700}}>{p.txt.billLabel}</div><div style={{fontSize: 62, fontWeight: 800, marginTop: 14}}>{p.txt.billTitle}</div><div style={{fontFamily: MONO, fontSize: 110, color: RD, marginTop: 30}}>{money(p.num.stake, p.txt.cur)}</div><div style={{fontSize: 36, color: TX2, marginTop: 10}}>{p.txt.billDue}</div></div>
      <div style={{position: 'absolute', left: 36, top: 228, width: 520 * box, height: 150, border: `6px solid ${RD}`, borderRadius: 20, boxShadow: `0 0 40px ${RD}`}} /></Card>
    <Card x={90} y={720} w={900} h={330} a={a2}><div style={{padding: 50}}><div style={{fontSize: 36, color: TX2, fontWeight: 700}}>{p.txt.bankLabel}</div><div style={{fontFamily: MONO, fontSize: 100, marginTop: 20}}>{money(p.num.stake + p.num.extra, p.txt.cur)}</div><div style={{fontSize: 34, color: TX2}}>{p.txt.bankSub}</div></div></Card></>); };
const S5: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); return (<><Bg slate />
  <div style={{position: 'absolute', left: 0, right: 0, top: 1100, height: 820, background: '#262B35'}} />
  <svg style={{position: 'absolute', left: 60, top: 520}} width={960} height={600}><rect x={0} y={0} width={960} height={80} rx={14} fill="#3B4252" stroke={OUT} strokeWidth={5} /><text x={480} y={56} fill={TX} fontFamily={F} fontWeight={800} fontSize={44} textAnchor="middle">{p.txt.tapri || 'CHAI TAPRI ☕'}</text><rect x={40} y={80} width={20} height={520} fill="#2B303B" /><rect x={900} y={80} width={20} height={520} fill="#2B303B" /><rect x={80} y={430} width={800} height={30} rx={8} fill="#3B4252" stroke={OUT} strokeWidth={4} />{[0, 1, 2].map((i) => <g key={i}><rect x={300 + i * 140} y={370} width={50} height={60} rx={8} fill="#E5E7EB" stroke={OUT} strokeWidth={4} /><path d={`M${310 + i * 140} ${350 - ((f + i * 10) % 30)} q10 -15 0 -30`} stroke="#9CA3AF" strokeWidth={4} fill="none" opacity={0.6} /></g>)}</svg>
  <Guy expr="smile" x={330} y={840 - 20 * k(f, f0, f0 + 20)} sc={1.0} hoodie="#2A2E36" armR={[-30, -60]} />
  <Guy expr="neutral" x={760} y={860 - 20 * k(f, f0, f0 + 20)} sc={0.98} hoodie="#4B5263" hair="side" look={-1} armL={[30, 60]} /></>); };
const S6: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); return (<><Bg slate />
  <Guy expr="warn" x={540} y={620 - 20 * k(f, f0, f0 + 15)} sc={1.4} hoodie="#4B5263" hair="side" armR={[-210, -10]} armL={[20, 5]} />
  <Bubble x={90} y={200} w={900} t={p.txt.friendLine} a={Math.min(1, sp(f, f0 + 6))} tail="r" light /></>); };
const S7: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); const flip = k(f, f0 + 8, f0 + 24); const v = interpolate(f - f0, [20, 60], [p.num.stake, p.num.stake * 2], CL);
  return (<><Bg /><div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 45%, ${GR}2a, transparent 55%)`}} />
    <Card x={240} y={330} w={600} h={460} a={1}><div style={{height: 120, background: RD, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50, fontWeight: 800, color: '#fff'}}>{p.txt.calMonth}</div>
      <div style={{fontFamily: MONO, fontSize: 200, textAlign: 'center', marginTop: 30, transform: `rotateX(${(1 - flip) * 90}deg)`}}>{flip < 0.5 ? p.txt.calA : p.txt.calB}</div></Card>
    <div style={{position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center', fontFamily: MONO, fontSize: 150, color: GR, textShadow: `0 0 60px ${GR}`}}>{money(v, p.txt.cur)}</div>
    <Txt y={1080} t={p.txt.dream} size={66} c={TX} a={k(f, f0 + 30, f0 + 42)} /></>); };
const S8: React.FC<SP> = ({f0, f1, p}) => { const f = useCurrentFrame(); const tapAt = f0 + Math.min(45, Math.round((f1 - f0) * 0.55)); const paid = f > tapAt + 6;
  return (<><Bg /><PhoneUI x={220} y={170} a={k(f, f0, f0 + 12)}>
    <div style={{position: 'absolute', left: 40, top: 100, fontSize: 42, fontWeight: 800}}>{p.txt.payTitle || 'UPI Pay'}</div><div style={{position: 'absolute', left: 40, top: 160, fontSize: 30, color: TX2}}>{p.txt.payTo || 'to: TradeX Wallet (demo → live)'}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: MONO, fontSize: 120}}>{money(p.num.stake, p.txt.cur)}</div>
    <div style={{position: 'absolute', left: 40, right: 40, top: 620, padding: 30, borderRadius: 24, background: A1, border: `2px solid ${BRD}`, fontSize: 32, color: TX2}}>{p.txt.payNote}</div>
    {paid ? <div style={{position: 'absolute', left: 40, right: 40, bottom: 80, height: 130, borderRadius: 30, background: GR, color: '#03150a', fontWeight: 800, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓ PAID</div>
      : <div style={{position: 'absolute', left: 40, right: 40, bottom: 80, height: 130, borderRadius: 30, background: '#E5E7EB', color: '#111418', fontWeight: 800, fontSize: 56, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>PAY</div>}
  </PhoneUI><Tap x={540} y={1300} at={tapAt} /></>); };
const S9: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); const t = f - f0; const sec = t * 6; return (<><Bg />
  <svg style={{position: 'absolute', left: 240, top: 300}} width={600} height={600}><circle cx={300} cy={300} r={270} fill={A2} stroke="#9CA3AF" strokeWidth={14} />{Array.from({length: 12}).map((_, i) => <line key={i} x1={300} y1={50} x2={300} y2={i % 3 ? 80 : 100} stroke={TX2} strokeWidth={8} transform={`rotate(${i * 30} 300 300)`} />)}
    <line x1={300} y1={300} x2={300} y2={150} stroke={TX} strokeWidth={14} strokeLinecap="round" transform={`rotate(${255 + t * 0.05} 300 300)`} /><line x1={300} y1={300} x2={300} y2={95} stroke={TX} strokeWidth={9} strokeLinecap="round" transform={`rotate(${180 + t * 0.6} 300 300)`} /><line x1={300} y1={300} x2={300} y2={80} stroke={RD} strokeWidth={4} transform={`rotate(${sec} 300 300)`} /><circle cx={300} cy={300} r={16} fill={TX} /></svg>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1000, height: 90, overflow: 'hidden', background: A1, borderTop: `2px solid ${BRD}`, borderBottom: `2px solid ${BRD}`}}><div style={{whiteSpace: 'nowrap', fontFamily: MONO, fontSize: 52, color: TX, lineHeight: '90px', transform: `translateX(${1080 - t * 14}px)`}}>{(p.txt.ticker + '   •   ').repeat(4)}</div></div></>); };
const S10: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); const t = f - f0; return (<><Bg />
  <Card x={60} y={220} w={960} h={1000}><div style={{position: 'absolute', left: 40, top: 30, fontSize: 40, fontWeight: 800}}>{p.txt.pair || 'XAUUSD'} · 1m <span style={{color: GR}}>LIVE</span></div>
    <div style={{position: 'absolute', left: 40, top: 130, transform: `scale(${1 + 0.06 * k(f, f0, f0 + 90)})`, transformOrigin: '90% 30%'}}><Candles n={26} seed={7} drawTo={Math.floor(t / 2) + 8} trend={1.6} swing={0.86} w={880} h={800} /></div></Card>
  <Txt y={1260} t={p.txt.swingTxt} size={56} c={RD} a={k(f, f0 + 20, f0 + 30)} /></>); };
const S11: React.FC<SP> = ({f0, f1, p}) => { const f = useCurrentFrame(); const oval = k(f, f0 + 18, f0 + 36); const tapAt = f1 - 14;
  return (<><Bg /><PhoneUI x={220} y={170} a={k(f, f0, f0 + 10)}>
    <div style={{position: 'absolute', left: 40, top: 100, fontSize: 40, fontWeight: 800}}>New Order · {p.txt.pair || 'XAUUSD'}</div>
    {(p.txt.orderRows ? p.txt.orderRows.split(';').map((r) => { const [a, b, c] = r.split('|'); return [a, b, c === 'g' ? GR : c === 'r' ? RD : TX]; }) : [['Volume', p.txt.lot, TX], ['Take Profit', 'DOUBLE 🤑', GR], ['STOP LOSS', 'NONE', RD]]).map(([l, v, c], i) => <div key={i} style={{position: 'absolute', left: 40, right: 40, top: 220 + i * 170, height: 140, borderRadius: 24, background: A1, border: `2px solid ${BRD}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 36px', fontSize: 40, fontWeight: 800}}><span style={{color: TX2}}>{l}</span><span style={{color: c as string, fontFamily: MONO}}>{v}</span></div>)}
    <svg style={{position: 'absolute', left: 20, top: 545}} width={600} height={180}><ellipse cx={300} cy={90} rx={280} ry={78} fill="none" stroke={RD} strokeWidth={8} strokeDasharray={1800} strokeDashoffset={1800 * (1 - oval)} transform="rotate(-3 300 90)" /></svg>
    <div style={{position: 'absolute', left: 40, right: 40, bottom: 80, height: 140, borderRadius: 30, background: p.txt.orderBtn === 'SELL' ? RD : GR, color: '#03150a', fontWeight: 800, fontSize: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: f > tapAt ? `0 0 60px ${GR}` : 'none'}}>{p.txt.orderBtn || 'BUY'}</div>
  </PhoneUI><Tap x={540} y={1330} at={tapAt} /></>); };
const S12: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); const v = interpolate(f - f0, [0, 90], [0, p.num.floatProfit], CL); return (<><Bg />
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 40%, ${GR}20, transparent 55%)`}} />
  <Guy expr="smile" x={540} y={600} sc={1.35} lean={-6} armR={[-30, -110]} phone={GR} armL={[40, 70]} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 240, textAlign: 'center', fontFamily: MONO, fontSize: 130, color: GR, textShadow: `0 0 50px ${GR}`}}>+{money(v, p.txt.cur)}</div></>); };
const S13: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); const t = f - f0; return (<><Bg />
  <div style={{position: 'absolute', left: -200, top: 200, transform: `scale(${1.6 + 0.2 * k(f, f0, f0 + 80)})`, transformOrigin: '80% 20%'}}><Candles n={26} seed={7} drawTo={30} trend={1.6} swing={0.86} w={880} h={800} /></div>
  <div style={{position: 'absolute', left: 120, right: 120, top: 1180, padding: '26px 30px', borderRadius: 20, background: 'rgba(239,68,68,0.12)', border: `4px solid ${RD}`, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 76, color: RD, opacity: k(f, f0 + 18, f0 + 26), transform: `scale(${1 + 0.05 * Math.sin(t / 3)})`, boxShadow: `0 0 50px ${RD}66`}}>⚠ {p.txt.trapLabel || 'LIQUIDITY TRAP'}</div></>); };
const S14: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); const t = f - f0; const sh = t > 10 && t < 40 ? Math.sin(t * 3) * 14 : 0; return (<><Bg red={1} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 200, display: 'flex', justifyContent: 'center'}}><div style={{padding: '20px 40px', borderRadius: 18, background: RD, color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 50, opacity: Math.floor(t / 5) % 2 ? 1 : 0.7}}>🚨 {p.txt.newsLabel || 'US NEWS · 8:30 AM ET'}</div></div>
  <div style={{position: 'absolute', left: 90 + sh, top: 360}}><Candles n={26} seed={7} drawTo={30} trend={1.6} crashFrom={20} crashK={k(f, f0 + 8, f0 + 30)} swing={0.86} w={900} h={1000} /></div></>); };
const S15: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); const v = interpolate(f - f0, [0, 100], [p.num.stake, p.num.left * 2.2], {...CL, easing: Easing.in(Easing.quad)}); return (<><Bg red={0.8} />
  <PhoneUI x={220} y={170} glow={RD} tilt={0}>
    <div style={{position: 'absolute', left: 40, top: 100, fontSize: 38, color: TX2, fontWeight: 700}}>{p.txt.equityLabel || 'LIVE EQUITY'}</div>
    <div style={{position: 'absolute', left: 40, top: 160, fontFamily: MONO, fontSize: 110, color: RD, textShadow: `0 0 40px ${RD}`}}>{money(v, p.txt.cur)}</div>
    <div style={{position: 'absolute', left: 40, top: 330}}><Candles n={18} seed={11} drawTo={18} trend={1} crashFrom={6} crashK={0.5} w={540} h={520} /></div>
    <div style={{position: 'absolute', left: 40, right: 40, bottom: 80, height: 120, borderRadius: 24, border: `4px solid ${RD}`, color: RD, fontWeight: 800, fontSize: 50, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{p.txt.slLabel || 'SL: NONE'}</div>
  </PhoneUI></>); };
const S16: React.FC<SP> = () => { const f = useCurrentFrame(); return (<><Bg red={1} />
  <div style={{position: 'absolute', left: 540 - 560, top: 120, transform: `scale(${1 + 0.02 * Math.sin(f / 2)})`}}><Guy expr="shock" x={560} y={0} sc={2.8} sweat shake={3} /></div>
  <AbsoluteFill style={{border: `${18 + 8 * Math.sin(f / 3)}px solid ${RD}`, opacity: 0.8}} /></>); };
const S17: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); const dark = 1 - k(f, f0, f0 + 12); return (<><Bg />
  <div style={{position: 'absolute', left: 60, right: 60, top: 300, height: 1000, borderRadius: 40, background: `linear-gradient(${A2}, ${A1})`, border: `3px solid ${BRD}`}} />
  <div style={{position: 'absolute', left: 140, top: 820, width: 380, height: 240, borderRadius: 16, background: '#3B4252', border: `4px solid ${OUT}`, transform: 'rotate(-8deg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 800, fontSize: 34, color: TX2}}>{p.txt.envelope}</div>
  <div style={{position: 'absolute', left: 560, top: 720, width: 300, height: 540, borderRadius: 40, background: '#050608', border: `8px solid #1F232B`, transform: 'rotate(6deg)', boxShadow: `0 0 80px ${RD}55`}}><div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', fontFamily: MONO, fontSize: 58, color: RD}}>{money(p.num.left, p.txt.cur)}</div></div>
  <Txt y={430} t={p.txt.khatam} size={170} c={RD} a={k(f, f0 + 14, f0 + 26)} glow />
  <AbsoluteFill style={{background: '#000', opacity: dark}} /></>); };
const S18: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); const open = k(f, f0, f0 + 30); return (<><AbsoluteFill style={{background: '#06070A'}} />
  <div style={{position: 'absolute', left: 340, top: 300, width: 400, height: 1000, background: '#0E1014', border: `4px solid #1F232B`}} />
  <div style={{position: 'absolute', left: 340, top: 300, width: 400 * open * 0.6, height: 1000, background: 'linear-gradient(90deg, #C9C3B4, #8E8A80)', boxShadow: '0 0 120px rgba(220,210,190,0.45)'}} />
  <div style={{position: 'absolute', left: 340, top: 1300, width: 900, height: 600, background: `linear-gradient(170deg, rgba(220,210,190,${0.25 * open}), transparent 60%)`, clipPath: 'polygon(0 0, 30% 0, 100% 100%, 0 100%)'}} />
  <svg style={{position: 'absolute', left: 360, top: 520, opacity: open}} width={220} height={780} viewBox="0 0 220 780"><circle cx={110} cy={90} r={70} fill="#0A0B0E" /><path d="M20 780 L30 230 q80 -60 160 0 L200 780 z" fill="#0A0B0E" /></svg>
  <Bubble x={420} y={160} w={600} t={p.txt.parentLine} a={Math.min(1, sp(f, f0 + 20))} tail="l" light /></>); };
const S19: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); return (<><AbsoluteFill style={{background: '#06070A'}} />
  <svg style={{position: 'absolute', left: 340, top: 640}} width={400} height={1280} viewBox="0 0 400 1280"><circle cx={200} cy={140} r={120} fill="#0B0C0F" stroke="#2A2E36" strokeWidth={4} /><path d="M40 1280 L60 330 q140 -90 280 0 L360 1280 z" fill="#0B0C0F" stroke="#2A2E36" strokeWidth={4} /></svg>
  <Txt y={260} t={p.txt.howLine1} size={86} c={TX} a={k(f, f0 + 4, f0 + 14)} />
  <Txt y={420} t={p.txt.howLine2} size={110} c={RD} a={k(f, f0 + 16, f0 + 26)} glow /></>); };
const S20: React.FC<SP> = ({f0, f1, p}) => { const f = useCurrentFrame(); const mid = (f0 + f1) / 2; const bulb = k(f, mid, mid + 10); return (<><Bg />
  <Guy expr={f < mid ? 'fear' : 'smirk'} x={540} y={700} sc={1.4} look={f < mid ? 0 : 0.6} />
  <div style={{position: 'absolute', left: 440, top: 200, width: 200, height: 260, opacity: bulb, transform: `scale(${0.6 + 0.4 * bulb})`, filter: `drop-shadow(0 0 ${40 + 20 * Math.sin(f / 3)}px ${RD})`}}>
    <svg viewBox="0 0 200 260" width={200} height={260}><path d="M100 10 a80 80 0 0 1 46 146 v30 h-92 v-30 a80 80 0 0 1 46 -146 z" fill={RD} stroke={OUT} strokeWidth={6} /><rect x={58} y={190} width={84} height={40} rx={8} fill="#6B7280" stroke={OUT} strokeWidth={5} /></svg></div>
  <Txt y={480} t={p.txt.ideaLabel || "DANGEROUS IDEA"} size={74} c={RD} a={bulb} glow /></>); };
const S21: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); const a = k(f, f0, f0 + 14); return (<><Bg />
  <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 44, letterSpacing: 10, color: TX2, opacity: a}}>{p.txt.series}</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 200, color: TX, opacity: a, letterSpacing: -4}}>{p.txt.partLabel || 'PART 2'}</div>
  <div style={{position: 'absolute', left: 240, right: 240, top: 640, height: 3, background: '#9CA3AF', transform: `scaleX(${a})`}} />
  <div style={{position: 'absolute', left: 100, right: 100, top: 700, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 54, lineHeight: 1.25, color: TX, opacity: k(f, f0 + 10, f0 + 22)}}>{p.txt.question}</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 1040, display: 'flex', justifyContent: 'center', opacity: k(f, f0 + 20, f0 + 30)}}><div style={{padding: '30px 60px', borderRadius: 80, background: '#E5E7EB', color: '#111418', fontFamily: F, fontWeight: 800, fontSize: 48, transform: `scale(${1 + 0.04 * Math.sin(f / 5)})`}}>{p.txt.endPill || `♥ LIKE & FOLLOW FOR ${p.txt.partLabel || 'PART 2'}`}</div></div></>); };

const S1b: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); const a = sp(f, f0 + 4); return (<><Bg />
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 42%, ${RD}26, transparent 50%)`}} />
  <Txt y={330} t={p.txt.promise1} size={64} c={TX2} a={k(f, f0, f0 + 10)} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 230, color: RD, transform: `scale(${Math.min(1.1, a)}) rotate(-3deg)`, textShadow: `0 0 80px ${RD}`, letterSpacing: -6}}>{p.txt.promise2}</div>
  <Txt y={790} t={p.txt.promise3} size={58} c={TX} a={k(f, f0 + 40, f0 + 52)} />
  <svg style={{position: 'absolute', left: 390, top: 950, opacity: k(f, f0 + 20, f0 + 30)}} width={300} height={300} viewBox="0 0 300 300"><circle cx={150} cy={150} r={130} fill="none" stroke={RD} strokeWidth={10} strokeDasharray={820} strokeDashoffset={820 * (1 - k(f, f0 + 20, f0 + 50))} /><text x={150} y={200} fill={RD} fontFamily={F} fontWeight={800} fontSize={150} textAnchor="middle">?</text></svg></>); };
const S18b: React.FC<SP> = ({f0, p}) => { const f = useCurrentFrame(); const t = f - f0; const ring = Math.sin(t * 1.6) * 6; return (<><AbsoluteFill style={{background: '#06070A'}} />
  <PhoneUI x={260} y={260} w={560} a={k(f, f0, f0 + 10)} glow="#9CA3AF">
    <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontSize: 32, color: TX2}}>incoming call…</div>
    <div style={{position: 'absolute', left: 180, top: 230, width: 200, height: 200, borderRadius: 100, background: A2, border: `4px solid ${BRD}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 100, transform: `rotate(${ring}deg)`}}>👨</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', fontSize: 70, fontWeight: 800}}>{p.txt.caller}</div>
    <div style={{position: 'absolute', left: 70, bottom: 120, width: 140, height: 140, borderRadius: 70, background: RD, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>✕</div>
    <div style={{position: 'absolute', right: 70, bottom: 120, width: 140, height: 140, borderRadius: 70, background: GR, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60, transform: `scale(${1 + 0.08 * Math.abs(Math.sin(t / 5))})`}}>✆</div>
  </PhoneUI>
  <Bubble x={90} y={1180} w={900} t={p.txt.parentLine} a={Math.min(1, sp(f, f0 + 40))} tail="l" light /></>); };
const Chat: React.FC<SP> = ({f0, f1, p}) => { const f = useCurrentFrame(); const msgs = (p.txt.msgs || '').split(';').filter(Boolean).map((m) => { const i = m.indexOf('|'); return [m.slice(0, i), m.slice(i + 1)]; }); const step = Math.max(14, Math.floor((f1 - f0 - 20) / Math.max(1, msgs.length)));
  return (<><Bg /><PhoneUI x={190} y={150} w={700} a={k(f, f0, f0 + 10)}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 70, height: 120, background: A2, borderBottom: `2px solid ${BRD}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 34px'}}><div style={{width: 76, height: 76, borderRadius: 38, background: p.txt.chatColor || '#3B82F6', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40}}>{p.txt.chatIcon || '👥'}</div><div><div style={{fontSize: 38, fontWeight: 800}}>{p.txt.chatName}</div><div style={{fontSize: 26, color: TX2}}>{p.txt.chatSub || 'online'}</div></div></div>
    <div style={{position: 'absolute', left: 30, right: 30, top: 230, display: 'flex', flexDirection: 'column', gap: 22}}>{msgs.map(([who, t], i) => { const at = f0 + 10 + i * step; if (f < at) return null; const a = Math.min(1, sp(f, at)); const me = who === 'me'; return (
      <div key={i} style={{alignSelf: me ? 'flex-end' : 'flex-start', maxWidth: '82%', padding: '22px 28px', borderRadius: 28, background: me ? '#14532D' : A2, border: `2px solid ${BRD}`, fontSize: 36, fontWeight: 700, lineHeight: 1.3, color: who === 'warn' ? RD : TX, transform: `scale(${a})`, transformOrigin: me ? 'right' : 'left'}}>{t}</div>); })}</div>
  </PhoneUI></>); };
const App: React.FC<SP> = ({f0, f1, p}) => { const f = useCurrentFrame(); const rows = (p.txt.appRows || '').split(';').filter(Boolean).map((r) => r.split('|')); const tapAt = p.txt.appTap ? f0 + Math.round((f1 - f0) * 0.6) : -999; const bc = p.txt.appBigColor === 'g' ? GR : p.txt.appBigColor === 'r' ? RD : TX;
  return (<><Bg red={p.txt.appRed ? 0.6 : 0} /><PhoneUI x={220} y={170} a={k(f, f0, f0 + 10)} glow={p.txt.appRed ? RD : undefined}>
    <div style={{position: 'absolute', left: 40, top: 100, fontSize: 42, fontWeight: 800}}>{p.txt.appTitle}</div><div style={{position: 'absolute', left: 40, top: 160, fontSize: 30, color: TX2}}>{p.txt.appSub}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontFamily: MONO, fontSize: Math.min(110, Math.floor(1000 / Math.max(1, (p.txt.appBig || '').length))), whiteSpace: 'nowrap', color: bc, textShadow: `0 0 40px ${bc}66`, transform: `scale(${Math.min(1, sp(f, f0 + 6))})`}}>{p.txt.appBig}</div>
    {rows.map(([a, b, c], i) => <div key={i} style={{position: 'absolute', left: 40, right: 40, top: 470 + i * 130, height: 110, borderRadius: 22, background: A1, border: `2px solid ${BRD}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px', fontSize: 34, fontWeight: 800, opacity: k(f, f0 + 12 + i * 8, f0 + 22 + i * 8)}}><span style={{color: TX2}}>{a}</span><span style={{fontFamily: MONO, color: c === 'g' ? GR : c === 'r' ? RD : TX}}>{b}</span></div>)}
    {p.txt.appBtn && <div style={{position: 'absolute', left: 40, right: 40, bottom: 80, height: 130, borderRadius: 30, background: p.txt.appBtnColor === 'r' ? RD : GR, color: '#03150a', fontWeight: 800, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{f > tapAt + 6 && p.txt.appBtnDone ? p.txt.appBtnDone : p.txt.appBtn}</div>}
  </PhoneUI>{p.txt.appTap && <Tap x={540} y={1300} at={tapAt} />}</>); };
const MAP: {[k: string]: React.FC<SP>} = {S1, S1b, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18b, S19, S20, S21, Chat, App};
const SC = [S1, S1b, S2, S3, S4, S5, S6, S7, S9, S8, S10, S11, S12, S13, S14, S15, S16, S17, S18b, S19, S20, S21];
const Cover: React.FC<{p: AshProps}> = ({p}) => (<AbsoluteFill style={{background: BG0}}>
  <Bg red={0.5} />
  <div style={{position: 'absolute', inset: 0, background: `radial-gradient(circle at 50% 62%, ${RD}33, transparent 55%)`}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 44, letterSpacing: 12, color: TX2}}>{p.txt.series}</div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 200, display: 'flex', justifyContent: 'center'}}><div style={{padding: '18px 54px', borderRadius: 60, background: '#E5E7EB', color: '#111418', fontFamily: F, fontWeight: 800, fontSize: 64, letterSpacing: 4}}>{p.txt.epLabel}</div></div>
  <div style={{position: 'absolute', left: 50, right: 50, top: 360, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
    <div style={{textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: (p.txt.coverTopic || '').length > 14 ? 108 : 128, lineHeight: 1.0, color: TX, letterSpacing: -3, textTransform: 'uppercase', textShadow: '0 10px 30px rgba(0,0,0,0.8)'}}>{p.txt.coverTopic}</div>
    <div style={{marginTop: 36, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: MONO, fontSize: Math.min(96, Math.floor(1450 / Math.max(1, (p.txt.coverMoney || '').length))), color: RD, textShadow: `0 0 50px ${RD}`}}>{p.txt.coverMoney}</div>
  </div>
  <Guy expr="shock" x={540} y={820} sc={1.45} sweat />
</AbsoluteFill>);
export const Ash: React.FC<AshProps> = (p) => {
  loadFonts(); if ((p as any).coverOnly) return <Cover p={p} />; const f = useCurrentFrame(); const t = f / FPS;
  const seq = p.seq || p.T.map((tt, j) => ({k: '', t: tt, o: {}, j}));
  let i = 0; seq.forEach((sc, j) => { if (t >= sc.t) i = j; });
  const f0 = s(seq[i].t); const f1 = i < seq.length - 1 ? s(seq[i + 1].t) : s(p.dur);
  const C = p.seq ? MAP[seq[i].k] : SC[i]; const pp = p.seq ? {...p, txt: {...p.txt, ...(seq[i].o || {})}, num: {...p.num, ...((seq[i] as any).n || {})}} : p; const inK = k(f, f0, f0 + 7); const push = 1 + 0.03 * k(f, f0, f1, Easing.linear);
  const W = React.useMemo(() => parseWords(p.words), [p.words]);
  return (<AbsoluteFill style={{background: BG0, overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `scale(${(1.04 - 0.04 * inK) * push})`}}><C f0={f0} f1={f1} p={pp} /></AbsoluteFill>
    <AbsoluteFill style={{background: '#fff', opacity: 0.12 * (1 - k(f, f0, f0 + 4))}} />
    <LikePill at={s(p.likeAt)} end={s(p.likeEnd)} txt={p.txt.likePill} />
    <Caps W={W} breaks={p.breaks} />
  </AbsoluteFill>);
};
export const ASH_DEFAULT: AshProps = {dur: 3, words: '0.0 test', breaks: [], T: Array.from({length: 21}, (_, i) => i * 0.14), likeAt: 1, likeEnd: 2, txt: {}, num: {stake: 15000, left: 980, demo: 290, extra: 2000, floatProfit: 1800}};
