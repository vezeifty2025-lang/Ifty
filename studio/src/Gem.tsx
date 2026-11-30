// Gemini student offer reel — CLEAN GOOGLE-LIGHT theme
import React from 'react';
import {AbsoluteFill, useCurrentFrame, Easing} from 'remotion';
import {IGReel, IGShare, Device} from './SocialUI';
import {k, sp, parseWords, makeGroups, Tap} from './Kit2';
import {loadFonts} from './kit';

const T = 1.07; // voice sped up by atempo 1.07
export const G_FRAMES = Math.ceil((64.75 / T) * 30) + 20;
const s = (sec: number) => Math.round((sec / T) * 30);
const U = 'beyond.ifty';
export const INK = '#F5F3FF', SUB = '#A9A3C9', BL = '#7C9CFF', RD = '#FF5C7A', YL = '#FFC94D', GR = '#3DDC97', BG = '#06040F';
export const GRAD = 'linear-gradient(90deg,#4F8BFF,#9B6BFF,#FF6FB5)';
const F = 'Inter, InterSB';

const WS = '0.0 College|0.34 mein|0.5 ho?|0.78 Toh|1.16 ruko!|2.08 Google|2.42 tumhe|2.82 kareeb|3.16 ₹4,000|3.98 rupaye|4.26 wala|4.6 AI|4.94 plan|5.36 poore|5.96 ek|6.32 saal|6.6 ke|6.76 liye|6.92 bilkul|7.62 FREE|7.9 de|8.06 raha|8.32 hai.|8.86 Lekin|9.32 sirf|9.88 31|10.34 December|10.84 tak.|11.44 Aur|11.7 aakhir|12.02 mein|12.14 bataunga|12.66 wo|13.02 ek|13.46 galti|13.88 jisse|14.54 logon|14.94 ka|15.08 offer|15.42 atak|15.78 jaata|16.1 hai.|16.72 Isme|17.08 milega|17.46 Gemini|17.98 ka|18.28 bada|18.58 version,|19.1 do|19.35 guna|19.6 zyada|19.95 usage|20.52 aur|21.14 400GB|22.02 storage.|22.84 Notes,|23.84 photos,|24.56 projects,|25.26 sab|25.66 safe.|26.5 Step|26.9 one:|27.4 Google|28.0 One|28.3 ki|28.5 website|28.9 kholo|29.2 aur|29.6 apne|29.9 personal|30.3 Gmail|30.7 se|30.9 login|31.1 karo.|31.5 Step|32.3 two:|32.7 Google|33.4 AI|33.6 Plus|34.1 mein|34.4 Get|34.8 Student|35.2 Offer|35.7 dabao,|36.3 phir|36.5 Continue.|37.3 Direct|38.0 link|38.1 chahiye?|38.7 Comment|39.2 mein|39.3 likho|39.6 GEMINI,|40.5 main|40.7 inbox|41.1 mein|41.2 bhej|41.4 dunga.|42.1 Aur|42.2 page|42.6 follow|42.9 kar|43.1 lo,|43.6 aise|44.0 free|44.2 tools|44.6 roz|44.9 aate|45.2 hain.|45.5 Step|46.3 three:|47.0 student|47.5 verification|48.1 poora|48.4 karo,|49.0 details|49.5 bilkul|50.0 sahi|50.3 bharna.|50.8 Aur|51.2 wo|51.4 galti?|52.0 Log|52.6 aakhri|53.2 din|53.4 ka|53.6 intezaar|53.9 karte|54.2 hain.|54.8 Verification|55.4 mein|55.6 time|55.9 lagta|56.2 hai,|56.7 isliye|57.1 aaj|57.6 hi|57.7 kar|57.8 lo!|58.6 Ye|58.8 us|59.0 dost|59.4 ko|59.5 bhejo|59.8 jo|60.2 abhi|60.6 bhi|60.9 AI|61.2 ke|61.5 paise|61.9 deta|62.2 hai,|62.7 ya|63.0 jiska|63.4 exam|63.8 sir|64.1 par|64.3 hai.';
const W0 = parseWords(WS);
const W: [number, string][] = W0.map(([t, w]) => [t / T, w]);
const BR = [0.78, 2.08, 4.6, 6.92, 8.86, 9.88, 11.44, 13.02, 14.54, 16.72, 18.58, 20.52, 22.84, 23.84, 24.56, 25.26, 26.5, 27.4, 29.2, 29.9, 31.5, 32.7, 34.4, 36.3, 37.3, 38.7, 39.6, 40.5, 42.1, 43.6, 45.5, 47.0, 49.0, 50.8, 52.0, 53.6, 54.8, 56.7, 58.6, 59.5, 60.2, 62.7, 63.4].map((x) => x / T);
const G = makeGroups(W, BR);

