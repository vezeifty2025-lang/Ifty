import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {loadFonts} from './kit';

export const TH_FRAMES = 980; // 32.6 s
const FPS = 30;
const CL = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const k = (f: number, a: number, b: number, e = Easing.bezier(0.16, 1, 0.3, 1)) => interpolate(f, [a, b], [0, 1], {...CL, easing: e});
const pop = (f: number, a: number) => { const t = Math.max(0, f - a) / 7; return t <= 0 ? 0 : 1 - Math.exp(-t * 1.7) * Math.cos(t * 2.6); };

const WS = '0.0 Likes|0.4 aa|0.6 rahe|0.9 hain,|1.3 phir|1.8 bhi|2.0 naye|2.5 followers|3.0 kyun|3.3 nahi|3.4 aa|3.6 rahe?|4.2 Aakhir|4.7 tak|4.8 dekhiye,|5.4 main|5.8 bataunga|6.2 ki|6.5 Instagram|6.9 naye|7.5 logon|7.8 ko|8.0 reel|8.4 kis|8.7 wajah|9.0 se|9.2 dikhata|9.6 hai.|10.2 Naye|10.6 logon|10.9 tak|11.1 pahunchne|11.5 ke|11.7 liye|11.8 sabse|12.5 taakatwar|13.1 signal|13.5 hai|13.7 SHARE!|14.8 Jab|15.1 koi|15.3 aapki|15.8 reel|16.0 kisi|16.4 ko|16.5 DM|16.8 mein|17.0 bhejta|17.5 hai.|18.1 Ab|18.3 socho,|19.0 aap|19.3 khud|19.7 kaunsi|20.1 reel|20.4 dost|20.7 ko|20.8 bhejte|21.2 ho?|21.5 Woh|22.2 jo|22.5 uske|22.8 kisi|23.0 kaam|23.3 aaye,|23.5 ya|24.1 woh|24.4 jo|24.8 uski|25.1 baat|25.4 kare.|25.8 Isliye|26.5 maine|26.9 ek|27.1 Master|27.6 Prompt|27.9 banaya|28.4 hai|28.5 jo|28.9 aisi|29.4 script|29.7 likhne|30.0 mein|30.2 madad|30.4 karta|30.8 hai|30.9 jise|31.3 log|31.6 bhejna|32.1 chahein.';
const W: [number, string][] = WS.split('|').map((s) => { const i = s.indexOf(' '); return [parseFloat(s.slice(0, i)), s.slice(i + 1)]; });
const KEY = new Set(['Likes', 'followers', 'SHARE!', 'DM', 'kaam', 'baat', 'Master', 'Prompt', 'taakatwar', 'signal', 'bhejna']);
const wordIdx = (t: number) => { let i = 0; W.forEach(([a], j) => { if (t >= a) i = j; }); return i; };

// beats: [start sec, headline, sub, emoji]
export const BEATS: [number, string, string, string][] = [
  [0, 'LIKES ✓  FOLLOWERS ✕', 'aisa kyun?', '❤️'],
  [4.2, 'Aakhir tak dekho', 'Instagram ka asli signal', '👀'],
  [10.2, 'SHARE', 'sabse taakatwar signal', '📤'],
  [14.8, 'DM mein bheji reel', 'naye logon tak jaati hai', '✈️'],
  [18.1, 'Aap kaunsi reel bhejte ho?', 'socho...', '🤔'],
  [21.5, 'Jo KAAM aaye', 'ya jo uski BAAT kare', '✅'],
  [25.8, 'MASTER PROMPT', 'aisi script jo log bhejein', '📩'],
];
const beatAt = (t: number) => { let b = 0; BEATS.forEach(([a], i) => { if (t >= a) b = i; }); return b; };
export type P = {f: number; t: number; b: number; lf: number; head: string; sub: string; emo: string};
const useP = (): P => { const f = useCurrentFrame(); const t = f / FPS; const b = beatAt(t); return {f, t, b, lf: f - Math.round(BEATS[b][0] * FPS), head: BEATS[b][1], sub: BEATS[b][2], emo: BEATS[b][3]}; };

