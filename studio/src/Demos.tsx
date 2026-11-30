import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing} from 'remotion';
import {loadFonts} from './kit';

const FPS = 30, LEN = 120; // 4 s per style
const CL = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const k = (f: number, a: number, b: number, e = Easing.bezier(0.16, 1, 0.3, 1)) => interpolate(f, [a, b], [0, 1], {...CL, easing: e});
const spr = (f: number, a: number) => { const t = Math.max(0, f - a) / 8; return t <= 0 ? 0 : 1 - Math.exp(-t * 1.6) * Math.cos(t * 2.4); };

// shared price path (0..1 normalised): range, then breakout up, then pullback
const PTS = [0.55, 0.5, 0.58, 0.48, 0.56, 0.47, 0.55, 0.5, 0.4, 0.3, 0.22, 0.26, 0.15];
const path = (w: number, h: number, x0: number, y0: number, n: number) => {
  const m = Math.max(1, n * (PTS.length - 1));
  const pts: [number, number][] = [];
  for (let i = 0; i <= Math.floor(m); i++) pts.push([x0 + (i / (PTS.length - 1)) * w, y0 + PTS[i] * h]);
  const i = Math.floor(m), f = m - i;
  if (i < PTS.length - 1) pts.push([x0 + ((i + f) / (PTS.length - 1)) * w, y0 + (PTS[i] + (PTS[i + 1] - PTS[i]) * f) * h]);
  return pts;
};
const toD = (p: [number, number][]) => p.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
const Label: React.FC<{n: number; name: string; dark?: boolean}> = ({n, name, dark = true}) => (
  <div style={{position: 'absolute', left: 40, top: 40, fontFamily: 'JBMono', fontSize: 30, color: dark ? '#fff' : '#111', background: dark ? 'rgba(0,0,0,0.55)' : 'rgba(255,255,255,0.8)', padding: '8px 18px', borderRadius: 10}}>STYLE {n} · {name}</div>
);

// 1 NEON GLOW
const S1: React.FC = () => {
  const f = useCurrentFrame(); const n = k(f, 5, 80);
  const p = path(900, 700, 90, 500, n); const tip = p[p.length - 1];
  const br = f > 62;
  return (<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, #12002b, #000)'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      {Array.from({length: 14}).map((_, i) => <line key={i} x1={0} x2={1080} y1={400 + i * 70} y2={400 + i * 70} stroke="#ff00e6" strokeOpacity={0.08} />)}
      <line x1={60} x2={1020} y1={500 + 0.47 * 700} y2={500 + 0.47 * 700} stroke="#ff2e9a" strokeWidth={5} strokeDasharray="20 14" style={{filter: 'drop-shadow(0 0 10px #ff2e9a)'}} />
      <path d={toD(p)} fill="none" stroke="#00f0ff" strokeWidth={10} strokeLinejoin="round" style={{filter: 'drop-shadow(0 0 18px #00f0ff) drop-shadow(0 0 40px #00f0ff)'}} />
      <circle cx={tip[0]} cy={tip[1]} r={16} fill="#fff" style={{filter: 'drop-shadow(0 0 20px #00f0ff)'}} />
      {br && <circle cx={90 + 8 / 12 * 900} cy={500 + 0.4 * 700} r={40 + (f - 62) * 9} fill="none" stroke="#00f0ff" strokeOpacity={Math.max(0, 1 - (f - 62) / 30)} strokeWidth={6} />}
    </svg>
    <div style={{position: 'absolute', top: 250, width: '100%', textAlign: 'center', fontFamily: 'Bungee', fontSize: 110, color: '#fff', textShadow: '0 0 30px #ff00e6, 0 0 60px #ff00e6', transform: `scale(${br ? 1 + 0.15 * Math.max(0, 1 - (f - 62) / 10) : 1})`}}>{br ? 'BREAKOUT' : 'RANGE...'}</div>
    <Label n={1} name="Neon Glow" />
  </AbsoluteFill>);
};

