// "Midnight Minimal" ENGINE — data-driven reel. Render with --props=spec.json. Spec format: see studio/STUDIO.md.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, Easing, CalculateMetadataFunction} from 'remotion';
import {IGShare} from './SocialUI';
import {k, sp, parseWords, makeGroups, Tap} from './Kit2';
import {loadFonts} from './kit';

type Wd = [string, string?];
export type El = {k: string; at: number; [x: string]: any};
export type Spec = {theme?: string; dur: number; day?: string; series?: string; words: string; breaks: number[]; scenes: {t: number; els: El[]}[]; accent?: string; footer?: string; nocaps?: boolean};
export const engMeta: CalculateMetadataFunction<Spec> = ({props}) => ({durationInFrames: Math.round((props.dur || 10) * 30) + 15});

const INK = '#F2F2F2', DIM = '#8A8A8A', BG = '#0A0A0B';
const COL: Record<string, string> = {c: '#3DE0C4', y: '#FFD23F', r: '#FF4D4D', g: '#22C55E', b: '#4D9BFF', o: '#FF9F43', p: '#B983FF'};
const col = (c?: string) => (c ? COL[c] || c : undefined);
const F = 'Inter, InterSB, HindSili', M = 'JBMono, monospace';
const s = (sec: number) => Math.round(sec * 30);
type Th = {st?: [string, string, string, string]; glass: boolean; surf: string; bord: string; notif: string; head: string; hw: number; hl: string; me: string; shadow: string; warm?: boolean};
const MID: Th = {glass: false, surf: '#1E1E21', bord: '2px solid rgba(255,255,255,0.06)', notif: 'rgba(38,38,42,0.95)', head: F, hw: 800, hl: '#3DE0C4', me: '#2B7FFF', shadow: '0 20px 50px rgba(0,0,0,0.6)'};
const GLASS: Th = {glass: true, surf: 'linear-gradient(135deg, rgba(255,255,255,0.16), rgba(255,255,255,0.05))', bord: '2px solid rgba(255,255,255,0.22)', notif: 'linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.06))', head: 'Archivo, Inter', hw: 400, hl: '#8FE3FF', me: 'linear-gradient(135deg,#6D5BFF,#B44CFF)', shadow: '0 30px 70px rgba(10,0,40,0.55), inset 0 2px 0 rgba(255,255,255,0.25)'};
const SUNSET: Th = {...GLASS, st: ['linear-gradient(165deg, #2A0A1F 0%, #5A1430 40%, #7A2E12 75%, #1A0A05 100%)', 'rgba(255,90,90,0.42)', 'rgba(255,170,60,0.34)', 'rgba(255,220,120,0.22)'], hl: '#FFD166', me: 'linear-gradient(135deg,#FF7A45,#FF3D7F)'};
const CYBER: Th = {...GLASS, st: ['linear-gradient(160deg, #12001F 0%, #2B0040 40%, #001F33 100%)', 'rgba(255,0,170,0.32)', 'rgba(0,229,255,0.30)', 'rgba(255,230,0,0.14)'], hl: '#00E5FF', me: 'linear-gradient(135deg,#FF2BD6,#7A2BFF)'};
const AURORA: Th = {...GLASS, st: ['linear-gradient(170deg, #02141A 0%, #04302E 45%, #0A1630 100%)', 'rgba(0,255,170,0.30)', 'rgba(60,140,255,0.32)', 'rgba(170,90,255,0.22)'], hl: '#5CFFC8', me: 'linear-gradient(135deg,#00C2A8,#3A7BFF)'};
const ROYAL: Th = {...GLASS, st: ['linear-gradient(170deg, #1A0A4A 0%, #4B1A9A 45%, #12062E 100%)', 'rgba(210,90,255,0.55)', 'rgba(90,120,255,0.50)', 'rgba(255,190,90,0.34)'], hl: '#FFD36B', me: 'linear-gradient(135deg,#B44CFF,#6D5BFF)'};
const OCEAN: Th = {...GLASS, st: ['linear-gradient(170deg, #021B3A 0%, #06577F 45%, #031A33 100%)', 'rgba(0,225,255,0.46)', 'rgba(40,120,255,0.50)', 'rgba(120,255,214,0.30)'], hl: '#7DF9FF', me: 'linear-gradient(135deg,#00B7FF,#3A5BFF)'};
const ROSE: Th = {...GLASS, st: ['linear-gradient(170deg, #3A0A2C 0%, #8F1F63 45%, #2A0A24 100%)', 'rgba(255,90,170,0.52)', 'rgba(255,150,110,0.42)', 'rgba(255,220,150,0.30)'], hl: '#FFC2E2', me: 'linear-gradient(135deg,#FF4D9D,#FF8A4D)'};
const EMERALD: Th = {...GLASS, st: ['linear-gradient(170deg, #031F1A 0%, #0B7355 45%, #04201C 100%)', 'rgba(40,255,170,0.46)', 'rgba(60,200,255,0.38)', 'rgba(220,255,120,0.28)'], hl: '#9CFFD6', me: 'linear-gradient(135deg,#00C98D,#00A3FF)'};
const GOLD: Th = {...GLASS, st: ['linear-gradient(170deg, #1E1405 0%, #6B430C 45%, #170E03 100%)', 'rgba(255,190,60,0.50)', 'rgba(255,120,60,0.42)', 'rgba(255,240,170,0.30)'], hl: '#FFE08A', me: 'linear-gradient(135deg,#FFB020,#FF6A3D)'};
const SUNRISE: Th = {...GLASS, st: ['linear-gradient(170deg, #2A0B45 0%, #A32D63 50%, #D9642F 100%)', 'rgba(255,120,90,0.52)', 'rgba(255,190,80,0.44)', 'rgba(255,90,200,0.32)'], hl: '#FFE9A8', me: 'linear-gradient(135deg,#FF7A45,#FF3D7F)'};
const WARM: Th = {...GLASS, warm: true, surf: 'linear-gradient(135deg, #1c130f, #140d0a)', bord: '1px solid rgba(255,170,110,0.16)', notif: 'linear-gradient(135deg, #1c130f, #140d0a)', hw: 800, hl: '#ff7a2f', me: 'linear-gradient(135deg,#ff7a2f,#c24a12)', shadow: '0 30px 80px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,200,150,0.10)', st: ['linear-gradient(170deg, #0a0605 0%, #120a07 60%, #0a0605 100%)', 'rgba(255,122,47,0.20)', 'rgba(110,50,20,0.55)', 'rgba(255,138,61,0.10)']};
let TH: Th = MID;

