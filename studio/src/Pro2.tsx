import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {loadFonts} from './kit';
import {IGReel, IGShare, IGProfile, Device, IG, IGDM} from './SocialUI';

export const PRO2_FRAMES = 1530; // 51 s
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
  return (<div style={{position: 'absolute', left: 60, right: 60, top: 1590, textAlign: 'center', transform: `translateY(${(1 - Math.min(1, gk)) * 20}px)`, opacity: Math.min(1, gk * 1.5)}}>
    {W.slice(g[0], g[1]).map(([a, w], j) => { const cur = g[0] + j === i; return <span key={j} style={{display: 'inline-block', margin: '0 8px', fontFamily: 'Inter', fontWeight: 800, fontSize: 72, letterSpacing: -1, color: cur ? '#111' : INK, background: cur ? Y : 'transparent', padding: '2px 16px', borderRadius: 14, textShadow: cur ? 'none' : '0 4px 18px rgba(0,0,0,0.6)'}}>{w}</span>; })}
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


// cursor in SCREEN coordinates (1080x1920 phone screen)
const Tap: React.FC<{x: number; y: number; tap?: number}> = ({x, y, tap = 0}) => (<>
  {tap > 0 && tap < 1 && <div style={{position: 'absolute', left: x - 140 * tap, top: y - 140 * tap, width: 280 * tap, height: 280 * tap, borderRadius: 999, border: `12px solid ${Y}`, opacity: 1 - tap}} />}
  <div style={{position: 'absolute', left: x - 70, top: y - 70, width: 140, height: 140, borderRadius: 70, background: 'rgba(255,214,10,0.35)', border: `10px solid ${Y}`, boxShadow: '0 12px 30px rgba(0,0,0,0.5)', transform: `scale(${1 - 0.25 * Math.sin(Math.PI * Math.min(1, tap))})`}} />
</>);
const SEND: [number, number] = [1004, 1163];
const Reel: React.FC<{children: React.ReactNode}> = ({children}) => <div style={{width: '100%', height: '100%', background: 'radial-gradient(circle at 50% 40%, #4b4f63, #15161c)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>;
const ReelArt = <Reel><div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 120, color: '#fff', textAlign: 'center', lineHeight: 1}}>MY<br />REEL 🎬</div></Reel>;

const Hook: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const likes = Math.round(interpolate(f, [0, 60], [240, 1840], CL)); const prof = f > 62;
  return (<>
    <Label text={prof ? 'FOLLOWERS?' : 'LIKES ↑'} at={f0} y={110} />
    <Head at={f0 + 2} y={150} size={68}>{prof ? <>Followers {hl('+0')} 😩</> : <>{likes.toLocaleString('en-IN')} likes</>}</Head>
    <Device scale={0.56} y={880}>{prof ? <IGProfile followers="1,203" /> : <IGReel bg={ReelArt} liked likes={likes.toLocaleString('en-IN')} hl="like" />}</Device>
    {prof && <div style={{position: 'absolute', left: 600, top: 480, fontFamily: 'Inter', fontWeight: 800, fontSize: 52, color: '#111', background: '#ff453a', padding: '8px 22px', borderRadius: 14, transform: `rotate(-6deg) scale(${sp(f, 64)})`}}>+0 this week</div>}
  </>); };

const Promise: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const order: ('like' | 'comment' | 'send')[] = ['like', 'comment', 'send']; const hi = f < 60 ? null : order[Math.floor((f - 60) / 40) % 3];
  return (<>
    <Label text="AAKHIR TAK DEKHO" at={f0} y={110} />
    <Head at={f0 + 4} y={150} size={68}>Instagram {hl('kis signal')} pe reel dikhata hai?</Head>
    <Device scale={0.56} y={880} zoom={1 + 0.35 * k(f, 50, 70)} zx={980} zy={1000}><IGReel bg={ReelArt} liked likes="1,840" hl={hi} /></Device>
  </>); };

const Reveal: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const z = 1 + 2.2 * k(f, 10, 60, Easing.bezier(0.45, 0, 0.55, 1)); const big = sp(f, 100);
  return (<>
    <Label text="SABSE TAAKATWAR SIGNAL" at={f0} y={110} />
    {f < 100 && <><Head at={f0 + 4} y={150} size={68}>Naye logon tak pahunchne ka...</Head>
      <Device scale={0.56} y={880} zoom={z} zx={SEND[0]} zy={SEND[1]}><IGReel bg={ReelArt} liked likes="1,840" hl="send" /></Device></>}
    {f >= 100 && <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', transform: `scale(${big})`}}>
      <div style={{display: 'inline-block', filter: `drop-shadow(0 0 40px ${Y})`}}><svg width={300} height={300} viewBox="0 0 24 24"><path d="M21.5 3 10.2 14.3M21.5 3l-7 18-4.3-6.7L3.5 10z" fill="none" stroke={Y} strokeWidth={1.8} strokeLinejoin="round" /></svg></div>
      <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 190, letterSpacing: -6, color: INK}}>SHARE</div></div>}
    {f >= 100 && <div style={{position: 'absolute', left: 120, right: 120, top: 1040, textAlign: 'center', fontFamily: 'JBMono', fontSize: 26, color: MUTE, opacity: k(f, 108, 120)}}>"Sends per reach" · Adam Mosseri, Head of Instagram</div>}
    {f >= 98 && f < 104 && <AbsoluteFill style={{background: '#fff', opacity: 0.35}} />}
  </>); };

