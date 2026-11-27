import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame, interpolate, Easing} from 'remotion';
import {loadFonts} from './kit';

export const TEN_FRAMES = 340; // 11.33 s
const FPS = 30;
const CL = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const k = (f: number, a: number, b: number, e = Easing.bezier(0.16, 1, 0.3, 1)) => interpolate(f, [a, b], [0, 1], {...CL, easing: e});
const pop = (f: number, a: number) => { const t = Math.max(0, f - a) / 7; return t <= 0 ? 0 : 1 - Math.exp(-t * 1.7) * Math.cos(t * 2.6); };
const W: [number, string][] = [[0, 'Instagram'], [0.4, 'ab'], [0.9, 'aapko'], [1.3, 'batata'], [1.8, 'hai'], [2.0, 'ki'], [2.2, 'kitne'], [2.7, 'log'], [3.0, 'aapki'], [3.4, 'reel'], [3.7, '3'], [4.1, 'second'], [4.5, 'mein'], [4.7, 'chhod'], [5.0, 'dete'], [5.3, 'hain.'], [5.8, 'Aakhir'], [6.2, 'tak'], [6.4, 'dekhiye,'], [7.0, 'main'], [7.2, 'woh'], [7.4, '2'], [7.6, 'second'], [8.0, 'wala'], [8.2, 'FIX'], [8.5, 'bataunga'], [9.1, 'jisse'], [9.6, 'log'], [9.9, 'rukne'], [10.3, 'lagte'], [10.6, 'hain.']];
const KEY = new Set(['3', 'second', 'chhod', '2', 'FIX', 'rukne', 'Instagram']);
const wordIdx = (t: number) => { let i = 0; W.forEach(([a], j) => { if (t >= a) i = j; }); return i; };
// group of words currently on screen (3 at a time)
const Caps: React.FC<{y?: number; font?: string; size?: number; color?: string; hi?: string; stroke?: string; box?: string; upper?: boolean; per?: number}> = ({y = 1480, font = 'Inter', size = 76, color = '#fff', hi = '#facc15', stroke = '#000', box, upper = true, per = 3}) => {
  const f = useCurrentFrame(); const t = f / FPS; const i = wordIdx(t); const g0 = Math.floor(i / per) * per;
  return (<div style={{position: 'absolute', left: 50, right: 50, top: y, textAlign: 'center', lineHeight: 1.15}}>
    {W.slice(g0, g0 + per).map(([a, w], j) => { const on = g0 + j <= i; const cur = g0 + j === i; return (
      <span key={j} style={{display: 'inline-block', marginRight: 24, fontFamily: font, fontWeight: 800, fontSize: size, color: cur || KEY.has(w) ? hi : color, opacity: on ? 1 : 0.0, WebkitTextStroke: stroke ? `${Math.round(size / 9)}px ${stroke}` : undefined, paintOrder: 'stroke fill', textTransform: upper ? 'uppercase' : 'none', background: cur && box ? box : undefined, padding: box ? '0 10px' : undefined, borderRadius: 10, transform: `scale(${cur ? 1 + 0.12 * (1 - k(f, a * FPS, a * FPS + 5)) : 1})`}}>{w}</span>); })}
  </div>);
};
const VO: React.FC = () => { loadFonts(); return <Audio src={staticFile('vo_hook.wav')} />; };
const T = () => useCurrentFrame() / FPS;

