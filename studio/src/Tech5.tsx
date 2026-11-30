import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing} from 'remotion';
import {loadFonts} from './kit';

const LEN = 150; // 5 s each
const CL = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const k = (f: number, a: number, b: number, e = Easing.bezier(0.16, 1, 0.3, 1)) => interpolate(f, [a, b], [0, 1], {...CL, easing: e});
const pop = (f: number, a: number) => { const t = Math.max(0, f - a) / 7; return t <= 0 ? 0 : 1 - Math.exp(-t * 1.7) * Math.cos(t * 2.6); };
const Tag: React.FC<{n: number; name: string; dark?: boolean}> = ({n, name, dark = true}) => (
  <div style={{position: 'absolute', left: 36, top: 36, zIndex: 50, fontFamily: 'JBMono', fontSize: 28, color: dark ? '#fff' : '#111', background: dark ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.85)', padding: '8px 16px', borderRadius: 10}}>STYLE {n} · {name}</div>
);

// generic phone app UI (AI chat) used in several styles
const ChatUI: React.FC<{f: number; typed?: number}> = ({f, typed = 1}) => {
  const msg = 'Mere liye 5 reel hooks likho';
  const shown = msg.slice(0, Math.floor(msg.length * typed));
  return (<div style={{position: 'absolute', inset: 0, background: '#f4f4f6', fontFamily: 'InterSB'}}>
    <div style={{height: 120, background: '#fff', borderBottom: '2px solid #e5e5ea', display: 'flex', alignItems: 'center', paddingLeft: 40, fontSize: 38, fontFamily: 'Inter', fontWeight: 800, color: '#111'}}>AI Chat</div>
    <div style={{position: 'absolute', right: 30, top: 170, maxWidth: 520, background: '#2563eb', color: '#fff', fontSize: 34, padding: '20px 26px', borderRadius: '28px 28px 6px 28px', opacity: shown ? 1 : 0}}>{shown}</div>
    {typed >= 1 && <div style={{position: 'absolute', left: 30, top: 300, width: 560, background: '#fff', color: '#111', fontSize: 30, padding: '22px 26px', borderRadius: '28px 28px 28px 6px', boxShadow: '0 4px 14px rgba(0,0,0,0.06)', lineHeight: 1.4, opacity: k(f, 60, 75)}}>1. Ye galti 90% log karte hain...<br />2. 3 second mein ye check karo...<br />3. Koi nahi batata ye setting...</div>}
    <div style={{position: 'absolute', left: 24, right: 24, bottom: 30, height: 90, borderRadius: 45, background: '#fff', border: '2px solid #e5e5ea', fontSize: 30, color: '#999', display: 'flex', alignItems: 'center', paddingLeft: 34}}>Message likho...</div>
  </div>);
};
const Phone: React.FC<{children: React.ReactNode; x?: number; y?: number; s?: number; rot?: number}> = ({children, x = 540, y = 960, s = 1, rot = 0}) => (
  <div style={{position: 'absolute', left: x - 330, top: y - 640, width: 660, height: 1280, borderRadius: 80, background: '#111', padding: 18, transform: `scale(${s}) rotate(${rot}deg)`, boxShadow: '0 40px 90px rgba(0,0,0,0.45)'}}>
    <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 64, overflow: 'hidden'}}>{children}</div>
  </div>
);

