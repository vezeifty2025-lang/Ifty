import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FPS, p, spr, loadFonts} from './kit';

const RED = '#ff2e4d', GREEN = '#00e08a', GOLD = '#ffd400', CYAN = '#22d3ee', F = 'Inter, InterSB';
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const eo = (x: number) => 1 - Math.pow(1 - c01(x), 3);

const Word: React.FC<{t: number; at: number; out?: number; y: number; size?: number; color?: string; bg?: string; fg?: string; rot?: number; children: React.ReactNode}> = ({t, at, out = 999, y, size = 80, color = '#fff', bg, fg, rot = 0, children}) => {
  if (t < at || t > out) return null;
  const k = spr(t, at, 11, 260);
  const o = 1 - p(t, out - 0.2, out);
  return (<div style={{position: 'absolute', left: 50, right: 50, top: y, textAlign: 'center', opacity: o, transform: `scale(${1.6 - 0.6 * k}) rotate(${rot}deg)`, filter: `blur(${(1 - k) * 8}px)`}}>
    <span style={{fontFamily: F, fontWeight: 800, fontSize: size, color: fg ?? color, lineHeight: 1.15, letterSpacing: -1, background: bg, padding: bg ? '6px 26px' : undefined, borderRadius: 14, WebkitTextStroke: bg ? undefined : '8px #000', paintOrder: 'stroke fill', textShadow: bg ? undefined : `0 0 30px ${color}66`, textTransform: 'uppercase'}}>{children}</span>
  </div>);
};
const Flash: React.FC<{t: number; at: number; color?: string}> = ({t, at, color = '#fff'}) => (t >= at && t < at + 0.2 ? <AbsoluteFill style={{background: color, opacity: 0.55 * (1 - p(t, at, at + 0.18))}} /> : null);

// candle helper (x center, open, close, high, low in px)
const C: React.FC<{x: number; o: number; c: number; h: number; l: number; w?: number; k?: number}> = ({x, o, c, h, l, w = 56, k = 1}) => {
  const up = c < o; const col = up ? GREEN : RED;
  const top = Math.min(o, c), bh = Math.max(8, Math.abs(o - c)) * k;
  return (<g opacity={k > 0 ? 1 : 0}><line x1={x} x2={x} y1={h} y2={l} stroke={col} strokeWidth={6} /><rect x={x - w / 2} y={up ? Math.max(o, c) - bh : top} width={w} height={bh} rx={5} fill={col} style={{filter: `drop-shadow(0 0 12px ${col}88)`}} /></g>);
};
const base = [[1000, 980, 960, 1020], [980, 990, 960, 1010], [990, 960, 945, 1000], [960, 970, 940, 985], [970, 950, 935, 980]];
const Hook: React.FC<{l: number}> = ({l}) => {
  const g = eo((l - 0.4) / 0.8);
  return (<svg width={1080} height={1920} style={{position: 'absolute'}}>
    {base.map((b, i) => <C key={i} x={200 + i * 90} o={b[0]} c={b[1]} h={b[2]} l={b[3]} />)}
    <C x={650} o={960} c={960 - 360 * g} h={960 - 380 * g} l={985} w={90} />
  </svg>);
};
const Resist: React.FC<{l: number}> = ({l}) => {
  const g = eo((l - 0.3) / 0.8);
  return (<svg width={1080} height={1920} style={{position: 'absolute'}}>
    <line x1={90} x2={990} y1={700} y2={700} stroke={RED} strokeWidth={8} strokeDasharray="26 16" />
    <text x={990} y={680} textAnchor="end" fontFamily="Anton" fontSize={52} fill={RED}>RESISTANCE</text>
    {base.map((b, i) => <C key={i} x={200 + i * 90} o={b[0]} c={b[1]} h={b[2]} l={b[3]} />)}
    <C x={650} o={960} c={960 - 250 * g} h={960 - 255 * g} l={985} w={90} />
    {l > 1.4 && <g opacity={spr(l, 1.4)}><circle cx={650} cy={705} r={90} fill="none" stroke={GOLD} strokeWidth={10} /><text x={800} y={560} fontFamily="Anton" fontSize={80} fill={GOLD}>STOP!</text></g>}
  </svg>);
};
const Wick: React.FC<{l: number}> = ({l}) => {
  const g = eo((l - 0.3) / 0.9);
  return (<svg width={1080} height={1920} style={{position: 'absolute'}}>
    {base.map((b, i) => <C key={i} x={200 + i * 90} o={b[0]} c={b[1]} h={b[2]} l={b[3]} />)}
    <C x={650} o={960} c={860} h={960 - 400 * g} l={985} w={90} />
    {l > 1.3 && <g opacity={spr(l, 1.3)}><path d="M 820 520 Q 760 560 690 600" stroke={GOLD} strokeWidth={9} fill="none" markerEnd="" /><text x={760} y={500} fontFamily="Anton" fontSize={64} fill={GOLD}>SELLERS</text></g>}
  </svg>);
};
const Pullback: React.FC<{l: number}> = ({l}) => {
  const pts: [number, number][] = [[140, 1100], [300, 860], [420, 960], [520, 920], [640, 760], [760, 820], [900, 600]];
  const n = c01(l / 2.4) * (pts.length - 1);
  const shown = pts.slice(0, Math.floor(n) + 1);
  const last = pts[Math.min(pts.length - 1, Math.floor(n) + 1)], f = n - Math.floor(n);
  const tip = shown[shown.length - 1];
  const cur: [number, number] = [tip[0] + (last[0] - tip[0]) * f, tip[1] + (last[1] - tip[1]) * f];
  return (<svg width={1080} height={1920} style={{position: 'absolute'}}>
    <polyline points={[...shown, cur].map(q => q.join(',')).join(' ')} fill="none" stroke={GREEN} strokeWidth={12} strokeLinejoin="round" style={{filter: `drop-shadow(0 0 14px ${GREEN})`}} />
    {n > 2 && <g opacity={spr(l, 0.9)}><circle cx={420} cy={960} r={46} fill="none" stroke={GOLD} strokeWidth={9} /><text x={420} y={1070} textAnchor="middle" fontFamily="Anton" fontSize={56} fill={GOLD}>ENTRY ✓</text></g>}
  </svg>);
};