type CapStyle = {y?: number; size?: number; color?: string; hi?: string; stroke?: string; per?: number; font?: string; pill?: string; upper?: boolean};
const Caps: React.FC<CapStyle> = ({y = 1480, size = 70, color = '#fff', hi = '#facc15', stroke = '#000', per = 3, font = 'Inter', pill, upper = true}) => {
  const f = useCurrentFrame(); const t = f / FPS; const i = wordIdx(t); const g0 = Math.floor(i / per) * per;
  return (<div style={{position: 'absolute', left: 40, right: 40, top: y, textAlign: 'center', lineHeight: 1.2, zIndex: 20}}>
    {W.slice(g0, g0 + per).map(([a, w], j) => { const on = g0 + j <= i; const cur = g0 + j === i; return (
      <span key={j} style={{display: 'inline-block', marginRight: 22, fontFamily: font, fontWeight: 800, fontSize: size, color: cur && pill ? '#111' : (cur || KEY.has(w) ? hi : color), opacity: on ? 1 : 0, WebkitTextStroke: stroke && !(cur && pill) ? `${Math.round(size / 9)}px ${stroke}` : undefined, paintOrder: 'stroke fill', textTransform: upper ? 'uppercase' : 'none', background: cur && pill ? pill : undefined, padding: pill ? '0 12px' : undefined, borderRadius: 12, transform: `scale(${cur ? 1 + 0.14 * (1 - k(f, a * FPS, a * FPS + 5)) : 1})`}}>{w}</span>); })}
  </div>);
};
const VO: React.FC = () => { loadFonts(); return <Audio src={staticFile('vo_b30.wav')} />; };
const Shell: React.FC<{children: React.ReactNode; cap?: CapStyle}> = ({children, cap}) => (<AbsoluteFill>{children}<Caps {...cap} /><VO /></AbsoluteFill>);

// 1 DM PAPER PLANE
const S1: React.FC = () => { const p = useP(); const fly = k(p.lf, 10, 45);
  return (<Shell cap={{hi: '#f9a8d4'}}><AbsoluteFill style={{background: 'linear-gradient(160deg,#833ab4,#fd1d1d 60%,#fcb045)'}} />
    <div style={{position: 'absolute', left: 90, right: 90, top: 330, height: 900, borderRadius: 50, background: '#fff', boxShadow: '0 30px 60px rgba(0,0,0,0.3)', padding: 50, boxSizing: 'border-box'}}>
      <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 44, color: '#111', borderBottom: '2px solid #eee', paddingBottom: 26}}>Send to 📤</div>
      {['Rahul', 'Priya', 'Aman', 'Neha'].map((n, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 34}}><div style={{width: 90, height: 90, borderRadius: 45, background: ['#fde68a', '#bfdbfe', '#bbf7d0', '#fecaca'][i], fontSize: 50, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{['😎', '🙂', '🤓', '😄'][i]}</div><span style={{fontFamily: 'InterSB', fontSize: 40, color: '#111', flex: 1}}>{n}</span><span style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 32, color: '#fff', background: p.b >= 2 && p.f > 300 + i * 20 ? '#22c55e' : '#3b82f6', padding: '12px 26px', borderRadius: 14}}>{p.b >= 2 && p.f > 300 + i * 20 ? 'Sent ✓' : 'Send'}</span></div>)}
      <div style={{marginTop: 50, fontFamily: 'Inter', fontWeight: 800, fontSize: 62, color: '#c13584', lineHeight: 1.1, transform: `scale(${pop(p.f, p.lf === 0 ? p.f : p.f - p.lf)})`}}>{p.head}</div>
      <div style={{fontFamily: 'InterSB', fontSize: 38, color: '#555', marginTop: 10}}>{p.sub}</div>
    </div>
    <div style={{position: 'absolute', left: interpolate(fly, [0, 1], [-200, 1200]), top: interpolate(fly, [0, 1], [1300, 150]) + Math.sin(fly * 9) * 40, fontSize: 150, transform: `rotate(-25deg)`}}>✈️</div>
    <div style={{position: 'absolute', top: 160, width: '100%', textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 60, color: '#fff'}}>{p.emo} Reel ka asli signal</div>
  </Shell>); };