// 1 DOCUMENTARY (Dhruv Rathee style): dark, dust, film burn, counter, spotlight
export const D1: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS; const n = Math.min(3, Math.floor(k(f, 100, 140, Easing.linear) * 3 + 0.0001) || 0);
  const burn = t > 5.6 && t < 6.1 ? k(f, 168, 183) : 0;
  return (<AbsoluteFill style={{background: '#050505'}}>
    <AbsoluteFill style={{background: `radial-gradient(ellipse 50% 35% at 50% ${42 + Math.sin(t) * 2}%, #3a2a14 0%, #000 70%)`, transform: `scale(${1 + t * 0.015})`}} />
    {Array.from({length: 40}).map((_, i) => { const x = (i * 263) % 1080, y = ((i * 571 - f * (1 + (i % 3))) % 1920 + 1920) % 1920; return <div key={i} style={{position: 'absolute', left: x, top: y, width: 3 + (i % 4), height: 3 + (i % 4), borderRadius: 4, background: '#f5d9a8', opacity: 0.25 + (i % 5) * 0.08}} />; })}
    <div style={{position: 'absolute', top: 520, width: '100%', textAlign: 'center', fontFamily: 'Oswald', fontSize: 64, letterSpacing: 18, color: '#d6b98a', opacity: k(f, 10, 30)}}>{t < 5.8 ? 'INSTAGRAM KA NAYA DATA' : 'AAKHIR TAK DEKHIYE'}</div>
    <div style={{position: 'absolute', top: 640, width: '100%', textAlign: 'center', fontFamily: 'Anton', fontSize: 380, color: '#fff', textShadow: '0 0 60px rgba(255,200,120,0.35)', opacity: k(f, 95, 110)}}>{t < 5.8 ? `${3 - n || 3}s` : '2s'}</div>
    <div style={{position: 'absolute', top: 1080, width: '100%', textAlign: 'center', fontFamily: 'Oswald', fontSize: 58, color: '#ff4d4d', letterSpacing: 6, opacity: k(f, 140, 155)}}>{t < 5.8 ? 'MEIN LOG SKIP KARTE HAIN' : 'KA FIX'}</div>
    {burn > 0 && <AbsoluteFill style={{background: `radial-gradient(circle at 30% 60%, #fff7d6 0%, #ff8a00 ${burn * 40}%, transparent ${burn * 90}%)`, opacity: 1 - Math.abs(burn - 0.5) * 2, mixBlendMode: 'screen'}} />}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.85) 100%)'}} />
    <Caps font="Oswald" size={70} hi="#ffcf6b" />
    <VO />
  </AbsoluteFill>);
};

// 2 VINTAGE TV (Nitish Rajput style)
export const D2: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS; const zb = t > 5.6 && t < 6.1 ? 1 - Math.abs(k(f, 168, 183) - 0.5) * 2 : 0;
  return (<AbsoluteFill style={{background: '#1a140c'}}>
    <AbsoluteFill style={{transform: `scale(${1 + zb * 0.4})`, filter: zb ? `blur(${zb * 10}px)` : undefined}}>
      <div style={{position: 'absolute', left: 90, top: 380, width: 900, height: 760, borderRadius: 60, background: 'radial-gradient(ellipse at center, #e8dcc0 0%, #9c8a63 100%)', boxShadow: 'inset 0 0 120px rgba(0,0,0,0.7), 0 0 0 30px #3b2b19, 0 0 0 44px #22180d'}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 60, background: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0 3px, transparent 3px 6px)'}} />
        <div style={{position: 'absolute', top: 210, width: '100%', textAlign: 'center', fontFamily: 'Archivo', fontSize: 120, color: '#2b1d0e'}}>{t < 5.8 ? 'SKIP RATE' : '2 SEC FIX'}</div>
        <div style={{position: 'absolute', top: 400, width: '100%', textAlign: 'center', fontFamily: 'JBMono', fontSize: 40, color: '#4b3720'}}>{t < 5.8 ? '— 3 second ka sach —' : '— aakhir tak —'}</div>
      </div>
    </AbsoluteFill>
    <AbsoluteFill style={{background: `linear-gradient(${110 + t * 20}deg, rgba(255,120,40,0) 30%, rgba(255,140,60,${0.25 + 0.15 * Math.sin(t * 2)}) 50%, rgba(255,120,40,0) 70%)`, mixBlendMode: 'screen'}} />
    <AbsoluteFill style={{background: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 4px)', transform: `translateY(${(f * 3) % 4}px)`}} />
    <div style={{position: 'absolute', left: 60, top: 1260, fontFamily: 'JBMono', fontSize: 30, color: '#e8dcc0', opacity: f % 30 < 18 ? 1 : 0.2}}>● REC  CH-03</div>
    <Caps font="Archivo" size={66} color="#f4ead2" hi="#ff9a3d" stroke="#1a140c" y={1460} />
    <VO />
  </AbsoluteFill>);
};

