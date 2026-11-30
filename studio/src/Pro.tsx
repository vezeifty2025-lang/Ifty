import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {loadFonts} from './kit';

export const PRO_FRAMES = 1530; // 51 s
const FPS = 30;
const Y = '#FFD60A', INK = '#F5F5F2', MUTE = '#8A8A86', BG = '#141414';
const CL = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const E = Easing.bezier(0.16, 1, 0.3, 1);
const k = (f: number, a: number, b: number, e = E) => interpolate(f, [a, b], [0, 1], {...CL, easing: e});
const sp = (f: number, a: number) => { const t = Math.max(0, f - a) / 6; return t <= 0 ? 0 : 1 - Math.exp(-t * 1.9) * Math.cos(t * 2.2); };
const s = (sec: number) => Math.round(sec * FPS);

const WS = '0.0 Likes|0.4 aa|0.6 rahe|0.9 hain,|1.3 phir|1.8 bhi|2.0 naye|2.5 followers|3.0 kyun|3.3 nahi|3.6 aa|3.8 rahe?|4.2 Aakhir|4.7 tak|4.8 dekhiye,|5.4 main|5.8 bataunga|6.2 ki|6.5 Instagram|6.9 naye|7.5 logon|7.8 ko|8.0 reel|8.4 kis|8.7 wajah|9.0 se|9.2 dikhata|9.6 hai.|10.2 Naye|10.6 logon|10.9 tak|11.1 pahunchne|11.5 ke|11.7 liye|11.8 sabse|12.5 taakatwar|13.1 signal|13.5 hai|13.7 SHARE.|14.8 Jab|15.1 koi|15.3 aapki|15.8 reel|16.0 kisi|16.4 ko|16.5 DM|16.8 mein|17.0 bhejta|17.5 hai.|18.1 Ab|18.3 socho,|19.0 aap|19.3 khud|19.7 kaunsi|20.1 reel|20.4 dost|20.7 ko|20.8 bhejte|21.2 ho?|21.5 Woh|22.2 jo|22.5 uske|22.8 kisi|23.0 kaam|23.3 aaye,|23.5 ya|24.1 woh|24.4 jo|24.8 uski|25.1 baat|25.4 kare.|25.8 Isliye|26.5 maine|26.9 ek|27.1 Master|27.6 Prompt|27.9 banaya|28.4 hai|28.5 jo|28.9 aisi|29.4 script|29.7 likhne|30.0 mein|30.2 madad|30.4 karta|30.8 hai|30.9 jise|31.3 log|31.6 bhejna|32.1 chahein.|32.9 Follow|33.2 kijiye|33.6 aur|33.9 comment|34.3 mein|34.3 Master|35.1 Prompt|35.5 likhiye.|36.1 Inbox|36.6 mein|36.7 aa|36.8 jayega.|37.6 Agli|38.1 reel|38.3 banane|38.6 se|38.8 pehle|39.1 bas|39.5 ek|39.8 sawaal|40.1 poochho.|40.9 Ise|41.3 koi|41.7 apne|41.9 dost|42.2 ko|42.3 kyun|42.6 bhejega?|43.7 Jawab|44.0 mil|44.2 gaya?|44.9 Toh|45.0 ye|45.3 reel|45.6 us|45.9 dost|46.2 ko|46.3 bhejo|46.7 jise|47.2 iski|47.5 zaroorat|48.0 hai.|48.6 Aur|48.8 follow|49.2 karna|49.4 mat|49.6 bhoolna.';
const W: [number, string][] = WS.split('|').map((x) => { const i = x.indexOf(' '); return [parseFloat(x.slice(0, i)), x.slice(i + 1)]; });
const BREAK = new Set([4.2, 10.2, 14.8, 18.1, 21.5, 23.5, 25.8, 28.5, 30.9, 32.9, 33.6, 36.1, 37.6, 39.1, 40.9, 43.7, 44.9, 46.7, 48.6]);
// build caption groups: max 3 words, break on phrase starts
const GROUPS: [number, number][] = []; // [startIdx, endIdx)
{ let st = 0; for (let i = 1; i <= W.length; i++) { if (i === W.length || BREAK.has(W[i][0]) || i - st >= 3) { GROUPS.push([st, i]); st = i; } } }
const Caps: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS; let i = 0; W.forEach(([a], j) => { if (t >= a - 0.1) i = j; });
  const g = GROUPS.find(([a, b]) => i >= a && i < b)!; const gk = sp(f, s(W[g[0]][0] - 0.1));
  return (<div style={{position: 'absolute', left: 80, right: 80, top: 1200, textAlign: 'center', transform: `translateY(${(1 - Math.min(1, gk)) * 20}px)`, opacity: Math.min(1, gk * 1.5)}}>
    {W.slice(g[0], g[1]).map(([a, w], j) => { const cur = g[0] + j === i; return <span key={j} style={{display: 'inline-block', margin: '0 8px', fontFamily: 'Inter', fontWeight: 800, fontSize: 74, letterSpacing: -1, color: cur ? '#111' : INK, background: cur ? Y : 'transparent', padding: '2px 16px', borderRadius: 14, textShadow: cur ? 'none' : '0 4px 18px rgba(0,0,0,0.6)'}}>{w}</span>; })}
  </div>);
};

