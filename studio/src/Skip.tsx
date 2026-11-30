import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FPS, p, spr, loadFonts} from './kit';

const RED = '#ff2e4d', GREEN = '#00e08a', GOLD = '#ffd400', CYAN = '#22d3ee', PURP = '#a855f7', F = 'Inter, InterSB';
const c01 = (x: number) => Math.max(0, Math.min(1, x));

// beats from the voice (seconds)
const B = {promise: 5.8, skip: 11.1, low: 16.8, mp: 23.0, fix: 32.9, cta: 45.16, end: 51.0};

const Word: React.FC<{t: number; at: number; out?: number; y: number; size?: number; color?: string; bg?: string; fg?: string; rot?: number; children: React.ReactNode}> = ({t, at, out = 999, y, size = 80, color = '#fff', bg, fg, rot = 0, children}) => {
  if (t < at || t > out) return null;
  const k = spr(t, at, 11, 260);
  const o = 1 - p(t, out - 0.2, out);
  return (<div style={{position: 'absolute', left: 40, right: 40, top: y, textAlign: 'center', opacity: o, transform: `scale(${1.6 - 0.6 * k}) rotate(${rot}deg)`}}>
    <span style={{fontFamily: F, fontWeight: 800, fontSize: size, color: fg ?? color, lineHeight: 1.15, letterSpacing: -1, background: bg, padding: bg ? '6px 26px' : undefined, borderRadius: 14, WebkitTextStroke: bg ? undefined : '8px #000', paintOrder: 'stroke fill', textShadow: bg ? undefined : `0 0 30px ${color}66`, textTransform: 'uppercase', whiteSpace: 'pre-line'}}>{children}</span>
  </div>);
};
const Flash: React.FC<{t: number; at: number; color?: string}> = ({t, at, color = '#fff'}) => (t >= at && t < at + 0.2 ? <AbsoluteFill style={{background: color, opacity: 0.5 * (1 - p(t, at, at + 0.18))}} /> : null);

// phone frame
const Phone: React.FC<{children?: React.ReactNode; y?: number; glow?: string; s?: number}> = ({children, y = 520, glow = CYAN, s = 1}) => (
  <div style={{position: 'absolute', left: 540 - 250, top: y, width: 500, height: 860, borderRadius: 60, border: `10px solid #1f2330`, background: '#0c0f17', overflow: 'hidden', boxShadow: `0 0 60px ${glow}55`, transform: `scale(${s})`}}>
    <div style={{position: 'absolute', left: 190, top: 18, width: 100, height: 24, borderRadius: 12, background: '#000', zIndex: 5}} />
    {children}
  </div>
);

// A: hook, countdown + swipe away
const Hook: React.FC<{t: number}> = ({t}) => {
  const left = Math.max(0, 3 - Math.max(0, t - 1.7) * (3 / 3.0));
  const sw = p(t, 4.7, 5.3);
  return (<>
    <Phone glow={sw > 0 ? RED : CYAN}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-sw * 900}px)`}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(160deg,#3b82f6,#a855f7 60%,#ec4899)'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontSize: 150, color: '#fff'}}>▶</div>
        <div style={{position: 'absolute', left: 30, bottom: 60, fontFamily: F, fontWeight: 800, fontSize: 34, color: '#fff'}}>@your_reel</div>
      </div>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - sw) * 900}px)`, background: '#222'}} />
    </Phone>
    {t > 1.7 && t < 5.0 && <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <circle cx={860} cy={600} r={110} fill="#000" stroke="#333" strokeWidth={16} />
      <circle cx={860} cy={600} r={110} fill="none" stroke={RED} strokeWidth={16} strokeDasharray={691} strokeDashoffset={691 * (1 - left / 3)} transform="rotate(-90 860 600)" />
      <text x={860} y={640} textAnchor="middle" fontFamily="Anton" fontSize={110} fill="#fff">{Math.ceil(left)}</text>
    </svg>}
    {sw > 0 && <div style={{position: 'absolute', left: 540, top: 950, transform: `translate(-50%,-50%) rotate(-7deg) scale(${spr(t, 4.9, 9, 260)})`, fontFamily: 'Anton', fontSize: 140, color: '#fff', background: RED, padding: '4px 40px', borderRadius: 16, boxShadow: '12px 12px 0 #000', whiteSpace: 'nowrap'}}>SKIPPED!</div>}
  </>);
};

