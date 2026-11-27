// APK wedding-card scam reel — dark aurora theme, red alert accents
import React from 'react';
import {AbsoluteFill, useCurrentFrame, Easing} from 'remotion';
import {IGReel, IGShare, Device} from './SocialUI';
import {k, sp, parseWords, makeGroups, Tap} from './Kit2';
import {loadFonts} from './kit';
import {Bg, Chip, H, c, Card, Tilt, INK, SUB, RD, GR, YL, BG, GRAD} from './Gem';
import WSRAW from './apk_words';

export const APK_FRAMES = Math.round(64.6 * 30) + 15;
const s = (sec: number) => Math.round(sec * 30);
const U = 'beyond.ifty';
const F = 'Inter, InterSB';
const W = parseWords(WSRAW);
const BR = [0.84, 3.35, 5.71, 7.09, 9.3, 11.28, 13.71, 15.4, 17.64, 18.6, 19.8, 21.68, 23.4, 24.6, 26.19, 27.5, 29.35, 30.3, 31.89, 33.4, 34.6, 36.0, 37.2, 38.99, 40.5, 42.27, 43.4, 45.54, 47.0, 48.91, 50.2, 51.22, 53.0, 54.44, 55.7, 57.2, 58.69, 60.19, 61.4, 62.17, 63.2];
const G = makeGroups(W, BR);

const Caps: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30; let i = 0; W.forEach(([a], j) => { if (t >= a - 0.1) i = j; });
  const g = G.find(([a, b]) => i >= a && i < b)!; const gk = sp(f, Math.round((W[g[0]][0] - 0.1) * 30));
  return (<div style={{position: 'absolute', left: 40, right: 40, top: 1590, textAlign: 'center', transform: `translateY(${(1 - Math.min(1, gk)) * 20}px)`, opacity: Math.min(1, gk * 1.5), zIndex: 30}}>
    {W.slice(g[0], g[1]).map(([, w], j) => { const cur = g[0] + j === i; const alert = /apk|VIRUS|1930|Ruko/i.test(w); return <span key={j} style={{display: 'inline-block', margin: '0 8px', fontFamily: F, fontWeight: 800, fontSize: w.length > 14 ? 56 : 72, letterSpacing: -1, color: '#fff', background: cur ? (alert ? RD : GRAD) : 'transparent', padding: '2px 18px', borderRadius: 18, boxShadow: cur ? `0 0 40px ${alert ? RD : '#9B6BFF'}99` : 'none', textShadow: cur ? 'none' : '0 4px 18px rgba(0,0,0,0.9)'}}>{w}</span>; })}
  </div>);
};

// ---- fictional WhatsApp (dark) ----
const WA = {head: '#202C33', bg: '#0B141A', out: '#005C4B', inn: '#202C33', green: '#00A884', txt: '#E9EDEF', sub: '#8696A0'};
const WAChat: React.FC<{f: number; name: string; children: React.ReactNode}> = ({name, children}) => (<div style={{position: 'absolute', inset: 0, background: WA.bg, fontFamily: F, color: WA.txt}}>
  <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 290, background: WA.head, display: 'flex', alignItems: 'flex-end', padding: '0 34px 34px', gap: 24, boxSizing: 'border-box'}}>
    <span style={{fontSize: 60}}>‹</span><div style={{width: 100, height: 100, borderRadius: 50, background: '#6B4E9B', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 54}}>👨‍👩‍👧</div>
    <div><div style={{fontSize: 46, fontWeight: 700}}>{name}</div><div style={{fontSize: 32, color: WA.sub}}>Mummy, Papa, Chachi, +18</div></div></div>
  <div style={{position: 'absolute', left: 30, right: 30, top: 330, display: 'flex', flexDirection: 'column', gap: 26}}>{children}</div>
  <div style={{position: 'absolute', left: 24, right: 24, bottom: 50, height: 120, borderRadius: 60, background: WA.head, display: 'flex', alignItems: 'center', padding: '0 40px', fontSize: 40, color: WA.sub}}>😊  Message</div>
