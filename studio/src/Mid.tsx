// "Midnight Minimal" style — inspired by top Bangla/Hindi faceless reels: black stage, centered kinetic lines,
// emoji + chat-bubble moments, notification chips, spotlight objects, series tag. Maths "Google Live" reel.
import React from 'react';
import {AbsoluteFill, useCurrentFrame, Easing} from 'remotion';
import {IGShare} from './SocialUI';
import {k, sp, parseWords, makeGroups, Tap} from './Kit2';
import {loadFonts} from './kit';
import {GHome, LiveCam} from './Live';
import WSRAW from './live_words';

export const MID_FRAMES = Math.round(47.5 * 30) + 20;
const s = (sec: number) => Math.round(sec * 30);
const INK = '#F2F2F2', DIM = '#8A8A8A', CY = '#3DE0C4', RD = '#FF4D4D', YL = '#FFD23F', BG = '#0A0A0B';
const F = 'Inter, InterSB';
const W = parseWords(WSRAW);
const BR = [1.6, 3.0, 4.6, 7.19, 9.0, 10.4, 12.75, 14.2, 15.6, 17.77, 19.2, 21.02, 23.0, 24.6, 25.6, 27.27, 28.75, 30.1, 31.48, 33.0, 34.4, 35.81, 37.2, 39.0, 41.27, 42.6, 43.65, 45.0, 46.0];
const G = makeGroups(W, BR);