// 2 COMIC BOOK PANELS
const S2: React.FC = () => { const p = useP(); const pal = ['#fde047', '#38bdf8', '#f472b6', '#4ade80'][p.b % 4];
  return (<Shell cap={{hi: '#dc2626', color: '#111', stroke: '#fff', font: 'Bangers', size: 80}}><AbsoluteFill style={{background: '#fff'}} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}><defs><pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="11" cy="11" r="5" fill="#000" fillOpacity="0.12" /></pattern></defs>
      <rect x={50} y={150} width={980} height={560} fill={pal} stroke="#111" strokeWidth={12} /><rect x={50} y={150} width={980} height={560} fill="url(#dots)" />
      <rect x={50} y={740} width={470} height={620} fill="#fff" stroke="#111" strokeWidth={12} /><rect x={560} y={740} width={470} height={620} fill="#111" stroke="#111" strokeWidth={12} />
    </svg>
    <div style={{position: 'absolute', left: 90, top: 210, width: 900, fontFamily: 'Bangers', fontSize: 120, color: '#111', lineHeight: 0.95, transform: `rotate(-3deg) scale(${pop(p.f, p.f - p.lf)})`, letterSpacing: 3}}>{p.head}</div>
    <div style={{position: 'absolute', left: 120, top: 560, background: '#fff', border: '8px solid #111', borderRadius: 60, padding: '16px 40px', fontFamily: 'Bangers', fontSize: 58, color: '#111'}}>{p.sub}</div>
    <div style={{position: 'absolute', left: 50, top: 740, width: 470, height: 620, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 260, transform: `scale(${pop(p.f, p.f - p.lf + 6)}) rotate(${Math.sin(p.f / 6) * 5}deg)`}}>{p.emo}</div>
    <div style={{position: 'absolute', left: 580, top: 900, width: 430, textAlign: 'center', fontFamily: 'Bangers', fontSize: 150, color: '#fde047', transform: `rotate(8deg) scale(${pop(p.f, p.f - p.lf + 12)})`}}>{['WHAT?!', 'WAIT!', 'BOOM!', 'WHOOSH!', 'HMM...', 'YES!', 'POW!'][p.b]}</div>
  </Shell>); };

// 3 WHITEBOARD MARKER
const S3: React.FC = () => { const p = useP(); const d = k(p.lf, 0, 40, Easing.linear); const L = p.head.length; const shown = p.head.slice(0, Math.ceil(L * k(p.lf, 0, 25, Easing.linear)));
  return (<Shell cap={{hi: '#2563eb', color: '#111', stroke: '#fff', font: 'Marker', size: 66, upper: false}}><AbsoluteFill style={{background: '#fbfbf9'}} />
    <div style={{position: 'absolute', left: 30, right: 30, top: 100, bottom: 360, border: '14px solid #c0c4cc', borderRadius: 20, background: '#fff', boxShadow: 'inset 0 0 60px rgba(0,0,0,0.05)'}} />
    <div style={{position: 'absolute', left: 90, right: 90, top: 200, fontFamily: 'Marker', fontSize: 104, color: '#111', lineHeight: 1}}>{shown}</div>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <path d="M 120 520 Q 540 470 960 520" fill="none" stroke="#dc2626" strokeWidth={10} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - k(p.lf, 25, 40))} />
      <circle cx={540} cy={960} r={250} fill="none" stroke="#2563eb" strokeWidth={10} strokeDasharray={1600} strokeDashoffset={1600 * (1 - d)} transform={`rotate(-80 540 960)`} />
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', fontSize: 240, opacity: k(p.lf, 30, 40)}}>{p.emo}</div>
    <div style={{position: 'absolute', left: 90, right: 90, top: 1260, textAlign: 'center', fontFamily: 'Marker', fontSize: 58, color: '#16a34a', opacity: k(p.lf, 35, 50)}}>→ {p.sub}</div>
  </Shell>); };