</div>);
const Bubble: React.FC<{me?: boolean; who?: string; children: React.ReactNode; f?: number; at?: number}> = ({me, who, children, f = 99, at = 0}) => f < at ? null : (
  <div style={{alignSelf: me ? 'flex-end' : 'flex-start', maxWidth: 820, background: me ? WA.out : WA.inn, borderRadius: 28, padding: '24px 30px', fontSize: 54, transform: `scale(${Math.min(1, sp(f, at))})`, transformOrigin: me ? 'right top' : 'left top'}}>
    {who && <div style={{fontSize: 32, fontWeight: 700, color: '#F7C34B', marginBottom: 8}}>{who}</div>}{children}</div>);
const ApkFile: React.FC<{hot?: number}> = ({hot = 0}) => (<div style={{display: 'flex', alignItems: 'center', gap: 24, background: 'rgba(0,0,0,0.25)', borderRadius: 20, padding: 24, width: 820, boxSizing: 'border-box'}}>
  <div style={{width: 110, height: 130, borderRadius: 14, background: '#3DDC84', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 800, color: '#0B141A'}}>APK</div>
  <div style={{flex: 1}}><div style={{fontSize: 50, fontWeight: 700}}>Invitation_Card<span style={{color: hot ? '#fff' : WA.txt, background: hot ? RD : 'transparent', borderRadius: 8, padding: hot ? '0 8px' : 0}}>.apk</span></div><div style={{fontSize: 30, color: WA.sub, marginTop: 8}}>4.2 MB · APK</div></div>
  <div style={{width: 80, height: 80, borderRadius: 40, border: `4px solid ${WA.sub}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40}}>⬇</div></div>);
const SMS: React.FC<{x?: boolean}> = ({x}) => (<div style={{position: 'absolute', inset: 0, background: '#000', fontFamily: F, color: '#fff'}}>
  <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center'}}><div style={{width: 130, height: 130, borderRadius: 65, background: '#5F6368', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 60}}>🚓</div><div style={{fontSize: 40, marginTop: 16}}>VM-TRFCHL</div></div>
  <div style={{position: 'absolute', left: 40, right: 140, top: 430, background: '#26262A', borderRadius: 36, padding: 36, fontSize: 42, lineHeight: 1.4}}>Your vehicle has a pending traffic challan of ₹2,000. Pay today to avoid court action: <span style={{color: '#5EA8FF', textDecoration: 'underline'}}>http://echallan-pay.top/xyz</span></div>
  {x && <div style={{position: 'absolute', left: 140, top: 380, fontSize: 420, color: RD, fontWeight: 800, lineHeight: 1, textShadow: '0 0 60px rgba(255,92,122,0.7)'}}>✕</div>}
</div>);
const CommentsM: React.FC<{f: number; at: number}> = ({f, at}) => (<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 1000, background: '#262626', borderRadius: '48px 48px 0 0', padding: 40, boxSizing: 'border-box', fontFamily: F, color: '#fff', transform: `translateY(${(1 - k(f, at, at + 14)) * 1000}px)`}}>
  <div style={{textAlign: 'center', fontSize: 40, fontWeight: 800}}>Comments</div>
  {[['rahul.edits', 'MASTER PROMPT 🙏'], ['priya_creates', 'MASTER PROMPT'], ['aman.tech', 'MASTER PROMPT bhai 🔥'], ['neha.vlogs', 'Thanks! MASTER PROMPT']].map(([u, t], i) => f > at + 16 + i * 10 ? <div key={i} style={{display: 'flex', gap: 24, marginTop: 44, fontSize: 38, transform: `translateX(${(1 - k(f, at + 16 + i * 10, at + 26 + i * 10)) * 300}px)`}}><div style={{width: 90, height: 90, borderRadius: 45, background: ['#fde68a', '#bfdbfe', '#bbf7d0', '#fecaca'][i]}} /><div><div style={{fontWeight: 700, fontSize: 32, color: '#a8a8a8'}}>{u} · now</div><div style={{fontWeight: 800, marginTop: 6}}>{t}</div></div></div> : null)}
  <div style={{position: 'absolute', left: 30, right: 30, bottom: 50, height: 110, borderRadius: 55, border: '2px solid #444', display: 'flex', alignItems: 'center', padding: '0 40px', fontSize: 38}}>{'MASTER PROMPT'.slice(0, Math.max(0, Math.floor((f - at - 30) / 2)))}<span style={{opacity: f % 20 < 10 ? 1 : 0}}>|</span></div>
</div>);
const Art: React.FC = () => <div style={{width: '100%', height: '100%', background: 'linear-gradient(160deg,#3a0d1d,#7a1430 55%,#1a0610)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', fontFamily: F, color: '#fff'}}><div style={{fontSize: 120}}>🚨</div><div style={{fontSize: 84, fontWeight: 800, textAlign: 'center', lineHeight: 1.05, marginTop: 20}}>.APK CARD<br />MAT KHOLNA</div></div>;
const Stamp: React.FC<{text: string; at: number; x: number; y: number; col?: string; rot?: number; size?: number}> = ({text, at, x, y, col = RD, rot = -8, size = 90}) => { const f = useCurrentFrame(); if (f < at) return null; return <div style={{position: 'absolute', left: x, top: y, fontFamily: F, fontWeight: 800, fontSize: size, color: '#fff', background: col, padding: '8px 30px', borderRadius: 18, transform: `rotate(${rot}deg) scale(${Math.max(0, 2.2 - 1.2 * Math.min(1, sp(f, at)))})`, opacity: Math.min(1, (f - at) / 4), boxShadow: `0 0 60px ${col}aa`, zIndex: 20}}>{text}</div>; };
const shake = (f: number, at: number, d = 14) => (f >= at && f < at + d ? Math.sin((f - at) * 2.5) * (1 - (f - at) / d) * 18 : 0);

// ---- scenes (times in mapped seconds) ----
type SC = [number, React.FC<{f0: number}>];
const S1: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const open = s(5.71), empty = s(8.25); return (<>
  <AbsoluteFill style={{background: f > open && f < open + 6 ? 'rgba(255,92,122,0.25)' : 'transparent'}} />
  <Chip text="🚨 SCAM ALERT" at={0} c={RD} />
  <div style={{position: 'absolute', inset: 0, transform: `translateX(${shake(f, open)}px)`}}><Tilt><Device scale={0.6} y={960}>
    {f < empty ? <WAChat f={f} name="Family ❤️">
      <Bubble who="Chachi" f={f} at={2}>Sharma ji ki beti ki shaadi 💐 card dekho</Bubble>
      <Bubble who="Unknown +91 98xxx" f={f} at={10}><ApkFile hot={f > s(3.6) ? 1 : 0} /></Bubble>
      {f > open - 8 && f < open + 14 && <Tap x={340} y={760} tap={(f - open + 8) / 22} />}
    </WAChat> : <div style={{position: 'absolute', inset: 0, background: '#120006', fontFamily: F, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontSize: 46, color: SUB}}>Bank account balance</div>
      <div style={{fontSize: 220, fontWeight: 800, color: RD, textShadow: '0 0 60px rgba(255,92,122,0.6)'}}>₹0.00</div>
      <div style={{fontSize: 40, color: SUB, marginTop: 20}}>Last debit: ₹48,500 · UPI</div></div>}
  </Device></Tilt></div>
  <Stamp text=".APK = DANGER" at={s(3.83)} x={560} y={300} />
</>); };
const S2: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Chip text="🔒 AAKHIR MEIN" at={f0} />
  <Card style={{left: 220, right: 220, top: 380, height: 640, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${sp(f, 4)}) rotate(${Math.sin(f / 10) * 1.5}deg)`}}>
    <div style={{fontSize: 210}}>🔒</div><div style={{fontFamily: F, fontWeight: 800, fontSize: 96, color: INK}}>1 RULE</div></Card>
  <H at={f0 + 30} y={1120} size={70}>Jo {c('Mummy-Papa')} ko hamesha bachayega</H>
</>); };
const S3: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const hot = s(17.64) - f0, vir = s(20.82) - f0; return (<>
  <Chip text="👮 RAJASTHAN POLICE" at={f0} c="#3B5BDB" />
  <H at={f0 + 4} y={210} size={64}>File ke naam ke aakhir mein dekho</H>
  <Card style={{left: 80, right: 80, top: 560, height: 360, padding: 50, display: 'flex', alignItems: 'center', gap: 36, transform: `scale(${1 + 0.12 * k(f, hot, hot + 12)})`}}>
    <div style={{width: 150, height: 180, borderRadius: 18, background: '#3DDC84', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontSize: 44, fontWeight: 800, color: BG}}>APK</div>
    <div style={{fontFamily: F, fontWeight: 800, fontSize: 64, color: INK}}>Invitation_Card<span style={{position: 'relative', color: f > hot ? RD : INK}}>.apk{f > hot && <span style={{position: 'absolute', left: -10, right: -10, bottom: -8, height: 10, borderRadius: 5, background: RD, transform: `scaleX(${k(f, hot, hot + 10)})`, transformOrigin: 'left'}} />}</span></div></Card>
  {f > hot + 10 && <H at={f0 + hot + 10} y={1000} size={58}>".apk" = {c('app file', RD)}, card nahi</H>}
  <Stamp text="VIRUS 🦠" at={f0 + vir} x={300} y={1180} size={120} />
</>); };
const S4: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const xa = s(25.35) - f0, ok = s(26.19) - f0; return (<>
  <Chip text="🚓 FAKE CHALLAN" at={f0} c={RD} />
  {f < ok ? <Tilt><Device scale={0.6} y={960}><SMS x={f > xa} /></Device></Tilt> : <>
    <H at={f0 + ok} y={260} size={68}>Challan sirf {c('sarkari e-Challan', GR)} website par check karo</H>
    <Card style={{left: 140, right: 140, top: 620, height: 520, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 30, border: `3px solid ${GR}`, transform: `scale(${sp(f, ok + 4)})`}}>
      <div style={{fontSize: 160}}>🏛️</div><div style={{fontFamily: F, fontWeight: 800, fontSize: 60, color: GR}}>✅ Official website</div><div style={{fontFamily: F, fontSize: 42, color: SUB}}>SMS ke link par nahi</div></Card></>}
</>); };
const S5: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const lk = s(31.89) - f0, cm = s(38.99) - f0, fl = s(42.7) - f0; return (<>
  <Chip text={f < cm - 20 ? '❤️ LIKE KAR DO' : '🎁 MASTER PROMPT'} at={f0} c={f < cm - 20 ? RD : GR} />
  <Tilt><Device scale={0.6} y={960}><IGReel bg={<Art />} user={U} liked={f > lk + 6} likes={f > lk + 6 ? '1,205' : '1,204'} hl={f < cm ? 'like' : 'comment'} following={f > fl + 8} caption="Shaadi ka card .apk mein? 🚨" />
    {f > lk - 4 && f < lk + 16 && <Tap x={984} y={1110} tap={(f - lk + 4) / 20} />}
    {f > cm && f < fl - 6 && <CommentsM f={f} at={cm} />}
    {f > fl - 4 && f < fl + 14 && <Tap x={590} y={1440} tap={(f - fl + 4) / 18} />}
  </Device></Tilt>
  {f > lk + 6 && f < lk + 40 && <div style={{position: 'absolute', left: 0, right: 0, top: 700, textAlign: 'center', fontSize: 300, transform: `scale(${sp(f, lk + 6)})`, opacity: 1 - k(f, lk + 28, lk + 40)}}>❤️</div>}
</>); };
const S6: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const n = s(48.91) - f0, cy = s(51.22) - f0; return (<>
  <Chip text="🆘 PAISE KAT GAYE?" at={f0} c={RD} />
  <H at={f0 + 4} y={210} size={70}>Turant ye karo</H>
  {f > n - 6 && <div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 330, lineHeight: 1, background: GRAD, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', transform: `scale(${sp(f, n - 6)})`, filter: 'drop-shadow(0 0 40px rgba(155,107,255,0.6))'}}>1930</div>}
  {f > n && <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', fontFamily: F, fontSize: 44, color: SUB}}>📞 National Cyber Crime Helpline</div>}
  {f > cy && <Card style={{left: 140, right: 140, top: 960, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, transform: `scale(${sp(f, cy)})`}}><span style={{fontSize: 70}}>🌐</span><span style={{fontFamily: F, fontWeight: 800, fontSize: 58, color: INK}}>cybercrime.gov.in</span></Card>}
  {f > cy + 20 && <div style={{position: 'absolute', left: 0, right: 0, top: 1230, textAlign: 'center', fontFamily: F, fontWeight: 700, fontSize: 40, color: YL}}>⚡ Jitna jaldi report, utna zyada chance</div>}
</>); };
const S7: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const ok = s(55.7) - f0, bad = s(58.69) - f0; return (<>
  <Chip text="🔓 WO RULE" at={f0} c={GR} />
  <H at={f0 + 4} y={210} size={70}>Card hamesha...</H>
  {[['📷', 'Photo', ok], ['📄', 'PDF', ok + 8]].map(([e, t, a], i) => f > (a as number) ? <Card key={i} style={{left: 120 + i * 430, width: 410, top: 420, height: 400, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: `4px solid ${GR}`, transform: `scale(${sp(f, a as number)})`}}><div style={{fontSize: 150}}>{e}</div><div style={{fontFamily: F, fontWeight: 800, fontSize: 64, color: GR}}>✅ {t}</div></Card> : null)}
  {f > bad && <Card style={{left: 200, right: 200, top: 900, height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 30, border: `4px solid ${RD}`, transform: `scale(${sp(f, bad)}) translateX(${shake(f, bad + 4)}px)`}}><span style={{fontFamily: F, fontWeight: 800, fontSize: 110, color: RD}}>.apk ❌</span></Card>}
  {f > bad + 14 && <div style={{position: 'absolute', left: 0, right: 0, top: 1260, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 58, color: INK}}>Kabhi nahi!</div>}
</>); };
const S8: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const snd = s(62.17) - f0; return (<>
  <Chip text="📤 FAMILY GROUP MEIN BHEJO" at={f0} />
  <Tilt><Device scale={0.6} y={960}><IGReel bg={<Art />} user={U} hl="send" /><IGShare names={['Family ❤️', 'Mummy', 'Papa', 'Bhaiya', 'Chachi', 'Dost group']} sent={f > snd + 10 ? [0, 1, 2] : f > snd ? [0] : []} tapIndex={f > snd - 12 && f < snd + 4 ? 0 : -1} />{f > snd - 14 && f < snd + 6 && <Tap x={180} y={1020} tap={(f - snd + 14) / 20} />}</Device></Tilt>
  {f > snd + 20 && <H at={f0 + snd + 20} y={180} size={56}>Agla scam message {c('wahin', RD)} aayega</H>}
</>); };

