// Quiz reel: "Sirf 1% creators ye 5 sawal sahi karte hain" — NEON GAME-SHOW theme
import React from 'react';
import {AbsoluteFill, useCurrentFrame, Easing} from 'remotion';
import {IGReel, IGShare, IGInsights, Device, Icon, IG} from './SocialUI';
import {CL, k, sp, s, parseWords, makeGroups, Tap} from './Kit2';
import {loadFonts} from './kit';

export const Q_FRAMES = 2625;
const U = 'beyond.ifty';
const NAVY = '#0B0620', CY = '#22E1FF', MG = '#FF3DAE', LIME = '#B6FF3B', WR = '#FF4D5E', TXT = '#F4F1FF', DIM = '#9C93C9';
const F = 'Inter, InterSB';

const WS = '0.0 Sirf|0.5 1%|1.4 creators|2.0 in|2.3 paanch|2.7 sawalon|3.1 ka|3.3 sahi|3.6 jawab|3.9 de|4.1 paate|4.4 hain.|5.0 Aur|5.3 aakhri|5.7 sawal?|6.3 99%|7.6 log|7.9 galat|8.4 karte|8.7 hain.|9.2 Apna|9.6 score|9.9 comment|10.3 mein|10.4 likhna.|11.0 Pehla|11.5 sawal,|12.3 ek|12.7 reel|13.0 mein|13.2 zyada|13.7 se|13.8 zyada|14.2 kitne|14.7 hashtags|15.3 laga|15.5 sakte|15.8 ho?|16.2 Tees,|17.3 das|17.7 ya|18.3 paanch?|19.1 Jawab|19.8 hai|20.0 PAANCH!|21.2 Doosra,|22.3 naye|22.6 logon|23.0 tak|23.2 reel|23.5 pahunchane|24.0 ka|24.3 sabse|24.8 bada|25.2 signal|25.6 kya|25.8 hai?|26.3 Likes,|27.2 comments|27.8 ya|28.1 sends?|29.2 SENDS!|30.2 Yaani|30.5 log|30.9 aapki|31.2 reel|31.6 doston|32.1 ko|32.2 bhejein.|32.9 Teesra,|33.6 jo|34.2 accounts|34.6 doosron|35.2 ki|35.3 reels|35.5 repost|36.1 karte|36.4 hain,|36.9 unka|37.2 kya|37.5 hota|37.8 hai?|38.1 Unki|38.7 reels|39.1 naye|39.4 logon|39.8 ko|39.9 recommend|40.3 hona|40.6 band|41.0 ho|41.1 jaati|41.4 hain.|42.0 Ruko!|43.2 Agar|43.5 tumhe|43.7 wo|43.9 Master|44.3 Prompt|44.7 chahiye|45.1 jisse|45.6 reel|45.9 ka|46.1 poora|46.6 script|47.0 ek|47.3 second|47.7 mein|47.8 ban|48.0 jaaye,|48.4 toh|48.8 comment|49.2 mein|49.3 likho|49.6 MASTER|50.2 PROMPT|50.7 aur|51.1 page|51.4 follow|51.6 kar|51.8 lo.|52.2 Main|52.5 inbox|52.9 mein|53.0 bhej|53.2 doonga.|54.4 Chautha,|55.4 kitne|56.0 minute|56.3 se|56.5 lambi|56.8 reel|57.2 naye|57.5 logon|57.9 ko|58.0 recommend|58.4 nahi|58.7 hoti?|59.4 Ek,|60.3 teen,|60.8 ya|61.2 das?|62.1 TEEN|62.4 MINUTE!|63.0 Aur|63.6 ab|63.8 aakhri.|64.9 99%|66.0 log|66.3 yahin|66.8 haarte|67.1 hain.|67.7 Ek|68.0 aam|68.4 reel|68.7 ko|68.9 log|69.3 ausatan|69.8 kitne|70.3 second|70.6 dekhte|71.0 hain?|71.4 Tees,|72.4 bees,|73.1 ya|73.4 saadhe|73.7 aath?|74.2 Sirf|74.9 SAADHE|75.4 AATH|75.8 SECOND!|76.3 Isiliye|77.2 pehle|77.7 teen|78.1 second|78.5 sabse|79.0 zaroori|79.4 hain.|79.9 Kitne|80.3 sahi|80.5 hue?|81.0 Comment|81.6 mein|81.8 score|82.0 likho|82.3 aur|82.9 ye|83.1 us|83.4 creator|83.8 dost|84.1 ko|84.2 bhejo|84.6 jo|85.0 khud|85.3 ko|85.5 expert|86.0 samajhta|86.5 hai.';
const W = parseWords(WS);
const G = makeGroups(W, [5.0, 6.3, 9.2, 11.0, 12.3, 16.2, 17.3, 18.3, 19.1, 21.2, 22.3, 26.3, 27.2, 28.1, 29.2, 30.2, 32.9, 33.6, 36.9, 38.1, 42.0, 43.2, 45.1, 48.4, 49.6, 50.7, 52.2, 54.4, 55.4, 59.4, 60.3, 61.2, 62.1, 63.0, 64.9, 67.7, 69.3, 71.4, 72.4, 73.4, 74.2, 76.3, 79.9, 81.0, 82.9, 84.6]);