export const Fomo: React.FC<{T: number[]; dur: number}> = ({T}) => {
  loadFonts();
  const t = useCurrentFrame() / FPS;
  const [h, pr, a, b, c, cta] = T;
  const beats = [0, 1.2, pr, a, b, c, cta];
  const punch = beats.reduce((m, x) => m + (t >= x && t < x + 0.35 ? (1 - (t - x) / 0.35) * 0.06 : 0), 0);
  const shake = t > 1.6 && t < 2.0 ? Math.sin(t * 95) * 14 * (2.0 - t) / 0.4 : 0;
  const glow = t < pr ? GREEN : t < a ? CYAN : t < cta ? RED : GOLD;
  return (
    <AbsoluteFill style={{background: '#050507', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, ${glow}30 0%, transparent 60%)`}} />
      <svg width={1080} height={1920} style={{position: 'absolute', opacity: 0.1}}>{Array.from({length: 20}).map((_, i) => <line key={i} x1={0} x2={1080} y1={(i * 110 + t * 60) % 2200 - 100} y2={(i * 110 + t * 60) % 2200 - 100} stroke="#fff" strokeWidth={2} />)}</svg>
      <AbsoluteFill style={{transform: `scale(${1 + punch}) translateX(${shake}px)`}}>
        {/* HOOK */}
        {t < pr && <Hook l={t} />}
        <Word t={t} at={0} out={pr} y={200} size={74} color={GREEN}>Badi green candle?</Word>
        <Word t={t} at={0.8} out={pr} y={330} size={104}>Turant BUY? 😱</Word>
        {t > 1.6 && t < pr && <div style={{position: 'absolute', left: 540, top: 1300, transform: `translate(-50%,-50%) rotate(-5deg) scale(${spr(t, 1.6, 9, 260)})`, fontFamily: 'Anton', fontSize: 120, color: '#fff', background: RED, padding: '4px 34px', borderRadius: 14, boxShadow: '10px 10px 0 #000', whiteSpace: 'nowrap'}}>FOMO TRAP</div>}
        {/* PROMISE */}
        <Word t={t} at={pr} out={a} y={560} size={110}>3 sanket 👇</Word>
        <Word t={t} at={pr + 1.3} out={a} y={780} size={84} color={GOLD}>Teesra 90% log</Word>
        <Word t={t} at={pr + 1.8} out={a} y={900} size={84} color={GOLD}>ignore karte hain 👀</Word>
        {/* POINTS */}
        <Word t={t} at={a} out={b} y={180} size={54} bg={RED}>Sanket 1</Word>
        <Word t={t} at={a + 0.2} out={b} y={290} size={82}>Resistance ke paas?</Word>
        {t >= a && t < b && <Resist l={t - a} />}
        <Word t={t} at={b} out={c} y={180} size={54} bg={RED}>Sanket 2</Word>
        <Word t={t} at={b + 0.2} out={c} y={290} size={82}>Upar lambi wick?</Word>
        {t >= b && t < c && <Wick l={t - b} />}
        <Word t={t} at={c} out={cta} y={180} size={54} bg={GOLD} fg="#111">Sanket 3 · sabse zaroori</Word>
        <Word t={t} at={c + 0.2} out={cta} y={290} size={82}>Pullback ka wait karo</Word>
        {t >= c && t < cta && <Pullback l={t - c} />}
        <Flash t={t} at={c} color={GOLD} />
        {/* CTA */}
        <Word t={t} at={cta} y={500} size={76}>Aap bhi kood jaate ho?</Word>
        <Word t={t} at={cta + 1.0} y={800} size={68} bg="#8b5cf6">Comment me "haan" 👇</Word>
        <Word t={t} at={cta + 1.7} y={950} size={68} bg={GOLD} fg="#111">Dost ko bhejo 📤</Word>
        <Word t={t} at={cta + 2.4} y={1100} size={68} bg={RED}>Follow karo 🔔</Word>
      </AbsoluteFill>
      <Flash t={t} at={0} />
      <Flash t={t} at={1.6} color={RED} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1600, textAlign: 'center', fontFamily: 'Archivo', fontSize: 30, color: '#fff', letterSpacing: 6, opacity: 0.7}}>CHART BY IFTY</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1650, textAlign: 'center', fontFamily: 'InterSB', fontSize: 22, color: 'rgba(255,255,255,0.55)'}}>Educational only • Not financial advice</div>
    </AbsoluteFill>
  );
};