// 3 HINDI AI-TOOLS PAGE: phone screen + big words + arrow + emoji
export const D3: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS; const z = 1 + 0.35 * k(f, 105, 125) - 0.35 * k(f, 170, 185);
  const v = Math.round(68 * k(f, 110, 150));
  return (<AbsoluteFill style={{background: '#0a0a0a'}}>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '540px 1000px'}}>
      <div style={{position: 'absolute', left: 190, top: 420, width: 700, height: 1000, borderRadius: 70, background: '#111', padding: 16}}>
        <div style={{width: '100%', height: '100%', borderRadius: 56, background: '#fff', padding: 44, fontFamily: 'InterSB', color: '#111'}}>
          <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 40}}>Reel insights</div>
          {[['Views', '1,240'], ['Skip rate', `${v}%`], ['Avg watch time', '4s']].map(([a, b], i) => <div key={i} style={{display: 'flex', justifyContent: 'space-between', marginTop: 46, fontSize: 38, color: i === 1 ? '#e11d48' : '#111', fontWeight: i === 1 ? 800 : 600}}><span>{a}</span><span>{b}</span></div>)}
          <div style={{marginTop: 60, height: 260, borderRadius: 20, background: 'linear-gradient(180deg,#fde2e4,#fff)', position: 'relative'}}><svg width={612} height={260}><path d={`M0 20 L60 30 L120 170 L612 ${200}`} fill="none" stroke="#e11d48" strokeWidth={8} /></svg></div>
          <div style={{fontSize: 24, color: '#888', marginTop: 14}}>* example numbers</div>
        </div>
      </div>
    </div>
    {t > 3.6 && <div style={{position: 'absolute', left: 30, top: 470, fontSize: 130, transform: `scale(${pop(f, 108)}) rotate(-10deg)`}}>👉</div>}
    {t > 4.7 && <div style={{position: 'absolute', right: 40, top: 300, fontSize: 140, transform: `scale(${pop(f, 141)})`}}>😱</div>}
    {t > 8.2 && <div style={{position: 'absolute', right: 50, top: 1180, fontSize: 130, transform: `scale(${pop(f, 246)})`}}>🔥</div>}
    <div style={{position: 'absolute', top: 150, zIndex: 5, width: '100%', textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 70, color: '#fff'}}>Ye <span style={{background: '#e11d48', padding: '0 14px', borderRadius: 10}}>setting</span> check karo</div>
    <Caps size={92} hi="#22ff88" y={1520} per={2} />
    <VO />
  </AbsoluteFill>);
};