// ---------- stage ----------
const Stage: React.FC = () => { const f = useCurrentFrame(); return (<>
  <AbsoluteFill style={{background: BG}} />
  <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 38% at 50% 46%, rgba(255,255,255,0.065), transparent 70%)`}} />
  <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)', backgroundSize: '6px 6px', opacity: 0.8 + 0.2 * Math.sin(f / 3)}} />
  <AbsoluteFill style={{background: 'radial-gradient(ellipse 120% 90% at 50% 50%, transparent 55%, rgba(0,0,0,0.9) 100%)'}} />
</>); };
const Tags: React.FC = () => { const f = useCurrentFrame(); return (<>
  <div style={{position: 'absolute', left: 64, top: 70, fontFamily: F, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: '#fff', background: RD, padding: '8px 18px', borderRadius: 8, opacity: k(f, 0, 10)}}>DAY 1/30</div>
  <div style={{position: 'absolute', right: 64, top: 78, fontFamily: F, fontWeight: 800, fontSize: 26, letterSpacing: 5, color: DIM, opacity: k(f, 4, 14)}}>STUDY HACKS CHALLENGE</div>
  <div style={{position: 'absolute', left: 64, right: 64, top: 136, height: 3, background: 'rgba(255,255,255,0.08)'}}><div style={{width: `${(f / MID_FRAMES) * 100}%`, height: '100%', background: RD}} /></div>
</>); };
const Caps: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30; let i = 0; W.forEach(([a], j) => { if (t >= a - 0.1) i = j; });
  const g = G.find(([a, b]) => i >= a && i < b)!; const gk = sp(f, Math.round((W[g[0]][0] - 0.1) * 30));
  return (<div style={{position: 'absolute', left: 60, right: 60, top: 1600, textAlign: 'center', opacity: Math.min(1, gk * 1.5), transform: `translateY(${(1 - Math.min(1, gk)) * 14}px)`, zIndex: 30}}>
    {W.slice(g[0], g[1]).map(([, w], j) => { const cur = g[0] + j === i; return <span key={j} style={{display: 'inline-block', margin: '0 9px', fontFamily: F, fontWeight: 800, fontSize: w.length > 13 ? 58 : 68, letterSpacing: -1, color: cur ? CY : INK, opacity: cur ? 1 : 0.85, textShadow: cur ? '0 0 30px rgba(61,224,196,0.45)' : 'none'}}>{w}</span>; })}
  </div>);
};
// kinetic centered line: words rise in one by one
const Line: React.FC<{words: [string, string?][]; at: number; y: number; size?: number; gap?: number}> = ({words, at, y, size = 78, gap = 4}) => { const f = useCurrentFrame(); return (
  <div style={{position: 'absolute', left: 70, right: 70, top: y, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: size, lineHeight: 1.15, letterSpacing: -2}}>
    {words.map(([w, c], i) => { const a = Math.min(1, sp(f, at + i * gap)); return <span key={i} style={{display: 'inline-block', margin: '0 12px', color: c || INK, opacity: a, transform: `translateY(${(1 - a) * 40}px)`, filter: `blur(${(1 - a) * 6}px)`, textShadow: c ? `0 0 40px ${c}66` : 'none'}}>{w}</span>; })}
  </div>); };
const Bubble: React.FC<{text: string; at: number; x: number; y: number; me?: boolean; w?: number}> = ({text, at, x, y, me, w = 640}) => { const f = useCurrentFrame(); if (f < at) return null; const a = Math.min(1, sp(f, at)); return (
  <div style={{position: 'absolute', left: x, top: y, width: w, background: me ? '#2B7FFF' : '#1E1E21', color: '#fff', fontFamily: F, fontWeight: 700, fontSize: 48, lineHeight: 1.3, padding: '28px 36px', borderRadius: me ? '40px 40px 10px 40px' : '40px 40px 40px 10px', transform: `scale(${a})`, transformOrigin: me ? 'right bottom' : 'left bottom', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', border: me ? 'none' : '2px solid rgba(255,255,255,0.06)'}}>{text}</div>); };
const Typing: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => { const f = useCurrentFrame(); if (f < at) return null; return <div style={{position: 'absolute', left: x, top: y, background: '#1E1E21', borderRadius: 40, padding: '24px 30px', display: 'flex', gap: 12, transform: `scale(${Math.min(1, sp(f, at))})`}}>{[0, 1, 2].map((i) => <div key={i} style={{width: 18, height: 18, borderRadius: 9, background: '#fff', opacity: 0.35 + 0.65 * Math.abs(Math.sin(f / 5 + i))}} />)}</div>; };
const Emoji: React.FC<{e: string; at: number; x: number; y: number; size?: number}> = ({e, at, x, y, size = 200}) => { const f = useCurrentFrame(); if (f < at) return null; const a = Math.min(1, sp(f, at)); return <div style={{position: 'absolute', left: x, top: y, fontSize: size, transform: `scale(${a}) rotate(${Math.sin(f / 8) * 5}deg)`, filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.6))'}}>{e}</div>; };
const Notif: React.FC<{at: number; y: number; title: string; body: string; icon?: string}> = ({at, y, title, body, icon = '📩'}) => { const f = useCurrentFrame(); if (f < at) return null; const a = Math.min(1, sp(f, at)); return (
  <div style={{position: 'absolute', left: 90, right: 90, top: y, background: 'rgba(38,38,42,0.95)', borderRadius: 40, padding: '30px 36px', display: 'flex', gap: 28, alignItems: 'center', fontFamily: F, color: '#fff', transform: `translateY(${(1 - a) * -160}px)`, opacity: a, boxShadow: '0 30px 60px rgba(0,0,0,0.7)', border: '2px solid rgba(255,255,255,0.07)'}}>
    <div style={{width: 110, height: 110, borderRadius: 26, background: 'linear-gradient(135deg,#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 58}}>{icon}</div>
    <div style={{flex: 1}}><div style={{fontSize: 40, fontWeight: 800}}>{title}</div><div style={{fontSize: 38, color: '#C9C9C9', marginTop: 6}}>{body}</div></div>
    <div style={{fontSize: 32, color: DIM}}>now</div></div>); };
const Check: React.FC<{at: number; x: number; y: number}> = ({at, x, y}) => { const f = useCurrentFrame(); if (f < at) return null; return <div style={{position: 'absolute', left: x, top: y, width: 80, height: 80, borderRadius: 40, background: '#22C55E', color: '#fff', fontSize: 50, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${sp(f, at)})`, boxShadow: '0 0 30px rgba(34,197,94,0.6)'}}>✓</div>; };
// a cropped, floating phone-screen card (real app UI recreation) — big and readable
const Screen: React.FC<{children: React.ReactNode; y?: number; h?: number; crop?: number; at: number}> = ({children, y = 420, h = 1080, crop = 300, at}) => { const f = useCurrentFrame(); const a = Math.min(1, sp(f, at)); return (
  <div style={{position: 'absolute', left: 110, right: 110, top: y, height: h, borderRadius: 56, overflow: 'hidden', border: '3px solid rgba(255,255,255,0.12)', boxShadow: '0 40px 90px rgba(0,0,0,0.8), 0 0 0 12px rgba(255,255,255,0.03)', transform: `translateY(${(1 - a) * 120}px) scale(${0.94 + 0.06 * a})`, opacity: a}}>
    <div style={{position: 'absolute', left: -(1080 - 860) / 2, top: -crop, width: 1080, height: 1920, transform: 'scale(0.8)', transformOrigin: '50% 0'}}>{children}</div></div>); };