// 4 MAGAZINE / BRUTALIST TYPE
const S4: React.FC = () => { const p = useP(); const words = p.head.split(' ');
  return (<Shell cap={{hi: '#111', color: '#111', stroke: '#facc15', y: 1520}}><AbsoluteFill style={{background: p.b % 2 ? '#111' : '#facc15'}} />
    <div style={{position: 'absolute', left: 50, top: 60, right: 50, display: 'flex', justifyContent: 'space-between', fontFamily: 'JBMono', fontSize: 30, color: p.b % 2 ? '#facc15' : '#111'}}><span>ISSUE #0{p.b + 1}</span><span>REEL GROWTH WEEKLY</span></div>
    <div style={{position: 'absolute', left: 50, right: 50, top: 140, borderTop: `10px solid ${p.b % 2 ? '#facc15' : '#111'}`}} />
    <div style={{position: 'absolute', left: 50, right: 50, top: 190}}>{words.map((w, i) => <div key={i} style={{fontFamily: 'Anton', fontSize: words.length > 3 ? 170 : 250, lineHeight: 0.9, color: p.b % 2 ? '#fff' : '#111', transform: `translateX(${(1 - k(p.lf, i * 4, i * 4 + 12)) * (i % 2 ? 900 : -900)}px)`, textTransform: 'uppercase'}}>{w}</div>)}</div>
    <div style={{position: 'absolute', left: 50, top: 1240, background: p.b % 2 ? '#facc15' : '#111', color: p.b % 2 ? '#111' : '#facc15', fontFamily: 'Oswald', fontSize: 60, padding: '10px 30px'}}>{p.sub.toUpperCase()}</div>
    <div style={{position: 'absolute', right: 60, top: 1220, fontSize: 140}}>{p.emo}</div>
  </Shell>); };

