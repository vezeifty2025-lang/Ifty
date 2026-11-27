// "Camera dikhao, Google Hindi mein samjhayega" — CHALKBOARD theme
import React from 'react';
import {AbsoluteFill, useCurrentFrame, Easing} from 'remotion';
import {IGReel, IGShare, Device} from './SocialUI';
import {k, sp, parseWords, makeGroups, Tap} from './Kit2';
import {loadFonts} from './kit';
import WSRAW from './live_words';

export const LIVE_FRAMES = Math.round(47.5 * 30) + 20;
const s = (sec: number) => Math.round(sec * 30);
const U = 'beyond.ifty';
const CH = '#F4F1E8', YEL = '#FFE14D', PINK = '#FF8FB1', CYAN = '#7FE3FF', BOARD = '#1F3A2E', WOOD = '#6B4423';
const HAND = 'Kalam, Caveat', F = 'Inter, InterSB';
const W = parseWords(WSRAW);
const BR = [1.6, 3.0, 4.6, 7.19, 9.0, 10.4, 12.75, 14.2, 15.6, 17.77, 19.2, 21.02, 23.0, 24.6, 25.6, 27.27, 28.75, 30.1, 31.48, 33.0, 34.4, 35.81, 37.2, 39.0, 41.27, 42.6, 43.65, 45.0, 46.0];
const G = makeGroups(W, BR);

// ---- theme ----
const SYMS = ['π', '√x', '∑', 'x²', '÷', '∞', 'θ', '%', '=', 'a+b', '∫', '△'];
const Board: React.FC = () => { const f = useCurrentFrame(); return (<>
  <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 70% at 50% 40%, #2C5240 0%, ${BOARD} 55%, #13261D 100%)`}} />
  <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.05) 1.5px, transparent 1.5px)', backgroundSize: '9px 9px', opacity: 0.6}} />
  <AbsoluteFill style={{background: 'linear-gradient(115deg, transparent 20%, rgba(255,255,255,0.05) 35%, transparent 50%, rgba(255,255,255,0.04) 70%, transparent 85%)'}} />
  {SYMS.map((t, i) => { const x = (i * 263 + 80) % 1000, y = ((i * 431 + 140) % 1500) + Math.sin(f / 50 + i) * 18; return <div key={i} style={{position: 'absolute', left: x, top: y, fontFamily: HAND, fontSize: 60 + (i % 3) * 22, color: CH, opacity: 0.09, transform: `rotate(${(i % 5 - 2) * 8}deg)`}}>{t}</div>; })}
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 34, background: `linear-gradient(${WOOD}, #4A2E16)`, boxShadow: '0 -6px 20px rgba(0,0,0,0.5)'}} />
  <AbsoluteFill style={{boxShadow: 'inset 0 0 0 22px #5A3A1E, inset 0 0 0 28px #3E2712, inset 0 0 160px rgba(0,0,0,0.55)'}} />
