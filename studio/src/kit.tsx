import React from 'react';
import {Easing, interpolate, spring, staticFile, continueRender, delayRender} from 'remotion';

export const FPS = 30;
export const W = 1080;
export const C = {
  bull: '#089981', bear: '#F23645', bg: '#F7F8FA', grid: '#E6E9EF', ink: '#111318',
  purple: '#8b5cf6', lav: '#a78bfa', pink: '#ff4d6d', amber: '#f59e0b', yellow: '#ffd600',
  zoneG: '#4cd486', leaf: '#1d6b2c',
};

const CL = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
export const ease = Easing.bezier(0.16, 1, 0.3, 1);
export const easeIO = Easing.bezier(0.45, 0, 0.55, 1);
export const p = (t: number, a: number, b: number, e = ease) => interpolate(t, [a, b], [0, 1], {...CL, easing: e});
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const spr = (t: number, at: number, damping = 14, stiffness = 180) =>
  t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping, stiffness}});

let fontsLoaded = false;
export const loadFonts = () => {
  if (fontsLoaded || typeof document === 'undefined') return;
  fontsLoaded = true;
  const h = delayRender('fonts');
  const list: [string, string, string][] = [
    ['HindSili', 'hind-siliguri-bengali-700-normal.woff2', '700'],
    ['Anton', 'anton-latin-400-normal.woff2', '400'],
    ['Oswald', 'oswald-latin-700-normal.woff2', '700'],
    ['Inter', 'inter-latin-800-normal.woff2', '800'],
    ['InterSB', 'inter-latin-600-normal.woff2', '600'],
    ['JBMono', 'jetbrains-mono-latin-700-normal.woff2', '700'],
    ['Bungee', 'bungee-latin-400-normal.woff2', '400'],
    ['Bangers', 'bangers-latin-400-normal.woff2', '400'],
    ['Archivo', 'archivo-black-latin-400-normal.woff2', '400'],
    ['Deva', 'noto-sans-devanagari-devanagari-800-normal.woff2', '800'],
    ['Marker', 'permanent-marker-latin-400-normal.woff2', '400'],
    ['Kalam', 'kalam-latin-700-normal.woff2', '700'],
    ['Caveat', 'caveat-latin-700-normal.woff2', '700'],
  ];
  Promise.all(
    list.map(([f, file, w]) => {
      const ff = new FontFace(f, `url(${staticFile('fonts/' + file)})`, {weight: w});
      return ff.load().then((x) => document.fonts.add(x));
    }),
  ).then(() => continueRender(h)).catch(() => continueRender(h));
};

// Candle drawn in px coords
export const Candle: React.FC<{x: number; o: number; c: number; h: number; l: number; w?: number; op?: number; glow?: boolean}> = ({x, o, c, h, l, w = 60, op = 1, glow}) => {
  const up = c <= o; // y axis down
  const col = up ? C.bull : C.bear;
  const top = Math.min(o, c), bot = Math.max(o, c);
  return (
    <g opacity={op} style={glow ? {filter: `drop-shadow(0 0 18px ${col}88)`} : undefined}>
      <line x1={x} x2={x} y1={h} y2={l} stroke={col} strokeWidth={Math.max(3, w * 0.09)} strokeLinecap="round" />
      <rect x={x - w / 2} y={top} width={w} height={Math.max(4, bot - top)} rx={Math.min(6, w * 0.08)} fill={col} />
    </g>
  );
};

// Draw-on path
export const DrawPath: React.FC<{d: string; k: number; color: string; width?: number; len?: number; dash?: string; op?: number; cap?: 'round' | 'butt'}> = ({d, k, color, width = 5, len = 2000, dash, op = 1, cap = 'round'}) => (
  <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap={cap} strokeLinejoin="round" opacity={op}
    strokeDasharray={dash ?? `${len} ${len}`} strokeDashoffset={dash ? 0 : len * (1 - k)} />
);

export const Arrow: React.FC<{x: number; y: number; dir: 1 | -1; color: string; k: number; s?: number}> = ({x, y, dir, color, k, s = 1}) => {
  // dir 1 = up, -1 = down
  const L = 90 * s;
  return (
    <g transform={`translate(${x},${y}) scale(1,${dir === 1 ? 1 : -1})`} opacity={k}>
      <g transform={`translate(0,${(1 - k) * 30})`}>
        <rect x={-9 * s} y={-L * 0.25} width={18 * s} height={L * 0.75} rx={4} fill={color} />
        <path d={`M ${-30 * s} ${-L * 0.2} L 0 ${-L * 0.75} L ${30 * s} ${-L * 0.2} Z`} fill={color} />
      </g>
    </g>
  );
};