// ---------- theme pieces ----------
const Bg: React.FC = () => { const f = useCurrentFrame(); const sw = Math.sin(f / 70); return (<>
  <AbsoluteFill style={{background: `radial-gradient(ellipse 90% 60% at 50% 30%, #2A1366 0%, #140A3A 45%, ${NAVY} 100%)`}} />
  <AbsoluteFill style={{background: `conic-gradient(from ${200 + sw * 8}deg at 20% -5%, transparent 0deg, rgba(34,225,255,0.10) 8deg, transparent 18deg), conic-gradient(from ${140 - sw * 8}deg at 80% -5%, transparent 0deg, rgba(255,61,174,0.10) 8deg, transparent 18deg)`}} />
  <div style={{position: 'absolute', left: -400, right: -400, top: 1180, height: 900, transform: 'perspective(600px) rotateX(62deg)', transformOrigin: '50% 0', backgroundImage: 'linear-gradient(rgba(34,225,255,0.22) 2px, transparent 2px), linear-gradient(90deg, rgba(34,225,255,0.22) 2px, transparent 2px)', backgroundSize: '90px 90px', backgroundPosition: `0 ${(f * 2) % 90}px`, maskImage: 'linear-gradient(transparent, #000 40%)', WebkitMaskImage: 'linear-gradient(transparent, #000 40%)'}} />
</>); };
const glow = (c: string) => `0 0 24px ${c}, 0 0 60px ${c}55`;

const QCaps: React.FC = () => {
  const f = useCurrentFrame(); const t = f / 30; let i = 0; W.forEach(([a], j) => { if (t >= a - 0.1) i = j; });
  const g = G.find(([a, b]) => i >= a && i < b)!; const gk = sp(f, s(W[g[0]][0] - 0.1));
  return (<div style={{position: 'absolute', left: 50, right: 50, top: 1590, textAlign: 'center', transform: `translateY(${(1 - Math.min(1, gk)) * 20}px)`, opacity: Math.min(1, gk * 1.5), zIndex: 30}}>
    {W.slice(g[0], g[1]).map(([, w], j) => { const cur = g[0] + j === i; return <span key={j} style={{display: 'inline-block', margin: '0 8px', fontFamily: F, fontWeight: 800, fontSize: 72, letterSpacing: -1, color: cur ? NAVY : TXT, background: cur ? CY : 'transparent', padding: '2px 16px', borderRadius: 16, boxShadow: cur ? glow(CY) : 'none', textShadow: cur ? 'none' : '0 4px 18px rgba(0,0,0,0.8)'}}>{w}</span>; })}
  </div>);
};