// background: charcoal, soft vignette, film grain, slow drift
const Bg: React.FC = () => { const f = useCurrentFrame(); return (<>
  <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 55% at 50% ${38 + Math.sin(f / 90) * 3}%, #2a2a28 0%, ${BG} 60%, #0b0b0b 100%)`}} />
  <svg width={1080} height={1920} style={{position: 'absolute', opacity: 0.09, mixBlendMode: 'overlay'}}><filter id="gr"><feTurbulence baseFrequency={0.85} numOctaves={2} seed={f % 7} /></filter><rect width={1080} height={1920} filter="url(#gr)" /></svg>
</>); };

const Label: React.FC<{text: string; at: number; y?: number}> = ({text, at, y = 300}) => { const f = useCurrentFrame(); return (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: 'JBMono', fontSize: 30, letterSpacing: 6, color: MUTE, opacity: k(f, at, at + 10)}}>{text}</div>); };
const Head: React.FC<{children: React.ReactNode; at: number; y?: number; size?: number}> = ({children, at, y = 350, size = 104}) => { const f = useCurrentFrame(); const a = k(f, at, at + 14); return (
  <div style={{position: 'absolute', left: 70, right: 70, top: y, textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: size, lineHeight: 1.02, letterSpacing: -3, color: INK, opacity: a, transform: `translateY(${(1 - a) * 40}px)`, filter: `blur(${(1 - a) * 8}px)`}}>{children}</div>); };
const hl = (x: string) => <span style={{color: Y}}>{x}</span>;

// phone in Screen-Studio style frame
const Phone: React.FC<{children: React.ReactNode; z?: number; ox?: number; oy?: number; y?: number}> = ({children, z = 1, ox = 50, oy = 50, y = 520}) => (
  <div style={{position: 'absolute', left: 300, top: y, width: 480, height: 980, transform: `scale(${z})`, transformOrigin: `${ox}% ${oy}%`}}>
    <div style={{position: 'absolute', inset: -40, borderRadius: 90, background: 'linear-gradient(160deg,#3a3a36,#1c1c1a)', boxShadow: '0 50px 100px rgba(0,0,0,0.6)'}} />
    <div style={{position: 'absolute', inset: 0, borderRadius: 60, background: '#000', padding: 12}}><div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 50, overflow: 'hidden', background: '#fff'}}>{children}</div></div>
  </div>);
const Stage: React.FC<{children: React.ReactNode; cx: number; cy: number; tap: number; z?: number}> = ({children, cx, cy, tap, z = 1}) => (
  <div style={{position: 'absolute', left: 0, top: 540, width: 1080, height: 980, transform: 'scale(0.62)', transformOrigin: '540px 0px'}}>
    <div style={{position: 'absolute', left: 300, top: 0, width: 480, height: 980, transform: `scale(${z})`, transformOrigin: `${cx}px ${cy}px`}}>
      <div style={{position: 'absolute', inset: -30, borderRadius: 86, background: 'linear-gradient(160deg,#3a3a36,#1c1c1a)', boxShadow: '0 50px 100px rgba(0,0,0,0.6)'}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: 60, background: '#000', padding: 12}}><div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 50, overflow: 'hidden', background: '#fff'}}>{children}</div></div>
      <Cursor x={cx} y={cy} tap={tap} />
    </div>
  </div>);
