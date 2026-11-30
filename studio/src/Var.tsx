import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {loadFonts} from './kit';

export const VAR_FRAMES = 340;
const FPS = 30;
const CL = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const k = (f: number, a: number, b: number, e = Easing.bezier(0.16, 1, 0.3, 1)) => interpolate(f, [a, b], [0, 1], {...CL, easing: e});
const pop = (f: number, a: number) => { const t = Math.max(0, f - a) / 7; return t <= 0 ? 0 : 1 - Math.exp(-t * 1.7) * Math.cos(t * 2.6); };
const W: [number, string][] = [[0, 'Instagram'], [0.4, 'ab'], [0.9, 'aapko'], [1.3, 'batata'], [1.8, 'hai'], [2.0, 'ki'], [2.2, 'kitne'], [2.7, 'log'], [3.0, 'aapki'], [3.4, 'reel'], [3.7, '3'], [4.1, 'second'], [4.5, 'mein'], [4.7, 'chhod'], [5.0, 'dete'], [5.3, 'hain.'], [5.8, 'Aakhir'], [6.2, 'tak'], [6.4, 'dekhiye,'], [7.0, 'main'], [7.2, 'woh'], [7.4, '2'], [7.6, 'second'], [8.0, 'wala'], [8.2, 'FIX'], [8.5, 'bataunga'], [9.1, 'jisse'], [9.6, 'log'], [9.9, 'rukne'], [10.3, 'lagte'], [10.6, 'hain.']];
const KEY = new Set(['3', 'second', 'chhod', '2', 'FIX', 'rukne']);
const EMO: Record<string, string> = {chhod: '😱', FIX: '🔥', rukne: '✋', '3': '⏱️'};
const wordIdx = (t: number) => { let i = 0; W.forEach(([a], j) => { if (t >= a) i = j; }); return i; };
const Caps: React.FC<{y?: number; size?: number; color?: string; hi?: string; stroke?: string; per?: number; emoji?: boolean; font?: string; pill?: string}> = ({y = 1480, size = 76, color = '#fff', hi = '#facc15', stroke = '#000', per = 3, emoji = false, font = 'Inter', pill}) => {
  const f = useCurrentFrame(); const t = f / FPS; const i = wordIdx(t); const g0 = Math.floor(i / per) * per;
  const cw = W[i][1];
  return (<div style={{position: 'absolute', left: 40, right: 40, top: y, textAlign: 'center', lineHeight: 1.2}}>
    {emoji && EMO[cw] && <div style={{fontSize: size * 1.3, transform: `scale(${pop(f, W[i][0] * FPS)})`}}>{EMO[cw]}</div>}
    {W.slice(g0, g0 + per).map(([a, w], j) => { const on = g0 + j <= i; const cur = g0 + j === i; return (
      <span key={j} style={{display: 'inline-block', marginRight: 22, fontFamily: font, fontWeight: 800, fontSize: size, color: cur && pill ? '#111' : (cur || KEY.has(w) ? hi : color), opacity: on ? 1 : 0, WebkitTextStroke: stroke && !(cur && pill) ? `${Math.round(size / 9)}px ${stroke}` : undefined, paintOrder: 'stroke fill', textTransform: 'uppercase', background: cur && pill ? pill : undefined, padding: pill ? '0 12px' : undefined, borderRadius: 12, transform: `scale(${cur ? 1 + 0.14 * (1 - k(f, a * FPS, a * FPS + 5)) : 1})`}}>{w}</span>); })}
  </div>);
};
const VO: React.FC = () => { loadFonts(); return <Audio src={staticFile('vo_hook.wav')} />; };
const Counter: React.FC<{n: number; of: number; dark?: boolean}> = ({n, of, dark}) => <div style={{position: 'absolute', right: 50, top: 60, fontFamily: 'JBMono', fontSize: 34, color: dark ? '#111' : '#fff', background: dark ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.15)', padding: '8px 18px', borderRadius: 20}}>{n}/{of}</div>;
const POINTS: [string, number][] = [['Skip rate = 3 sec test', 70], ['Insights mein check karo', 110], ['High skip = kam reach', 140], ['Fix: pehle 2 second', 220]];
const cur = (f: number) => { let c = 0; POINTS.forEach(([, a], i) => { if (f >= a) c = i + 1; }); return c; };

// V1 RECEIPT "REEL KA BILL"
export const V1: React.FC = () => {
  const f = useCurrentFrame(); const c = cur(f); const roll = k(f, 0, 40);
  return (<AbsoluteFill style={{background: '#e7e5df'}}>
    <div style={{position: 'absolute', left: 150, top: 160, width: 780, height: 1180 * roll, overflow: 'hidden', background: '#fffef8', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', clipPath: 'polygon(0 0,100% 0,100% 98%,95% 100%,90% 98%,85% 100%,80% 98%,75% 100%,70% 98%,65% 100%,60% 98%,55% 100%,50% 98%,45% 100%,40% 98%,35% 100%,30% 98%,25% 100%,20% 98%,15% 100%,10% 98%,5% 100%,0 98%)'}}>
      <div style={{padding: 50, fontFamily: 'JBMono', color: '#111'}}>
        <div style={{textAlign: 'center', fontSize: 52}}>*** REEL KA BILL ***</div>
        <div style={{textAlign: 'center', fontSize: 28, color: '#666', marginTop: 8}}>25/11/2026 · Chart by Ifty</div>
        <div style={{borderTop: '4px dashed #111', margin: '30px 0'}} />
        {POINTS.map(([p, a], i) => <div key={i} style={{display: 'flex', justifyContent: 'space-between', fontSize: 38, marginTop: 26, opacity: f >= a ? 1 : 0.08}}><span>{i + 1}. {p}</span></div>)}
        <div style={{borderTop: '4px dashed #111', margin: '40px 0 20px'}} />
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 52, fontWeight: 700, opacity: f > 250 ? 1 : 0}}><span>TOTAL</span><span style={{color: '#dc2626'}}>REACH ↑</span></div>
        {f > 250 && <div style={{marginTop: 30, textAlign: 'center', fontSize: 34, border: '4px solid #dc2626', color: '#dc2626', padding: 10, transform: `rotate(-6deg) scale(${pop(f, 255)})`}}>SAVE THIS BILL 📌</div>}
      </div>
    </div>
    <Counter n={Math.max(1, c)} of={4} dark />
    <Caps y={1450} size={70} hi="#dc2626" color="#111" stroke="#fffef8" />
    <VO />
  </AbsoluteFill>);
};

// V2 FAKE CAROUSEL SWIPE INSIDE REEL
export const V2: React.FC = () => {
  const f = useCurrentFrame(); const c = Math.max(0, cur(f) - 1);
  const slides = [['01', 'Skip rate', '3 second ka test', '#f97316'], ['02', 'Check karo', 'Insights → Reel', '#22c55e'], ['03', 'High skip', 'naye log tak nahi', '#ef4444'], ['04', 'The fix', 'pehle 2 second', '#a855f7']];
  const at = POINTS[c][1]; const s = k(f, at - 4, at + 8);
  const x = -(c - 1 + s) * 860; const xx = c === 0 ? 0 : x;
  return (<AbsoluteFill style={{background: '#0b0b0f'}}>
    <div style={{position: 'absolute', top: 140, width: '100%', textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 56, color: '#fff'}}>Swipe karo 👉 4 slides</div>
    <div style={{position: 'absolute', left: 110, top: 300, width: 860, height: 1000, overflow: 'visible'}}>
      <div style={{display: 'flex', gap: 40, transform: `translateX(${c === 0 ? 0 : xx}px)`}}>
        {slides.map(([n, t1, t2, col], i) => <div key={i} style={{minWidth: 820, height: 1000, borderRadius: 40, background: col, padding: 60, boxSizing: 'border-box', opacity: Math.abs(i - c) > 1 ? 0 : 1}}>
          <div style={{fontFamily: 'Anton', fontSize: 200, color: 'rgba(0,0,0,0.25)'}}>{n}</div>
          <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 110, color: '#fff', lineHeight: 1}}>{t1}</div>
          <div style={{fontFamily: 'InterSB', fontSize: 56, color: 'rgba(255,255,255,0.9)', marginTop: 30}}>{t2}</div>
        </div>)}
      </div>
    </div>
    <div style={{position: 'absolute', top: 1330, width: '100%', display: 'flex', justifyContent: 'center', gap: 16}}>{slides.map((_, i) => <div key={i} style={{width: i === c ? 44 : 16, height: 16, borderRadius: 8, background: i === c ? '#fff' : '#555'}} />)}</div>
    <Caps y={1450} size={70} />
    <VO />
  </AbsoluteFill>);
};