const Tag: React.FC<{text: string; at: number; c?: string; y?: number}> = ({text, at, c = MG, y = 120}) => { const f = useCurrentFrame(); const a = sp(f, at); return (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, display: 'flex', justifyContent: 'center'}}><div style={{fontFamily: 'JBMono', fontWeight: 700, fontSize: 34, letterSpacing: 6, color: '#fff', background: c, padding: '10px 28px', borderRadius: 12, transform: `scale(${a})`, boxShadow: glow(c)}}>{text}</div></div>); };
const Q: React.FC<{children: React.ReactNode; at: number; y?: number; size?: number}> = ({children, at, y = 210, size = 66}) => { const f = useCurrentFrame(); const a = k(f, at, at + 14); return (
  <div style={{position: 'absolute', left: 70, right: 70, top: y, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: size, lineHeight: 1.08, letterSpacing: -1.5, color: TXT, opacity: a, transform: `translateY(${(1 - a) * 40}px)`, filter: `blur(${(1 - a) * 8}px)`}}>{children}</div>); };
const c = (x: string, col = CY) => <span style={{color: col, textShadow: glow(col)}}>{x}</span>;

// timer ring
const Timer: React.FC<{at: number; end: number; x?: number; y?: number}> = ({at, end, x = 540, y = 520}) => { const f = useCurrentFrame(); if (f < at) return null; const p = Math.min(1, (f - at) / (end - at)); const left = Math.max(0, Math.ceil(3 * (1 - p))); const done = p >= 1; return (
  <div style={{position: 'absolute', left: x - 70, top: y - 70, width: 140, height: 140, transform: `scale(${sp(f, at)})`}}>
    <svg width={140} height={140}><circle cx={70} cy={70} r={60} stroke="rgba(255,255,255,0.15)" strokeWidth={12} fill="none" /><circle cx={70} cy={70} r={60} stroke={done ? LIME : MG} strokeWidth={12} fill="none" strokeDasharray={377} strokeDashoffset={377 * p} transform="rotate(-90 70 70)" strokeLinecap="round" /></svg>
    <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 800, fontSize: done ? 60 : 64, color: done ? LIME : '#fff'}}>{done ? '✓' : left}</div></div>); };