// 2 REAL TRADING TERMINAL (candles)
const CANDLES = [[0.55, 0.5], [0.5, 0.58], [0.58, 0.48], [0.48, 0.56], [0.56, 0.47], [0.47, 0.55], [0.55, 0.5], [0.5, 0.33], [0.33, 0.24], [0.24, 0.28], [0.28, 0.16]];
const S2: React.FC = () => {
  const f = useCurrentFrame(); const shown = Math.floor(k(f, 0, 75, Easing.linear) * CANDLES.length);
  const cam = 1 + 0.25 * k(f, 70, 115); const ty = 300, H = 900;
  return (<AbsoluteFill style={{background: '#131722'}}>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${cam})`, transformOrigin: '760px 600px'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} x2={1080} y1={ty + i * 80} y2={ty + i * 80} stroke="#2a2e39" />)}
        {Array.from({length: 8}).map((_, i) => <line key={i} y1={ty} y2={ty + H} x1={i * 150} x2={i * 150} stroke="#2a2e39" />)}
        <line x1={0} x2={1080} y1={ty + 0.47 * H} y2={ty + 0.47 * H} stroke="#f23645" strokeWidth={3} strokeDasharray="10 8" />
        <text x={20} y={ty + 0.47 * H - 14} fontFamily="InterSB" fontSize={26} fill="#f23645">Resistance</text>
        {CANDLES.slice(0, shown + 1).map(([o, c], i) => {
          const up = c < o, col = up ? '#089981' : '#f23645', x = 90 + i * 85;
          const grow = i === shown ? k(f, (i / CANDLES.length) * 75, ((i + 1) / CANDLES.length) * 75) : 1;
          const top = ty + Math.min(o, c) * H, bot = ty + Math.max(o, c) * H; const hgt = (bot - top) * grow;
          return <g key={i}><line x1={x} x2={x} y1={top - 30} y2={bot + 30} stroke={col} strokeWidth={4} /><rect x={x - 26} y={up ? bot - hgt : top} width={52} height={Math.max(4, hgt)} fill={col} /></g>;
        })}
      </svg>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 120, display: 'flex', justifyContent: 'space-between', padding: '0 40px', fontFamily: 'InterSB', fontSize: 30, color: '#d1d4dc'}}><span>NIFTY · 15m (example)</span><span style={{color: '#089981'}}>▲ +1.8%</span></div>
    {f > 70 && <div style={{position: 'absolute', left: 540, top: 1350, transform: `translateX(-50%) scale(${spr(f, 70)})`, fontFamily: 'Inter', fontWeight: 800, fontSize: 64, color: '#fff', background: '#089981', padding: '12px 36px', borderRadius: 12}}>Close above = valid ✓</div>}
    <Label n={2} name="Real Terminal" />
  </AbsoluteFill>);
};

// 3 NOTEBOOK HAND-DRAWN
const S3: React.FC = () => {
  const f = useCurrentFrame(); const n = k(f, 5, 70, Easing.linear);
  const p = path(800, 600, 140, 600, n).map(([x, y], i) => [x + Math.sin(i * 7.3) * 4, y + Math.cos(i * 5.1) * 5] as [number, number]);
  const circ = k(f, 75, 100);
  return (<AbsoluteFill style={{background: '#fbf6e9'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      {Array.from({length: 30}).map((_, i) => <line key={i} x1={0} x2={1080} y1={200 + i * 56} y2={200 + i * 56} stroke="#a8c7e8" strokeWidth={2} />)}
      <line x1={110} x2={110} y1={0} y2={1920} stroke="#f2a0a0" strokeWidth={3} />
      <path d={toD(p)} fill="none" stroke="#1e3a8a" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={140 + 8 / 12 * 800} cy={600 + 0.4 * 600} rx={90} ry={60} fill="none" stroke="#e11d48" strokeWidth={8} strokeDasharray={480} strokeDashoffset={480 * (1 - circ)} transform="rotate(-8 673 840)" />
    </svg>
    <div style={{position: 'absolute', top: 260, left: 140, fontFamily: 'Marker', fontSize: 96, color: '#111', transform: 'rotate(-3deg)'}}>Breakout ka rule ✏️</div>
    {f > 90 && <div style={{position: 'absolute', top: 1300, left: 160, width: 700, background: '#fde047', padding: 30, fontFamily: 'Marker', fontSize: 58, color: '#111', transform: `rotate(2deg) scale(${spr(f, 90)})`, boxShadow: '6px 8px 0 rgba(0,0,0,0.15)'}}>Candle close dekho, wick nahi!</div>}
    <Label n={3} name="Notebook" dark={false} />
  </AbsoluteFill>);
};

// 4 MINIMAL WHITE
const S4: React.FC = () => {
  const f = useCurrentFrame(); const n = k(f, 10, 90);
  const p = path(860, 500, 110, 800, n); const v = Math.round(59 * k(f, 20, 80));
  return (<AbsoluteFill style={{background: '#fafafa'}}>
    <div style={{position: 'absolute', top: 260, width: '100%', textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 260, color: '#111', letterSpacing: -10, opacity: k(f, 5, 25), transform: `translateY(${(1 - k(f, 5, 30)) * 60}px)`}}>{v}%</div>
    <div style={{position: 'absolute', top: 580, width: '100%', textAlign: 'center', fontFamily: 'InterSB', fontSize: 48, color: '#666', opacity: k(f, 30, 50)}}>trades expiry ke din</div>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><path d={toD(p)} fill="none" stroke="#111" strokeWidth={5} /><circle cx={p[p.length - 1][0]} cy={p[p.length - 1][1]} r={12} fill="#ff3b30" /></svg>
    <Label n={4} name="Minimal" dark={false} />
  </AbsoluteFill>);
};

// 5 NEWSROOM CRASH
const S5: React.FC = () => {
  const f = useCurrentFrame(); const n = k(f, 0, 80);
  const DOWN = [0.2, 0.25, 0.22, 0.3, 0.28, 0.45, 0.62, 0.58, 0.8];
  const m = n * (DOWN.length - 1); const pts: [number, number][] = [];
  for (let i = 0; i <= Math.floor(m); i++) pts.push([80 + i * 115, 420 + DOWN[i] * 700]);
  const shake = f > 50 && f < 62 ? Math.sin(f * 3) * 12 : 0;
  return (<AbsoluteFill style={{background: 'linear-gradient(#0a1a3a,#020817)', transform: `translateX(${shake}px)`}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><path d={toD(pts)} fill="none" stroke="#ef4444" strokeWidth={12} strokeLinejoin="round" /><path d={toD(pts) + ` L${pts[pts.length - 1][0]},1150 L80,1150 Z`} fill="#ef444433" /></svg>
    <div style={{position: 'absolute', top: 1220, left: 0, right: 0, height: 150, background: '#c1121f', transform: `translateX(${(1 - k(f, 40, 55)) * -1100}px)`, display: 'flex', alignItems: 'center'}}>
      <span style={{background: '#fff', color: '#c1121f', fontFamily: 'Anton', fontSize: 64, padding: '10px 26px', marginLeft: 30}}>BREAKING</span>
      <span style={{color: '#fff', fontFamily: 'Oswald', fontSize: 58, marginLeft: 26}}>Stop loss nahi = bada loss</span>
    </div>
    <div style={{position: 'absolute', top: 1370, left: 0, right: 0, height: 70, background: '#111', overflow: 'hidden'}}><div style={{whiteSpace: 'nowrap', fontFamily: 'JBMono', fontSize: 34, color: '#fbbf24', lineHeight: '70px', transform: `translateX(${1080 - f * 14}px)`}}>NIFTY ▼ 1.2%  ·  BANKNIFTY ▼ 1.6%  ·  EXPIRY DAY  ·  EDUCATIONAL EXAMPLE  ·  </div></div>
    <Label n={5} name="Newsroom" />
  </AbsoluteFill>);
};

// 6 GLASS GRADIENT
const S6: React.FC = () => {
  const f = useCurrentFrame(); const n = k(f, 10, 85); const p = path(700, 420, 190, 760, n);
  return (<AbsoluteFill style={{background: 'linear-gradient(135deg,#7c3aed,#2563eb 50%,#06b6d4)'}}>
    <div style={{position: 'absolute', width: 600, height: 600, borderRadius: 300, background: '#f472b6', filter: 'blur(120px)', left: -100 + Math.sin(f / 20) * 80, top: 200}} />
    <div style={{position: 'absolute', left: 120, top: 560, width: 840, height: 720, borderRadius: 48, background: 'rgba(255,255,255,0.14)', border: '2px solid rgba(255,255,255,0.4)', backdropFilter: 'blur(20px)', transform: `translateY(${(1 - k(f, 0, 25)) * 200}px)`}}>
      <div style={{fontFamily: 'InterSB', fontSize: 38, color: '#fff', padding: 40}}>Breakout ✦ Volume ↑</div>
    </div>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><path d={toD(p)} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></svg>
    <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 100, color: '#fff'}}>Upar ya neeche?</div>
    <Label n={6} name="Glass Gradient" />
  </AbsoluteFill>);
};

// 7 PIXEL ARCADE
const S7: React.FC = () => {
  const f = useCurrentFrame(); const shown = Math.floor(k(f, 0, 80, Easing.linear) * 11);
  return (<AbsoluteFill style={{background: '#0b0b1a', imageRendering: 'pixelated'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      {CANDLES.slice(0, shown + 1).map(([o, c], i) => { const up = c < o; const top = 400 + Math.min(o, c) * 900, bot = 400 + Math.max(o, c) * 900; const y0 = Math.round(top / 20) * 20, y1 = Math.round(bot / 20) * 20; return <rect key={i} x={100 + i * 80} y={y0} width={60} height={Math.max(20, y1 - y0)} fill={up ? '#22ff88' : '#ff3366'} />; })}
    </svg>
    <div style={{position: 'absolute', top: 220, width: '100%', textAlign: 'center', fontFamily: 'Bungee', fontSize: 90, color: '#ffe600', textShadow: '6px 6px 0 #ff3366'}}>LEVEL UP!</div>
    {f > 80 && <div style={{position: 'absolute', top: 1400, width: '100%', textAlign: 'center', fontFamily: 'Bungee', fontSize: 70, color: '#22ff88', opacity: Math.floor(f / 6) % 2 ? 1 : 0.3}}>+1 SKILL: PATIENCE</div>}
    <Label n={7} name="Pixel Arcade" />
  </AbsoluteFill>);
};

// 8 UP vs DOWN SPLIT
const S8: React.FC = () => {
  const f = useCurrentFrame(); const a = k(f, 5, 40), b = k(f, 40, 80);
  return (<AbsoluteFill>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 960, background: '#05b36b', transform: `translateX(${(1 - a) * -1080}px)`}}>
      <div style={{position: 'absolute', top: 330, width: '100%', textAlign: 'center', fontFamily: 'Anton', fontSize: 220, color: '#fff'}}>UP ▲</div>
      <div style={{position: 'absolute', top: 640, width: '100%', textAlign: 'center', fontFamily: 'Oswald', fontSize: 56, color: '#eafff5'}}>Close resistance ke upar</div>
    </div>
    <div style={{position: 'absolute', left: 0, top: 960, width: 1080, height: 960, background: '#e11d48', transform: `translateX(${(1 - b) * 1080}px)`}}>
      <div style={{position: 'absolute', top: 250, width: '100%', textAlign: 'center', fontFamily: 'Anton', fontSize: 220, color: '#fff'}}>DOWN ▼</div>
      <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center', fontFamily: 'Oswald', fontSize: 56, color: '#ffe4ea'}}>Wick upar, close neeche = trap</div>
    </div>
    <div style={{position: 'absolute', left: 440, top: 860, width: 200, height: 200, borderRadius: 100, background: '#111', color: '#fff', fontFamily: 'Anton', fontSize: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${spr(f, 80)})`}}>VS</div>
    <Label n={8} name="Up vs Down" />
  </AbsoluteFill>);
};