</>); };
const Caps: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30; let i = 0; W.forEach(([a], j) => { if (t >= a - 0.1) i = j; });
  const g = G.find(([a, b]) => i >= a && i < b)!; const gk = sp(f, Math.round((W[g[0]][0] - 0.1) * 30));
  return (<div style={{position: 'absolute', left: 50, right: 50, top: 1590, textAlign: 'center', transform: `translateY(${(1 - Math.min(1, gk)) * 18}px)`, opacity: Math.min(1, gk * 1.5), zIndex: 30}}>
    {W.slice(g[0], g[1]).map(([, w], j) => { const cur = g[0] + j === i; return <span key={j} style={{display: 'inline-block', margin: '0 8px', position: 'relative', fontFamily: F, fontWeight: 800, fontSize: w.length > 13 ? 60 : 72, letterSpacing: -1, color: cur ? '#1B1B1B' : CH, padding: '0 14px', textShadow: cur ? 'none' : '0 4px 16px rgba(0,0,0,0.8)'}}>
      {cur && <span style={{position: 'absolute', left: 0, right: 0, top: '14%', bottom: '6%', background: YEL, borderRadius: '10px 26px 14px 30px', transform: 'rotate(-1.5deg)', zIndex: -1, boxShadow: '0 0 0 3px rgba(255,225,77,0.35)'}} />}{w}</span>; })}
  </div>);
};
const Chalk: React.FC<{children: React.ReactNode; at: number; y: number; size?: number; col?: string; rot?: number}> = ({children, at, y, size = 76, col = CH, rot = -1}) => { const f = useCurrentFrame(); const a = k(f, at, at + 16); return (
  <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', fontFamily: HAND, fontWeight: 700, fontSize: size, lineHeight: 1.1, color: col, transform: `rotate(${rot}deg)`, clipPath: `inset(0 ${(1 - a) * 100}% 0 0)`, textShadow: '0 0 2px rgba(255,255,255,0.4), 2px 2px 0 rgba(0,0,0,0.25)'}}>{children}</div>); };
const hl = (x: string, c = YEL) => <span style={{color: c}}>{x}</span>;
const Sticky: React.FC<{children: React.ReactNode; at: number; x: number; y: number; w?: number; h?: number; c?: string; rot?: number}> = ({children, at, x, y, w = 560, h = 420, c = YEL, rot = -3}) => { const f = useCurrentFrame(); if (f < at) return null; const p = Math.min(1, sp(f, at)); return (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, background: c, boxShadow: '0 22px 40px rgba(0,0,0,0.45)', transform: `rotate(${rot}deg) translateY(${(1 - p) * -500}px)`, padding: 40, boxSizing: 'border-box', fontFamily: HAND, fontWeight: 700, color: '#2A2A2A', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center'}}>
    <div style={{position: 'absolute', top: -22, left: '35%', width: 170, height: 50, background: 'rgba(255,255,255,0.55)', transform: 'rotate(4deg)'}} />{children}</div>); };
const StepTag: React.FC<{n: number; at: number}> = ({n, at}) => { const f = useCurrentFrame(); return <div style={{position: 'absolute', left: 70, top: 90, fontFamily: HAND, fontWeight: 700, fontSize: 64, color: BOARD, background: CH, padding: '6px 34px', borderRadius: 12, transform: `rotate(-4deg) scale(${sp(f, at)})`, boxShadow: '0 10px 24px rgba(0,0,0,0.4)'}}>Step {n}/3</div>; };
const Taped: React.FC<{children: React.ReactNode; rot?: number}> = ({children, rot = 2.5}) => { const f = useCurrentFrame(); return <AbsoluteFill style={{transform: `rotate(${rot + Math.sin(f / 40) * 0.6}deg)`}}>{children}<div style={{position: 'absolute', left: 350, top: 410, width: 200, height: 56, background: 'rgba(255,255,240,0.5)', transform: 'rotate(-8deg)'}} /><div style={{position: 'absolute', right: 330, top: 410, width: 200, height: 56, background: 'rgba(255,255,240,0.5)', transform: 'rotate(9deg)'}} /></AbsoluteFill>; };

// ---- fictional Google app screens (dark mode) ----
export const GL = () => <span style={{fontFamily: F, fontWeight: 800}}>{['G', 'o', 'o', 'g', 'l', 'e'].map((ch, i) => <span key={i} style={{color: ['#4285F4', '#EA4335', '#FBBC05', '#4285F4', '#34A853', '#EA4335'][i]}}>{ch}</span>)}</span>;
export const Wave: React.FC<{f: number; n?: number; h?: number; c?: string}> = ({f, n = 5, h = 60, c = '#fff'}) => <div style={{display: 'flex', alignItems: 'center', gap: 8}}>{Array.from({length: n}).map((_, i) => <div key={i} style={{width: 10, borderRadius: 5, background: c, height: h * (0.35 + 0.65 * Math.abs(Math.sin(f / 4 + i * 1.3)))}} />)}</div>;
export const GHome: React.FC<{f: number; tapAt: number}> = ({f, tapAt}) => (<div style={{position: 'absolute', inset: 0, background: '#1F1F1F', fontFamily: F, color: '#E8EAED'}}>
  <div style={{position: 'absolute', top: 430, left: 0, right: 0, textAlign: 'center', fontSize: 150}}><GL /></div>
  <div style={{position: 'absolute', top: 680, left: 50, right: 50, height: 140, borderRadius: 70, background: '#303134', display: 'flex', alignItems: 'center', padding: '0 34px', gap: 24, fontSize: 44, color: '#9AA0A6'}}>
    <span>🔍</span><span style={{flex: 1}}>Search</span>
    <div style={{display: 'flex', alignItems: 'center', gap: 14, background: f > tapAt - 20 ? '#8AB4F8' : '#3C4043', color: f > tapAt - 20 ? '#202124' : '#E8EAED', padding: '16px 26px', borderRadius: 40, fontWeight: 800, fontSize: 40, transform: f > tapAt - 20 && f < tapAt ? `scale(${1 + 0.08 * Math.sin(f / 2)})` : 'none'}}><Wave f={f} n={3} h={34} c={f > tapAt - 20 ? '#202124' : '#E8EAED'} />Live</div>
    <span>🎙️</span><span>📷</span></div>
  <div style={{position: 'absolute', top: 880, left: 50, right: 50, display: 'flex', gap: 20}}>{['AI Mode', 'Homework', 'Translate'].map((t) => <div key={t} style={{flex: 1, textAlign: 'center', padding: '26px 0', borderRadius: 30, background: '#303134', fontSize: 34}}>{t}</div>)}</div>
</div>);
export const Notebook: React.FC = () => (<div style={{position: 'absolute', inset: 0, background: '#EFE9DA', backgroundImage: 'repeating-linear-gradient(#EFE9DA 0 86px, #9BB7D4 86px 89px)', fontFamily: HAND, color: '#1F3F8F'}}>
  <div style={{position: 'absolute', left: 120, top: 0, bottom: 0, width: 4, background: '#E07A7A'}} />
  <div style={{position: 'absolute', left: 170, top: 520, fontSize: 70, fontWeight: 700}}>Q3. Solve:</div>
  <div style={{position: 'absolute', left: 170, top: 640, fontSize: 104, fontWeight: 700}}>x² − 5x + 6 = 0</div>
</div>);
export const LiveCam: React.FC<{f: number; ask?: number; chat?: [number, string, boolean][]}> = ({f, ask = 99999, chat = []}) => (<div style={{position: 'absolute', inset: 0, fontFamily: F}}>
  <div style={{position: 'absolute', inset: 0, transform: `scale(${1.05 + Math.sin(f / 30) * 0.01}) translateX(${Math.sin(f / 23) * 6}px)`}}><Notebook /></div>
  <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(transparent 55%, rgba(0,0,0,0.75))'}} />
  {[[140, 560], [940, 560], [140, 800], [940, 800]].map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x - (i % 2 ? 60 : 0), top: y - (i > 1 ? 60 : 0), width: 60, height: 60, borderColor: '#8AB4F8', borderStyle: 'solid', borderWidth: `${i < 2 ? 8 : 0}px ${i % 2 ? 8 : 0}px ${i > 1 ? 8 : 0}px ${i % 2 ? 0 : 8}px`, borderRadius: 14, opacity: 0.6 + 0.4 * Math.sin(f / 6)}} />)}
  <div style={{position: 'absolute', left: 40, right: 40, top: 160, display: 'flex', alignItems: 'center', gap: 16, color: '#fff', fontSize: 38, fontWeight: 700}}><GL /><span style={{background: 'rgba(0,0,0,0.5)', padding: '8px 20px', borderRadius: 30}}>Live · Hindi</span></div>
  {f > ask && <div style={{position: 'absolute', right: 50, top: 930, maxWidth: 820, background: '#8AB4F8', color: '#202124', fontSize: 46, fontWeight: 700, padding: '24px 32px', borderRadius: '36px 36px 8px 36px', transform: `scale(${Math.min(1, sp(f, ask))})`, transformOrigin: 'right bottom'}}>"Ye sawaal step by step samjhao"</div>}
  {chat.map(([at, t, me], i) => f > at ? <div key={i} style={{position: 'absolute', [me ? 'right' : 'left']: 50, top: 930 + i * 190, maxWidth: 860, background: me ? '#8AB4F8' : 'rgba(32,33,36,0.92)', color: me ? '#202124' : '#E8EAED', fontSize: 44, fontWeight: 700, lineHeight: 1.3, padding: '22px 30px', borderRadius: me ? '36px 36px 8px 36px' : '36px 36px 36px 8px', transform: `scale(${Math.min(1, sp(f, at))})`, transformOrigin: me ? 'right bottom' : 'left bottom'}}>{t}</div> : null)}
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 90, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 70}}>
    <div style={{width: 120, height: 120, borderRadius: 60, background: 'rgba(60,64,67,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50}}>🎙️</div>
    <div style={{width: 190, height: 120, borderRadius: 60, background: '#8AB4F8', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Wave f={f} n={5} h={60} c="#202124" /></div>
    <div style={{width: 120, height: 120, borderRadius: 60, background: 'rgba(60,64,67,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 50, color: '#fff'}}>✕</div></div>
</div>);
export const CommentsB: React.FC<{f: number; at: number}> = ({f, at}) => (<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 1000, background: '#262626', borderRadius: '48px 48px 0 0', padding: 40, boxSizing: 'border-box', fontFamily: F, color: '#fff', transform: `translateY(${(1 - k(f, at, at + 14)) * 1000}px)`}}>
  <div style={{textAlign: 'center', fontSize: 40, fontWeight: 800}}>Comments</div>
  {[['aarav.studies', 'BRO 🙏'], ['riya_class10', 'BRO'], ['kunal.jee27', 'BRO bhai 🔥'], ['sneha.notes', 'BRO pls']].map(([u, t], i) => f > at + 16 + i * 10 ? <div key={i} style={{display: 'flex', gap: 24, marginTop: 44, fontSize: 38, transform: `translateX(${(1 - k(f, at + 16 + i * 10, at + 26 + i * 10)) * 300}px)`}}><div style={{width: 90, height: 90, borderRadius: 45, background: ['#fde68a', '#bfdbfe', '#bbf7d0', '#fecaca'][i]}} /><div><div style={{fontWeight: 700, fontSize: 32, color: '#a8a8a8'}}>{u} · now</div><div style={{fontWeight: 800, marginTop: 6}}>{t}</div></div></div> : null)}
  <div style={{position: 'absolute', left: 30, right: 30, bottom: 50, height: 110, borderRadius: 55, border: '2px solid #444', display: 'flex', alignItems: 'center', padding: '0 40px', fontSize: 38}}>{'BRO'.slice(0, Math.max(0, Math.floor((f - at - 30) / 4)))}<span style={{opacity: f % 20 < 10 ? 1 : 0}}>|</span></div>
</div>);
const Art: React.FC = () => <div style={{width: '100%', height: '100%', background: `radial-gradient(circle at 50% 40%, #2C5240, ${BOARD})`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', fontFamily: HAND, color: CH}}><div style={{fontSize: 130}}>📸</div><div style={{fontSize: 96, fontWeight: 700, textAlign: 'center', lineHeight: 1.05}}>Maths?<br /><span style={{color: YEL}}>Camera dikhao</span></div></div>;

// ---- scenes ----
type SC = [number, React.FC<{f0: number}>];
const S1: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame(); const ph = s(3.0); return (<>
  <Chalk at={0} y={150} size={92} rot={-2}>x² − 5x + 6 = 0</Chalk>
  {[0, 1, 2].map((i) => f > 14 + i * 6 ? <div key={i} style={{position: 'absolute', left: 230 + i * 260, top: 300 + (i % 2) * 30, fontFamily: HAND, fontSize: 150, color: PINK, transform: `rotate(${(i - 1) * 14}deg) scale(${sp(f, 14 + i * 6)})`}}>?</div> : null)}
  {f < ph ? <Chalk at={8} y={620} size={80} col={YEL}>Samajh nahi aa raha? 😩</Chalk> :
    <Taped><Device scale={0.56} y={1010}><LiveCam f={f - ph} /></Device></Taped>}
  {f > s(4.6) && <div style={{position: 'absolute', left: 560, top: 470, fontFamily: HAND, fontWeight: 700, fontSize: 66, color: BOARD, background: YEL, padding: '8px 26px', borderRadius: 14, transform: `rotate(6deg) scale(${sp(f, s(4.6))})`, boxShadow: '0 12px 28px rgba(0,0,0,0.45)', zIndex: 5}}>Hindi mein! 🇮🇳</div>}
</>); };
const S2: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame(); return (<>
  <Chalk at={f0} y={170} size={80}>Aakhir mein: {hl('1 secret tareeka')}</Chalk>
  <Sticky at={f0 + 8} x={250} y={470} w={580} h={560} rot={-4}><div style={{fontSize: 180}}>🔒</div><div style={{fontSize: 70}}>Answer nahi...</div><div style={{fontSize: 84, color: '#C0392B'}}>poora CONCEPT</div></Sticky>
  <Chalk at={f0 + 40} y={1150} size={60} col={CYAN}>end tak dekhna 👀</Chalk>
</>); };
const S3: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame(); const tap = s(16.37); return (<>
  <StepTag n={1} at={f0} />
  <Chalk at={f0 + 4} y={230} size={66}>Google app → {hl('"Live"')} button</Chalk>
  <Taped><Device scale={0.56} y={1010}><GHome f={f - f0} tapAt={tap - f0} />{f > tap - 14 && f < tap + 8 && <Tap x={640} y={750} tap={(f - tap + 14) / 22} />}</Device></Taped>
</>); };
const S4: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame(); return (<>
  <StepTag n={2} at={f0} />
  <Chalk at={f0 + 4} y={230} size={64}>Camera sawaal par rakho, {hl('bolo')}</Chalk>
  <Taped><Device scale={0.56} y={1010}><LiveCam f={f - f0} ask={s(21.02) - f0} /></Device></Taped>
</>); };
const S5: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame(); const c0 = s(23.6) - f0, c1 = s(25.0) - f0, c2 = s(27.27) - f0; return (<>
  <StepTag n={3} at={f0} />
  <Chalk at={f0 + 4} y={230} size={64}>Baat karo, {hl('beech mein roko')}</Chalk>
  <Taped><Device scale={0.56} y={1010}><LiveCam f={f - f0} chat={[[c0, 'Pehle 6 ke do factors socho jinka jod −5 ho...', false], [c1, '−2 aur −3! To x = 2 ya x = 3 ✅', false], [c2, '"Ye step dobara samjhao" ✋', true]]} /></Device></Taped>
</>); };
const S6: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame(); const cm = s(30.0), fl = s(34.94); return (<>
  <Sticky at={f0} x={80} y={110} w={920} h={230} rot={-2} c={PINK}><div style={{fontSize: 74}}>Free study checklist 📋</div></Sticky>
  <Taped rot={-2}><Device scale={0.56} y={1010}><IGReel bg={<Art />} user={U} hl="comment" following={f > fl + 8} caption="Maths ka sawaal? Camera dikhao 📸" />{f > cm && f < fl - 6 && <CommentsB f={f} at={cm} />}{f > fl - 4 && f < fl + 14 && <Tap x={590} y={1440} tap={(f - fl + 4) / 18} />}</Device></Taped>
  {f > s(31.48) - 4 && f < s(34.6) && <div style={{position: 'absolute', left: 0, right: 0, top: 1420, display: 'flex', justifyContent: 'center', zIndex: 8}}><div style={{fontFamily: F, fontWeight: 800, fontSize: 92, color: BOARD, background: YEL, padding: '10px 50px', borderRadius: 60, boxShadow: '0 0 50px rgba(255,225,77,0.6)', transform: `scale(${sp(f, s(31.48) - 4)})`}}>Comment: BRO</div></div>}
</>); };
const S7: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame(); const op = s(39.0), br = s(41.27); return (<>
  <Chalk at={f0} y={150} size={80}>Wo {hl('secret tareeka')} 🔓</Chalk>
  <div style={{position: 'absolute', left: 120, right: 120, top: 380, fontFamily: HAND, fontWeight: 700, fontSize: 84, color: CH, textAlign: 'center'}}><span style={{position: 'relative'}}>"Seedha answer do"{f > s(37.0) && <span style={{position: 'absolute', left: -20, right: -20, top: '48%', height: 10, background: PINK, borderRadius: 6, transform: `rotate(-4deg) scaleX(${k(f, s(37.0), s(37.0) + 10)})`, transformOrigin: 'left'}} />}</span> ❌</div>
  <Sticky at={op} x={150} y={600} w={780} h={480} rot={3}><div style={{fontSize: 78}}>"Mujhe HINT do,</div><div style={{fontSize: 78}}>answer mat batao"</div><div style={{fontSize: 96, marginTop: 6}}>✅</div></Sticky>
  {f > br && <div style={{position: 'absolute', left: 0, right: 0, top: 1180, textAlign: 'center', fontFamily: HAND, fontWeight: 700, fontSize: 84, color: CYAN, transform: `scale(${sp(f, br)})`}}>🧠 Concept dimaag mein FIT</div>}
</>); };
const S8: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame(); const snd = s(45.2); return (<>
  <Chalk at={f0} y={150} size={78}>Class group mein {hl('bhejo')} 📤</Chalk>
  <Taped rot={-2}><Device scale={0.56} y={1010}><IGReel bg={<Art />} user={U} hl="send" /><IGShare names={['Class 10-B 📚', 'Rohan', 'Priya', 'Tuition gang', 'Bestie', 'Bhai']} sent={f > snd + 10 ? [0, 1, 2] : f > snd ? [0] : []} tapIndex={f > snd - 12 && f < snd + 4 ? 0 : -1} />{f > snd - 14 && f < snd + 6 && <Tap x={180} y={1020} tap={(f - snd + 14) / 20} />}</Device></Taped>
  {f > s(46.6) && <Chalk at={s(46.6)} y={262} size={62} col={YEL}>Maths tension KHATAM ✅</Chalk>}
</>); };