// 1 SCREEN DEMO + AUTO ZOOM + CURSOR + word captions (faceless, most common tech format)
const T1: React.FC = () => {
  const f = useCurrentFrame();
  const z = 1 + 0.55 * k(f, 20, 45) - 0.55 * k(f, 95, 115);
  const cx = interpolate(f, [0, 25, 50], [700, 640, 760], CL), cy = interpolate(f, [0, 25, 50], [1500, 1450, 1360], CL);
  const words = ['Ye', 'AI', 'trick', 'koi', 'NAHI', 'batata'];
  const wi = Math.min(words.length - 1, Math.floor(f / 12));
  return (<AbsoluteFill style={{background: 'linear-gradient(#0f172a,#1e293b)'}}>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '540px 520px'}}>
      <Phone y={980} s={0.92}><ChatUI f={f} typed={k(f, 15, 55, Easing.linear)} /></Phone>
      <svg width={1080} height={1920} style={{position: 'absolute'}}><circle cx={cx} cy={cy - 900 + 520} r={34} fill="#facc15" fillOpacity={0.35} stroke="#facc15" strokeWidth={5} /><path d={`M${cx} ${cy - 380} l0 46 l13 -13 l10 22 l9 -4 l-10 -22 l18 0 z`} fill="#111" stroke="#fff" strokeWidth={3} /></svg>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1560, textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 80, color: '#fff', WebkitTextStroke: '8px #000', paintOrder: 'stroke fill'}}>
      {words.slice(Math.max(0, wi - 2), wi + 1).map((w, i, a) => <span key={i} style={{color: i === a.length - 1 ? '#facc15' : '#fff', marginRight: 18}}>{w}</span>)}
    </div>
    <Tag n={1} name="Screen demo + zoom" />
  </AbsoluteFill>);
};