// 4 CLEAN KINETIC + INFO GRAPHIC (Sharan Hegde-like restraint)
export const D4: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS; const bar = k(f, 110, 160);
  return (<AbsoluteFill style={{background: '#f6f3ec'}}>
    <div style={{position: 'absolute', left: 90, top: 300, fontFamily: 'Inter', fontWeight: 800, fontSize: 96, color: '#111', lineHeight: 1.05}}>
      <div style={{opacity: k(f, 0, 12), transform: `translateY(${(1 - k(f, 0, 14)) * 30}px)`}}>Kitne log</div>
      <div style={{opacity: k(f, 60, 72), transform: `translateY(${(1 - k(f, 60, 74)) * 30}px)`}}>reel <span style={{color: '#e4572e'}}>skip</span></div>
      <div style={{opacity: k(f, 110, 122), transform: `translateY(${(1 - k(f, 110, 124)) * 30}px)`}}>karte hain?</div>
    </div>
    <div style={{position: 'absolute', left: 90, top: 760, width: 900, fontFamily: 'InterSB', fontSize: 34, color: '#555'}}>0s ——————————— 3s</div>
    <div style={{position: 'absolute', left: 90, top: 820, width: 900, height: 70, borderRadius: 35, background: '#e5e0d4', overflow: 'hidden'}}><div style={{width: `${bar * 100}%`, height: '100%', background: '#e4572e'}} /></div>
    <div style={{position: 'absolute', left: 90, top: 940, fontFamily: 'InterSB', fontSize: 40, color: '#111', opacity: k(f, 160, 175)}}>Isse kehte hain <b>Skip Rate</b>.</div>
    {t > 5.8 && <div style={{position: 'absolute', left: 90, top: 1080, fontFamily: 'Inter', fontWeight: 800, fontSize: 80, color: '#111', opacity: k(f, 175, 190)}}>Fix: <span style={{borderBottom: '10px solid #e4572e'}}>2 second</span></div>}
    <Caps font="InterSB" size={56} color="#111" hi="#e4572e" stroke="" upper={false} y={1500} per={4} />
    <VO />
  </AbsoluteFill>);
};