// 9 3D PERSPECTIVE CHART
const S9: React.FC = () => {
  const f = useCurrentFrame(); const n = k(f, 0, 85); const rot = 55 - 35 * k(f, 0, 110, Easing.bezier(0.45, 0, 0.55, 1));
  const p = path(900, 700, 90, 300, n);
  return (<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 30%, #1d2b53, #000)', perspective: 1400}}>
    <div style={{position: 'absolute', inset: 0, transform: `rotateX(${rot}deg) translateY(150px)`, transformOrigin: '50% 60%'}}>
      <svg width={1080} height={1600} style={{position: 'absolute', top: 300}}>
        {Array.from({length: 16}).map((_, i) => <line key={i} x1={0} x2={1080} y1={i * 80} y2={i * 80} stroke="#3b82f6" strokeOpacity={0.35} />)}
        {Array.from({length: 14}).map((_, i) => <line key={i} y1={0} y2={1300} x1={i * 80} x2={i * 80} stroke="#3b82f6" strokeOpacity={0.35} />)}
        <path d={toD(p) + ` L${p[p.length - 1][0]},1000 L90,1000 Z`} fill="url(#g9)" /><path d={toD(p)} fill="none" stroke="#facc15" strokeWidth={12} />
        <defs><linearGradient id="g9" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#facc15" stopOpacity={0.5} /><stop offset="1" stopColor="#facc15" stopOpacity={0} /></linearGradient></defs>
      </svg>
    </div>
    <div style={{position: 'absolute', top: 200, width: '100%', textAlign: 'center', fontFamily: 'Anton', fontSize: 120, color: '#fff', letterSpacing: 4}}>TREND KA SAFAR</div>
    <Label n={9} name="3D Perspective" />
  </AbsoluteFill>);
};