// 2 GREENSCREEN EXPLAINER (creator in one third, app on the other, swaps sides)
const T2: React.FC = () => {
  const f = useCurrentFrame(); const side = f < 75 ? 1 : -1; const sw = k(f, 70, 82);
  const appX = interpolate(sw, [0, 1], [720, 360]); const faceX = interpolate(sw, [0, 1], [250, 810]);
  return (<AbsoluteFill style={{background: '#0b0b0b'}}>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(circle at 70% 40%, #1d4ed8 0%, transparent 55%)', opacity: 0.6}} />
    <Phone x={appX} y={900} s={0.62} rot={side * 4}><ChatUI f={f + 60} /></Phone>
    <div style={{position: 'absolute', left: faceX - 220, top: 900, width: 440, height: 900}}>
      <div style={{position: 'absolute', left: 120, top: 0, width: 200, height: 240, borderRadius: 100, background: '#3f3f46'}} />
      <div style={{position: 'absolute', left: 40, top: 230, width: 360, height: 700, borderRadius: '180px 180px 0 0', background: '#3f3f46'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: 'JBMono', fontSize: 28, color: '#a1a1aa'}}>[ tumhara face<br />yahan ]</div>
    </div>
    <div style={{position: 'absolute', left: 60, right: 60, top: 170, fontFamily: 'Inter', fontWeight: 800, fontSize: 84, color: '#fff', lineHeight: 1.05, transform: `translateY(${(1 - k(f, 0, 15)) * 40}px)`}}>Ye <span style={{color: '#22d3ee'}}>free AI</span> tool<br />try kiya?</div>
    <Tag n={2} name="Greenscreen explainer" />
  </AbsoluteFill>);
};

// 3 KINETIC TYPOGRAPHY (white + 3 colour pops, phrase by phrase, hard cuts)
const PH: [number, string[], string][] = [[0, ['90%', 'LOG'], '#facc15'], [38, ['YE', 'SETTING'], '#22d3ee'], [76, ['KABHI', 'ON', 'NAHI'], '#f43f5e'], [112, ['KARTE.'], '#fff']];
const T3: React.FC = () => {
  const f = useCurrentFrame(); let idx = 0; PH.forEach(([a], i) => { if (f >= a) idx = i; });
  const [a, words, col] = PH[idx];
  return (<AbsoluteFill style={{background: idx % 2 ? '#111' : '#f5f5f0', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
    {words.map((w, i) => <div key={i} style={{fontFamily: 'Anton', fontSize: 230, lineHeight: 0.95, color: i === words.length - 1 ? col : (idx % 2 ? '#fff' : '#111'), transform: `scale(${pop(f, a + i * 5)}) translateY(${(1 - k(f, a + i * 5, a + i * 5 + 8)) * 80}px)`, letterSpacing: 2}}>{w}</div>)}
    <Tag n={3} name="Kinetic type" dark={idx % 2 === 1} />
  </AbsoluteFill>);
};

// 4 HAND-DRAWN PAPER COLLAGE (2026 trend: grain, strokes, torn paper)
const T4: React.FC = () => {
  const f = useCurrentFrame(); const d = k(f, 20, 60); const t = k(f, 0, 20);
  return (<AbsoluteFill style={{background: '#efe7d6'}}>
    <svg width={1080} height={1920} style={{position: 'absolute', opacity: 0.18}}><filter id="n"><feTurbulence baseFrequency="0.9" numOctaves="2" /></filter><rect width={1080} height={1920} filter="url(#n)" /></svg>
    <div style={{position: 'absolute', left: 90, top: 520, width: 900, height: 900, background: '#fff', clipPath: 'polygon(0 3%, 12% 0, 30% 2%, 52% 0, 70% 3%, 88% 0, 100% 2%, 98% 30%, 100% 60%, 97% 100%, 70% 97%, 40% 100%, 10% 97%, 0 100%, 2% 60%, 0 30%)', transform: `rotate(-2deg) translateY(${(1 - t) * 300}px)`, boxShadow: '0 10px 0 rgba(0,0,0,0.08)'}}>
      <div style={{transform: 'scale(0.72)', transformOrigin: '50% 0', position: 'absolute', left: 120, top: 40, width: 660, height: 1200}}><Phone x={330} y={640}><ChatUI f={f + 60} /></Phone></div>
    </div>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <path d="M 560 760 C 860 740 880 960 560 975 C 260 990 230 790 520 765" fill="none" stroke="#e11d48" strokeWidth={10} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - d)} />
      <path d="M 260 1560 Q 330 1250 470 1000" fill="none" stroke="#111" strokeWidth={8} strokeLinecap="round" strokeDasharray={700} strokeDashoffset={700 * (1 - k(f, 55, 80))} />
    </svg>
    <div style={{position: 'absolute', left: 80, top: 230, fontFamily: 'Marker', fontSize: 110, color: '#111', transform: 'rotate(-4deg)'}}>Copy-paste<br /><span style={{background: '#fde047', padding: '0 14px'}}>prompt</span> 👇</div>
    {f > 80 && <div style={{position: 'absolute', left: 120, top: 1580, fontFamily: 'Marker', fontSize: 64, color: '#1e3a8a', transform: `rotate(-3deg) scale(${pop(f, 80)})`}}>yahan dhyan do!</div>}
    <Tag n={4} name="Hand-drawn collage" dark={false} />
  </AbsoluteFill>);
};

// 5 SPLIT STACK (hook on top, result demo below, fast cuts)
const T5: React.FC = () => {
  const f = useCurrentFrame(); const cut = Math.floor(f / 22) % 3;
  const tops = ['BEFORE 😩', 'AI USE KIYA', 'AFTER 🤯'];
  return (<AbsoluteFill style={{background: '#000'}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 820, background: cut === 2 ? '#16a34a' : cut === 1 ? '#7c3aed' : '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: 'Anton', fontSize: 150, color: '#fff', transform: `scale(${pop(f, Math.floor(f / 22) * 22)})`}}>{tops[cut]}</div>
    </div>
    <div style={{position: 'absolute', left: 0, top: 820, width: 1080, height: 1100, overflow: 'hidden', background: '#1f2937'}}>
      <div style={{position: 'absolute', left: 0, top: -120, transform: 'scale(0.85)', transformOrigin: '50% 0', width: 1080, height: 1400}}><Phone x={540} y={700}><ChatUI f={cut === 0 ? 0 : f + 60} typed={cut === 0 ? 0 : 1} /></Phone></div>
      {cut === 0 && <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 70, color: '#fff'}}>2 ghante soch rahe...</div>}
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 740, height: 60, display: 'flex', justifyContent: 'center'}}><div style={{background: '#fff', color: '#000', fontFamily: 'Inter', fontWeight: 800, fontSize: 40, padding: '6px 24px', borderRadius: 30}}>⏱ 10 sec mein</div></div>
    <Tag n={5} name="Split stack" />
  </AbsoluteFill>);
};

const ALL = [T1, T2, T3, T4, T5];
export const TECH_FRAMES = ALL.length * LEN;
export const Tech5: React.FC = () => { loadFonts(); return (<AbsoluteFill>{ALL.map((C, i) => <Sequence key={i} from={i * LEN} durationInFrames={LEN}><C /></Sequence>)}</AbsoluteFill>); };