const Spot: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => { const f = useCurrentFrame(); const a = k(f, at, at + 20); return (<>
  <div style={{position: 'absolute', left: 240, right: 240, top: 180, height: 1050, background: 'linear-gradient(rgba(255,214,120,0.0), rgba(255,214,120,0.16) 55%, rgba(255,214,120,0.3))', clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)', opacity: a, filter: 'blur(4px)'}} />
  <div style={{position: 'absolute', left: 300, right: 300, top: 1180, height: 90, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(255,214,120,0.45), transparent 70%)', opacity: a}} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 900, display: 'flex', justifyContent: 'center', opacity: a, transform: `translateY(${(1 - a) * 30}px)`}}>{children}</div></>); };

// ---------- scenes ----------
type SC = [number, React.FC<{f0: number}>];
const S1: React.FC<{f0: number}> = () => { const f = useCurrentFrame(); const cam = s(3.0); return (<>
  {f < cam ? <>
    <Emoji e="😵‍💫" at={0} x={110} y={560} size={230} />
    <Typing at={0} x={400} y={520} />
    <Bubble text="Maths ka ye sawaal samajh hi nahi aa raha 😭" at={8} x={380} y={500} w={600} />
    <Bubble text="Tuition wale bhaiya busy hain..." at={s(1.9)} x={380} y={760} w={560} />
  </> : <>
    <Line at={cam} y={420} size={86} words={[['Phone'], ['ka'], ['CAMERA', CY], ['uthao'], ['📸']]} />
    <Screen at={cam + 4} y={640} h={760} crop={420}><LiveCam f={f - cam} /></Screen>
    {f > s(4.9) && <div style={{position: 'absolute', left: 0, right: 0, top: 1440, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 64, color: INK, opacity: k(f, s(4.9), s(4.9) + 10)}}>Google samjhayega <span style={{color: RD}}>HINDI</span> mein</div>}
  </>}
</>); };
const S2: React.FC<{f0: number}> = ({f0}) => (<>
  <Line at={f0} y={380} size={74} words={[['Aakhir'], ['mein'], ['1'], ['SECRET', YL], ['tareeka']]} />
  <Spot at={f0 + 6}><div style={{fontSize: 230, filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.8))'}}>🔒</div></Spot>
  <Line at={f0 + 50} y={1380} size={58} words={[['answer'], ['nahi,'], ['poora'], ['CONCEPT', CY]]} />
</>);
const StepHead: React.FC<{n: number; at: number; text: [string, string?][]}> = ({n, at, text}) => { const f = useCurrentFrame(); return (<>
  <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 34, letterSpacing: 8, color: RD, opacity: k(f, at, at + 8)}}>STEP {n}</div>
  <Line at={at + 3} y={280} size={64} words={text} /></>); };
const S3: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame(); const tap = s(16.37); return (<>
  <StepHead n={1} at={f0} text={[['Google'], ['app'], ['→'], ['"LIVE"', CY]]} />
  <Screen at={f0 + 4} y={460} h={1060} crop={260}><GHome f={f - f0} tapAt={tap - f0} />{f > tap - 14 && f < tap + 8 && <Tap x={640} y={750} tap={(f - tap + 14) / 22} />}</Screen>
</>); };
const S4: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame(); return (<>
  <StepHead n={2} at={f0} text={[['Camera'], ['sawaal'], ['par,'], ['BOLO', CY]]} />
  <Screen at={f0 + 4} y={460} h={1060} crop={420}><LiveCam f={f - f0} ask={s(21.02) - f0} /></Screen>
</>); };
const S5: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame(); const c0 = s(23.6) - f0, c1 = s(25.0) - f0, c2 = s(27.27) - f0; return (<>
  <StepHead n={3} at={f0} text={[['Baat'], ['karo,'], ['ROKO', YL], ['bhi']]} />
  <Screen at={f0 + 4} y={460} h={1060} crop={520}><LiveCam f={f - f0} chat={[[c0, 'Pehle 6 ke do factors socho jinka jod −5 ho...', false], [c1, '−2 aur −3! To x = 2 ya x = 3 ✅', false], [c2, '"Ye step dobara samjhao" ✋', true]]} /></Screen>
</>); };
const S6: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame(); const kw = s(31.3), fl = s(34.94); return (<>
  <Line at={f0} y={300} size={70} words={[['Free'], ['STUDY', CY], ['CHECKLIST', CY], ['chahiye?']]} />
  <div style={{position: 'absolute', left: 140, right: 140, top: 640, height: 150, borderRadius: 75, background: '#1E1E21', border: '2px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', padding: '0 50px', gap: 26, fontFamily: F, color: '#fff', fontSize: 56, fontWeight: 800, opacity: k(f, f0 + 10, f0 + 20)}}>
    <div style={{width: 90, height: 90, borderRadius: 45, background: '#bfdbfe'}} />{'BRO'.slice(0, Math.max(0, Math.floor((f - kw) / 5)))}<span style={{opacity: f % 20 < 10 ? 1 : 0, color: CY}}>|</span><span style={{marginLeft: 'auto', color: '#2B7FFF', fontSize: 44}}>Post</span></div>
  <Check at={kw + 20} x={880} y={605} />
  <Notif at={kw + 34} y={880} title="beyond.ifty" body="sent you: Study checklist 📋" />
  {f > fl - 10 && <div style={{position: 'absolute', left: 0, right: 0, top: 1190, display: 'flex', justifyContent: 'center'}}><div style={{fontFamily: F, fontWeight: 800, fontSize: 54, color: '#fff', background: f > fl + 6 ? '#26262A' : '#0095F6', padding: '26px 90px', borderRadius: 22, transform: `scale(${sp(f, fl - 10)})`}}>{f > fl + 6 ? 'Following ✓' : 'Follow'}</div></div>}
  {f > fl - 4 && f < fl + 12 && <Tap x={540} y={1240} tap={(f - fl + 4) / 16} />}
</>); };
const S7: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame(); const st = s(37.0), ok = s(39.0), br = s(41.27); return (<>
  <Line at={f0} y={300} size={74} words={[['Wo'], ['SECRET', YL], ['tareeka'], ['🔓']]} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 560, display: 'flex', justifyContent: 'center', opacity: k(f, f0 + 10, f0 + 20)}}><div style={{position: 'relative', fontFamily: F, fontWeight: 700, fontSize: 52, color: '#fff', background: '#1E1E21', padding: '28px 40px', borderRadius: '40px 40px 10px 40px', opacity: f > st + 10 ? 0.45 : 1}}>"Seedha answer do"{f > st && <div style={{position: 'absolute', left: 20, right: 20, top: '50%', height: 8, background: RD, borderRadius: 4, transform: `scaleX(${k(f, st, st + 10)})`, transformOrigin: 'left'}} />}</div></div>
  <Bubble text={'"Mujhe HINT do, answer mat batao" 💡'} at={ok} x={150} y={800} w={780} me />
  <Check at={ok + 14} x={900} y={760} />
  {f > br && <Line at={br} y={1180} size={70} words={[['🧠'], ['Concept'], ['dimaag'], ['mein'], ['FIT', CY]]} />}