// 5 PODCAST CLIP / AUDIOGRAM
export const D5: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  return (<AbsoluteFill style={{background: 'linear-gradient(#111827,#030712)'}}>
    <div style={{position: 'absolute', left: 60, right: 60, top: 260, height: 760, borderRadius: 40, background: '#1f2937', overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', fontSize: 260}}>🎙️</div>
      <div style={{position: 'absolute', left: 40, bottom: 40, display: 'flex', gap: 10, alignItems: 'flex-end', height: 200}}>
        {Array.from({length: 38}).map((_, i) => <div key={i} style={{width: 14, borderRadius: 7, background: '#f97316', height: 20 + Math.abs(Math.sin(i * 0.7 + t * 9) * Math.sin(t * 3 + i)) * 170}} />)}
      </div>
      <div style={{position: 'absolute', left: 30, top: 30, background: '#ef4444', color: '#fff', fontFamily: 'Inter', fontWeight: 800, fontSize: 30, padding: '6px 16px', borderRadius: 8}}>● CLIP</div>
    </div>
    <div style={{position: 'absolute', top: 1060, width: '100%', textAlign: 'center', fontFamily: 'InterSB', fontSize: 36, color: '#9ca3af'}}>Chart by Ifty · Creator Tips Ep. 01</div>
    <Caps size={96} hi="#f97316" y={1220} per={2} />
    <VO />
  </AbsoluteFill>);
};

// 6 HINGLISH CHEAT SHEET LIST
export const D6: React.FC = () => {
  const f = useCurrentFrame(); const rows = [['Skip rate kya hai?', 70], ['3 sec = sab kuch', 110], ['2 sec ka fix', 220], ['Aakhir tak dekho 👀', 175]] as [string, number][];
  return (<AbsoluteFill style={{background: '#fde047'}}>
    <div style={{position: 'absolute', left: 70, right: 70, top: 200, background: '#fff', borderRadius: 28, border: '6px solid #111', boxShadow: '16px 16px 0 #111', padding: 50, minHeight: 1000}}>
      <div style={{fontFamily: 'Anton', fontSize: 92, color: '#111'}}>REEL CHEAT SHEET 📝</div>
      {rows.map(([s, at], i) => <div key={i} style={{marginTop: 40, display: 'flex', gap: 24, alignItems: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 52, color: '#111', opacity: k(f, at, at + 8), transform: `translateX(${(1 - k(f, at, at + 12)) * -200}px)`}}><span style={{width: 70, height: 70, borderRadius: 35, background: '#111', color: '#fde047', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40}}>{i + 1}</span>{s}</div>)}
    </div>
    <Caps size={70} hi="#2563eb" y={1440} />
    <VO />
  </AbsoluteFill>);
};

// 7 QUIZ "GUESS KARO"
export const D7: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS; const rev = t > 3.4; const timer = Math.max(0, 3 - Math.floor((f - 20) / 30));
  const opts = ['Likes', 'Skip rate', 'Followers'];
  return (<AbsoluteFill style={{background: 'linear-gradient(160deg,#4c1d95,#1e1b4b)'}}>
    <div style={{position: 'absolute', top: 200, width: '100%', textAlign: 'center', fontFamily: 'Bangers', fontSize: 120, color: '#fde047', letterSpacing: 4}}>GUESS KARO 🤔</div>
    <div style={{position: 'absolute', left: 80, right: 80, top: 400, fontFamily: 'Inter', fontWeight: 800, fontSize: 60, color: '#fff', textAlign: 'center'}}>Instagram ab kya dikhata hai?</div>
    {opts.map((o, i) => { const right = i === 1; const c = rev ? (right ? '#16a34a' : '#6b7280') : '#fff'; return <div key={i} style={{position: 'absolute', left: 120, right: 120, top: 620 + i * 170, height: 130, borderRadius: 65, background: c, color: rev && !right ? '#e5e7eb' : '#111', fontFamily: 'Inter', fontWeight: 800, fontSize: 56, display: 'flex', alignItems: 'center', paddingLeft: 50, transform: `scale(${rev && right ? 1 + 0.06 * pop(f, 102) : pop(f, 10 + i * 6)})`}}>{['A', 'B', 'C'][i]})  {o} {rev && right ? '✓' : ''}</div>; })}
    {!rev && t > 0.6 && <div style={{position: 'absolute', left: 440, top: 1170, width: 200, height: 200, borderRadius: 100, border: '12px solid #fde047', color: '#fde047', fontFamily: 'Anton', fontSize: 120, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{timer}</div>}
    <Caps size={70} hi="#fde047" y={1460} />
    <VO />
  </AbsoluteFill>);
};

// 8 "5 STAGES OF..." TEMPLATE
export const D8: React.FC = () => {
  const f = useCurrentFrame(); const st: [string, string, number][] = [['Reel banaya', '😎', 0], ['Post kiya', '🚀', 45], ['200 views', '😐', 90], ['3 sec mein skip', '😱', 135], ['Skip rate fix', '🤯', 225]];
  let cur = 0; st.forEach(([, , a], i) => { if (f >= a) cur = i; });
  return (<AbsoluteFill style={{background: '#0f172a'}}>
    <div style={{position: 'absolute', top: 160, width: '100%', textAlign: 'center', fontFamily: 'InterSB', fontSize: 46, color: '#94a3b8'}}>5 stages of a new creator</div>
    <div style={{position: 'absolute', top: 330, width: '100%', textAlign: 'center', fontSize: 330, transform: `scale(${pop(f, st[cur][2])})`}}>{st[cur][1]}</div>
    <div style={{position: 'absolute', top: 760, width: '100%', textAlign: 'center', fontFamily: 'Anton', fontSize: 120, color: '#fff'}}>STAGE {cur + 1}</div>
    <div style={{position: 'absolute', top: 920, width: '100%', textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 72, color: cur === 4 ? '#22c55e' : cur === 3 ? '#ef4444' : '#fff'}}>{st[cur][0]}</div>
    <div style={{position: 'absolute', left: 140, right: 140, top: 1120, display: 'flex', gap: 14}}>{st.map((_, i) => <div key={i} style={{flex: 1, height: 16, borderRadius: 8, background: i <= cur ? '#facc15' : '#334155'}} />)}</div>
    <Caps size={66} hi="#facc15" y={1440} />
    <VO />
  </AbsoluteFill>);
};

// 9 LO-FI DIGICAM LOOK
export const D9: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS; const flash = (f >= 0 && f < 6) || (f >= 168 && f < 174);
  return (<AbsoluteFill style={{background: '#2a2622'}}>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 40%, #8a7f70 0%, #2a2622 75%)', filter: 'saturate(0.7) contrast(1.15)'}} />
    <div style={{position: 'absolute', left: 140, top: 420, width: 800, height: 600, background: '#f2efe8', transform: `rotate(${-3 + Math.sin(t) * 0.6}deg)`, boxShadow: '0 20px 40px rgba(0,0,0,0.5)', padding: 40}}>
      <div style={{fontFamily: 'Marker', fontSize: 84, color: '#1f1b16', lineHeight: 1.1}}>{t < 5.8 ? 'note to self:' : 'aur fix?'}<br /><span style={{color: '#c2410c'}}>{t < 5.8 ? '3 sec = skip' : '2 sec mein'}</span></div>
    </div>
    <svg width={1080} height={1920} style={{position: 'absolute', opacity: 0.25, mixBlendMode: 'overlay'}}><filter id="g"><feTurbulence baseFrequency={0.8 + (f % 3) * 0.05} numOctaves="2" /></filter><rect width={1080} height={1920} filter="url(#g)" /></svg>
    <div style={{position: 'absolute', right: 60, bottom: 520, fontFamily: 'JBMono', fontSize: 44, color: '#ff8c2a', textShadow: '0 0 6px #ff8c2a'}}>'26 11 25</div>
    {flash && <AbsoluteFill style={{background: '#fff', opacity: 0.8}} />}
    <AbsoluteFill style={{boxShadow: 'inset 0 0 220px rgba(0,0,0,0.8)'}} />
    <Caps font="InterSB" size={58} hi="#ffd59e" stroke="#000" upper={false} y={1460} per={4} />
    <VO />
  </AbsoluteFill>);
};