const Cursor: React.FC<{x: number; y: number; tap?: number}> = ({x, y, tap = 0}) => (<>
  {tap > 0 && tap < 1 && <div style={{position: 'absolute', left: x - 60 * tap, top: y - 60 * tap, width: 120 * tap, height: 120 * tap, borderRadius: 999, border: `6px solid ${Y}`, opacity: 1 - tap}} />}
  <div style={{position: 'absolute', left: x - 34, top: y - 34, width: 68, height: 68, borderRadius: 34, background: 'rgba(255,214,10,0.35)', border: `5px solid ${Y}`, boxShadow: '0 8px 20px rgba(0,0,0,0.4)', transform: `scale(${1 - 0.2 * Math.sin(Math.PI * Math.min(1, tap))})`}} />
</>);

// SCENES ----------------------------------------------------------------
const Hook: React.FC = () => { const f = useCurrentFrame(); const likes = Math.round(interpolate(f, [0, 110], [120, 1840], CL));
  return (<>
    <Label text="TUMHARI REEL" at={0} y={290} />
    <Head at={2} y={340} size={118}>{likes.toLocaleString('en-IN')} likes</Head>
    <div style={{position: 'absolute', left: 140, right: 140, top: 560, height: 360, borderRadius: 36, background: '#1e1e1c', border: '2px solid #2e2e2b', display: 'flex', justifyContent: 'space-around', alignItems: 'center', opacity: k(f, 8, 20)}}>
      <div style={{textAlign: 'center'}}><div style={{fontSize: 120, transform: `scale(${1 + 0.12 * Math.abs(Math.sin(f / 5))})`}}>❤️</div><div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 48, color: INK}}>↑ badh rahe</div></div>
      <div style={{width: 2, height: 220, background: '#333'}} />
      <div style={{textAlign: 'center'}}><div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 120, color: f > 60 ? '#ff453a' : INK}}>+0</div><div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 48, color: MUTE}}>followers</div></div>
    </div>
    {f > 75 && <div style={{position: 'absolute', left: 0, right: 0, top: 960, textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 64, color: Y, transform: `scale(${sp(f, 75)})`}}>Kyun? 🤔</div>}
  </>); };

const Promise: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const scan = interpolate(f, [40, 160], [0, 2], CL);
  const icons: [string, string][] = [['❤️', 'Like'], ['💬', 'Comment'], ['📤', 'Share']];
  return (<>
    <Label text="AAKHIR TAK DEKHO" at={f0} y={290} />
    <Head at={f0 + 4} y={340} size={92}>Instagram {hl('kis signal')} pe reel dikhata hai?</Head>
    <div style={{position: 'absolute', left: 90, right: 90, top: 720, display: 'flex', justifyContent: 'space-between'}}>
      {icons.map(([e, n], i) => { const on = Math.round(scan) === i && f > 40; return <div key={i} style={{width: 270, height: 300, borderRadius: 32, background: on ? '#2a2a26' : '#1c1c1a', border: `3px solid ${on ? Y : '#2e2e2b'}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${sp(f, 10 + i * 5)}) translateY(${on ? -14 : 0}px)`}}><div style={{fontSize: 110}}>{e}</div><div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 40, color: on ? Y : INK}}>{n}</div></div>; })}
    </div>
  </>); };

const Reveal: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const big = sp(f, 100);
  return (<>
    <Label text="SABSE TAAKATWAR SIGNAL" at={f0} y={290} />
    {f < 100 && <Head at={f0 + 4} y={420} size={96}>Naye logon tak pahunchne ka...</Head>}
    {f >= 100 && <div style={{position: 'absolute', left: 0, right: 0, top: 360, textAlign: 'center'}}>
      <div style={{fontSize: 280, transform: `scale(${big}) rotate(${(1 - Math.min(1, big)) * -20}deg)`}}>📤</div>
      <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 200, letterSpacing: -6, color: Y, transform: `scale(${big})`}}>SHARE</div>
    </div>}
    {f >= 100 && <div style={{position: 'absolute', left: 140, right: 140, top: 1000, textAlign: 'center', fontFamily: 'JBMono', fontSize: 26, color: MUTE, opacity: k(f, 108, 120)}}>"Sends per reach" · Adam Mosseri, Head of Instagram</div>}
    {f >= 98 && f < 104 && <AbsoluteFill style={{background: '#fff', opacity: 0.35}} />}
  </>); };