// ---------- stage ----------
const GlassStage: React.FC = () => { const f = useCurrentFrame(); const t = f / 30; const blob = (x: number, y: number, r: number, c: string) => <AbsoluteFill style={{background: `radial-gradient(circle ${r}px at ${x}px ${y}px, ${c}, transparent 70%)`}} />; return (<>
  <AbsoluteFill style={{background: TH.st ? TH.st[0] : 'linear-gradient(160deg, #0B0630 0%, #1A0B4A 45%, #06142E 100%)'}} />
  {blob(540 + 380 * Math.sin(t * 0.35), 500 + 200 * Math.cos(t * 0.27), 760, TH.st ? TH.st[1] : 'rgba(120,70,255,0.45)')}
  {blob(540 + 420 * Math.cos(t * 0.3 + 1), 1400 + 220 * Math.sin(t * 0.33), 820, TH.st ? TH.st[2] : 'rgba(0,170,255,0.32)')}
  {blob(200 + 700 * ((t * 0.08) % 1), 300, 420, TH.st ? TH.st[3] : 'rgba(255,120,200,0.22)')}
  {blob(900 + 160 * Math.sin(t * 0.22 + 2), 900 + 300 * Math.cos(t * 0.25), 600, TH.st ? TH.st[3] : 'rgba(255,120,200,0.22)')}
  {blob(120 + 120 * Math.cos(t * 0.2), 1650 + 120 * Math.sin(t * 0.3), 520, TH.st ? TH.st[1] : 'rgba(120,70,255,0.3)')}
  {Array.from({length: 9}).map((_, i) => { const x = (i * 331 + 120) % 1080, y = (((i * 523 + 200) - f * (0.6 + (i % 4) * 0.25)) % 2200 + 2200) % 2200 - 150; const r = 70 + (i % 4) * 38; return <div key={'b' + i} style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: r, background: 'radial-gradient(circle, rgba(255,255,255,0.20), rgba(255,255,255,0.03) 60%, transparent 70%)', border: '2px solid rgba(255,255,255,0.10)'}} />; })}
  <div style={{position: 'absolute', left: 140, top: 520, width: 800, height: 800, borderRadius: 400, border: '3px solid rgba(255,255,255,0.07)', boxShadow: '0 0 120px rgba(255,255,255,0.07) inset', transform: `scale(${1 + 0.03 * Math.sin(t * 0.8)})`}} />
  <AbsoluteFill style={{background: `linear-gradient(${115 + 10 * Math.sin(t * 0.4)}deg, transparent 35%, rgba(255,210,170,${0.10 + 0.06 * Math.sin(t * 0.9)}) 48%, transparent 60%)`}} />
  {Array.from({length: 40}).map((_, i) => { const x = (i * 271) % 1080, y0 = (i * 397) % 1920; const y = (y0 - f * (0.4 + (i % 5) * 0.15) + 1920 * 5) % 1920; return <div key={i} style={{position: 'absolute', left: x, top: y, width: 3 + (i % 3) * 2, height: 3 + (i % 3) * 2, borderRadius: 6, background: '#fff', opacity: 0.15 + 0.5 * Math.abs(Math.sin(f / 20 + i))}} />; })}
  <AbsoluteFill style={{background: 'radial-gradient(ellipse 110% 85% at 50% 50%, transparent 68%, rgba(2,0,15,0.55) 100%)'}} />
</>); };
const Stage: React.FC = () => TH.glass ? <GlassStage /> : (<>
  <AbsoluteFill style={{background: BG}} />
  <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 38% at 50% 46%, rgba(255,255,255,0.065), transparent 70%)'}} />
  <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)', backgroundSize: '6px 6px'}} />
  <AbsoluteFill style={{background: 'radial-gradient(ellipse 120% 90% at 50% 50%, transparent 55%, rgba(0,0,0,0.9) 100%)'}} />