// Suited silhouette presenter. pose: point | think | up | open
export const Suit: React.FC<{pose: 'point' | 'think' | 'up' | 'open'; h?: number; flip?: boolean}> = ({pose, h = 520, flip}) => {
  const s = h / 520;
  const arm = (d: string) => <path d={d} fill="none" stroke="#0c0d10" strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" />;
  return (
    <svg width={260 * s} height={h} viewBox="0 0 260 520" style={{overflow: 'visible', transform: flip ? 'scaleX(-1)' : undefined}}>
      {/* legs */}
      <path d="M 92 330 L 84 505 L 118 505 L 128 360 L 140 505 L 174 505 L 166 330 Z" fill="#0c0d10" />
      <path d="M 78 502 h 44 v 12 h -50 z M 136 502 h 44 l 6 12 h -50 z" fill="#0c0d10" />
      {/* torso */}
      <path d="M 70 140 Q 130 118 190 140 L 196 340 Q 130 352 64 340 Z" fill="#0c0d10" />
      {/* shirt + tie */}
      <path d="M 112 132 L 130 196 L 148 132 Z" fill="#f2f2f2" />
      <path d="M 124 140 L 136 140 L 140 200 L 130 226 L 120 200 Z" fill="#20242c" />
      <path d="M 112 132 L 124 178 L 104 150 Z M 148 132 L 136 178 L 156 150 Z" fill="#1a1c22" />
      {/* neck + head */}
      <rect x={118} y={96} width={24} height={34} fill="#0c0d10" />
      <ellipse cx={130} cy={70} rx={34} ry={42} fill="#0c0d10" />
      <path d="M 98 58 Q 104 22 136 26 Q 166 30 164 62 Q 150 44 130 46 Q 110 46 98 58 Z" fill="#0c0d10" />
      {/* arms */}
      {pose === 'point' && <>{arm('M 186 152 L 236 196 L 300 168')}{arm('M 74 152 L 62 250 L 80 326')}<circle cx={308} cy={165} r={12} fill="#0c0d10" /></>}
      {pose === 'think' && <>{arm('M 186 152 L 210 240 L 150 200')}{arm('M 74 152 L 58 250 L 120 262')}<circle cx={146} cy={192} r={12} fill="#0c0d10" /><path d="M 146 184 L 140 120" stroke="#0c0d10" strokeWidth={14} strokeLinecap="round" /></>}
      {pose === 'up' && <>{arm('M 186 152 L 226 96 L 236 20')}{arm('M 74 152 L 62 250 L 84 326')}<circle cx={237} cy={12} r={11} fill="#0c0d10" /></>}
      {pose === 'open' && <>{arm('M 186 152 L 236 226 L 286 196')}{arm('M 74 152 L 24 226 L -26 196')}</>}
    </svg>
  );
};

// spiky green starburst leaf frame
export const Leaf: React.FC<{x: number; y: number; r: number; rot: number; t: number}> = ({x, y, r, rot, t}) => {
  const pts: string[] = [];
  const n = 9;
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2;
    const rr = i % 2 ? r * 0.42 : r * (0.9 + 0.1 * Math.sin(i * 1.7));
    pts.push(`${Math.cos(a) * rr},${Math.sin(a) * rr}`);
  }
  return (
    <g transform={`translate(${x + Math.sin(t * 0.9 + rot) * 6},${y + Math.cos(t * 0.7) * 5}) rotate(${rot + Math.sin(t * 0.5) * 3})`}>
      <polygon points={pts.join(' ')} fill={C.leaf} />
      <polygon points={pts.join(' ')} fill="#2f8f3e" transform="scale(0.6) rotate(12)" />
    </g>
  );
};

export const Title: React.FC<{text: string; k: number; color?: string; y?: number; size?: number; sub?: string}> = ({text, k, color = C.ink, y = 70, size = 64, sub}) => (
  <div style={{position: 'absolute', top: y, left: 0, width: W, textAlign: 'center', opacity: Math.min(1, k * 1.5), transform: `translateY(${(1 - k) * -24}px)`}}>
    <div style={{display: 'inline-block', fontFamily: 'Anton', fontSize: size, color, letterSpacing: 1.5, textShadow: '0 4px 0 rgba(0,0,0,0.08)'}}>
      {text}
      <div style={{height: 6, background: C.purple, borderRadius: 3, marginTop: 4, transform: `scaleX(${p(k, 0.4, 1)})`, transformOrigin: 'left'}} />
    </div>
    {sub && <div style={{fontFamily: 'Oswald', fontSize: 26, color: '#6b7280', marginTop: 8, letterSpacing: 3}}>{sub}</div>}
  </div>
);

export const Badge: React.FC<{text: string; bg: string; k: number; x: number; y: number; size?: number; rot?: number; color?: string; outline?: boolean}> = ({text, bg, k, x, y, size = 40, rot = 0, color = '#fff', outline}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${k}) rotate(${rot}deg)`, opacity: Math.min(1, k * 2),
    background: outline ? 'transparent' : bg, border: outline ? `5px solid ${bg}` : undefined, color: outline ? bg : color,
    fontFamily: 'Anton', fontSize: size, padding: '8px 22px', borderRadius: 14, whiteSpace: 'nowrap', letterSpacing: 1.2,
    boxShadow: outline ? undefined : `0 10px 24px ${bg}55`}}>
    {text}
  </div>
);