// options: [label, appear frame]; correct index revealed at rv
const Opts: React.FC<{o: [string, number][]; ok: number; rv: number; y?: number}> = ({o, ok, rv, y = 660}) => { const f = useCurrentFrame(); return (<>
  {o.map(([t, at], i) => { if (f < at) return null; const r = f >= rv; const good = i === ok; const shake = r && !good && f < rv + 12 ? Math.sin((f - rv) * 2.2) * 10 : 0; const pop = r && good ? 1 + 0.06 * Math.sin(Math.PI * Math.min(1, (f - rv) / 10)) : 1;
    const col = r ? (good ? LIME : WR) : CY;
    return <div key={i} style={{position: 'absolute', left: 120, right: 120, top: y + i * 210, height: 170, borderRadius: 28, display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px', boxSizing: 'border-box', background: r ? (good ? 'rgba(182,255,59,0.18)' : 'rgba(255,77,94,0.10)') : 'rgba(34,225,255,0.08)', border: `5px solid ${col}`, boxShadow: r && good ? glow(LIME) : 'none', opacity: r && !good ? 0.55 : 1, transform: `translateX(${(1 - Math.min(1, sp(f, at))) * 500 + shake}px) scale(${pop})`}}>
      <div style={{width: 100, height: 100, borderRadius: 50, background: col, color: NAVY, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 800, fontSize: 56}}>{r ? (good ? '✓' : '✕') : 'ABC'[i]}</div>
      <div style={{fontFamily: F, fontWeight: 800, fontSize: 76, color: TXT}}>{t}</div></div>; })}
</>); };

// fictional app screens
const Hash: React.FC<{f: number}> = ({f}) => { const tags = ['#instagramgrowth', '#reelstips', '#contentcreator', '#creatorquiz', '#instagramtips', '#viral']; const n = Math.min(6, Math.floor(Math.max(0, f - 10) / 14)); return (
  <div style={{position: 'absolute', inset: 0, background: '#000', color: '#fff', fontFamily: F, padding: '150px 50px', boxSizing: 'border-box'}}>
    <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 50, fontWeight: 800}}><span>‹  New reel</span><span style={{color: IG.blue}}>Share</span></div>
    <div style={{display: 'flex', gap: 30, marginTop: 50}}><div style={{width: 250, height: 440, borderRadius: 18, background: 'linear-gradient(160deg,#3b2a7a,#120a30)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 90}}>🎬</div>
      <div style={{flex: 1, fontSize: 42, lineHeight: 1.5}}>Instagram quiz 🧠<br />{tags.slice(0, n).map((t, i) => <span key={i} style={{color: i === 5 ? WR : '#e0f1ff', textDecoration: i === 5 ? 'line-through' : 'none'}}>{t} </span>)}<span style={{opacity: f % 20 < 10 ? 1 : 0}}>|</span></div></div>
    <div style={{marginTop: 50, fontSize: 38, color: n >= 6 ? WR : '#a8a8a8', fontWeight: 700}}>{n >= 6 ? '⚠ Maximum hashtags reached' : `Hashtags: ${Math.min(n, 5)}`}</div>
    {['Tag people', 'Add location', 'Audience', 'Trial reel'].map((r) => <div key={r} style={{fontSize: 42, padding: '40px 0', borderBottom: '1px solid #262626'}}>{r}</div>)}
  </div>); };
const Status: React.FC<{f: number}> = ({f}) => (<div style={{position: 'absolute', inset: 0, background: '#000', color: '#fff', fontFamily: F, padding: '150px 50px', boxSizing: 'border-box'}}>
  <div style={{fontSize: 52, fontWeight: 800}}>‹  Account status</div>
  <div style={{fontSize: 36, color: '#a8a8a8', marginTop: 20}}>repost.hub.daily</div>
  {[['Removed content', '✓', '#30d158'], ['Features you can\'t use', '✓', '#30d158'], ['Content that can\'t be recommended', '!', WR], ['Monetisation', '✓', '#30d158']].map(([t, i, col], j) => <div key={j} style={{display: 'flex', alignItems: 'center', gap: 30, padding: '44px 24px', marginTop: 12, borderRadius: 22, background: j === 2 && f > 20 ? 'rgba(255,77,94,0.16)' : 'transparent', border: j === 2 && f > 20 ? `4px solid ${WR}` : '4px solid transparent'}}>
    <div style={{width: 80, height: 80, borderRadius: 40, background: col as string, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46, fontWeight: 800}}>{i}</div><div style={{fontSize: 42, fontWeight: 700, flex: 1}}>{t}</div><span style={{fontSize: 50, color: '#666'}}>›</span></div>)}
  {f > 30 && <div style={{marginTop: 40, fontSize: 38, color: '#ddd', lineHeight: 1.4, opacity: k(f, 30, 42)}}>Your account mostly shares content from others, so your reels may not be shown to people who don't follow you.</div>}
</div>);
const Upload: React.FC<{f: number}> = ({f}) => { const t = Math.min(181, Math.floor(f * 3)); const mm = Math.floor(t / 60), ss = String(t % 60).padStart(2, '0'); const over = t > 180; return (
  <div style={{position: 'absolute', inset: 0, background: '#000', color: '#fff', fontFamily: F, padding: '150px 50px', boxSizing: 'border-box'}}>
    <div style={{fontSize: 50, fontWeight: 800}}>‹  Edit reel</div>
    <div style={{margin: '50px auto 0', width: 560, height: 900, borderRadius: 24, background: 'linear-gradient(160deg,#3b2a7a,#120a30)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 120}}>🎬</div>
    <div style={{marginTop: 50, height: 120, borderRadius: 16, background: '#1c1c1c', position: 'relative', overflow: 'hidden'}}><div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${Math.min(1, t / 181) * 100}%`, background: over ? 'rgba(255,77,94,0.5)' : 'rgba(0,149,246,0.5)'}} /></div>
    <div style={{marginTop: 30, fontSize: 64, fontWeight: 800, textAlign: 'center', color: over ? WR : '#fff'}}>{mm}:{ss}</div>
  </div>); };

// ---------- scenes ----------
type SC = [number, React.FC<{f0: number}>];
const Hook: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const n = Math.min(1, k(f, 12, 40)); return (<>
  <Tag text="CREATOR QUIZ" at={f0} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 260, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 380, lineHeight: 1, color: CY, textShadow: glow(CY), transform: `scale(${sp(f, 6)})`}}>{Math.max(1, Math.round(100 - 99 * n))}%</div>
  <Q at={f0 + 30} y={680} size={70}>creators hi in {c('5 sawalon', MG)} ka sahi jawab dete hain</Q>
  <div style={{position: 'absolute', left: 140, right: 140, top: 940, display: 'flex', justifyContent: 'space-between'}}>{[0, 1, 2, 3, 4].map((i) => <div key={i} style={{width: 140, height: 140, borderRadius: 30, border: `5px solid ${i === 4 && f > 190 ? WR : CY}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 800, fontSize: 76, color: i === 4 && f > 190 ? WR : TXT, transform: `scale(${sp(f, 50 + i * 6)})`, boxShadow: i === 4 && f > 190 ? glow(WR) : 'none'}}>?</div>)}</div>
  {f > 190 && <div style={{position: 'absolute', left: 560, top: 1120, fontFamily: F, fontWeight: 800, fontSize: 70, color: '#fff', background: WR, padding: '6px 26px', borderRadius: 14, transform: `rotate(-7deg) scale(${sp(f, 190)})`, boxShadow: glow(WR)}}>99% FAIL</div>}
  {f > 276 && <div style={{position: 'absolute', left: 170, right: 170, top: 1300, height: 120, borderRadius: 60, background: '#262626', display: 'flex', alignItems: 'center', gap: 24, padding: '0 40px', fontFamily: F, fontSize: 44, color: '#fff', transform: `scale(${sp(f, 276)})`}}><div style={{width: 76, height: 76, borderRadius: 38, background: '#bfdbfe'}} />{'Mera score: 5/5 🔥'.slice(0, Math.floor((f - 286) / 2.2))}<span style={{opacity: f % 20 < 10 ? 1 : 0}}>|</span></div>}
</>); };
const mkQ = (num: number, a: number, phone: (f: number) => React.ReactNode, qText: React.ReactNode, optAt: number, opts: [string, number][], ok: number, rv: number, proof?: (f: number) => React.ReactNode, proofAt?: number): React.FC<{f0: number}> => ({f0}) => { const f = useCurrentFrame() - f0; const rf = s(rv) - f0; const oa = s(optAt) - f0; const pa = proofAt ? s(proofAt) - f0 : 99999; return (<>
  <Tag text={`SAWAL ${num}/5`} at={f0} c={num === 5 ? WR : MG} />
  <Q at={f0 + 4}>{qText}</Q>
  {f < oa && f < pa && <div style={{opacity: k(f, 6, 16)}}>{phone(f)}</div>}
  {f >= oa && f < pa && <><Timer at={f0 + oa} end={f0 + rf} y={540} /><Opts o={opts.map(([t, x]) => [t, s(x)] as [string, number])} ok={ok} rv={s(rv)} y={680} /></>}
  {f >= pa && proof && <div style={{opacity: k(f, pa, pa + 8)}}>{proof(f - pa)}</div>}
</>); };
const Q1 = mkQ(1, 11.0, (f) => <Device scale={0.5} y={1010}><Hash f={f} /></Device>, <>Ek reel mein {c('maximum kitne')} hashtags?</>, 16.2, [['30', 16.2], ['10', 17.3], ['5', 18.3]], 2, 19.8);
const Q2 = mkQ(2, 21.2, (f) => <Device scale={0.5} y={1010}><IGReel user={U} likes="1,204" comments="48" shares="96" hl={(['like', 'comment', 'send'] as const)[Math.floor(f / 18) % 3]} caption="Kaunsa signal sabse bada? 🤔" /></Device>, <>Naye logon tak reel pahunchane ka {c('sabse bada signal?')}</>, 26.3, [['Likes', 26.3], ['Comments', 27.2], ['Sends', 28.1]], 2, 29.2,
  (f) => <><Device scale={0.5} y={1010}><IGReel user={U} shares="96" hl="send" /><IGShare sent={f > 20 ? (f > 34 ? [0, 4] : [0]) : []} />{f > 12 && f < 30 && <Tap x={180} y={1020} tap={(f - 12) / 18} />}</Device><div style={{position: 'absolute', left: 0, right: 0, top: 452, textAlign: 'center', fontFamily: 'JBMono', fontSize: 28, color: DIM}}>Source: Adam Mosseri, Instagram</div></>, 30.2);
const Q3 = mkQ(3, 32.9, (f) => <Device scale={0.5} y={1010}><IGReel user="repost.hub.daily" likes="88" comments="2" shares="1" caption="Credit: @someone 🙏 #repost" bg={<div style={{width: '100%', height: '100%', background: 'linear-gradient(160deg,#4a3a2a,#15110c)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: F, fontWeight: 800, fontSize: 110, color: '#fff'}}>REPOST ♻️</div>} /></Device>, <>Doosron ki reels {c('repost', WR)} karne walon ka kya hota hai?</>, 99, [], 0, 99,
  (f) => <><Device scale={0.5} y={1010}><Status f={f} /></Device><div style={{position: 'absolute', left: 0, right: 0, top: 452, textAlign: 'center', fontFamily: 'JBMono', fontSize: 28, color: DIM}}>Instagram originality update · 30 Apr 2026</div></>, 38.1);
const CTA: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const cta = s(48.4) - f0; const txt = 'Act as a viral reel writer. Topic: ___. Hook in 3 sec, promise, 3 points, CTA...'; const n = Math.floor(txt.length * k(f, 30, 140, (x: number) => x)); return (<>
  <Tag text="RUKO! BONUS 🎁" at={f0} c={LIME} />
  {f < cta && <><Q at={f0 + 4}>{c('MASTER PROMPT', LIME)}<br />reel script 1 second mein</Q>
    <div style={{position: 'absolute', left: 100, right: 100, top: 560, height: 640, borderRadius: 34, background: 'rgba(10,5,30,0.85)', border: `4px solid ${LIME}`, boxShadow: glow(LIME), padding: 46, boxSizing: 'border-box', opacity: k(f, 8, 20)}}>
      <div style={{fontFamily: 'JBMono', fontSize: 28, color: DIM}}>master_prompt.txt</div>
      <div style={{fontFamily: 'JBMono', fontSize: 42, color: TXT, marginTop: 24, lineHeight: 1.45, filter: 'blur(0px)'}}>{txt.slice(0, n)}<span style={{color: LIME, opacity: f % 20 < 10 ? 1 : 0}}>▍</span></div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 260, borderRadius: '0 0 30px 30px', background: 'linear-gradient(transparent, rgba(10,5,30,0.97) 55%)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 40, fontFamily: F, fontWeight: 800, fontSize: 42, color: LIME}}>🔒 Poora prompt inbox mein</div></div></>}
  {f >= cta && <Device scale={0.5} y={900}><IGReel user={U} following={f > cta + 60} hl="comment" /><CommentsQ f={f} at={cta + 6} />{f > cta + 50 && f < cta + 70 && <Tap x={600} y={1215} tap={(f - cta - 50) / 20} />}</Device>}
</>); };
const CommentsQ: React.FC<{f: number; at: number}> = ({f, at}) => (<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 1000, background: '#262626', borderRadius: '48px 48px 0 0', padding: 40, boxSizing: 'border-box', fontFamily: F, color: '#fff', transform: `translateY(${(1 - k(f, at, at + 14)) * 1000}px)`}}>
  <div style={{textAlign: 'center', fontSize: 40, fontWeight: 800}}>Comments</div>
  {[['rahul.edits', 'MASTER PROMPT 🙏'], ['priya_creates', 'MASTER PROMPT'], ['aman.tech', 'MASTER PROMPT bhai 🔥'], ['neha.vlogs', 'MASTER PROMPT pls']].map(([u, t], i) => f > at + 16 + i * 10 ? <div key={i} style={{display: 'flex', gap: 24, marginTop: 44, fontSize: 38, transform: `translateX(${(1 - k(f, at + 16 + i * 10, at + 26 + i * 10)) * 300}px)`}}><div style={{width: 90, height: 90, borderRadius: 45, background: ['#fde68a', '#bfdbfe', '#bbf7d0', '#fecaca'][i]}} /><div><div style={{fontWeight: 700, fontSize: 32, color: '#a8a8a8'}}>{u} · now</div><div style={{fontWeight: 800, marginTop: 6}}>{t}</div></div></div> : null)}
  <div style={{position: 'absolute', left: 30, right: 30, bottom: 50, height: 110, borderRadius: 55, border: '2px solid #444', display: 'flex', alignItems: 'center', padding: '0 40px', fontSize: 38, color: '#fff'}}>{'MASTER PROMPT'.slice(0, Math.max(0, Math.floor((f - at - 30) / 2)))}<span style={{opacity: f % 20 < 10 ? 1 : 0}}>|</span></div>
</div>);
const Q4 = mkQ(4, 54.4, (f) => <Device scale={0.5} y={1010}><Upload f={f} /></Device>, <>Kitne minute se {c('lambi reel')} naye logon ko recommend nahi hoti?</>, 59.4, [['1 min', 59.4], ['3 min', 60.3], ['10 min', 61.2]], 1, 62.1);
const Boss: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const flash = f < 40 && f % 10 < 5; return (<>
  <AbsoluteFill style={{background: flash ? 'rgba(255,77,94,0.25)' : 'transparent'}} />
  <Tag text="FINAL SAWAL" at={f0} c={WR} />
  <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: F, fontWeight: 800, fontSize: 200, lineHeight: 0.95, color: WR, textShadow: glow(WR), transform: `scale(${sp(f, 4)}) rotate(${Math.sin(f / 3) * (f < 30 ? 2 : 0)}deg)`}}>FINAL<br />BOSS</div>
  {f > 54 && <Q at={f0 + 54} y={900} size={80}>{c('99%', WR)} log yahin haarte hain 💀</Q>}
</>); };
const Q5 = mkQ(5, 67.7, () => <div style={{position: 'absolute', left: 0, right: 0, top: 620, textAlign: 'center', fontSize: 300}}>⏱️</div>, <>Ek aam reel ko log {c('ausatan kitne second')} dekhte hain?</>, 71.4, [['30 sec', 71.4], ['20 sec', 72.4], ['8.5 sec', 73.4]], 2, 74.9,
  (f) => <><Device scale={0.5} y={1010}><IGInsights watch="8.5s" hl="Average watch time" skip="61%" views="10,480" reached="9,212" /></Device><div style={{position: 'absolute', left: 0, right: 0, top: 452, textAlign: 'center', fontFamily: 'JBMono', fontSize: 28, color: DIM}}>Source: Metricool study 2026 (24M posts)</div>{f > 30 && <div style={{position: 'absolute', left: 0, right: 0, top: 1420, textAlign: 'center'}}><span style={{fontFamily: F, fontWeight: 800, fontSize: 56, color: NAVY, background: LIME, padding: '8px 28px', borderRadius: 16, boxShadow: glow(LIME), display: 'inline-block', transform: `scale(${sp(f, 30)})`}}>Pehle 3 second = sab kuch</span></div>}</>, 76.3);
