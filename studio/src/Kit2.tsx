// Shared "PRO" look (charcoal + one yellow accent) for beyond.ifty reels
import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, Easing} from 'remotion';
import {loadFonts} from './kit';

export const FPS = 30;
export const Y = '#FFD60A', INK = '#F5F5F2', MUTE = '#8A8A86', BG = '#141414', RED = '#ff453a', GRN = '#30d158';
export const CL = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const E = Easing.bezier(0.16, 1, 0.3, 1);
export const k = (f: number, a: number, b: number, e = E) => interpolate(f, [a, b], [0, 1], {...CL, easing: e});
export const sp = (f: number, a: number) => { const t = Math.max(0, f - a) / 6; return t <= 0 ? 0 : 1 - Math.exp(-t * 1.9) * Math.cos(t * 2.2); };
export const s = (sec: number) => Math.round(sec * FPS);
export const hl = (x: string) => <span style={{color: Y}}>{x}</span>;

export const parseWords = (ws: string): [number, string][] => ws.split('|').map((x) => { const i = x.indexOf(' '); return [parseFloat(x.slice(0, i)), x.slice(i + 1)]; });
export const makeGroups = (W: [number, string][], breaks: number[]) => { const B = new Set(breaks); const G: [number, number][] = []; let st = 0; for (let i = 1; i <= W.length; i++) { if (i === W.length || B.has(W[i][0]) || i - st >= 3) { G.push([st, i]); st = i; } } return G; };

// captions ALWAYS at the bottom
export const Caps: React.FC<{W: [number, string][]; G: [number, number][]}> = ({W, G}) => {
  const f = useCurrentFrame(); const t = f / FPS; let i = 0; W.forEach(([a], j) => { if (t >= a - 0.1) i = j; });
  const g = G.find(([a, b]) => i >= a && i < b)!; const gk = sp(f, s(W[g[0]][0] - 0.1));
  return (<div style={{position: 'absolute', left: 60, right: 60, top: 1590, textAlign: 'center', transform: `translateY(${(1 - Math.min(1, gk)) * 20}px)`, opacity: Math.min(1, gk * 1.5), zIndex: 30}}>
    {W.slice(g[0], g[1]).map(([, w], j) => { const cur = g[0] + j === i; return <span key={j} style={{display: 'inline-block', margin: '0 8px', fontFamily: 'Inter', fontWeight: 800, fontSize: 72, letterSpacing: -1, color: cur ? '#111' : INK, background: cur ? Y : 'transparent', padding: '2px 16px', borderRadius: 14, textShadow: cur ? 'none' : '0 4px 18px rgba(0,0,0,0.7)'}}>{w}</span>; })}
  </div>);
};

export const Bg: React.FC = () => { const f = useCurrentFrame(); return (<>
  <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 55% at 50% ${38 + Math.sin(f / 90) * 3}%, #2a2a28 0%, ${BG} 60%, #0b0b0b 100%)`}} />
  <svg width={1080} height={1920} style={{position: 'absolute', opacity: 0.09, mixBlendMode: 'overlay'}}><filter id="gr"><feTurbulence baseFrequency={0.85} numOctaves={2} seed={f % 7} /></filter><rect width={1080} height={1920} filter="url(#gr)" /></svg>
</>); };

export const Label: React.FC<{text: string; at: number; y?: number}> = ({text, at, y = 110}) => { const f = useCurrentFrame(); return (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: 'JBMono', fontSize: 30, letterSpacing: 6, color: MUTE, opacity: k(f, at, at + 10)}}>{text}</div>); };
export const Head: React.FC<{children: React.ReactNode; at: number; y?: number; size?: number}> = ({children, at, y = 150, size = 68}) => { const f = useCurrentFrame(); const a = k(f, at, at + 14); return (
  <div style={{position: 'absolute', left: 70, right: 70, top: y, textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: size, lineHeight: 1.04, letterSpacing: -2, color: INK, opacity: a, transform: `translateY(${(1 - a) * 40}px)`, filter: `blur(${(1 - a) * 8}px)`}}>{children}</div>); };

// tap cursor in SCREEN coordinates (inside Device)
export const Tap: React.FC<{x: number; y: number; tap?: number}> = ({x, y, tap = 0}) => (<>
  {tap > 0 && tap < 1 && <div style={{position: 'absolute', left: x - 140 * tap, top: y - 140 * tap, width: 280 * tap, height: 280 * tap, borderRadius: 999, border: `12px solid ${Y}`, opacity: 1 - tap, zIndex: 40}} />}
  <div style={{position: 'absolute', left: x - 70, top: y - 70, width: 140, height: 140, borderRadius: 70, background: 'rgba(255,214,10,0.35)', border: `10px solid ${Y}`, boxShadow: '0 12px 30px rgba(0,0,0,0.5)', transform: `scale(${1 - 0.25 * Math.sin(Math.PI * Math.min(1, tap))})`, zIndex: 40}} />
</>);
export const tapK = (f: number, at: number) => (f >= at && f < at + 18 ? (f - at) / 18 : 0);

export const Card: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{borderRadius: 34, background: '#1c1c1a', border: '2px solid #2e2e2b', boxSizing: 'border-box', ...style}}>{children}</div>;

export type Scene = [number, React.FC<{f0: number}>];
export const Reelmaker = (scenes: Scene[], W: [number, string][], G: [number, number][], brand = 'BEYOND.IFTY'): React.FC => () => {
  loadFonts(); const f = useCurrentFrame(); const t = f / FPS;
  let si = 0; scenes.forEach(([a], i) => { if (t >= a) si = i; });
  const [a, C] = scenes[si]; const f0 = s(a);
  const inK = k(f, f0, f0 + 9); const drift = 1 + 0.02 * k(f, f0, f0 + 150, Easing.linear);
  return (<AbsoluteFill style={{background: BG}}>
    <Bg />
    <AbsoluteFill style={{transform: `scale(${(1.06 - 0.06 * inK) * drift})`, filter: inK < 1 ? `blur(${(1 - inK) * 10}px)` : undefined}}><C f0={f0} /></AbsoluteFill>
    <Caps W={W} G={G} />
    <div style={{position: 'absolute', left: 70, top: 50, fontFamily: 'JBMono', fontSize: 24, color: '#5a5a56', letterSpacing: 4}}>{brand}</div>
    <div style={{position: 'absolute', right: 70, top: 50, fontFamily: 'JBMono', fontSize: 24, color: '#5a5a56', letterSpacing: 4}}>{String(si + 1).padStart(2, '0')}/{String(scenes.length).padStart(2, '0')}</div>
  </AbsoluteFill>);
};