const SCENES: SC[] = [[0, S1], [9.3, S2], [13.71, S3], [21.68, S4], [29.35, S5], [45.54, S6], [54.44, S7], [60.19, S8]];

export const Apk: React.FC = () => {
  loadFonts(); const f = useCurrentFrame(); const t = f / 30;
  let si = 0; SCENES.forEach(([a], i) => { if (t >= a) si = i; });
  const [a, C] = SCENES[si]; const f0 = Math.round(a * 30);
  const inK = k(f, f0, f0 + 9); const drift = 1 + 0.02 * k(f, f0, f0 + 150, Easing.linear);
  return (<AbsoluteFill style={{background: BG}}>
    <Bg />
    <AbsoluteFill style={{transform: `scale(${(1.06 - 0.06 * inK) * drift})`, filter: inK < 1 ? `blur(${(1 - inK) * 10}px)` : undefined}}><C f0={f0} /></AbsoluteFill>
    <Caps />
    <div style={{position: 'absolute', left: 60, top: 40, fontFamily: 'JBMono', fontSize: 26, color: SUB, letterSpacing: 4}}>@BEYOND.IFTY</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1830, textAlign: 'center', fontFamily: F, fontSize: 24, color: SUB}}>Illustration · names and numbers are fictional · source: Rajasthan Police, PIB, I4C</div>
  </AbsoluteFill>);
};
