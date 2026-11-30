import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FPS, p, spr, loadFonts} from './kit';

const BULL = '#089981', BEAR = '#F23645', GOLD = '#FFD600', INK = '#0b1220', PURPLE = '#8b5cf6', IG = '#E1306C';
const F = 'Deva, InterSB';

const Txt: React.FC<{t: number; at: number; out?: number; y: number; size?: number; color?: string; bg?: string; fg?: string; children: React.ReactNode}> = ({t, at, out = 999, y, size = 76, color = '#fff', bg, fg, children}) => {
  if (t < at || t > out) return null;
  const k = spr(t, at, 14, 190) * (1 - p(t, out - 0.25, out));
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', transform: `scale(${0.85 + 0.15 * k}) translateY(${(1 - k) * 30}px)`, opacity: Math.min(1, k * 2)}}>
      <span style={{fontFamily: F, fontSize: size, color: fg ?? color, lineHeight: 1.35, background: bg, padding: bg ? '6px 26px' : undefined, borderRadius: 18, WebkitTextStroke: bg ? undefined : '9px #000', paintOrder: 'stroke fill', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{children}</span>
    </div>
  );
};
const Card: React.FC<{t: number; at: number; out: number; children: React.ReactNode}> = ({t, at, out, children}) => {
  if (t < at || t > out) return null;
  const k = spr(t, at + 0.2, 16, 160) * (1 - p(t, out - 0.3, out));
  return (<div style={{position: 'absolute', left: 90, top: 640, width: 900, height: 720, borderRadius: 44, background: '#F7F8FA', boxShadow: '0 30px 80px rgba(0,0,0,0.55)', transform: `scale(${0.88 + 0.12 * k}) rotate(${(1 - k) * -3}deg)`, opacity: Math.min(1, k * 2), overflow: 'hidden'}}><svg width={900} height={720}>{children}</svg></div>);
};
const Toggle: React.FC<{l: number}> = ({l}) => {
  const on = spr(l, 1.2, 14, 200);
  return (<>
    <rect x={120} y={120} width={660} height={150} rx={30} fill="#fff" stroke="#e2e8f0" strokeWidth={4} />
    <text x={160} y={210} fontFamily="InterSB" fontSize={38} fill={INK}>Upload at highest quality</text>
    <rect x={640} y={165} width={110} height={60} rx={30} fill={on > 0.5 ? BULL : '#cbd5e1'} />
    <circle cx={672 + 46 * on} cy={195} r={24} fill="#fff" />
    <rect x={180} y={340} width={240} height={300} rx={24} fill="#94a3b8" opacity={0.6} style={{filter: 'blur(6px)'}} />
    <text x={300} y={500} textAnchor="middle" fontFamily="Anton" fontSize={60} fill="#fff">SD</text>
    <rect x={480} y={340} width={240} height={300} rx={24} fill={IG} opacity={0.2 + 0.8 * on} />
    <text x={600} y={500} textAnchor="middle" fontFamily="Anton" fontSize={70} fill="#fff" opacity={on}>HD ✓</text>
  </>);
};
const Trial: React.FC<{l: number}> = ({l}) => {
  const a = spr(l, 0.8, 16, 140), b = spr(l, 2.2, 16, 140);
  return (<>
    <circle cx={450} cy={330} r={60} fill={IG} />
    <text x={450} y={350} textAnchor="middle" fontSize={56}>🎬</text>
    {Array.from({length: 10}).map((_, i) => { const ang = i / 10 * Math.PI * 2; const r = 120 + 140 * a; return <circle key={i} cx={450 + Math.cos(ang) * r} cy={330 + Math.sin(ang) * r * 0.8} r={26} fill={BULL} opacity={a} />; })}
    <text x={450} y={630} textAnchor="middle" fontFamily="Anton" fontSize={58} fill={BULL} opacity={a}>NEW PEOPLE FIRST</text>
    <text x={450} y={690} textAnchor="middle" fontFamily="Oswald" fontSize={36} fill={INK} opacity={b}>THEN YOUR FOLLOWERS</text>
  </>);
};
const Search: React.FC<{l: number}> = ({l}) => {
  const word = 'trading tips hindi';
  const n = Math.max(0, Math.min(word.length, Math.floor((l - 0.5) * 9)));
  const r = spr(l, 2.8, 16, 160);
  return (<>
    <rect x={90} y={100} width={720} height={110} rx={55} fill="#fff" stroke={INK} strokeWidth={6} />
    <circle cx={160} cy={155} r={24} fill="none" stroke={INK} strokeWidth={7} /><path d="M 178 173 l 22 22" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <text x={215} y={172} fontFamily="InterSB" fontSize={46} fill={INK}>{word.slice(0, n)}{Math.floor(l * 3) % 2 ? '|' : ''}</text>
    {[0, 1, 2].map(i => <g key={i} opacity={r} transform={`translate(0 ${(1 - r) * 40})`}>
      <rect x={90 + i * 245} y={270} width={225} height={330} rx={20} fill={i === 0 ? IG : '#cbd5e1'} />
      {i === 0 && <text x={202} y={450} textAnchor="middle" fontFamily="Anton" fontSize={44} fill="#fff">YOUR REEL</text>}
    </g>)}
    <text x={450} y={670} textAnchor="middle" fontFamily="Oswald" fontSize={40} fill={INK} opacity={r}>KEYWORDS IN CAPTION + NAME</text>
  </>);
};

export const IG3: React.FC<{T: number[]; dur: number}> = ({T}) => {
  loadFonts();
  const t = useCurrentFrame() / FPS;
  const [h, pr, a, b, c, cta] = T;
  const pts = [a, b, c], ends = [b, c, cta];
  const cur = pts.filter(x => t >= x).length;
  const sx = t > 1.6 && t < 2.0 ? Math.sin(t * 90) * 10 * (2.0 - t) / 0.4 : 0;
  const V = [Toggle, Trial, Search];
  const tags = ['सेटिंग 1', 'सेटिंग 2', 'सेटिंग 3 (सबसे ज़रूरी)'];
  const lines = ['Highest quality ऑन करो', 'Trial Reels इस्तेमाल करो', 'कैप्शन + नाम में कीवर्ड'];
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 38%, #2a1b3d 0%, #0a0e15 78%)', transform: `translateX(${sx}px)`}}>
      {t >= a && t < cta && <div style={{position: 'absolute', left: 90, right: 90, top: 70, height: 16, borderRadius: 8, background: 'rgba(255,255,255,0.15)'}}>
        <div style={{width: `${(cur / 3) * 100}%`, height: '100%', borderRadius: 8, background: GOLD}} />
        <div style={{position: 'absolute', right: 0, top: 26, fontFamily: 'Anton', fontSize: 40, color: GOLD}}>{cur}/3</div>
      </div>}
      <Txt t={t} at={0} out={pr} y={420} size={92}>Instagram पर व्यू नहीं? 😩</Txt>
      <Txt t={t} at={1.5} out={pr} y={700} size={84} color="#ff5c5c">ये 3 सेटिंग्स बंद हैं!</Txt>
      {t > 1.7 && t < pr && <div style={{position: 'absolute', left: 540, top: 1080, transform: `translate(-50%,-50%) rotate(-6deg) scale(${spr(t, 1.7, 10, 220)})`, fontFamily: 'Anton', fontSize: 110, color: '#fff', background: IG, padding: '6px 34px', borderRadius: 18, boxShadow: '10px 10px 0 #000', whiteSpace: 'nowrap'}}>SETTINGS OFF?</div>}
      <Txt t={t} at={pr} out={a} y={560} size={104}>3 सेटिंग्स 👇</Txt>
      <Txt t={t} at={pr + 1.2} out={a} y={760} size={88} color={GOLD}>तीसरी 90% नहीं जानते 👀</Txt>
      {pts.map((s, i) => <React.Fragment key={i}>
        <Txt t={t} at={s} out={ends[i]} y={190} size={54} bg={i === 2 ? BEAR : BULL}>{tags[i]}</Txt>
        <Txt t={t} at={s + 0.3} out={ends[i]} y={320} size={78}>{lines[i]}</Txt>
        <Card t={t} at={s} out={ends[i]}>{React.createElement(V[i], {l: t - s})}</Card>
      </React.Fragment>)}
      <Txt t={t} at={cta} y={420} size={84}>कौन सी सेटिंग बंद थी?</Txt>
      <Txt t={t} at={cta + 0.9} y={720} size={70} bg={PURPLE}>कमेंट में बताइए 👇</Txt>
      <Txt t={t} at={cta + 1.8} y={880} size={70} bg={GOLD} fg="#111">दोस्त को भेजिए 📤</Txt>
      <Txt t={t} at={cta + 2.7} y={1040} size={70} bg={BEAR}>फ़ॉलो करें 🔔</Txt>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1460, textAlign: 'center', fontFamily: 'Archivo', fontSize: 34, color: '#fff', letterSpacing: 6, opacity: 0.8}}>CHART BY IFTY</div>
    </AbsoluteFill>
  );
};