const ShareUI: React.FC<{sent: number; names?: string[]}> = ({sent, names = ['Rahul', 'Priya', 'Aman', 'Neha', 'Dost']}) => (
  <div style={{position: 'absolute', inset: 0, background: '#fff', fontFamily: 'InterSB'}}>
    <div style={{height: 380, background: 'linear-gradient(160deg,#444,#111)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 120}}>▶️</div>
    <div style={{padding: '24px 30px', fontFamily: 'Inter', fontWeight: 800, fontSize: 32, color: '#111'}}>Send to</div>
    {names.map((n, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, padding: '12px 30px'}}>
      <div style={{width: 64, height: 64, borderRadius: 32, background: ['#fde68a', '#bfdbfe', '#bbf7d0', '#fecaca', '#ddd6fe'][i], display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34}}>{['😎', '🙂', '🤓', '😄', '🧑'][i]}</div>
      <span style={{flex: 1, fontSize: 30, color: '#111'}}>{n}</span>
      <span style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 24, color: '#fff', background: i < sent ? '#34c759' : '#0a84ff', padding: '10px 20px', borderRadius: 12}}>{i < sent ? 'Sent' : 'Send'}</span>
    </div>)}
  </div>);

const DM: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const z = 1 + 0.22 * k(f, 20, 40) - 0.22 * k(f, 70, 90);
  const tap = f >= 42 && f < 60 ? (f - 42) / 18 : 0; const sent = f >= 50 ? 1 : 0;
  const nodes = Array.from({length: 9}).map((_, i) => [540 + Math.cos(i * 0.7) * (300 + (i % 3) * 90), 1000 + Math.sin(i * 0.7) * (250 + (i % 3) * 60)]);
  return (<>
    <Label text="DM = NAYE LOG" at={f0} y={290} />
    <Head at={f0 + 4} y={340} size={80}>Jab koi reel {hl('DM')} karta hai</Head>
    <Stage z={z} tap={tap} cx={interpolate(f, [0, 38], [260, 400], CL)} cy={interpolate(f, [0, 38], [800, 494], CL)}><ShareUI sent={sent} /></Stage>
    {f > 75 && <svg width={1080} height={1920} style={{position: 'absolute', top: -200}}>{nodes.map(([x, y], i) => { const a = k(f, 75 + i * 3, 85 + i * 3); return <g key={i} opacity={a}><line x1={540} y1={980} x2={x} y2={y} stroke={Y} strokeOpacity={0.35} strokeWidth={3} /><circle cx={x} cy={y} r={30} fill="#1e1e1c" stroke={Y} strokeWidth={4} /><text x={x} y={y + 12} textAnchor="middle" fontSize={32}>🙂</text></g>; })}</svg>}
  </>); };

const Think: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const a = s(21.5) - f0, b = s(23.5) - f0;
  const Card: React.FC<{x: number; at: number; e: string; t: string}> = ({x, at, e, t}) => f < at ? null : (<div style={{position: 'absolute', left: x, top: 640, width: 420, height: 420, borderRadius: 40, background: '#1c1c1a', border: `3px solid ${Y}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${sp(f, at)})`}}><div style={{fontSize: 150}}>{e}</div><div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 56, color: INK, marginTop: 10}}>{t}</div></div>);
  return (<>
    <Label text="AB SOCHO" at={f0} y={290} />
    <Head at={f0 + 4} y={340} size={84}>Tum khud kaunsi reel {hl('bhejte')} ho?</Head>
    {f < a && <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', fontSize: 220, transform: `rotate(${Math.sin(f / 8) * 8}deg)`}}>🤔</div>}
    <Card x={90} at={a} e="🛠️" t="Kaam aaye" />
    <Card x={570} at={b} e="💬" t="Baat kare" />
    {f > b + 10 && <div style={{position: 'absolute', left: 0, right: 0, top: 1080, textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 44, color: Y, opacity: k(f, b + 10, b + 20)}}>Aisi reel aage jaati hai ✓</div>}
  </>); };