export const Bg: React.FC = () => { const f = useCurrentFrame(); const d = Math.sin(f / 70) * 60, e = Math.cos(f / 90) * 50; return (<>
  <AbsoluteFill style={{background: BG}} />
  <div style={{position: 'absolute', left: -300 + d, top: -260, width: 1000, height: 900, borderRadius: 999, background: 'radial-gradient(circle, rgba(79,139,255,0.42), transparent 62%)'}} />
  <div style={{position: 'absolute', right: -360 - e, top: 380, width: 1000, height: 1000, borderRadius: 999, background: 'radial-gradient(circle, rgba(155,107,255,0.38), transparent 62%)'}} />
  <div style={{position: 'absolute', left: -260 + e, bottom: -200, width: 900, height: 900, borderRadius: 999, background: 'radial-gradient(circle, rgba(255,111,181,0.28), transparent 62%)'}} />
  {Array.from({length: 22}).map((_, i) => { const x = (i * 397) % 1080, y = ((i * 613) % 1920 - f * (0.6 + (i % 5) * 0.25) + 1920 * 4) % 1920; const tw = 0.25 + 0.75 * Math.abs(Math.sin(f / 18 + i)); return <div key={i} style={{position: 'absolute', left: x, top: y, fontSize: 14 + (i % 4) * 10, color: '#fff', opacity: tw * 0.7, textShadow: '0 0 12px #9B6BFF'}}>✦</div>; })}
  <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 70% at 50% 45%, transparent 55%, rgba(0,0,0,0.75) 100%)'}} />
</>); };
const Caps: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30; let i = 0; W.forEach(([a], j) => { if (t >= a - 0.1) i = j; });
  const g = G.find(([a, b]) => i >= a && i < b)!; const gk = sp(f, Math.round((W[g[0]][0] - 0.1) * 30));
  return (<div style={{position: 'absolute', left: 50, right: 50, top: 1590, textAlign: 'center', transform: `translateY(${(1 - Math.min(1, gk)) * 20}px)`, opacity: Math.min(1, gk * 1.5), zIndex: 30}}>
    {W.slice(g[0], g[1]).map(([, w], j) => { const cur = g[0] + j === i; return <span key={j} style={{display: 'inline-block', margin: '0 8px', fontFamily: F, fontWeight: 800, fontSize: 72, letterSpacing: -1, color: '#fff', background: cur ? GRAD : 'transparent', padding: '2px 18px', borderRadius: 18, boxShadow: cur ? '0 0 40px rgba(155,107,255,0.6)' : 'none', textShadow: cur ? 'none' : '0 4px 18px rgba(0,0,0,0.9)'}}>{w}</span>; })}
  </div>);
};
export const Chip: React.FC<{text: string; at: number; c?: string; y?: number}> = ({text, at, c = BL, y = 110}) => { const f = useCurrentFrame(); return (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'}}><div style={{fontFamily: F, fontWeight: 800, fontSize: 36, letterSpacing: 3, color: '#fff', background: c === BL ? GRAD : c, padding: '12px 30px', borderRadius: 40, boxShadow: `0 0 40px ${c}88`, transform: `scale(${sp(f, at)})`}}>{text}</div></div>); };
export const H: React.FC<{children: React.ReactNode; at: number; y?: number; size?: number}> = ({children, at, y = 200, size = 74}) => { const f = useCurrentFrame(); const a = k(f, at, at + 14); return (
  <div style={{position: 'absolute', left: 70, right: 70, top: y, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: size, lineHeight: 1.06, letterSpacing: -2, color: INK, opacity: a, transform: `translateY(${(1 - a) * 40}px)`}}>{children}</div>); };
export const c = (x: string, col = BL) => col === BL ? <span style={{background: GRAD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent'}}>{x}</span> : <span style={{color: col, textShadow: `0 0 30px ${col}88`}}>{x}</span>;
export const Card: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{position: 'absolute', background: 'linear-gradient(160deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03))', borderRadius: 36, boxShadow: '0 30px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.25)', border: '2px solid rgba(255,255,255,0.14)', boxSizing: 'border-box', fontFamily: F, ...style}}>{children}</div>;
const GLogo: React.FC<{s?: number}> = ({s: z = 60}) => <span style={{fontFamily: F, fontWeight: 800, fontSize: z}}>{['G', 'o', 'o', 'g', 'l', 'e'].map((ch, i) => <span key={i} style={{color: [BL, RD, YL, BL, GR, RD][i]}}>{ch}</span>)}</span>;

// ---- fictional recreations of Google One screens ----
const Browser: React.FC<{url: string; children: React.ReactNode}> = ({url, children}) => (<div style={{position: 'absolute', inset: 0, background: '#1F1F23', fontFamily: F, color: INK}}>
  <div style={{position: 'absolute', left: 0, right: 0, top: 120, height: 130, background: '#2D2D33', display: 'flex', alignItems: 'center', padding: '0 30px', gap: 20}}><div style={{flex: 1, height: 86, borderRadius: 43, background: '#3C3C44', display: 'flex', alignItems: 'center', padding: '0 34px', fontSize: 38, color: SUB}}>🔒 {url}</div><span style={{fontSize: 50, color: SUB}}>⋮</span></div>
  <div style={{position: 'absolute', left: 0, right: 0, top: 250, bottom: 0}}>{children}</div>
</div>);
const Login: React.FC<{f: number}> = ({f}) => (<Browser url="one.google.com"><div style={{padding: 60}}>
  <GLogo s={74} /><span style={{fontSize: 74, fontWeight: 600, color: SUB}}> One</span>
  <div style={{fontSize: 54, fontWeight: 700, marginTop: 70}}>Sign in</div><div style={{fontSize: 38, color: SUB, marginTop: 14}}>Use your personal Google Account</div>
  <div style={{marginTop: 60, height: 130, borderRadius: 20, border: `4px solid ${f > 40 ? BL : '#4A4A58'}`, display: 'flex', alignItems: 'center', padding: '0 34px', fontSize: 42}}>{'student.name@gmail.com'.slice(0, Math.max(0, Math.floor((f - 10) / 1.6)))}<span style={{opacity: f % 20 < 10 ? 1 : 0}}>|</span></div>
  <div style={{marginTop: 60, display: 'flex', justifyContent: 'flex-end'}}><div style={{background: BL, color: '#fff', fontSize: 42, fontWeight: 700, padding: '30px 60px', borderRadius: 60}}>Next</div></div>
</div></Browser>);
const Plans: React.FC<{f: number; dlg: boolean}> = ({f, dlg}) => (<Browser url="one.google.com/plans"><div style={{padding: '50px 50px'}}>
  <div style={{fontSize: 56, fontWeight: 700}}>Plans</div>
  <div style={{marginTop: 40, borderRadius: 30, border: `4px solid ${BL}`, padding: 44}}>
    <div style={{display: 'inline-block', background: 'rgba(124,156,255,0.18)', color: BL, fontWeight: 800, fontSize: 32, padding: '8px 22px', borderRadius: 30}}>🎓 Student offer</div>
    <div style={{fontSize: 58, fontWeight: 800, marginTop: 26}}>Google AI Plus</div>
    <div style={{fontSize: 40, color: SUB, marginTop: 12}}>Gemini · 2x usage · 400 GB storage</div>
    <div style={{fontSize: 64, fontWeight: 800, marginTop: 30}}>₹0 <span style={{fontSize: 36, color: SUB, fontWeight: 600}}>for 12 months</span></div>
    <div style={{marginTop: 40, background: BL, color: '#fff', textAlign: 'center', fontSize: 44, fontWeight: 700, padding: '34px 0', borderRadius: 60, transform: f > 0 && f < 14 ? 'scale(0.95)' : 'none'}}>Get student offer</div>
  </div>
  <div style={{marginTop: 40, borderRadius: 30, border: '2px solid #DADCE0', padding: 44, opacity: 0.6}}><div style={{fontSize: 50, fontWeight: 700}}>Google AI Pro</div><div style={{fontSize: 38, color: SUB, marginTop: 10}}>More storage and features</div></div>
  {dlg && <><div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)'}} /><div style={{position: 'absolute', left: 60, right: 60, top: 520, background: '#2A2A31', borderRadius: 40, padding: 54, transform: `scale(${Math.min(1, 0.85 + 0.15 * k(f, 0, 8))})`}}>
    <div style={{fontSize: 50, fontWeight: 800}}>Verify you're a student</div><div style={{fontSize: 38, color: SUB, marginTop: 18, lineHeight: 1.4}}>Confirm your college details to claim the offer.</div>
    <div style={{marginTop: 50, display: 'flex', justifyContent: 'flex-end', gap: 40, fontSize: 42, fontWeight: 700}}><span style={{color: SUB, padding: '28px 0'}}>Cancel</span><span style={{background: BL, color: '#fff', padding: '28px 56px', borderRadius: 60}}>Continue</span></div></div></>}
</div></Browser>);
const Verify: React.FC<{f: number}> = ({f}) => { const fields = [['College / University', 'Delhi University'], ['Full name', 'Student Name'], ['Student ID', 'DU2026XXXX']]; return (<Browser url="one.google.com/student"><div style={{padding: 50}}>
  <div style={{fontSize: 54, fontWeight: 800}}>Student verification</div>
  {fields.map(([l, v], i) => { const on = f > 10 + i * 24; return <div key={i} style={{marginTop: 50}}><div style={{fontSize: 34, color: SUB}}>{l}</div><div style={{marginTop: 12, height: 120, borderRadius: 18, border: `4px solid ${on ? GR : '#4A4A58'}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px', fontSize: 42}}>{on ? v.slice(0, Math.floor((f - 10 - i * 24) / 1.2)) : ''}{on && f > 30 + i * 24 && <span style={{color: GR, fontWeight: 800}}>✓</span>}</div></div>; })}
  {f > 90 && <div style={{marginTop: 60, background: 'rgba(61,220,151,0.15)', color: GR, fontSize: 44, fontWeight: 800, padding: '34px 0', borderRadius: 24, textAlign: 'center', transform: `scale(${sp(f, 90)})`}}>✓ Details submitted</div>}
</div></Browser>); };
export const CommentsG: React.FC<{f: number; at: number}> = ({f, at}) => (<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 1000, background: '#262626', borderRadius: '48px 48px 0 0', padding: 40, boxSizing: 'border-box', fontFamily: F, color: '#fff', transform: `translateY(${(1 - k(f, at, at + 14)) * 1000}px)`}}>
  <div style={{textAlign: 'center', fontSize: 40, fontWeight: 800}}>Comments</div>
  {[['rahul.edits', 'GEMINI 🙏'], ['priya_creates', 'GEMINI'], ['aman.tech', 'GEMINI bhai 🔥'], ['neha.vlogs', 'GEMINI pls']].map(([u, t], i) => f > at + 16 + i * 10 ? <div key={i} style={{display: 'flex', gap: 24, marginTop: 44, fontSize: 38, transform: `translateX(${(1 - k(f, at + 16 + i * 10, at + 26 + i * 10)) * 300}px)`}}><div style={{width: 90, height: 90, borderRadius: 45, background: ['#fde68a', '#bfdbfe', '#bbf7d0', '#fecaca'][i]}} /><div><div style={{fontWeight: 700, fontSize: 32, color: '#a8a8a8'}}>{u} · now</div><div style={{fontWeight: 800, marginTop: 6}}>{t}</div></div></div> : null)}
  <div style={{position: 'absolute', left: 30, right: 30, bottom: 50, height: 110, borderRadius: 55, border: '2px solid #444', display: 'flex', alignItems: 'center', padding: '0 40px', fontSize: 38}}>{'GEMINI'.slice(0, Math.max(0, Math.floor((f - at - 30) / 3)))}<span style={{opacity: f % 20 < 10 ? 1 : 0}}>|</span></div>
</div>);
export const Tilt: React.FC<{children: React.ReactNode}> = ({children}) => { const f = useCurrentFrame(); return <AbsoluteFill style={{transform: `perspective(2200px) rotateY(${Math.sin(f / 45) * 7}deg) rotateX(${4 + Math.cos(f / 60) * 2}deg)`, transformOrigin: '50% 55%'}}><div style={{position: 'absolute', left: 290, top: 1560, width: 500, height: 60, borderRadius: 999, background: 'radial-gradient(ellipse, rgba(155,107,255,0.55), transparent 70%)', filter: 'blur(6px)'}} />{children}</AbsoluteFill>; };
const Art: React.FC = () => <div style={{width: '100%', height: '100%', background: 'linear-gradient(160deg,#4F8BFF,#9B6BFF 55%,#FF6FB5)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', fontFamily: F, color: '#fff'}}><div style={{fontSize: 90, fontWeight: 800, textAlign: 'center', lineHeight: 1.05}}>AI PLUS<br />FREE 🎓</div><div style={{marginTop: 30, fontSize: 46, fontWeight: 800, background: RD, padding: '6px 24px', borderRadius: 14}}>31 DEC TAK</div></div>;

// ---- scenes ----
type SC = [number, React.FC<{f0: number}>];
const S1: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const strike = s(6.92) - f0; return (<>
  <Chip text="🎓 COLLEGE STUDENTS" at={f0} />
  <H at={f0 + 2} y={210} size={92}>College mein ho?</H>
  {f > 3 && <Card style={{left: 110, right: 110, top: 520, height: 820, padding: 56, transform: `scale(${sp(f, 3)})`}}>
    <GLogo s={64} /><span style={{fontSize: 64, fontWeight: 600, color: SUB}}> AI Plus</span>
    <div style={{fontSize: 40, color: SUB, marginTop: 20}}>12 months · Student plan</div>
    <div style={{marginTop: 70, fontSize: 130, fontWeight: 800, color: SUB, position: 'relative', display: 'inline-block'}}>₹4,000<div style={{position: 'absolute', left: -10, right: -10, top: '52%', height: 14, borderRadius: 7, background: RD, transform: `scaleX(${k(f, strike, strike + 8)})`, transformOrigin: 'left'}} /></div>
    {f > strike + 6 && <div style={{fontSize: 200, fontWeight: 800, color: GR, lineHeight: 1, marginTop: 20, transform: `scale(${sp(f, strike + 6)})`, transformOrigin: 'left'}}>₹0</div>}
    <div style={{position: 'absolute', right: 40, top: 40, background: GR, color: '#fff', fontWeight: 800, fontSize: 44, padding: '12px 30px', borderRadius: 40, transform: `rotate(8deg) scale(${sp(f, 10)})`}}>FREE</div>
  </Card>}
</>); };
const S2: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const t2 = s(11.44) - f0; return (<>
  <Chip text="⏰ DEADLINE" at={f0} c={RD} />
  <Card style={{left: 290, right: 290, top: 300, height: 560, overflow: 'hidden', transform: `scale(${sp(f, 4)}) rotate(${Math.sin(f / 4) * (f < 30 ? 2 : 0)}deg)`}}>
    <div style={{height: 150, background: RD, color: '#fff', fontWeight: 800, fontSize: 70, display: 'flex', alignItems: 'center', justifyContent: 'center', letterSpacing: 6}}>DEC</div>
    <div style={{textAlign: 'center', fontSize: 300, fontWeight: 800, color: INK, lineHeight: 1.25}}>31</div></Card>
  <H at={f0 + 10} y={920} size={70}>Sirf {c('31 December 2026', RD)} tak</H>
  {f > t2 && <Card style={{left: 140, right: 140, top: 1150, height: 260, padding: 40, display: 'flex', alignItems: 'center', gap: 30, border: `4px solid ${YL}`, transform: `scale(${sp(f, t2)})`}}><span style={{fontSize: 110}}>⚠️</span><div style={{fontSize: 52, fontWeight: 800, color: INK, lineHeight: 1.15}}>Aakhir mein: wo <span style={{color: RD}}>1 galti</span> jo offer atka deti hai</div></Card>}
</>); };
const S3: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const items: [string, string, string, number][] = [['✨', 'Gemini ka bada version', BL, 17.46], ['⚡', '2x zyada usage', YL, 19.1], ['☁️', '400 GB storage', GR, 21.14]]; const sub: [string, number][] = [['📝 Notes', 22.84], ['🖼️ Photos', 23.84], ['📁 Projects', 24.56]]; return (<>
  <Chip text="🎁 KYA MILEGA" at={f0} c={GR} />
  {items.map(([e, t, col, at], i) => { const a = s(at) - f0; return f > a ? <Card key={i} style={{left: 110, right: 110, top: 260 + i * 250, height: 210, padding: '0 50px', display: 'flex', alignItems: 'center', gap: 40, borderLeft: `18px solid ${col}`, transform: `translateX(${(1 - Math.min(1, sp(f, a))) * 700}px)`}}><span style={{fontSize: 100}}>{e}</span><span style={{fontSize: 62, fontWeight: 800, color: INK}}>{t}</span></Card> : null; })}
  <div style={{position: 'absolute', left: 80, right: 80, top: 1080, display: 'flex', justifyContent: 'space-around'}}>{sub.map(([t, at], i) => { const a = s(at) - f0; return f > a ? <div key={i} style={{fontFamily: F, fontWeight: 800, fontSize: 46, color: INK, background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.15)', padding: '22px 30px', borderRadius: 30, transform: `scale(${sp(f, a)})`}}>{t}</div> : null; })}</div>
  {f > s(25.66) - f0 && <div style={{position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 64, color: GR, transform: `scale(${sp(f, s(25.66) - f0)})`}}>🔒 Sab safe</div>}
</>); };
const Step: React.FC<{n: number}> = ({n}) => { const f = useCurrentFrame(); return <div style={{position: 'absolute', left: 0, right: 0, top: 110, display: 'flex', justifyContent: 'center', gap: 16}}>{[1, 2, 3].map((i) => <div key={i} style={{width: i === n ? 220 : 90, height: 70, borderRadius: 35, background: i <= n ? BL : '#4A4A58', color: '#fff', fontFamily: F, fontWeight: 800, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i === n ? `STEP ${n}/3` : i}</div>)}</div>; };
const S4: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<><Step n={1} /><H at={f0 + 2} y={200} size={58}>Google One kholo, {c('personal Gmail')} se login</H>
  <Tilt><Device scale={0.56} y={1000}><Login f={f} />{f > 60 && f < 80 && <Tap x={880} y={1060} tap={(f - 60) / 20} />}</Device></Tilt></>); };
const S5: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const tap = s(34.4) - f0, dl = s(36.3) - f0; return (<><Step n={2} /><H at={f0 + 2} y={200} size={58}>{c('Get student offer')} → Continue</H>
  <Tilt><Device scale={0.56} y={1000}><Plans f={f >= dl ? f - dl : f - tap} dlg={f >= dl} />{f > tap - 4 && f < tap + 16 && <Tap x={540} y={1060} tap={(f - tap + 4) / 20} />}{f > dl + 10 && f < dl + 30 && <Tap x={830} y={1095} tap={(f - dl - 10) / 20} />}</Device></Tilt></>); };
const S6: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const cm = s(38.7) - f0, fl = s(42.2) - f0; return (<>
  <Chip text="🔗 DIRECT LINK" at={f0} c={RD} />
  <H at={f0 + 2} y={200} size={64}>Comment karo {c('GEMINI', RD)}</H>
  <Tilt><Device scale={0.56} y={1000}><IGReel bg={<Art />} user={U} hl="comment" following={f > fl + 8} caption="1 saal AI Plus FREE 🎓" />{f > cm && f < fl - 6 && <CommentsG f={f} at={cm} />}{f > fl - 4 && f < fl + 14 && <Tap x={590} y={1440} tap={(f - fl + 4) / 18} />}</Device></Tilt>
</>); };
const S7: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<><Step n={3} /><H at={f0 + 2} y={200} size={58}>Student verification, {c('details sahi', GR)}</H>
  <Tilt><Device scale={0.56} y={1000}><Verify f={f} /></Device></Tilt></>); };
const S8: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const a2 = s(56.7) - f0; return (<>
  <Chip text="❌ WO GALTI" at={f0} c={RD} />
  <H at={f0 + 4} y={210} size={74}>Aakhri din ka {c('intezaar', RD)}</H>
  <Card style={{left: 160, right: 160, top: 470, height: 560, padding: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: f > a2 ? 0.35 : 1}}><div style={{fontSize: 170}}>⏳</div><div style={{fontSize: 52, fontWeight: 800, color: INK, textAlign: 'center', marginTop: 20}}>Verification mein<br />time lagta hai</div></Card>
  {f > a2 && <div style={{position: 'absolute', left: 0, right: 0, top: 1120, display: 'flex', justifyContent: 'center'}}><div style={{fontFamily: F, fontWeight: 800, fontSize: 84, color: '#fff', background: GR, padding: '20px 56px', borderRadius: 60, boxShadow: '0 20px 50px rgba(52,168,83,0.4)', transform: `scale(${sp(f, a2)})`}}>✅ Aaj hi karo</div></div>}
</>); };
const S9: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Chip text="📤 DOST KO BHEJO" at={f0} />
  <H at={f0 + 2} y={200} size={60}>Jiska {c('exam sir par')} hai 📚</H>
  <Tilt><Device scale={0.56} y={1000}><IGReel bg={<Art />} user={U} hl="send" /><IGShare sent={f > 50 ? [4] : []} tapIndex={f > 30 && f < 50 ? 4 : -1} />{f > 30 && f < 50 && <Tap x={540} y={1287} tap={(f - 30) / 20} />}</Device></Tilt>
</>); };

const SCENES: SC[] = [[0, S1], [8.86, S2], [16.72, S3], [26.5, S4], [31.5, S5], [37.3, S6], [45.5, S7], [50.8, S8], [58.6, S9]].map(([a, C]) => [(a as number) / T, C] as SC);

export const Gem: React.FC = () => {
  loadFonts(); const f = useCurrentFrame(); const t = f / 30;
  let si = 0; SCENES.forEach(([a], i) => { if (t >= a) si = i; });
  const [a, C] = SCENES[si]; const f0 = Math.round(a * 30);
  const inK = k(f, f0, f0 + 9); const drift = 1 + 0.02 * k(f, f0, f0 + 150, Easing.linear);
  return (<AbsoluteFill style={{background: BG}}>
    <Bg />
    <AbsoluteFill style={{transform: `scale(${(1.06 - 0.06 * inK) * drift})`, filter: inK < 1 ? `blur(${(1 - inK) * 10}px)` : undefined}}><C f0={f0} /></AbsoluteFill>
    <Caps />
    <div style={{position: 'absolute', left: 60, top: 40, fontFamily: 'JBMono', fontSize: 26, color: SUB, letterSpacing: 4}}>@BEYOND.IFTY</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1830, textAlign: 'center', fontFamily: F, fontSize: 24, color: SUB}}>Not affiliated with Google · eligibility & terms apply · illustration</div>
  </AbsoluteFill>);
};