// 10 KINETIC LINE BREAKDOWN (text follows the line)
const S10: React.FC = () => {
  const f = useCurrentFrame(); const n = k(f, 0, 90, Easing.linear); const p = path(900, 800, 90, 550, n); const tip = p[p.length - 1];
  const words = ['ENTRY', 'WAIT', 'BREAK', 'PROFIT?'];
  return (<AbsoluteFill style={{background: '#0d0d0d'}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}><path d={toD(p)} fill="none" stroke="#ff6b00" strokeWidth={14} strokeLinecap="round" /><circle cx={tip[0]} cy={tip[1]} r={22} fill="#ff6b00" /></svg>
    {words.map((w, i) => { const at = i * 22 + 8; if (f < at) return null; const q = path(900, 800, 90, 550, Math.min(1, (at + 6) / 90)); const pt = q[q.length - 1]; return <div key={i} style={{position: 'absolute', left: pt[0] - 160, top: pt[1] - 140, width: 320, textAlign: 'center', fontFamily: 'Anton', fontSize: 80, color: i === 3 ? '#ff6b00' : '#fff', transform: `scale(${spr(f, at)}) rotate(${i % 2 ? 6 : -6}deg)`}}>{w}</div>; })}
    <Label n={10} name="Kinetic Line" />
  </AbsoluteFill>);
};

const ALL = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];
export const DEMO_FRAMES = ALL.length * LEN;
export const Demos: React.FC = () => { loadFonts(); return (<AbsoluteFill style={{background: '#000'}}>{ALL.map((C, i) => <Sequence key={i} from={i * LEN} durationInFrames={LEN}><C /></Sequence>)}</AbsoluteFill>); };