// B: promise, stopwatch 2 sec
const Promise2: React.FC<{l: number}> = ({l}) => {
  const k = c01((l - 1.6) / 2);
  return (<svg width={1080} height={1920} style={{position: 'absolute'}}>
    <circle cx={540} cy={980} r={230} fill="#0b0b0f" stroke="#2a2a33" strokeWidth={26} />
    <circle cx={540} cy={980} r={230} fill="none" stroke={GOLD} strokeWidth={26} strokeLinecap="round" strokeDasharray={1445} strokeDashoffset={1445 * (1 - k)} transform="rotate(-90 540 980)" style={{filter: `drop-shadow(0 0 20px ${GOLD})`}} />
    <rect x={505} y={700} width={70} height={40} rx={10} fill="#2a2a33" />
    <text x={540} y={1030} textAnchor="middle" fontFamily="Anton" fontSize={150} fill="#fff">{(2 * k).toFixed(1)}s</text>
  </svg>);
};

// C: dashboard with skip rate count-up
const Dash: React.FC<{l: number}> = ({l}) => {
  const v = Math.round(68 * c01((l - 0.9) / 1.4));
  const rows: [string, string, number][] = [['Views', '1,240', 2.0], ['Avg watch time', '4 sec', 3.4], ['Skip rate', `${v}%`, 0.4]];
  return (<div style={{position: 'absolute', left: 90, top: 560, width: 900, borderRadius: 34, background: '#11141d', border: '2px solid #2a3142', padding: 40, transform: `scale(${0.9 + 0.1 * spr(l, 0)})`, boxShadow: `0 0 70px ${CYAN}33`}}>
    <div style={{fontFamily: F, fontWeight: 800, fontSize: 40, color: CYAN}}>Professional Dashboard</div>
    <div style={{fontFamily: 'InterSB', fontSize: 28, color: '#8b93a7', marginBottom: 26}}>Reel insights</div>
    {rows.map(([a, b, at], i) => (<div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '22px 0', borderTop: '2px solid #232a3a', opacity: l > at ? 1 : 0.15}}>
      <span style={{fontFamily: 'InterSB', fontSize: 40, color: '#fff'}}>{a}</span>
      <span style={{fontFamily: 'Anton', fontSize: a === 'Skip rate' ? 84 : 50, color: a === 'Skip rate' ? RED : '#fff', textShadow: a === 'Skip rate' ? `0 0 24px ${RED}` : undefined}}>{b}</span>
    </div>))}
    <div style={{fontFamily: 'InterSB', fontSize: 22, color: '#6b7280', marginTop: 10}}>* example numbers</div>
  </div>);
};

// D: reach to new people stays low
const Reach: React.FC<{l: number}> = ({l}) => {
  const g = c01((l - 0.3) / 1.2);
  return (<svg width={1080} height={1920} style={{position: 'absolute'}}>
    <line x1={140} x2={940} y1={1300} y2={1300} stroke="#444" strokeWidth={4} />
    <rect x={240} y={1300 - 420 * g} width={220} height={420 * g} rx={14} fill={GREEN} opacity={0.9} />
    <rect x={620} y={1300 - 60 * g} width={220} height={60 * g} rx={14} fill={RED} />
    <text x={350} y={1360} textAnchor="middle" fontFamily="InterSB" fontSize={36} fill="#ccc">Followers</text>
    <text x={730} y={1360} textAnchor="middle" fontFamily="InterSB" fontSize={36} fill="#ccc">Naye log</text>
    {l > 1.6 && <g opacity={spr(l, 1.6)}><text x={730} y={1180} textAnchor="middle" fontFamily="Anton" fontSize={130} fill={RED}>✕</text></g>}
  </svg>);
};

// E: master prompt card + follow/comment/inbox
const MP: React.FC<{l: number}> = ({l}) => {
  const lines = 6, shown = c01((l - 0.6) / 2.5) * lines;
  return (<>
    <div style={{position: 'absolute', left: 190, top: 540, width: 700, height: 520, borderRadius: 30, background: '#120d1f', border: `3px solid ${PURP}`, boxShadow: `0 0 80px ${PURP}66`, padding: 40, transform: `rotate(${-2 + 2 * spr(l, 0)}deg) scale(${0.85 + 0.15 * spr(l, 0)})`}}>
      <div style={{fontFamily: 'Anton', fontSize: 64, color: GOLD, letterSpacing: 2}}>MASTER PROMPT</div>
      {Array.from({length: lines}).map((_, i) => <div key={i} style={{height: 22, borderRadius: 11, marginTop: 30, background: '#3b2a5c', width: `${Math.max(0, Math.min(1, shown - i)) * (i % 2 ? 70 : 92)}%`}} />)}
    </div>
    {l > 5.2 && <div style={{position: 'absolute', left: 160, top: 1110, transform: `scale(${spr(l, 5.2, 10, 240)})`, fontFamily: F, fontWeight: 800, fontSize: 48, color: '#fff', background: '#3b82f6', padding: '14px 40px', borderRadius: 18}}>Follow ✓</div>}
    {l > 6.3 && <div style={{position: 'absolute', left: 470, top: 1110, transform: `scale(${spr(l, 6.3, 10, 240)})`, fontFamily: F, fontWeight: 800, fontSize: 44, color: '#111', background: '#fff', padding: '16px 30px', borderRadius: '28px 28px 28px 4px'}}>💬 MASTER PROMPT</div>}
    {l > 8.6 && <div style={{position: 'absolute', left: 540, top: 1290, transform: `translateX(-50%) scale(${spr(l, 8.6, 10, 240)})`, fontFamily: F, fontWeight: 800, fontSize: 46, color: '#fff', background: GREEN + '33', border: `3px solid ${GREEN}`, padding: '12px 36px', borderRadius: 18, whiteSpace: 'nowrap'}}>📩 Inbox mein aa gaya</div>}
  </>);
};