const DM: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const up = k(f, 0, 14); const tap = f >= 40 && f < 58 ? (f - 40) / 18 : 0;
  const cx = interpolate(f, [12, 38], [700, 190], CL), cy = interpolate(f, [12, 38], [1500, 1015], CL);
  return (<>
    <Label text="DM = NAYE LOG" at={f0} y={110} />
    <Head at={f0 + 4} y={150} size={68}>Jab koi reel {hl('DM')} karta hai</Head>
    <Device scale={0.56} y={880}>{f < 62 ? <><IGReel bg={ReelArt} liked likes="1,840" /><div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - up) * 1200}px)`}}><IGShare sent={f >= 48 ? [0] : []} tapIndex={tap > 0 ? 0 : -1} /></div><Tap x={cx} y={cy} tap={tap} /></> : <IGDM name="rahul.edits" f={f} msgs={[{me: true, reel: true, at: 62}, {me: true, text: 'bhai ye dekh 👇 kaam ki hai', at: 68}, {text: 'arre wah 🔥 abhi share karta hoon', at: 80}]} />}</Device>
    {f > 200 && [0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{position: 'absolute', left: 540 + Math.cos(i) * 420 - 40, top: 900 + Math.sin(i) * 380 - 40, width: 80, height: 80, borderRadius: 40, background: '#1e1e1c', border: `4px solid ${Y}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, transform: `scale(${sp(f, 70 + i * 3)})`}}>🙂</div>)}
  </>); };