const Prompt: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const txt = 'Is topic par aisi reel script likho jise log dost ko bhejna chahein...'; const n = Math.floor(txt.length * k(f, 30, 150, Easing.linear));
  const cta = s(32.9) - f0;
  return (<>
    <Label text="BONUS" at={f0} y={290} />
    <Head at={f0 + 4} y={340} size={110}>{hl('Master')} Prompt</Head>
    <div style={{position: 'absolute', left: 110, right: 110, top: 560, height: 500, borderRadius: 34, background: '#1c1c1a', border: '2px solid #2e2e2b', padding: 46, boxSizing: 'border-box', opacity: k(f, 10, 22), transform: `translateY(${(1 - k(f, 10, 24)) * 60}px)`}}>
      <div style={{fontFamily: 'JBMono', fontSize: 26, color: MUTE}}>prompt.txt</div>
      <div style={{fontFamily: 'JBMono', fontSize: 40, color: INK, marginTop: 24, lineHeight: 1.4}}>{txt.slice(0, n)}<span style={{color: Y, opacity: f % 20 < 10 ? 1 : 0}}>▍</span></div>
    </div>
    {f >= cta && <div style={{position: 'absolute', left: 0, right: 0, top: 1000, display: 'flex', justifyContent: 'center', gap: 24}}>
      <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 40, color: '#111', background: INK, padding: '16px 34px', borderRadius: 18, transform: `scale(${sp(f, cta)})`}}>Follow</div>
      <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 40, color: '#111', background: Y, padding: '16px 34px', borderRadius: 18, transform: `scale(${sp(f, cta + 18)})`}}>💬 "MASTER PROMPT"</div>
    </div>}
  </>); };

const Question: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const u = k(f, s(42.3) - f0, s(42.3) - f0 + 15);
  return (<>
    <Label text="AGLI REEL SE PEHLE" at={f0} y={290} />
    <Head at={f0 + 4} y={360} size={96}>Bas ek sawaal</Head>
    {f > s(40.9) - f0 && <div style={{position: 'absolute', left: 90, right: 90, top: 600, textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 108, lineHeight: 1.05, letterSpacing: -3, color: INK, opacity: k(f, s(40.9) - f0, s(40.9) - f0 + 12)}}>
      "Ise koi dost ko <span style={{position: 'relative', color: Y}}>kyun<svg width={300} height={40} style={{position: 'absolute', left: -20, bottom: -30}}><path d="M5 25 Q150 5 295 22" stroke={Y} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={320} strokeDashoffset={320 * (1 - u)} /></svg></span> bhejega?"</div>}
  </>); };

const Outro: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const tap = f >= 70 && f < 88 ? (f - 70) / 18 : 0;
  return (<>
    <Label text="AB TUMHARI BAARI" at={f0} y={290} />
    <Head at={f0 + 4} y={340} size={88}>Ye reel us {hl('dost')} ko bhejo</Head>
    <Stage tap={tap} cx={interpolate(f, [20, 66], [250, 400], CL)} cy={interpolate(f, [20, 66], [820, 494], CL)}><ShareUI sent={f >= 78 ? 5 : 0} names={['Dost (creator)', 'Rahul', 'Priya', 'Aman', 'Neha']} /></Stage>
    {f > s(48.6) - f0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1310, textAlign: 'center'}}><span style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 52, color: '#111', background: Y, padding: '18px 44px', borderRadius: 20, display: 'inline-block', transform: `scale(${sp(f, s(48.6) - f0)})`}}>Follow karo 🔔</span></div>}
  </>); };

const SC: [number, React.FC<{f0: number}>][] = [[0, Hook as any], [4.2, Promise], [10.2, Reveal], [14.8, DM], [18.1, Think], [25.8, Prompt], [37.6, Question], [43.7, Outro]];

export const Pro: React.FC = () => { loadFonts(); const f = useCurrentFrame(); const t = f / FPS;
  let si = 0; SC.forEach(([a], i) => { if (t >= a) si = i; });
  const [a, C] = SC[si]; const f0 = s(a); const lf = f - f0;
  // scene in: quick push + blur (motion-blur feel), cut on phrase
  const inK = k(f, f0, f0 + 9); const drift = 1 + 0.025 * k(f, f0, f0 + 150, Easing.linear);
  return (<AbsoluteFill style={{background: BG}}>
    <Bg />
    <AbsoluteFill style={{transform: `scale(${(1.06 - 0.06 * inK) * drift})`, filter: inK < 1 ? `blur(${(1 - inK) * 10}px)` : undefined}}>
      <C f0={f0} />
    </AbsoluteFill>
    <Caps />
    <div style={{position: 'absolute', left: 70, top: 200, fontFamily: 'JBMono', fontSize: 24, color: '#5a5a56', letterSpacing: 4}}>CHART BY IFTY</div>
    <div style={{position: 'absolute', right: 70, top: 200, fontFamily: 'JBMono', fontSize: 24, color: '#5a5a56', letterSpacing: 4}}>{String(si + 1).padStart(2, '0')}/08</div>
  </AbsoluteFill>);
};