// 10 MYTH vs FACT
export const D10: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS; const fact = t > 3.4;
  return (<AbsoluteFill style={{background: fact ? '#052e16' : '#450a0a'}}>
    <div style={{position: 'absolute', left: 80, right: 80, top: 300, padding: 50, borderRadius: 30, background: fact ? '#14532d' : '#7f1d1d', border: `6px solid ${fact ? '#22c55e' : '#ef4444'}`}}>
      <div style={{fontFamily: 'Anton', fontSize: 70, color: fact ? '#86efac' : '#fca5a5', letterSpacing: 4}}>{fact ? 'FACT ✓' : 'MYTH ✕'}</div>
      <div style={{marginTop: 24, fontFamily: 'Inter', fontWeight: 800, fontSize: 62, color: '#fff', lineHeight: 1.15}}>{fact ? 'Pehle 3 second decide karte hain reel aage jayegi ya nahi' : 'Achha content hai toh reel chal hi jayegi'}</div>
    </div>
    <div style={{position: 'absolute', left: 540, top: 1020, transform: `translateX(-50%) rotate(-8deg) scale(${pop(f, fact ? 102 : 15)})`, fontFamily: 'Anton', fontSize: 140, color: '#fff', border: '10px solid #fff', padding: '0 40px', borderRadius: 16, whiteSpace: 'nowrap'}}>{fact ? 'SKIP RATE' : 'GALAT!'}</div>
    <Caps size={70} hi={fact ? '#86efac' : '#fca5a5'} y={1440} />
    <VO />
  </AbsoluteFill>);
};

export const TEN = [D1, D2, D3, D4, D5, D6, D7, D8, D9, D10];
export const TEN_NAMES = ['documentary', 'vintage_tv', 'ai_tools_page', 'clean_kinetic', 'podcast_clip', 'cheat_sheet', 'quiz', 'five_stages', 'lofi_digicam', 'myth_fact'];