</>);
const Tags: React.FC<{day: string; series: string; total: number; accent: string}> = ({day, series, total, accent}) => { const f = useCurrentFrame(); return (<>
  <div style={{position: 'absolute', left: 64, top: 70, fontFamily: F, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: '#fff', background: TH.warm ? 'linear-gradient(135deg,#ff7a2f,#c24a12)' : TH.glass ? 'linear-gradient(135deg,#6D5BFF,#00B7FF)' : accent, padding: '8px 18px', borderRadius: TH.glass ? 30 : 8, boxShadow: TH.glass ? '0 0 30px rgba(109,91,255,0.6)' : 'none', opacity: k(f, 0, 10)}}>{day}</div>
  <div style={{position: 'absolute', right: 64, top: 78, fontFamily: F, fontWeight: 800, fontSize: 26, letterSpacing: 5, color: DIM, opacity: k(f, 4, 14)}}>{series}</div>
  <div style={{position: 'absolute', left: 64, right: 64, top: 136, height: 3, background: 'rgba(255,255,255,0.08)'}}><div style={{width: `${(f / total) * 100}%`, height: '100%', background: TH.warm ? 'linear-gradient(90deg,#ff7a2f,#ffb36b)' : TH.glass ? 'linear-gradient(90deg,#6D5BFF,#00D1FF)' : accent}} /></div>
</>); };
const Caps: React.FC<{W: [number, string][]; G: [number, number][]}> = ({W, G}) => {
  const f = useCurrentFrame(); const t = f / 30; let i = 0; W.forEach(([a], j) => { if (t >= a - 0.1) i = j; });
  const g = G.find(([a, b]) => i >= a && i < b) || G[0]; const gk = sp(f, Math.round((W[g[0]][0] - 0.1) * 30));
  return (<div style={{position: 'absolute', left: 60, right: 60, top: 1600, textAlign: 'center', opacity: Math.min(1, gk * 1.5), transform: `translateY(${(1 - Math.min(1, gk)) * 14}px)`, zIndex: 30}}>
    {W.slice(g[0], g[1]).map(([, w], j) => { const cur = g[0] + j === i; return <span key={j} style={{display: 'inline-block', margin: '0 9px', fontFamily: F, fontWeight: 800, fontSize: w.length > 13 ? 58 : 68, letterSpacing: -1, color: cur ? TH.hl : INK, opacity: cur ? 1 : 0.85, textShadow: cur ? `0 0 30px ${TH.hl}88` : '0 4px 14px rgba(0,0,0,0.6)'}}>{w}</span>; })}
  </div>);
};

// ---------- elements ----------
const Line: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); const at = s(e.at); const words: Wd[] = e.w; return (
  <div style={{position: 'absolute', left: 70, right: 70, top: e.y ?? 300, textAlign: 'center', fontFamily: TH.head, fontWeight: TH.hw, fontSize: (e.size ?? 74) * (TH.glass ? 0.92 : 1), lineHeight: 1.15, letterSpacing: TH.glass ? 0 : -2}}>
    {words.map(([w, c], i) => { const a = Math.min(1, sp(f, at + i * (e.gap ?? 4))); const cc = col(c); return <span key={i} style={{display: 'inline-block', margin: '0 12px', color: cc || INK, opacity: a, transform: `translateY(${(1 - a) * 40}px)`, filter: `blur(${(1 - a) * 6}px)`, textShadow: cc ? `0 0 40px ${cc}66` : (TH.glass ? '0 6px 24px rgba(0,0,0,0.5)' : 'none')}}>{w}</span>; })}
  </div>); };
const Bubble: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); const at = s(e.at); if (f < at) return null; const a = Math.min(1, sp(f, at)); const me = e.me; return (
  <div style={{position: 'absolute', left: e.x ?? (me ? 300 : 150), top: e.y, width: e.w ?? 640, background: me ? TH.me : TH.surf, color: '#fff', fontFamily: F, fontWeight: 700, fontSize: e.size ?? 48, lineHeight: 1.3, padding: '28px 36px', borderRadius: me ? '40px 40px 10px 40px' : '40px 40px 40px 10px', transform: `scale(${a})`, transformOrigin: me ? 'right bottom' : 'left bottom', boxShadow: TH.shadow, border: me ? 'none' : TH.bord, boxSizing: 'border-box'}}>{e.text}</div>); };