const SCENES: SC[] = [[0, S1], [7.19, S2], [12.75, S3], [17.77, S4], [23.0, S5], [28.75, S6], [35.81, S7], [43.65, S8]];

export const Live: React.FC = () => {
  loadFonts(); const f = useCurrentFrame(); const t = f / 30;
  let si = 0; SCENES.forEach(([a], i) => { if (t >= a) si = i; });
  const [a, C] = SCENES[si]; const f0 = Math.round(a * 30);
  const inK = k(f, f0, f0 + 8); const drift = 1 + 0.015 * k(f, f0, f0 + 150, Easing.linear);
  const wipe = f0 > 0 && f < f0 + 10 ? 1 - k(f, f0, f0 + 10) : 0;
  return (<AbsoluteFill style={{background: BOARD}}>
    <Board />
    <AbsoluteFill style={{transform: `scale(${(1.04 - 0.04 * inK) * drift})`, opacity: Math.min(1, inK * 1.4)}}><C f0={f0} /></AbsoluteFill>
    {wipe > 0 && <div style={{position: 'absolute', top: 0, bottom: 0, left: `${(1 - wipe) * 110 - 10}%`, width: 220, background: 'linear-gradient(90deg, transparent, rgba(244,241,232,0.25), transparent)', filter: 'blur(8px)'}} />}
    <Caps />
    <div style={{position: 'absolute', left: 70, top: 44, fontFamily: HAND, fontSize: 34, color: CH, opacity: 0.6}}>@beyond.ifty</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1840, textAlign: 'center', fontFamily: F, fontSize: 24, color: CH, opacity: 0.55}}>Illustration · app screens recreated · features may vary by device</div>
  </AbsoluteFill>);
};