// 5 CHAT STORY (two friends)
const MSGS: [number, 'l' | 'r', string][] = [[0.2, 'l', 'Bhai meri reel pe likes aate hain 😩'], [2.4, 'l', 'par followers nahi badhte'], [4.6, 'r', 'Kyunki tu ek cheez miss kar raha hai'], [10.4, 'r', 'SHARE 📤 sabse bada signal hai'], [15.0, 'r', 'Jab koi reel DM karta hai, naye log dekhte hain'], [18.3, 'l', 'Toh main kaunsi reel banau? 🤔'], [21.7, 'r', 'Jo kaam aaye ✅ ya jo baat kare 💬'], [26.0, 'r', 'Aur Master Prompt 📩 madad karega']];
const S5: React.FC = () => { const p = useP(); const vis = MSGS.filter(([a]) => p.t >= a); const off = Math.max(0, vis.length - 6) * 170;
  return (<Shell cap={{y: 1560, size: 60}}><AbsoluteFill style={{background: '#000'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 200, background: '#1c1c1e', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}><div style={{width: 90, height: 90, borderRadius: 45, background: '#fde68a', fontSize: 50, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>😎</div><div style={{fontFamily: 'InterSB', fontSize: 30, color: '#fff', marginTop: 6}}>Creator Dost</div></div>
    <div style={{position: 'absolute', left: 40, right: 40, top: 240, height: 1260, overflow: 'hidden'}}><div style={{transform: `translateY(${-off}px)`}}>
      {vis.map(([a, s, m], i) => <div key={i} style={{display: 'flex', justifyContent: s === 'r' ? 'flex-end' : 'flex-start', marginBottom: 30}}><div style={{maxWidth: 720, background: s === 'r' ? '#0a84ff' : '#3a3a3c', color: '#fff', fontFamily: 'InterSB', fontSize: 46, padding: '24px 32px', borderRadius: s === 'r' ? '36px 36px 8px 36px' : '36px 36px 36px 8px', transform: `scale(${pop(p.f, a * FPS)})`, transformOrigin: s === 'r' ? 'right bottom' : 'left bottom'}}>{m}</div></div>)}
      {p.b < 6 && <div style={{display: 'flex', gap: 10, background: '#3a3a3c', width: 130, padding: '24px 30px', borderRadius: 30}}>{[0, 1, 2].map((i) => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: '#aaa', opacity: 0.4 + 0.6 * Math.abs(Math.sin(p.f / 6 + i))}} />)}</div>}
    </div></div>
  </Shell>); };

// 6 CYBER GLITCH
const S6: React.FC = () => { const p = useP(); const g = p.lf < 8 ? (8 - p.lf) * 3 : (p.f % 47 < 3 ? 10 : 0);
  return (<Shell cap={{hi: '#00ffd5', stroke: '#000'}}><AbsoluteFill style={{background: '#05010f'}} />
    <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(0,255,213,0.05) 0 2px, transparent 2px 6px)'}} />
    <svg width={1080} height={1920} style={{position: 'absolute', opacity: 0.3}}>{Array.from({length: 12}).map((_, i) => <line key={i} x1={0} x2={1080} y1={1100 + i * i * 6} y2={1100 + i * i * 6} stroke="#ff00e6" />)}{Array.from({length: 15}).map((_, i) => <line key={i} x1={540} y1={1100} x2={-600 + i * 160} y2={1920} stroke="#ff00e6" />)}</svg>
    {[['#ff004c', -g, 0], ['#00ffd5', g, 0], ['#fff', 0, 1]].map(([c, dx, main], i) => <div key={i} style={{position: 'absolute', left: 60 + (dx as number), right: 60, top: 420, textAlign: 'center', fontFamily: 'Bungee', fontSize: 110, lineHeight: 1.05, color: c as string, mixBlendMode: main ? 'normal' : 'screen', opacity: main ? 1 : 0.8}}>{p.head}</div>)}
    <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', fontFamily: 'JBMono', fontSize: 44, color: '#00ffd5'}}>&gt; {p.sub}<span style={{opacity: p.f % 20 < 10 ? 1 : 0}}>_</span></div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 960, textAlign: 'center', fontSize: 200, filter: `drop-shadow(${g}px 0 #ff004c) drop-shadow(${-g}px 0 #00ffd5)`}}>{p.emo}</div>
  </Shell>); };

// 7 PAPER CUT-OUT STOP-MOTION (12 fps jitter)
const S7: React.FC = () => { const p = useP(); const st = Math.floor(p.f / 2.5); const j = (s: number) => Math.sin(st * 12.9898 + s) * 4;
  const cols = ['#f87171', '#60a5fa', '#34d399', '#fbbf24', '#a78bfa', '#f472b6', '#2dd4bf'];
  return (<Shell cap={{hi: '#b91c1c', color: '#1f2937', stroke: '#fef3c7', font: 'Archivo', size: 62}}><AbsoluteFill style={{background: '#fef3c7'}} />
    <div style={{position: 'absolute', left: 80 + j(1), top: 260 + j(2), width: 920, height: 700, background: cols[p.b], transform: `rotate(${-3 + j(3) / 3}deg)`, boxShadow: '12px 14px 0 rgba(0,0,0,0.18)', clipPath: 'polygon(2% 4%, 98% 0, 100% 96%, 0 100%)'}} />
    <div style={{position: 'absolute', left: 140 + j(4), top: 340 + j(5), width: 800, fontFamily: 'Archivo', fontSize: 96, color: '#fff', lineHeight: 1, transform: `rotate(${-3 + j(6) / 4}deg)`, textShadow: '6px 6px 0 rgba(0,0,0,0.25)'}}>{p.head}</div>
    <div style={{position: 'absolute', left: 160 + j(7), top: 800, background: '#fff', padding: '14px 30px', fontFamily: 'Archivo', fontSize: 46, color: '#111', transform: `rotate(${2 + j(8) / 4}deg)`, boxShadow: '6px 6px 0 rgba(0,0,0,0.2)'}}>{p.sub}</div>
    <div style={{position: 'absolute', left: 380 + j(9) * 2, top: 1010 + Math.abs(Math.sin(st / 2)) * -40, fontSize: 260, transform: `rotate(${j(10) * 2}deg)`}}>{p.emo}</div>
  </Shell>); };