// V3 FLASHCARD FLIP (question front, answer back)
export const V3: React.FC = () => {
  const f = useCurrentFrame(); const flip = k(f, 100, 125); const deg = flip * 180;
  return (<AbsoluteFill style={{background: 'linear-gradient(160deg,#0ea5e9,#6366f1)', perspective: 2000}}>
    <div style={{position: 'absolute', top: 160, width: '100%', textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 54, color: '#fff'}}>Flashcard #1 · Pause karo, socho 🤔</div>
    <div style={{position: 'absolute', left: 120, top: 330, width: 840, height: 980, transformStyle: 'preserve-3d', transform: `rotateY(${deg}deg)`}}>
      <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: 40, background: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 70}}>
        <div style={{fontFamily: 'Anton', fontSize: 70, color: '#6366f1'}}>Q.</div>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 78, color: '#111', textAlign: 'center', lineHeight: 1.1}}>Reel aage jayegi ya nahi, kitne second mein decide hota hai?</div>
      </div>
      <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateY(180deg)', borderRadius: 40, background: '#111', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 70}}>
        <div style={{fontFamily: 'Anton', fontSize: 300, color: '#facc15', lineHeight: 1}}>{f > 220 ? '2s' : '3s'}</div>
        <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 60, color: '#fff', textAlign: 'center'}}>{f > 220 ? 'mein fix karo 🔥' : 'Skip Rate test'}</div>
      </div>
    </div>
    <Caps y={1450} size={70} hi="#facc15" />
    <VO />
  </AbsoluteFill>);
};