const Think: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const a = s(21.5) - f0, b = s(23.5) - f0;
  const Mini: React.FC<{x: number; at: number; tag: string; cap: string; art: React.ReactNode}> = ({x, at, tag, cap, art}) => f < at ? null : (<div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${sp(f, at)})`, transformOrigin: `${x}px 900px`}}>
    <Device scale={0.4} x={x} y={900}><IGReel bg={art} caption={cap} likes="4,812" shares="1,906" hl="send" /></Device>
    <div style={{position: 'absolute', left: x - 170, width: 340, top: 300, textAlign: 'center'}}><span style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 44, color: '#111', background: Y, padding: '8px 20px', borderRadius: 12}}>{tag}</span></div></div>);
  return (<>
    <Label text="AB SOCHO" at={f0} y={110} />
    <Head at={f0 + 4} y={150} size={68}>Tum khud kaunsi reel {hl('bhejte')} ho?</Head>
    {f < a && <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', fontSize: 220, transform: `rotate(${Math.sin(f / 8) * 8}deg)`}}>🤔</div>}
    <Mini x={285} at={a} tag="Kaam aaye 🛠️" cap="5 free AI tools jo time bachaye" art={<Reel><div style={{fontSize: 160}}>🛠️</div></Reel>} />
    <Mini x={795} at={b} tag="Baat kare 💬" cap="POV: reel 200 views pe atak gayi" art={<Reel><div style={{fontSize: 160}}>😩</div></Reel>} />
  </>); };

const Prompt: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const txt = 'Is topic par aisi reel script likho jise log dost ko bhejna chahein...'; const n = Math.floor(txt.length * k(f, 30, 150, Easing.linear)); const cta = s(32.9) - f0;
  return (<>
    <Label text="BONUS" at={f0} y={110} />
    <Head at={f0 + 4} y={150} size={68}>{hl('Master')} Prompt</Head>
    {f < cta && <div style={{position: 'absolute', left: 110, right: 110, top: 560, height: 500, borderRadius: 34, background: '#1c1c1a', border: '2px solid #2e2e2b', padding: 46, boxSizing: 'border-box', opacity: k(f, 10, 22)}}>
      <div style={{fontFamily: 'JBMono', fontSize: 26, color: MUTE}}>prompt.txt</div>
      <div style={{fontFamily: 'JBMono', fontSize: 40, color: INK, marginTop: 24, lineHeight: 1.4}}>{txt.slice(0, n)}<span style={{color: Y, opacity: f % 20 < 10 ? 1 : 0}}>▍</span></div></div>}
    {f >= cta && <Device scale={0.56} y={880}><IGReel bg={ReelArt} following={f > cta + 12} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 900, background: '#262626', borderRadius: '48px 48px 0 0', padding: 40, boxSizing: 'border-box', fontFamily: 'Inter', color: '#fff', transform: `translateY(${(1 - k(f, cta + 20, cta + 34)) * 900}px)`}}>
        <div style={{textAlign: 'center', fontSize: 40, fontWeight: 800}}>Comments</div>
        {[['rahul.edits', 'MASTER PROMPT 🙏'], ['priya_creates', 'MASTER PROMPT'], ['aman.tech', 'bhai MASTER PROMPT bhejo']].map(([u, c], i) => f > cta + 36 + i * 14 ? <div key={i} style={{display: 'flex', gap: 24, marginTop: 50, fontSize: 38, transform: `translateX(${(1 - k(f, cta + 36 + i * 14, cta + 46 + i * 14)) * 300}px)`}}><div style={{width: 90, height: 90, borderRadius: 45, background: ['#fde68a', '#bfdbfe', '#bbf7d0'][i]}} /><div><div style={{fontWeight: 700, fontSize: 32, color: '#a8a8a8'}}>{u} · now</div><div style={{fontWeight: 800, marginTop: 6}}>{c}</div></div></div> : null)}
      </div>
      {f > cta + 4 && f < cta + 26 && <Tap x={330} y={1428} tap={(f - cta - 4) / 22} />}
    </Device>}
  </>); };

const Question: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const u = k(f, s(42.3) - f0, s(42.3) - f0 + 15);
  return (<>
    <Label text="AGLI REEL SE PEHLE" at={f0} y={110} />
    <Head at={f0 + 4} y={150} size={68}>Bas ek sawaal</Head>
    {f > s(40.9) - f0 && <div style={{position: 'absolute', left: 90, right: 90, top: 600, textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 108, lineHeight: 1.05, letterSpacing: -3, color: INK, opacity: k(f, s(40.9) - f0, s(40.9) - f0 + 12)}}>
      "Ise koi dost ko <span style={{position: 'relative', color: Y}}>kyun<svg width={300} height={40} style={{position: 'absolute', left: -20, bottom: -30}}><path d="M5 25 Q150 5 295 22" stroke={Y} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray={320} strokeDashoffset={320 * (1 - u)} /></svg></span> bhejega?"</div>}
  </>); };

const Outro: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const up = k(f, 0, 14); const tap = f >= 60 && f < 78 ? (f - 60) / 18 : 0; const fol = s(48.6) - f0; const tap2 = f >= fol && f < fol + 18 ? (f - fol) / 18 : 0;
  const cx = f < fol - 10 ? interpolate(f, [16, 56], [560, 870], CL) : interpolate(f, [fol - 10, fol], [870, 330], CL); const cy = f < fol - 10 ? interpolate(f, [16, 56], [1600, 1300], CL) : interpolate(f, [fol - 10, fol], [1300, 1428], CL);
  return (<>
    <Label text="AB TUMHARI BAARI" at={f0} y={110} />
    <Head at={f0 + 4} y={150} size={68}>Ye reel us {hl('dost')} ko bhejo</Head>
    <Device scale={0.56} y={880}><IGReel bg={ReelArt} liked likes="1,840" following={f > fol + 8} />
      {f < fol - 12 && <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - up) * 1200}px)`}}><IGShare sent={f >= 68 ? [4] : []} tapIndex={tap > 0 ? 4 : -1} /></div>}
      <Tap x={cx} y={cy} tap={tap || tap2} /></Device>
  </>); };

const SC: [number, React.FC<{f0: number}>][] = [[0, Hook], [4.2, Promise], [10.2, Reveal], [14.8, DM], [18.1, Think], [25.8, Prompt], [37.6, Question], [43.7, Outro]];

export const Pro2: React.FC = () => { loadFonts(); const f = useCurrentFrame(); const t = f / FPS;
  let si = 0; SC.forEach(([a], i) => { if (t >= a) si = i; });
  const [a, C] = SC[si]; const f0 = s(a);
  const inK = k(f, f0, f0 + 9); const drift = 1 + 0.02 * k(f, f0, f0 + 150, Easing.linear);
  return (<AbsoluteFill style={{background: BG}}>
    <Bg />
    <AbsoluteFill style={{transform: `scale(${(1.06 - 0.06 * inK) * drift})`, filter: inK < 1 ? `blur(${(1 - inK) * 10}px)` : undefined}}><C f0={f0} /></AbsoluteFill>
    <Caps />
    <div style={{position: 'absolute', left: 70, top: 50, fontFamily: 'JBMono', fontSize: 24, color: '#5a5a56', letterSpacing: 4}}>CHART BY IFTY</div>
    <div style={{position: 'absolute', right: 70, top: 50, fontFamily: 'JBMono', fontSize: 24, color: '#5a5a56', letterSpacing: 4}}>{String(si + 1).padStart(2, '0')}/08</div>
  </AbsoluteFill>);
};