const End: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const sc = [['0-2', '😅 Seekh rahe ho'], ['3-4', '🔥 Pro creator'], ['5/5', '👑 Top 1%']]; return (<>
  <Tag text="KITNE SAHI HUE?" at={f0} c={CY} />
  {sc.map(([a, b], i) => <div key={i} style={{position: 'absolute', left: 120, right: 120, top: 330 + i * 200, height: 160, borderRadius: 28, border: `5px solid ${i === 2 ? LIME : CY}`, background: i === 2 ? 'rgba(182,255,59,0.14)' : 'rgba(34,225,255,0.06)', display: 'flex', alignItems: 'center', gap: 40, padding: '0 44px', boxSizing: 'border-box', fontFamily: F, fontWeight: 800, color: TXT, transform: `translateX(${(1 - Math.min(1, sp(f, 6 + i * 8))) * 600}px)`, boxShadow: i === 2 ? glow(LIME) : 'none'}}><span style={{fontSize: 70, color: i === 2 ? LIME : CY, width: 170}}>{a}</span><span style={{fontSize: 54}}>{b}</span></div>)}
  {f > 40 && <Device scale={0.34} y={1300}><IGReel user={U} hl="send" /><IGShare sent={f > 120 ? [4] : []} tapIndex={f > 100 && f < 120 ? 4 : -1} />{f > 100 && f < 120 && <Tap x={540} y={1287} tap={(f - 100) / 20} />}</Device>}
</>); };