// V4 CHECKLIST + SCREENSHOT CARD (Notion-style)
export const V4: React.FC = () => {
  const f = useCurrentFrame(); const shot = f > 280;
  return (<AbsoluteFill style={{background: '#191919'}}>
    <div style={{position: 'absolute', left: 80, right: 80, top: 200, fontFamily: 'Inter', fontWeight: 800, fontSize: 76, color: '#fff'}}>📄 Reel Checklist</div>
    <div style={{position: 'absolute', left: 80, right: 80, top: 320, fontFamily: 'InterSB', fontSize: 34, color: '#9b9a97'}}>Har reel post karne se pehle</div>
    {POINTS.map(([p, a], i) => { const on = f >= a; return <div key={i} style={{position: 'absolute', left: 80, right: 80, top: 450 + i * 150, display: 'flex', alignItems: 'center', gap: 30, fontFamily: 'InterSB', fontSize: 52, color: on ? '#fff' : '#555', textDecoration: on && i < 3 ? 'none' : 'none'}}>
      <div style={{width: 70, height: 70, borderRadius: 12, border: '5px solid ' + (on ? '#2eaadc' : '#555'), background: on ? '#2eaadc' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 50, transform: `scale(${on ? pop(f, a) : 1})`}}>{on ? '✓' : ''}</div>{p}</div>; })}
    {shot && <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: 1 - k(f, 280, 290)}} />}
    {shot && <div style={{position: 'absolute', left: 140, right: 140, top: 1100, padding: 26, borderRadius: 20, background: '#2eaadc', color: '#fff', textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 52, transform: `scale(${pop(f, 284)})`}}>📸 Screenshot le lo!</div>}
    <Caps y={1450} size={68} hi="#2eaadc" />
    <VO />
  </AbsoluteFill>);
};