// 8 INFOGRAPHIC DASHBOARD
const S8: React.FC = () => { const p = useP(); const vals: [string, number, string][] = [['Likes', 35, '#60a5fa'], ['Comments', 45, '#a78bfa'], ['Shares', 95, '#22c55e']];
  const grow = k(p.f, 300, 360);
  return (<Shell cap={{hi: '#22c55e'}}><AbsoluteFill style={{background: '#0b1220'}} />
    <div style={{position: 'absolute', left: 60, right: 60, top: 110, display: 'flex', justifyContent: 'space-between', fontFamily: 'JBMono', fontSize: 30, color: '#64748b'}}><span>REEL REACH ANALYZER</span><span>● LIVE</span></div>
    <div style={{position: 'absolute', left: 60, right: 60, top: 190, fontFamily: 'Inter', fontWeight: 800, fontSize: 84, color: '#fff', lineHeight: 1}}>{p.head}</div>
    <div style={{position: 'absolute', left: 60, top: 400, fontFamily: 'InterSB', fontSize: 40, color: '#94a3b8'}}>{p.sub}</div>
    <div style={{position: 'absolute', left: 60, right: 60, top: 500, height: 720, borderRadius: 30, background: '#111a2e', border: '2px solid #1e293b', padding: 50, boxSizing: 'border-box'}}>
      <div style={{fontFamily: 'InterSB', fontSize: 32, color: '#94a3b8'}}>Naye logon tak pahunch (illustration)</div>
      {vals.map(([n, v, c], i) => <div key={i} style={{marginTop: 60}}><div style={{display: 'flex', justifyContent: 'space-between', fontFamily: 'Inter', fontWeight: 800, fontSize: 40, color: '#fff'}}><span>{n}</span><span style={{color: c}}>{i === 2 ? '★ TOP' : ''}</span></div><div style={{marginTop: 14, height: 50, borderRadius: 25, background: '#1e293b'}}><div style={{width: `${v * (i === 2 ? grow : Math.min(1, k(p.f, 20, 80)))}%`, height: '100%', borderRadius: 25, background: c, boxShadow: i === 2 ? `0 0 30px ${c}` : undefined}} /></div></div>)}
    </div>
    <div style={{position: 'absolute', right: 80, top: 1240, fontSize: 130, transform: `scale(${pop(p.f, p.f - p.lf)})`}}>{p.emo}</div>
  </Shell>); };