const SCENES: SC[] = [[0, Hook], [11.0, Q1], [21.2, Q2], [32.9, Q3], [42.0, CTA], [54.4, Q4], [63.0, Boss], [67.7, Q5], [79.9, End]];
const SCORE: [number, number][] = [[20.0, 1], [29.2, 2], [38.1, 3], [62.1, 4], [74.9, 5]];

export const Quiz: React.FC = () => {
  loadFonts(); const f = useCurrentFrame(); const t = f / 30;
  let si = 0; SCENES.forEach(([a], i) => { if (t >= a) si = i; });
  const [a, C] = SCENES[si]; const f0 = s(a);
  const inK = k(f, f0, f0 + 9); const drift = 1 + 0.02 * k(f, f0, f0 + 150, Easing.linear);
  let sc = 0, last = -99; SCORE.forEach(([x, v]) => { if (t >= x) { sc = v; last = s(x); } });
  return (<AbsoluteFill style={{background: NAVY}}>
    <Bg />
    <AbsoluteFill style={{transform: `scale(${(1.06 - 0.06 * inK) * drift})`, filter: inK < 1 ? `blur(${(1 - inK) * 10}px)` : undefined}}><C f0={f0} /></AbsoluteFill>
    <QCaps />
    <div style={{position: 'absolute', left: 60, top: 50, fontFamily: 'JBMono', fontSize: 26, color: DIM, letterSpacing: 4}}>@BEYOND.IFTY</div>
    {t > 11 && <div style={{position: 'absolute', right: 60, top: 36, fontFamily: F, fontWeight: 800, fontSize: 40, color: NAVY, background: LIME, padding: '6px 22px', borderRadius: 14, transform: `scale(${f - last < 12 ? 1 + 0.25 * Math.sin(Math.PI * (f - last) / 12) : 1})`, boxShadow: glow(LIME)}}>Score {sc}/5</div>}
  </AbsoluteFill>);
};