// V5 PODCAST 2.0: hook question top, quote card, waveform ring, progress, part tag
export const V5: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS; const amp = (i: number) => 0.4 + Math.abs(Math.sin(i * 0.9 + t * 8) * Math.sin(t * 2.7 + i * 0.3));
  return (<AbsoluteFill style={{background: 'radial-gradient(circle at 50% 35%, #3b0764, #09090b 70%)'}}>
    <div style={{position: 'absolute', left: 60, right: 60, top: 120, background: '#fff', borderRadius: 24, padding: '20px 30px', fontFamily: 'Inter', fontWeight: 800, fontSize: 52, color: '#111', textAlign: 'center'}}>Aapki reel 200 views pe kyun ruki? 🤔</div>
    <svg width={1080} height={1000} style={{position: 'absolute', top: 280}}>
      {Array.from({length: 60}).map((_, i) => { const a = (i / 60) * Math.PI * 2; const r1 = 230, r2 = 230 + 90 * amp(i); return <line key={i} x1={540 + Math.cos(a) * r1} y1={500 + Math.sin(a) * r1} x2={540 + Math.cos(a) * r2} y2={500 + Math.sin(a) * r2} stroke={i % 2 ? '#a855f7' : '#f472b6'} strokeWidth={10} strokeLinecap="round" />; })}
      <circle cx={540} cy={500} r={210} fill="#18181b" stroke="#a855f7" strokeWidth={6} />
      <text x={540} y={560} textAnchor="middle" fontSize={180}>🎙️</text>
    </svg>
    <div style={{position: 'absolute', left: 60, top: 1180, background: '#a855f7', color: '#fff', fontFamily: 'Inter', fontWeight: 800, fontSize: 32, padding: '8px 20px', borderRadius: 10}}>CHART BY IFTY · CREATOR TIPS</div>
    <div style={{position: 'absolute', right: 60, top: 1180, background: '#fff', color: '#111', fontFamily: 'Inter', fontWeight: 800, fontSize: 32, padding: '8px 20px', borderRadius: 10}}>PART 1/3</div>
    <Caps y={1300} size={92} per={2} emoji hi="#f472b6" />
    <div style={{position: 'absolute', left: 60, right: 60, top: 1760, height: 12, borderRadius: 6, background: '#3f3f46'}}><div style={{width: `${(f / VAR_FRAMES) * 100}%`, height: '100%', borderRadius: 6, background: '#f472b6'}} /></div>
    <VO />
  </AbsoluteFill>);
};

// V6 PODCAST x CHEAT-SHEET HYBRID: audiogram top, notes pop in below
export const V6: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  return (<AbsoluteFill style={{background: '#fef3c7'}}>
    <div style={{position: 'absolute', left: 60, right: 60, top: 100, height: 520, borderRadius: 36, background: '#111', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 40, top: 40, fontSize: 120}}>🎧</div>
      <div style={{position: 'absolute', left: 190, top: 60, fontFamily: 'Inter', fontWeight: 800, fontSize: 44, color: '#fff'}}>Creator Tips Podcast</div>
      <div style={{position: 'absolute', left: 190, top: 120, fontFamily: 'InterSB', fontSize: 32, color: '#a1a1aa'}}>Ep. 1 · Skip Rate</div>
      <div style={{position: 'absolute', left: 40, right: 40, bottom: 40, height: 220, display: 'flex', gap: 8, alignItems: 'center'}}>{Array.from({length: 48}).map((_, i) => <div key={i} style={{flex: 1, borderRadius: 6, background: i / 48 < f / VAR_FRAMES ? '#f59e0b' : '#52525b', height: 30 + Math.abs(Math.sin(i * 1.3 + t * 7)) * 180}} />)}</div>
    </div>
    <Caps y={670} size={78} hi="#b45309" color="#111" stroke="#fef3c7" per={3} />
    {POINTS.map(([p, a], i) => f >= a ? <div key={i} style={{position: 'absolute', left: i % 2 ? 300 : 90, top: 900 + i * 165, width: 690, background: ['#fde047', '#86efac', '#fca5a5', '#c4b5fd'][i], padding: '24px 30px', fontFamily: 'Inter', fontWeight: 800, fontSize: 46, color: '#111', boxShadow: '8px 8px 0 #111', border: '4px solid #111', borderRadius: 14, transform: `rotate(${i % 2 ? 2 : -2}deg) scale(${pop(f, a)})`}}>📌 {p}</div> : null)}
    <VO />
  </AbsoluteFill>);
};