const Typing: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); if (f < s(e.at) || (e.until && f > s(e.until))) return null; return <div style={{position: 'absolute', left: e.x, top: e.y, background: TH.surf, border: TH.bord, borderRadius: 40, padding: '24px 30px', display: 'flex', gap: 12}}>{[0, 1, 2].map((i) => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: '#fff', opacity: 0.35 + 0.65 * Math.abs(Math.sin(f / 5 + i))}} />)}</div>; };
const Emoji: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); const at = s(e.at); if (f < at) return null; const a = Math.min(1, sp(f, at)); return <div style={{position: 'absolute', left: e.x, top: e.y, fontSize: e.size ?? 200, transform: `scale(${a}) rotate(${Math.sin(f / 8) * 5}deg)`, filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.6))'}}>{e.e}</div>; };
const Notif: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); const at = s(e.at); if (f < at) return null; const a = Math.min(1, sp(f, at)); return (
  <div style={{position: 'absolute', left: 90, right: 90, top: e.y ?? 880, background: TH.notif, borderRadius: 40, padding: '30px 36px', display: 'flex', gap: 28, alignItems: 'center', fontFamily: F, color: '#fff', transform: `translateY(${(1 - a) * -160}px)`, opacity: a, boxShadow: TH.glass ? TH.shadow : '0 30px 60px rgba(0,0,0,0.7)', border: TH.glass ? TH.bord : '2px solid rgba(255,255,255,0.07)'}}>
    <div style={{width: 110, height: 110, borderRadius: 26, background: e.bg ?? 'linear-gradient(135deg,#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 58}}>{e.icon ?? '📩'}</div>
    <div style={{flex: 1}}><div style={{fontSize: 40, fontWeight: 800}}>{e.title}</div><div style={{fontSize: 38, color: '#C9C9C9', marginTop: 6}}>{e.body}</div></div>
    <div style={{fontSize: 32, color: DIM}}>now</div></div>); };
const Check: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); const at = s(e.at); if (f < at) return null; return <div style={{position: 'absolute', left: e.x, top: e.y, width: 80, height: 80, borderRadius: 40, background: e.bad ? '#EF4444' : '#22C55E', color: '#fff', fontSize: 50, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${Math.min(1.2, sp(f, at))})`, boxShadow: '0 0 30px rgba(34,197,94,0.6)'}}>{e.bad ? '✕' : '✓'}</div>; };
const Spot: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); const a = k(f, s(e.at), s(e.at) + 20);
  if (TH.glass) { const y = e.y ?? 640; return (<div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center', opacity: a, perspective: 1600}}>
    <div style={{width: 520, height: 520, borderRadius: 120, background: 'linear-gradient(135deg, rgba(255,255,255,0.28), rgba(255,255,255,0.04))', border: '3px solid rgba(255,255,255,0.35)', boxShadow: '0 60px 120px rgba(10,0,50,0.7), 0 0 120px rgba(130,100,255,0.55), inset 0 4px 0 rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: e.size ?? 260, transform: `translateY(${(1 - a) * 80 + 14 * Math.sin(f / 18)}px) rotateY(${18 * Math.sin(f / 30)}deg) rotateX(${10 + 6 * Math.cos(f / 25)}deg) scale(${0.7 + 0.3 * a})`, position: 'relative', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(${110 + (f * 2) % 360}deg, transparent 40%, rgba(255,255,255,0.25) 50%, transparent 60%)`}} />{e.icon}</div></div>); }
  return (<>
  <div style={{position: 'absolute', left: 240, right: 240, top: 180, height: 1050, background: 'linear-gradient(rgba(255,214,120,0.0), rgba(255,214,120,0.16) 55%, rgba(255,214,120,0.3))', clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)', opacity: a}} />
  <div style={{position: 'absolute', left: 300, right: 300, top: 1180, height: 90, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(255,214,120,0.45), transparent 70%)', opacity: a}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: e.y ?? 900, display: 'flex', justifyContent: 'center', opacity: a, transform: `translateY(${(1 - a) * 30}px) scale(${1 + 0.03 * Math.sin(f / 10)})`, fontSize: e.size ?? 230, filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.8))'}}>{e.icon}</div></>); };