// F: the fix, phone with big moving text + checklist
const Fix: React.FC<{l: number}> = ({l}) => {
  const z = 1 + 0.12 * Math.sin(l * 4);
  const items: [string, number, boolean][] = [['Bada text', 3.5, true], ['Kuch hilta hua', 4.8, true], ['Zoom · Haath · Koi cheez', 6.4, true], ['Pehla frame khaali', 9.8, false]];
  return (<>
    <Phone y={420} s={0.78} glow={GOLD}>
      <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 50% 40%, #2b2140, #0c0f17)'}} />
      {l > 3.5 && <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center', fontFamily: 'Anton', fontSize: 110, color: GOLD, lineHeight: 1, transform: `scale(${l > 4.8 ? z : spr(l, 3.5, 10, 240)})`}}>BADA<br />TEXT</div>}
      {l > 7.0 && <div style={{position: 'absolute', left: 60, bottom: 80, fontSize: 120, transform: `translateX(${Math.sin(l * 6) * 40}px)`}}>👋</div>}
    </Phone>
    <div style={{position: 'absolute', left: 60, right: 60, top: 1210}}>
      {items.map(([s, at, ok], i) => l > at ? <div key={i} style={{fontFamily: F, fontWeight: 800, fontSize: 46, color: '#fff', margin: '8px 0', transform: `translateX(${(1 - spr(l, at, 12, 220)) * -300}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}>
        <span style={{color: ok ? GREEN : RED, fontSize: 52}}>{ok ? '✓' : '✕'}</span>{s}</div> : null)}
    </div>
  </>);
};

// low karaoke captions (Hinglish)
const CAP: [number, string][] = [
  [0, 'Instagram ab batata hai'], [2.2, 'kitne log aapki reel'], [3.7, '3 second mein chhod dete hain'],
  [5.8, 'Aakhir tak dekhiye'], [7.0, 'main woh 2 second wala fix'], [8.5, 'bataunga jisse'], [9.6, 'log rukne lagte hain'],
  [11.1, 'Ise skip rate kehte hain'], [13.0, 'Professional dashboard mein jaaiye'], [14.5, 'apni reel kholiye'], [15.7, 'wahan dikh jayega'],
  [16.8, 'Agar skip rate zyada hai'], [18.6, 'toh reel naye logon tak'], [19.9, 'pahunchti hi nahi'], [21.0, 'chahe content'], [21.6, 'kitna bhi achha ho'],
  [23.0, 'Waise, har topic par'], [24.7, 'hook likhne ke liye'], [25.5, 'mere paas ek master prompt hai'], [27.6, 'Chahiye? Follow kijiye'],
  [29.0, 'aur comment mein likhiye'], [30.1, '"master prompt"'], [31.3, 'main inbox mein bhej doonga'],
  [32.9, 'Ab woh fix suniye'], [34.3, 'pehle do second mein'], [35.8, 'screen par bada text ho'], [37.5, 'aur kuch hilta hua dikhe'],
  [39.3, 'zoom, haath ya koi cheez'], [41.6, 'apni reel ka pehla frame'], [43.4, 'kabhi khaali mat chhodna'],
  [45.16, 'Aaj apna skip rate check karo'], [46.8, 'aur comment mein batao'], [48.3, '"master prompt" ke liye'], [49.3, '"master prompt" likho'],
];
const Caps: React.FC<{t: number}> = ({t}) => {
  let i = -1; for (let j = 0; j < CAP.length; j++) if (t >= CAP[j][0]) i = j;
  if (i < 0) return null;
  const at = CAP[i][0], k = spr(t, at, 14, 260);
  return (<div style={{position: 'absolute', left: 50, right: 50, top: 1525, textAlign: 'center', transform: `scale(${0.9 + 0.1 * k})`}}>
    <span style={{fontFamily: F, fontWeight: 800, fontSize: 54, color: '#fff', WebkitTextStroke: '9px #000', paintOrder: 'stroke fill', lineHeight: 1.2}}>{CAP[i][1]}</span>
  </div>);
};

export const Skip: React.FC<{dur: number}> = () => {
  loadFonts();
  const t = useCurrentFrame() / FPS;
  const beats = [0, 1.7, 4.9, B.promise, B.skip, B.low, B.mp, B.fix, 36.4, 39.3, 42.7, B.cta];
  const punch = beats.reduce((m, x) => m + (t >= x && t < x + 0.35 ? (1 - (t - x) / 0.35) * 0.06 : 0), 0);
  const shake = (t > 4.9 && t < 5.3) ? Math.sin(t * 95) * 14 * (5.3 - t) / 0.4 : (t > 18.0 && t < 18.4 ? Math.sin(t * 95) * 10 : 0);
  const glow = t < B.promise ? RED : t < B.skip ? GOLD : t < B.mp ? CYAN : t < B.fix ? PURP : t < B.cta ? GOLD : GREEN;
  return (
    <AbsoluteFill style={{background: '#050507', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, ${glow}30 0%, transparent 60%)`}} />
      <svg width={1080} height={1920} style={{position: 'absolute', opacity: 0.1}}>{Array.from({length: 20}).map((_, i) => <line key={i} x1={0} x2={1080} y1={(i * 110 + t * 60) % 2200 - 100} y2={(i * 110 + t * 60) % 2200 - 100} stroke="#fff" strokeWidth={2} />)}</svg>
      <AbsoluteFill style={{transform: `scale(${1 + punch}) translateX(${shake}px)`}}>
        {/* A HOOK */}
        {t < B.promise && <Hook t={t} />}
        <Word t={t} at={0} out={B.promise} y={150} size={70}>Instagram ab batata hai</Word>
        <Word t={t} at={2.2} out={B.promise} y={270} size={92} color={RED}>3 sec mein SKIP? 😱</Word>
        {/* B PROMISE */}
        {t >= B.promise && t < B.skip && <Promise2 l={t - B.promise} />}
        <Word t={t} at={B.promise} out={B.skip} y={260} size={78}>Aakhir tak dekho 👀</Word>
        <Word t={t} at={B.promise + 2.2} out={B.skip} y={400} size={104} color={GOLD}>2-SECOND FIX</Word>
        {/* C SKIP RATE */}
        {t >= B.skip && t < B.low && <Dash l={t - B.skip} />}
        <Word t={t} at={B.skip} out={B.low} y={200} size={54} bg={RED}>Naam hai</Word>
        <Word t={t} at={B.skip + 0.4} out={B.low} y={320} size={116} color={RED}>SKIP RATE</Word>
        {/* D LOW REACH */}
        {t >= B.low && t < B.mp && <Reach l={t - B.low} />}
        <Word t={t} at={B.low} out={B.mp} y={240} size={78}>Skip rate zyada?</Word>
        <Word t={t} at={B.low + 1.8} out={B.mp} y={380} size={58} color={RED}>Naye log tak nahi jaati</Word>
        <Word t={t} at={21.0} out={B.mp} y={520} size={56} bg="#222">Content kitna bhi achha ho</Word>
        {/* E MASTER PROMPT */}
        {t >= B.mp && t < B.fix && <MP l={t - B.mp} />}
        <Word t={t} at={B.mp} out={B.fix} y={200} size={60} bg={PURP}>Bonus 🎁</Word>
        <Word t={t} at={B.mp + 1.2} out={B.fix} y={320} size={74} color={GOLD}>Har topic ka hook</Word>
        {/* F FIX */}
        {t >= B.fix && t < B.cta && <Fix l={t - B.fix} />}
        <Word t={t} at={B.fix} out={B.cta} y={170} size={54} bg={GOLD} fg="#111">The fix</Word>
        <Word t={t} at={B.fix + 1.4} out={B.cta} y={280} size={80}>Pehle 2 second</Word>
        {/* G CTA */}
        <Word t={t} at={B.cta} y={420} size={78}>Aaj skip rate</Word>
        <Word t={t} at={B.cta + 0.5} y={530} size={78} color={GOLD}>check karo ✅</Word>
        <Word t={t} at={B.cta + 1.6} y={800} size={62} bg="#8b5cf6">Comment me batao 👇</Word>
        <Word t={t} at={B.cta + 3.1} y={950} size={62} bg={GOLD} fg="#111">"MASTER PROMPT" 📩</Word>
        <Word t={t} at={B.cta + 4.2} y={1100} size={62} bg={RED}>Follow karo 🔔</Word>
      </AbsoluteFill>
      <Caps t={t} />
      {[0, 4.9, B.promise, B.skip, B.mp, B.fix, B.cta].map((x, i) => <Flash key={i} t={t} at={x} color={i === 1 ? RED : '#fff'} />)}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1700, textAlign: 'center', fontFamily: 'Archivo', fontSize: 30, color: '#fff', letterSpacing: 6, opacity: 0.7}}>CHART BY IFTY</div>
    </AbsoluteFill>
  );
};