// V7 STICKY-NOTE WALL (cheat sheet variant)
export const V7: React.FC = () => {
  const f = useCurrentFrame(); const cols = ['#fde68a', '#bbf7d0', '#fecaca', '#bfdbfe'];
  return (<AbsoluteFill style={{background: '#7c5a3a'}}>
    <AbsoluteFill style={{background: 'repeating-linear-gradient(45deg, rgba(0,0,0,0.05) 0 6px, transparent 6px 14px)'}} />
    <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontFamily: 'Marker', fontSize: 92, color: '#fff'}}>Reel Viral Wall 📌</div>
    {POINTS.map(([p, a], i) => { const x = [80, 560, 80, 560][i], y = [330, 380, 830, 880][i]; const drop = k(f, a, a + 10); return f >= a ? <div key={i} style={{position: 'absolute', left: x, top: y - (1 - drop) * 300, width: 440, height: 420, background: cols[i], padding: 36, boxSizing: 'border-box', fontFamily: 'Marker', fontSize: 54, color: '#1f2937', lineHeight: 1.1, transform: `rotate(${[-4, 3, 2, -3][i]}deg)`, boxShadow: '0 14px 24px rgba(0,0,0,0.35)'}}>
      <div style={{position: 'absolute', left: 190, top: -20, width: 46, height: 46, borderRadius: 23, background: '#dc2626', boxShadow: '0 4px 6px rgba(0,0,0,0.4)'}} />
      <div style={{fontSize: 90}}>{i + 1}</div>{p}</div> : null; })}
    <Caps y={1450} size={70} hi="#fde68a" />
    <VO />
  </AbsoluteFill>);
};

// V8 "SPOT THE MISTAKE" cheat card (comment driver)
export const V8: React.FC = () => {
  const f = useCurrentFrame(); const rev = f > 220;
  const rows: [string, boolean][] = [['Pehla frame khaali ❓', true], ['Bada text screen par', false], ['Kuch hilta hua dikhe', false], ['Intro 5 second lamba', true]];
  return (<AbsoluteFill style={{background: '#111827'}}>
    <div style={{position: 'absolute', top: 140, width: '100%', textAlign: 'center', fontFamily: 'Anton', fontSize: 110, color: '#facc15'}}>SPOT THE MISTAKE 🔍</div>
    <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontFamily: 'InterSB', fontSize: 42, color: '#d1d5db'}}>Kaunsi 2 galtiyan reel ko skip karwati hain?</div>
    {rows.map(([r, bad], i) => <div key={i} style={{position: 'absolute', left: 100, right: 100, top: 420 + i * 200, height: 160, borderRadius: 24, background: rev ? (bad ? '#7f1d1d' : '#14532d') : '#1f2937', border: `4px solid ${rev ? (bad ? '#ef4444' : '#22c55e') : '#374151'}`, display: 'flex', alignItems: 'center', padding: '0 40px', fontFamily: 'Inter', fontWeight: 800, fontSize: 52, color: '#fff', transform: `translateX(${(1 - k(f, 10 + i * 12, 30 + i * 12)) * 1100}px) scale(${rev && bad ? 1 + 0.05 * pop(f, 222) : 1})`}}>{rev ? (bad ? '✕ ' : '✓ ') : `${i + 1}. `}{r}</div>)}
    <Caps y={1450} size={70} hi="#facc15" />
    <VO />
  </AbsoluteFill>);
};

export const VARS = [V1, V2, V3, V4, V5, V6, V7, V8];
export const VAR_NAMES = ['receipt_bill', 'carousel_swipe', 'flashcard_flip', 'notion_checklist', 'podcast_2', 'podcast_cheatsheet_hybrid', 'sticky_wall', 'spot_the_mistake'];