</>); };
const S8: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame(); const snd = s(45.2); return (<>
  <Line at={f0} y={260} size={70} words={[['Class'], ['GROUP', CY], ['mein'], ['bhejo'], ['📤']]} />
  <Screen at={f0 + 4} y={420} h={1100} crop={760}><div style={{position: 'absolute', inset: 0, background: '#000'}} /><IGShare names={['Class 10-B 📚', 'Rohan', 'Priya', 'Tuition gang', 'Bestie', 'Bhai']} sent={f > snd + 10 ? [0, 1, 2] : f > snd ? [0] : []} tapIndex={f > snd - 12 && f < snd + 4 ? 0 : -1} />{f > snd - 14 && f < snd + 6 && <Tap x={180} y={1020} tap={(f - snd + 14) / 20} />}</Screen>
  {f > s(46.6) && <div style={{position: 'absolute', left: 0, right: 0, top: 1450, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 56, color: INK, opacity: k(f, s(46.6), s(46.6) + 8)}}>Maths tension <span style={{color: '#22C55E'}}>KHATAM ✓</span></div>}
</>); };

const SCENES: SC[] = [[0, S1], [7.19, S2], [12.75, S3], [17.77, S4], [23.0, S5], [28.75, S6], [35.81, S7], [43.65, S8]];
export const Mid: React.FC = () => {
  loadFonts(); const f = useCurrentFrame(); const t = f / 30;
  let si = 0; SCENES.forEach(([a], i) => { if (t >= a) si = i; });
  const [a, C] = SCENES[si]; const f0 = Math.round(a * 30);
  const inK = k(f, f0, f0 + 8); const drift = 1 + 0.012 * k(f, f0, f0 + 150, Easing.linear);
  return (<AbsoluteFill style={{background: BG}}>
    <Stage />
    <AbsoluteFill style={{transform: `scale(${(1.03 - 0.03 * inK) * drift})`, opacity: Math.min(1, inK * 1.5)}}><C f0={f0} /></AbsoluteFill>
    <Tags /><Caps />
    <div style={{position: 'absolute', left: 0, right: 0, top: 1850, textAlign: 'center', fontFamily: F, fontSize: 22, color: DIM}}>@beyond.ifty · app screens recreated for illustration</div>
  </AbsoluteFill>);
};