const Comment: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); const at = s(e.at); const y = e.y ?? 640; const kw: string = e.kw; const n = Math.max(0, Math.floor((f - at) / 4)); return (<>
  <div style={{position: 'absolute', left: 120, right: 120, top: y, height: 150, borderRadius: 75, background: TH.surf, border: TH.bord, display: 'flex', alignItems: 'center', padding: '0 50px', gap: 26, fontFamily: F, color: '#fff', fontSize: 56, fontWeight: 800, opacity: k(f, at - 12, at - 2), boxSizing: 'border-box'}}>
    <div style={{width: 90, height: 90, borderRadius: 45, background: '#bfdbfe', flexShrink: 0}} />{kw.slice(0, n)}<span style={{opacity: f % 20 < 10 ? 1 : 0, color: COL.c}}>|</span><span style={{marginLeft: 'auto', color: '#2B7FFF', fontSize: 44}}>Post</span></div>
  {f > at + kw.length * 4 + 8 && <div style={{position: 'absolute', right: 100, top: y - 40, width: 80, height: 80, borderRadius: 40, background: '#22C55E', color: '#fff', fontSize: 50, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${Math.min(1.2, sp(f, at + kw.length * 4 + 8))})`}}>✓</div>}
</>); };
const Follow: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); const fl = s(e.at); const y = e.y ?? 1190; if (f < fl - 10) return null; return (<>
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'}}><div style={{fontFamily: F, fontWeight: 800, fontSize: 54, color: '#fff', background: f > fl + 6 ? '#26262A' : '#0095F6', padding: '26px 90px', borderRadius: 22, transform: `scale(${Math.min(1, sp(f, fl - 10))})`}}>{f > fl + 6 ? 'Following ✓' : 'Follow'}</div></div>
  {f > fl - 4 && f < fl + 12 && <Tap x={540} y={y + 50} tap={(f - fl + 4) / 16} />}</>); };
const Strike: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); const at = s(e.at), st = s(e.strikeAt ?? e.at + 1); return (
  <div style={{position: 'absolute', left: 0, right: 0, top: e.y ?? 560, display: 'flex', justifyContent: 'center', opacity: k(f, at, at + 10)}}><div style={{position: 'relative', fontFamily: F, fontWeight: 700, fontSize: e.size ?? 52, color: '#fff', background: TH.surf, border: TH.glass ? TH.bord : 'none', padding: '28px 40px', borderRadius: 40, opacity: f > st + 10 ? 0.45 : 1}}>{e.text}{f > st && <div style={{position: 'absolute', left: 20, right: 20, top: '50%', height: 8, background: COL.r, borderRadius: 4, transform: `scaleX(${k(f, st, st + 10)})`, transformOrigin: 'left'}} />}</div></div>); };
const StepT: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); return <div style={{position: 'absolute', left: 0, right: 0, top: e.y ?? 220, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 34, letterSpacing: 8, color: col(e.c) || COL.r, opacity: k(f, s(e.at), s(e.at) + 8)}}>{e.text ?? `STEP ${e.n}`}</div>; };
const List: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); return (<div style={{position: 'absolute', left: 110, right: 110, top: e.y ?? 460, display: 'flex', flexDirection: 'column', gap: 30}}>
  {(e.items as {at: number; text: string; icon?: string}[]).map((it, i) => { const a = Math.min(1, sp(f, s(it.at))); return <div key={i} style={{display: 'flex', alignItems: 'center', gap: 30, background: TH.glass ? TH.surf : '#17171A', border: TH.glass ? TH.bord : '2px solid rgba(255,255,255,0.07)', boxShadow: TH.glass ? TH.shadow : 'none', borderRadius: 34, padding: '30px 36px', fontFamily: F, fontWeight: 800, fontSize: 50, color: INK, opacity: a, transform: `translateX(${(1 - a) * 80}px)`}}><span style={{fontSize: 60}}>{it.icon ?? '✅'}</span>{it.text}</div>; })}</div>); };
const Counter: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); const at = s(e.at); const p = k(f, at, at + (e.len ?? 30), Easing.out(Easing.cubic)); const v = Math.round(e.from + (e.to - e.from) * p); return (
  <div style={{position: 'absolute', left: 0, right: 0, top: e.y ?? 700, textAlign: 'center', fontFamily: F, opacity: k(f, at, at + 6)}}><div style={{fontSize: e.size ?? 220, fontWeight: 800, color: col(e.c) || COL.y, letterSpacing: -6, textShadow: `0 0 60px ${col(e.c) || COL.y}55`}}>{e.pre ?? ''}{v.toLocaleString('en-IN')}{e.suf ?? ''}</div><div style={{fontSize: 46, fontWeight: 700, color: DIM, marginTop: 10}}>{e.label}</div></div>); };
const Pill: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); const at = s(e.at); if (f < at) return null; const a = Math.min(1, sp(f, at)); return <div style={{position: 'absolute', left: 0, right: 0, top: e.y ?? 1400, display: 'flex', justifyContent: 'center'}}><div style={{fontFamily: F, fontWeight: 800, fontSize: e.size ?? 50, color: '#fff', background: col(e.c) || COL.r, padding: '18px 40px', borderRadius: 18, transform: `scale(${a}) rotate(${e.rot ?? -2}deg)`, letterSpacing: 2}}>{e.text}</div></div>; };
const Share: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); const snd = s(e.send); return (<Screen at={e.at} y={e.y ?? 420} h={e.h ?? 1100}><div style={{position: 'absolute', inset: 0, background: '#000'}} /><div style={{position: 'absolute', left: 0, top: -640, width: 1080, height: 1920, transform: 'scale(0.8333)', transformOrigin: '0 0'}}><IGShare names={e.names ?? ['Class 10-B 📚', 'Rohan', 'Priya', 'Tuition gang', 'Bestie', 'Bhai']} sent={f > snd + 10 ? [0, 1, 2] : f > snd ? [0] : []} tapIndex={f > snd - 12 && f < snd + 4 ? 0 : -1} /></div></Screen>); };

// floating rounded screen card
const Screen: React.FC<{children: React.ReactNode; y: number; h: number; at: number; bg?: string}> = ({children, y, h, at, bg = '#111'}) => { const f = useCurrentFrame(); const a = Math.min(1, sp(f, s(at))); return (
  <div style={{position: 'absolute', left: 90, right: 90, top: y, height: h, borderRadius: 56, overflow: 'hidden', background: bg, border: TH.glass ? '3px solid rgba(255,255,255,0.3)' : '3px solid rgba(255,255,255,0.12)', boxShadow: TH.glass ? '0 60px 120px rgba(5,0,30,0.8), 0 0 80px rgba(120,90,255,0.35)' : '0 40px 90px rgba(0,0,0,0.8), 0 0 0 12px rgba(255,255,255,0.03)', transform: TH.glass ? `perspective(2200px) translateY(${(1 - a) * 160}px) rotateX(${(1 - a) * 25 + 5}deg) rotateY(${4 * Math.sin(f / 45)}deg) scale(${0.9 + 0.08 * a})` : `translateY(${(1 - a) * 120}px) scale(${0.94 + 0.06 * a})`, opacity: a}}>{children}{TH.glass && <div style={{position: 'absolute', inset: 0, borderRadius: 56, background: `linear-gradient(${120 + 20 * Math.sin(f / 40)}deg, transparent 40%, rgba(255,255,255,0.12) 50%, transparent 60%)`, pointerEvents: 'none'}} />}</div>); };

// ---------- app recreations (fictional content, illustrative) ----------
const APPS: Record<string, {bg: string; head: string; logo: React.ReactNode; user: string; ink: string; input: string; accent: string; font?: string}> = {
  chatgpt: {bg: '#212121', head: 'ChatGPT', logo: <svg width={54} height={54} viewBox="0 0 24 24"><circle cx={12} cy={12} r={10} fill="none" stroke="#fff" strokeWidth={1.6} /><path d="M7 12a5 5 0 0 1 10 0a5 5 0 0 1-10 0" fill="none" stroke="#fff" strokeWidth={1.6} /></svg>, user: '#303030', ink: '#ECECEC', input: 'Ask anything', accent: '#fff'},
  claude: {bg: '#262624', head: 'Claude', logo: <div style={{fontSize: 58, color: '#D97757', lineHeight: 1}}>✳</div>, user: '#141413', ink: '#F0EEE6', input: 'Reply to Claude…', accent: '#D97757', font: 'Inter'},
  gemini: {bg: '#131314', head: 'Gemini', logo: <div style={{fontSize: 56, background: 'linear-gradient(135deg,#4796E3,#9177C7,#CA6673)', WebkitBackgroundClip: 'text', color: 'transparent', lineHeight: 1}}>✦</div>, user: '#282A2C', ink: '#E3E3E3', input: 'Ask Gemini', accent: '#8AB4F8'},
  notebooklm: {bg: '#1E1F20', head: 'NotebookLM', logo: <div style={{width: 54, height: 54, borderRadius: 27, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30}}>◐</div>, user: '#2D2F31', ink: '#E3E3E3', input: 'Start typing…', accent: '#A8C7FA'},
  codex: {bg: '#0D0D0D', head: 'Codex', logo: <div style={{fontFamily: M, fontSize: 40, color: '#fff', lineHeight: 1}}>{'>_'}</div>, user: '#1F1F1F', ink: '#EDEDED', input: 'Describe a task', accent: '#10A37F'},
  edge: {bg: '#0F1417', head: 'AI Edge Gallery', logo: <div style={{width: 54, height: 54, borderRadius: 16, background: 'linear-gradient(135deg,#4285F4,#34A853)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, color: '#fff'}}>✦</div>, user: '#25313A', ink: '#E6EEF2', input: 'Type prompt…', accent: '#7CC4FF'},
  terminal: {bg: '#0B0E0C', head: 'Terminal', logo: <div style={{display: 'flex', gap: 10}}>{['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{width: 22, height: 22, borderRadius: 11, background: c}} />)}</div>, user: '#0B0E0C', ink: '#9EF0A8', input: '$', accent: '#28C840', font: 'JBMono'},
};
type Msg = {at: number; me?: boolean; text?: string; kind?: string; title?: string; lines?: string[]; dur?: number};
const Typed: React.FC<{text: string; at: number; dur?: number}> = ({text, at, dur}) => { const f = useCurrentFrame(); const L = dur ? s(dur) : Math.max(12, Math.min(45, text.length * 0.9)); const n = Math.floor(text.length * k(f, s(at), s(at) + L, Easing.linear)); return <>{text.slice(0, n)}{n < text.length && <span style={{opacity: 0.6}}>▍</span>}</>; };
const AppMsg: React.FC<{m: Msg; A: typeof APPS.chatgpt}> = ({m, A}) => { const f = useCurrentFrame(); const at = s(m.at); if (f < at) return null; const a = Math.min(1, sp(f, at));
  const base: React.CSSProperties = {opacity: a, transform: `translateY(${(1 - a) * 24}px)`, fontFamily: A.font || F, color: A.ink};
  if (m.me) return <div style={{...base, alignSelf: 'flex-end', maxWidth: '82%', background: A.user, borderRadius: 40, padding: '26px 36px', fontSize: 44, lineHeight: 1.35, fontWeight: 500}}>{m.text}</div>;
  if (m.kind === 'file') return <div style={{...base, alignSelf: 'flex-end', display: 'flex', gap: 22, alignItems: 'center', background: A.user, borderRadius: 28, padding: '22px 30px', fontSize: 40, fontWeight: 600}}><div style={{width: 76, height: 90, borderRadius: 12, background: '#E5484D', color: '#fff', fontSize: 26, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>PDF</div><div>{m.text}<div style={{fontSize: 30, color: DIM}}>{m.title ?? 'PDF · 2.4 MB'}</div></div></div>;
  if (m.kind === 'code') return <div style={{...base, background: '#0A0A0A', border: '2px solid #333', borderRadius: 24, padding: '26px 30px', fontFamily: M, fontSize: 34, lineHeight: 1.45, color: '#B5F5C8', whiteSpace: 'pre-wrap'}}><Typed text={m.text || ''} at={m.at} dur={m.dur} /></div>;
  if (m.kind === 'audio') { const pl = f > at + 20; return <div style={{...base, background: '#2A2B2E', borderRadius: 34, padding: '30px 34px'}}><div style={{fontSize: 34, color: A.accent, fontWeight: 700}}>🎧 {m.title ?? 'Audio Overview'}</div><div style={{fontSize: 42, fontWeight: 700, margin: '10px 0 22px'}}>{m.text}</div><div style={{display: 'flex', alignItems: 'center', gap: 22}}><div style={{width: 86, height: 86, borderRadius: 43, background: A.accent, color: '#111', fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800}}>{pl ? '❚❚' : '▶'}</div><div style={{flex: 1, display: 'flex', alignItems: 'center', gap: 6, height: 80}}>{Array.from({length: 34}).map((_, i) => <div key={i} style={{flex: 1, borderRadius: 4, background: i / 34 < (pl ? ((f - at - 20) % 300) / 300 : 0) ? A.accent : '#5F6368', height: `${25 + 70 * Math.abs(Math.sin(i * 1.7 + (pl ? f / 4 : 0)))}%`}} />)}</div></div><div style={{fontSize: 30, color: DIM, marginTop: 14}}>{m.lines?.[0] ?? '2 hosts · 8 min'}</div></div>; }
  if (m.kind === 'card') return <div style={{...base, background: '#2A2B2E', borderRadius: 30, padding: '30px 34px'}}><div style={{fontSize: 40, fontWeight: 800, marginBottom: 14}}>{m.title}</div>{(m.lines || []).map((l, i) => <div key={i} style={{fontSize: 38, lineHeight: 1.5, opacity: k(f, at + 8 + i * 8, at + 14 + i * 8)}}>{l}</div>)}</div>;
  return <div style={{...base, fontSize: 44, lineHeight: 1.45, fontWeight: 400}}><Typed text={m.text || ''} at={m.at} dur={m.dur} /></div>;
};
const App: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); const A = APPS[e.app] || APPS.chatgpt; const inp = e.input as {at: number; text: string} | undefined; const msgs: Msg[] = e.msgs || [];
  const shown = msgs.filter((m) => f >= s(m.at)).length; const shift = Math.max(0, shown - (e.keep ?? 4));
  return (<Screen at={e.at} y={e.y ?? 420} h={e.h ?? 1120} bg={A.bg}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 140, display: 'flex', alignItems: 'center', gap: 22, padding: '0 46px', fontFamily: F, color: A.ink, fontSize: 46, fontWeight: 700, borderBottom: '2px solid rgba(255,255,255,0.06)'}}>{A.logo}<span>{e.title ?? A.head}</span><span style={{fontSize: 34, color: DIM}}>⌄</span>{e.badge && <span style={{marginLeft: 'auto', fontSize: 30, background: A.accent, color: '#111', padding: '8px 20px', borderRadius: 30, fontWeight: 800}}>{e.badge}</span>}</div>
    <div style={{position: 'absolute', left: 46, right: 46, top: 170, bottom: 190, display: 'flex', flexDirection: 'column', gap: 30, justifyContent: 'flex-start', overflow: 'hidden'}}>{msgs.slice(shift).map((m, i) => <AppMsg key={i + shift} m={m} A={A} />)}</div>
    <div style={{position: 'absolute', left: 40, right: 40, bottom: 40, height: 120, borderRadius: 60, background: 'rgba(255,255,255,0.07)', border: '2px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', padding: '0 36px', gap: 24, fontFamily: A.font || F, fontSize: 40, color: inp && f >= s(inp.at) ? A.ink : '#8E8E8E'}}>
      <span style={{fontSize: 50, color: '#bbb'}}>+</span><span style={{flex: 1, whiteSpace: 'nowrap', overflow: 'hidden'}}>{inp && f >= s(inp.at) ? <Typed text={inp.text} at={inp.at} /> : A.input}</span><span style={{width: 76, height: 76, borderRadius: 38, background: A.accent, color: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 800}}>↑</span></div>
  </Screen>); };


// ---------- settings-style app screen (Android / WhatsApp / gov app), fictional data ----------
const SET_SK: Record<string, {bg: string; card: string; ink: string; sub: string; on: string; head: string; hbg: string; icon: string}> = {
  android: {bg: '#101418', card: '#1B2127', ink: '#E2E8EE', sub: '#9AA5B1', on: '#A8C7FA', head: '#E2E8EE', hbg: '#101418', icon: '⚙️'},
  whatsapp: {bg: '#0B141A', card: '#111B21', ink: '#E9EDEF', sub: '#8696A0', on: '#25D366', head: '#E9EDEF', hbg: '#1F2C34', icon: '💬'},
  sanchar: {bg: '#F4F6FA', card: '#FFFFFF', ink: '#1A2233', sub: '#5B6577', on: '#1E6FD9', head: '#FFFFFF', hbg: '#1E4E9C', icon: '📶'},
};
type Row = {t: string; sub?: string; at?: number; on?: number; val?: string; bad?: boolean; hl?: number};
const Settings: React.FC<{e: El}> = ({e}) => { const f = useCurrentFrame(); const S = SET_SK[e.app] || SET_SK.android; const rows: Row[] = e.rows || [];
  return (<Screen at={e.at} y={e.y ?? 420} h={e.h ?? 1120} bg={S.bg}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 150, background: S.hbg, display: 'flex', alignItems: 'center', gap: 24, padding: '0 46px', fontFamily: F, color: S.head, fontSize: 46, fontWeight: 700}}><span style={{fontSize: 40}}>←</span><span>{e.title ?? 'Settings'}</span><span style={{marginLeft: 'auto', fontSize: 44}}>{e.icon ?? S.icon}</span></div>
    <div style={{position: 'absolute', left: 36, right: 36, top: 180, display: 'flex', flexDirection: 'column', gap: 22}}>
      {rows.map((r, i) => { const ra = r.at === undefined ? 1 : Math.min(1, sp(f, s(r.at))); if (ra <= 0) return null; const isOn = r.on !== undefined && f >= s(r.on); const tg = r.on !== undefined ? k(f, s(r.on), s(r.on) + 6) : 0; const hl = r.hl !== undefined && f >= s(r.hl);
        return (<div key={i} style={{opacity: ra, transform: `translateX(${(1 - ra) * 60}px)`, background: S.card, borderRadius: 30, padding: '30px 34px', display: 'flex', alignItems: 'center', gap: 24, border: hl ? `4px solid ${S.on}` : '4px solid transparent', boxShadow: hl ? `0 0 40px ${S.on}66` : 'none'}}>
          <div style={{flex: 1}}><div style={{fontFamily: F, fontSize: 42, fontWeight: 700, color: r.bad ? '#FF5A5A' : S.ink}}>{r.t}</div>{r.sub && <div style={{fontFamily: F, fontSize: 31, color: S.sub, marginTop: 8, lineHeight: 1.3}}>{r.sub}</div>}</div>
          {r.val && <div style={{fontFamily: F, fontSize: 34, fontWeight: 800, color: r.bad ? '#fff' : S.on, background: r.bad ? '#E5484D' : 'transparent', padding: r.bad ? '10px 22px' : 0, borderRadius: 20}}>{r.val}</div>}
          {r.on !== undefined && <div style={{width: 120, height: 66, borderRadius: 33, background: isOn ? S.on : '#4A525A', position: 'relative', transition: 'none'}}><div style={{position: 'absolute', top: 7, left: 7 + 54 * tg, width: 52, height: 52, borderRadius: 26, background: isOn ? '#0B1A33' : '#C9D1D9'}} />{f >= s(r.on) - 8 && f < s(r.on) + 14 && <div style={{position: 'absolute', left: 30 + 54 * tg - 50, top: -20, width: 110, height: 110, borderRadius: 55, border: `6px solid ${S.on}`, opacity: 1 - k(f, s(r.on) - 8, s(r.on) + 14), transform: `scale(${0.5 + k(f, s(r.on) - 8, s(r.on) + 14)})`}} />}</div>}
        </div>); })}
    </div>
  </Screen>); };

const R: Record<string, React.FC<{e: El}>> = {settings: Settings, line: Line, bubble: Bubble, typing: Typing, emoji: Emoji, notif: Notif, check: Check, spot: Spot, comment: Comment, follow: Follow, strike: Strike, step: StepT, list: List, counter: Counter, pill: Pill, share: Share, app: App};

export const Eng: React.FC<Spec> = (p) => {
  loadFonts(); TH = p.theme === 'warm' ? WARM : p.theme === 'royal' ? ROYAL : p.theme === 'ocean' ? OCEAN : p.theme === 'rose' ? ROSE : p.theme === 'emerald' ? EMERALD : p.theme === 'gold' ? GOLD : p.theme === 'sunrise' ? SUNRISE : p.theme === 'glass' ? GLASS : p.theme === 'sunset' ? SUNSET : p.theme === 'aurora' ? AURORA : p.theme === 'cyber' ? CYBER : MID; const f = useCurrentFrame(); const t = f / 30;
  const W = React.useMemo(() => parseWords(p.words), [p.words]); const G = React.useMemo(() => makeGroups(W, p.breaks), [W, p.breaks]);
  let si = 0; p.scenes.forEach((sc, i) => { if (t >= sc.t) si = i; });
  const sc = p.scenes[si]; const f0 = s(sc.t);
  const inK = k(f, f0, f0 + 8); const drift = 1 + 0.012 * k(f, f0, f0 + 150, Easing.linear);
  const total = Math.round(p.dur * 30);
  return (<AbsoluteFill style={{background: BG}}>
    <Stage />
    <AbsoluteFill style={{transform: `scale(${(1.03 - 0.03 * inK) * drift})`, opacity: Math.min(1, inK * 1.5)}}>{sc.els.map((e, i) => { const C = R[e.k]; return C ? <C key={i} e={e} /> : null; })}</AbsoluteFill>
    <Tags day={p.day ?? 'DAY 1/30'} series={p.series ?? 'STUDY HACKS CHALLENGE'} total={total} accent={p.accent ?? '#FF4D4D'} />{p.nocaps ? null : <Caps W={W} G={G} />}
    <div style={{position: 'absolute', left: 0, right: 0, top: 1850, textAlign: 'center', fontFamily: F, fontSize: 22, color: DIM}}>{p.footer ?? '@beyond.ifty · app screens recreated for illustration'}</div>
  </AbsoluteFill>);
};
export const ENG_DEFAULT: Spec = {dur: 3, words: '0.0 Hello', breaks: [], scenes: [{t: 0, els: [{k: 'line', at: 0.1, w: [['Test'], ['ENGINE', 'c']]}]}]};