// 9 RETRO DESKTOP POPUPS
const S9: React.FC = () => { const p = useP();
  const Win: React.FC<{x: number; y: number; w: number; title: string; children: React.ReactNode; at: number}> = ({x, y, w, title, children, at}) => p.f >= at ? (<div style={{position: 'absolute', left: x, top: y, width: w, background: '#c0c0c0', border: '4px solid', borderColor: '#fff #000 #000 #fff', transform: `scale(${pop(p.f, at)})`, boxShadow: '8px 8px 0 rgba(0,0,0,0.3)'}}><div style={{background: 'linear-gradient(90deg,#000080,#1084d0)', color: '#fff', fontFamily: 'JBMono', fontSize: 30, padding: '8px 14px', display: 'flex', justifyContent: 'space-between'}}><span>{title}</span><span>✕</span></div><div style={{padding: 30, fontFamily: 'JBMono', fontSize: 40, color: '#000'}}>{children}</div></div>) : null;
  const s0 = Math.round(BEATS[p.b][0] * FPS);
  return (<Shell cap={{hi: '#ffff00', stroke: '#000080'}}><AbsoluteFill style={{background: '#008080'}} />
    {p.b > 0 && <Win x={60} y={180} w={760} title="old_tip.exe" at={0}>{BEATS[p.b - 1][1]}</Win>}
    <Win x={200} y={420} w={800} title={`reel_signal_${p.b + 1}.exe`} at={s0}><div style={{display: 'flex', gap: 24, alignItems: 'center'}}><span style={{fontSize: 110}}>{p.emo}</span><div><div style={{fontWeight: 700, fontSize: 50}}>{p.head}</div><div style={{fontSize: 34, marginTop: 10}}>{p.sub}</div></div></div><div style={{marginTop: 30, display: 'flex', justifyContent: 'center'}}><span style={{border: '4px solid', borderColor: '#fff #000 #000 #fff', padding: '8px 50px'}}>OK</span></div></Win>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 80, background: '#c0c0c0', borderTop: '4px solid #fff', display: 'flex', alignItems: 'center', paddingLeft: 20, fontFamily: 'JBMono', fontSize: 34}}><span style={{border: '4px solid', borderColor: '#fff #000 #000 #fff', padding: '4px 20px'}}>⊞ Start</span></div>
  </Shell>); };

// 10 CLAY / SOFT 3D PASTEL
const S10: React.FC = () => { const p = useP(); const bob = Math.sin(p.f / 12) * 14;
  const pastel = ['#fbcfe8', '#bae6fd', '#bbf7d0', '#fde68a', '#ddd6fe', '#fecdd3', '#c7d2fe'][p.b];
  const clay = (bg: string) => ({background: bg, boxShadow: `inset -14px -14px 30px rgba(0,0,0,0.12), inset 14px 14px 30px rgba(255,255,255,0.7), 0 30px 50px rgba(0,0,0,0.15)`});
  return (<Shell cap={{hi: '#db2777', color: '#334155', stroke: '#fff'}}><AbsoluteFill style={{background: '#f1f5f9'}} />
    <div style={{position: 'absolute', left: 340, top: 260 + bob, width: 400, height: 400, borderRadius: 200, ...clay(pastel), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 200, transform: `scale(${0.6 + 0.4 * pop(p.f, p.f - p.lf)})`}}>{p.emo}</div>
    <div style={{position: 'absolute', left: 80, right: 80, top: 760, borderRadius: 60, padding: 50, ...clay('#ffffff'), textAlign: 'center'}}>
      <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 80, color: '#334155', lineHeight: 1.05}}>{p.head}</div>
      <div style={{fontFamily: 'InterSB', fontSize: 44, color: '#64748b', marginTop: 16}}>{p.sub}</div>
    </div>
    {[0, 1, 2].map((i) => <div key={i} style={{position: 'absolute', left: [80, 880, 140][i], top: [300, 520, 1200][i] + Math.sin(p.f / 15 + i) * 20, width: [120, 90, 70][i], height: [120, 90, 70][i], borderRadius: 100, ...clay(['#fbcfe8', '#bae6fd', '#fde68a'][i])}} />)}
  </Shell>); };

export const TH = [S1, S2, S3, S4, S5, S6, S7, S8, S9, S10];
export const TH_NAMES = ['dm_paper_plane', 'comic_book', 'whiteboard', 'magazine_brutalist', 'chat_story', 'cyber_glitch', 'paper_cutout', 'infographic', 'retro_desktop', 'clay_pastel'];
