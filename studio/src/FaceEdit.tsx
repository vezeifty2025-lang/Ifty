import React from 'react';
import {AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, interpolate, spring, delayRender, continueRender} from 'remotion';

// Emotion-scale face edit (tasho style). Levels 1-6 per phrase; see skills/emotion-scale-face-edit.
type Word = {w: string; t: number; key?: boolean};
type Phrase = {start: number; end: number; level: number; lines: Word[][]; graphic?: string; hide?: boolean};
export type FaceProps = {src: string; dur: number; cropTop: number; glow: {x: number; y: number; r: number}; faceY: number; phrases: Phrase[]};

const LV: Record<number, {bri: number; con: number; sat: number; glow: number; hue: string; zoom: number; sub: string; keyc: string}> = {
  1: {bri: 0.86, con: 0.98, sat: 0.8, glow: 0.4, hue: '#C2571A', zoom: 1.0, sub: '#D9A066', keyc: '#F0B878'},
  2: {bri: 1.0, con: 1.02, sat: 1.0, glow: 0.6, hue: '#FF8A1F', zoom: 1.0, sub: '#E6933A', keyc: '#FFD27A'},
  3: {bri: 1.0, con: 1.04, sat: 1.02, glow: 0.75, hue: '#FF8A1F', zoom: 1.04, sub: '#E6933A', keyc: '#FFD27A'},
  4: {bri: 1.08, con: 1.1, sat: 1.05, glow: 0.9, hue: '#FF8A1F', zoom: 1.12, sub: '#F2A445', keyc: '#FFE08A'},
  5: {bri: 1.12, con: 1.08, sat: 1.08, glow: 1.0, hue: '#FF9A2A', zoom: 1.13, sub: '#FFC24A', keyc: '#FFF0B0'},
  6: {bri: 1.04, con: 1.18, sat: 1.05, glow: 1.0, hue: '#FF5A1F', zoom: 1.15, sub: '#FFF3E0', keyc: '#FF7A4A'},
};

let fontsOk = false;
const useFonts = () => {
  if (fontsOk || typeof document === 'undefined') return;
  fontsOk = true;
  const h = delayRender('face-fonts');
  const fs = [new FontFace('Galada', `url(${staticFile('fonts/galada-bengali-400-normal.woff2')})`), new FontFace('HindSili', `url(${staticFile('fonts/hind-siliguri-bengali-700-normal.woff2')})`, {weight: '700'})];
  Promise.all(fs.map((f) => f.load().then((x) => (document as any).fonts.add(x)))).then(() => continueRender(h));
};

const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export const FaceEdit: React.FC<FaceProps> = (p) => {
  useFonts();
  const f = useCurrentFrame();
  const {fps, width: W, height: H} = useVideoConfig();
  const t = f / fps;
  const found = p.phrases.findIndex((ph) => t >= ph.start && t < ph.end);
  // between captions: keep the last level but show no caption/graphic
  let last = -1;
  for (let i = 0; i < p.phrases.length; i++) if (p.phrases[i].start <= t) last = i;
  const base = p.phrases[Math.max(0, last)] ?? {start: 0, end: 0, level: 3, lines: []};
  const ph: Phrase = found >= 0 ? p.phrases[found] : {...base, hide: true, graphic: undefined, lines: []};
  const idx = found >= 0 ? found : last;
  const prev = found >= 0 ? p.phrases[idx - 1] : undefined;
  const cur = LV[ph.level];
  const pl = LV[prev?.level ?? ph.level];
  // level 4 snaps (4 frames), others ease over 9 frames
  const span = ph.level === 4 ? 4 : 9;
  const k = interpolate(f - ph.start * fps, [0, span], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const g = (key: 'bri' | 'con' | 'sat' | 'glow' | 'zoom') => mix(pl[key], cur[key], prev ? k : 1);
  const drift = 1 + 0.02 * interpolate(t, [ph.start, ph.end], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  let zoom = g('zoom') * drift;
  let shx = 0, shy = 0;
  if (ph.level === 6 && f - ph.start * fps < 8) { shx = Math.sin(f * 2.3) * 3; shy = Math.cos(f * 3.1) * 3; }
  const flash = ph.level >= 4 ? interpolate(f - ph.start * fps, [0, 2, 8], [0, 0.35, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  const pulse = 1 + 0.03 * Math.sin(t * 2.2);
  const glowA = g('glow');
  const scaleCrop = H / (1920 * (1 - p.cropTop));

  return (
    <AbsoluteFill style={{background: '#120a07', overflow: 'hidden'}}>
      {/* video layer, top cropped (removes PiP), zoom anchored on face */}
      <AbsoluteFill style={{transform: `translate(${shx}px,${shy}px) scale(${zoom})`, transformOrigin: `50% ${p.faceY * 100}%`}}>
        <OffthreadVideo src={staticFile(p.src)} style={{position: 'absolute', width: W * scaleCrop, height: H * scaleCrop, left: (W - W * scaleCrop) / 2, top: -H * scaleCrop * p.cropTop, objectFit: 'cover',
          filter: `brightness(${g('bri')}) contrast(${g('con')}) saturate(${g('sat')})`}} />
      </AbsoluteFill>
      {/* warm wash + soft vignette */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(255,140,60,0.10), rgba(255,110,40,0.06) 50%, rgba(40,15,5,0.35))', mixBlendMode: 'soft-light'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 55%, rgba(10,4,2,${ph.level === 1 ? 0.55 : 0.38}) 100%)`}} />
      {/* light leak at turns */}
      <AbsoluteFill style={{background: 'radial-gradient(circle at 85% 15%, rgba(255,170,80,1), rgba(255,120,40,0) 60%)', opacity: flash, mixBlendMode: 'screen'}} />
      <Dust f={f} W={W} H={H} a={glowA} />
      {ph.level >= 4 && <Sweep lf={f - ph.start * fps} W={W} H={H} />}
      <Graphic ph={ph} f={f} fps={fps} W={W} H={H} />
      {!ph.hide && <Subs ph={ph} f={f} fps={fps} W={W} H={H} lv={cur} />}
      {/* bottom fade */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 62%, rgba(15,6,2,0.45) 100%)', pointerEvents: 'none', zIndex: -0}} />
    </AbsoluteFill>
  );
};

const Subs: React.FC<{ph: Phrase; f: number; fps: number; W: number; H: number; lv: (typeof LV)[number]}> = ({ph, f, fps, W, H, lv}) => {
  const pin = spring({frame: f - ph.start * fps, fps, config: {damping: 14, stiffness: 170}});
  const out = interpolate(f, [ph.end * fps - 4, ph.end * fps], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const fsz = ph.level === 6 ? 104 : 92;
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: H * 0.79, textAlign: 'center', opacity: out, transform: `translateY(${(1 - pin) * 30}px)`}}>
      {ph.lines.map((ln, li) => (
        <div key={li} style={{lineHeight: 1.18, whiteSpace: 'nowrap'}}>
          {ln.map((w, wi) => {
            const lf = f - w.t * fps;
            const s = spring({frame: lf, fps, config: {damping: 9, stiffness: 220, mass: 0.6}});
            const on = lf >= 0;
            const wobble = on ? Math.sin((f + wi * 7) / 5) * 1.6 : 0; // keeps captions alive (osthir)
            const isKey = !!w.key;
            const c = isKey ? lv.keyc : lv.sub;
            const sc = on ? (0.55 + 0.45 * s) * (isKey ? 1.15 : 1) : 0.55;
            return (
              <span key={wi} style={{display: 'inline-block', fontFamily: 'Galada, HindSili', fontSize: fsz * (isKey ? 1.08 : 1), opacity: on ? 1 : 0,
                transform: `scale(${sc}) rotate(${wobble * 0.6}deg) translateY(${wobble}px)`,
                backgroundImage: isKey ? `linear-gradient(180deg, #FFF6C8 0%, ${c} 45%, #FF8A1F 100%)` : `linear-gradient(180deg, #FFE2A8 0%, ${c} 50%, #D9661A 100%)`,
                WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', padding: '0.12em 0.3em', margin: '0 0.02em',
                filter: `drop-shadow(0 0 ${isKey ? 18 : 10}px rgba(255,140,40,${isKey ? 0.95 : 0.7})) drop-shadow(0 3px 3px rgba(60,20,0,0.85))`}}>{w.w}</span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

const Graphic: React.FC<{ph: Phrase; f: number; fps: number; W: number; H: number}> = ({ph, f, fps, W, H}) => {
  if (!ph.graphic) return null;
  const lf = f - ph.start * fps;
  const s = spring({frame: lf, fps, config: {damping: 11, stiffness: 160}});
  if (ph.graphic === 'eyes') {
    // glowing "look" tag above the head
    return (
      <div style={{position: 'absolute', right: 70, top: H * 0.16, transform: `scale(${s}) rotate(${(1 - s) * -12}deg)`, transformOrigin: 'right center'}}>
        <div style={{padding: '16px 30px', borderRadius: 999, background: 'linear-gradient(135deg, rgba(255,138,31,0.95), rgba(194,74,18,0.95))', boxShadow: '0 0 40px rgba(255,130,40,0.7)', fontFamily: 'HindSili', fontSize: 52, color: '#fff7ea'}}>
          দেখুন!
        </div>
      </div>
    );
  }
  if (ph.graphic === 'ring') {
    return null;
    const r = interpolate(lf, [0, 20], [400, 700], {extrapolateRight: 'clamp'});
    const o = interpolate(lf, [0, 18], [0.9, 0], {extrapolateRight: 'clamp'});
    return <div style={{position: 'absolute', left: W * 0.5 - r, top: H * 0.5 - r, width: r * 2, height: r * 2, borderRadius: '50%', border: '6px solid rgba(255,170,70,1)', opacity: o, boxShadow: '0 0 40px rgba(255,140,40,0.9)'}} />;
  }
  const [kind, label] = ph.graphic.split(':');
  const pillStyle = (bg: string, glow: string): React.CSSProperties => ({padding: '18px 34px', borderRadius: 999, background: bg, boxShadow: `0 0 44px ${glow}, inset 0 0 18px rgba(255,255,255,0.18)`, border: '2px solid rgba(255,230,190,0.55)', fontFamily: 'HindSili, Inter', fontSize: 56, color: '#fff8ec', whiteSpace: 'nowrap', textShadow: '0 2px 6px rgba(0,0,0,0.4)'});
  const wrap = (child: React.ReactNode, side: 'right' | 'left' = 'left') => (
    <div style={{position: 'absolute', [side]: 60, top: H * 0.15 + Math.sin(lf / 9) * 6, transform: `scale(${s}) rotate(${(1 - s) * (side === 'right' ? -10 : 10)}deg)`, transformOrigin: `${side} center`}}>{child}</div>
  );
  if (kind === 'pill') return wrap(<div style={pillStyle('linear-gradient(135deg, rgba(255,138,31,0.95), rgba(194,74,18,0.95))', 'rgba(255,130,40,0.7)')}>{label}</div>);
  if (kind === 'cash') return wrap(<div style={{...pillStyle('linear-gradient(135deg, rgba(40,190,110,0.95), rgba(10,120,70,0.95))', 'rgba(60,220,130,0.7)'), fontFamily: 'Anton, HindSili', fontSize: 72, letterSpacing: 1}}>{label}</div>);
  if (kind === 'warn') return wrap(<div style={pillStyle('linear-gradient(135deg, rgba(230,50,40,0.95), rgba(140,20,15,0.95))', 'rgba(255,60,40,0.75)')}>⚠ {label}</div>);
  if (kind === 'check') return wrap(<div style={pillStyle('linear-gradient(135deg, rgba(255,190,70,0.95), rgba(210,120,20,0.95))', 'rgba(255,190,70,0.7)')}>✓ {label}</div>);
  if (kind === 'chart') {
    const pts = [0, 0.15, 0.1, 0.32, 0.27, 0.5, 0.45, 0.72, 0.66, 0.95];
    const prog = interpolate(lf, [0, 22], [0, 1], {extrapolateRight: 'clamp'});
    const n = Math.max(1, Math.floor(prog * pts.length));
    return wrap(
      <div style={{width: 300, height: 190, borderRadius: 26, padding: 18, background: 'linear-gradient(160deg, rgba(30,18,10,0.85), rgba(60,30,12,0.75))', border: '2px solid rgba(255,190,120,0.5)', boxShadow: '0 0 40px rgba(255,130,40,0.45)', display: 'flex', alignItems: 'flex-end', gap: 8}}>
        {pts.slice(0, n).map((v, i) => { const up = i === 0 || v >= pts[i - 1]; return <div key={i} style={{flex: 1, height: `${18 + v * 78}%`, borderRadius: 5, background: up ? 'linear-gradient(180deg,#5cf0a0,#16a35a)' : 'linear-gradient(180deg,#ff8a7a,#d23a2a)', boxShadow: up ? '0 0 10px rgba(80,240,150,0.7)' : 'none'}} />; })}
      </div>);
  }
  if (ph.graphic === 'question') {
    const bob = Math.sin(lf / 6) * 8;
    return (
      <div style={{position: 'absolute', left: 90, top: H * 0.17 + bob, width: 190, height: 190, borderRadius: '50%', transform: `scale(${s}) rotate(${(1 - s) * 25}deg)`,
        background: 'radial-gradient(circle at 30% 25%, rgba(255,255,255,0.35), rgba(255,160,70,0.18) 45%, rgba(120,40,10,0.35))', border: '2px solid rgba(255,200,140,0.6)',
        boxShadow: '0 0 50px rgba(255,130,40,0.55), inset 0 0 30px rgba(255,170,90,0.35)', backdropFilter: 'blur(6px)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <span style={{fontFamily: 'Anton', fontSize: 130, color: '#FFE3A0', textShadow: '0 0 30px rgba(255,140,40,1)', marginTop: -6}}>?</span>
      </div>
    );
  }
  return null;
};

const Dust: React.FC<{f: number; W: number; H: number; a: number}> = ({f, W, H, a}) => (
  <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}>
    {Array.from({length: 26}).map((_, i) => {
      const r1 = Math.sin(i * 91.7) * 0.5 + 0.5, r2 = Math.sin(i * 47.3) * 0.5 + 0.5, r3 = Math.sin(i * 13.1) * 0.5 + 0.5;
      const x = (r1 * W + Math.sin(f / (40 + i) + i) * 30) % W;
      const y = (H * (1 - ((r2 + f * (0.0006 + r3 * 0.0012)) % 1)));
      const sz = 3 + r3 * 9;
      return <div key={i} style={{position: 'absolute', left: x, top: y, width: sz, height: sz, borderRadius: '50%', background: 'rgba(255,190,120,1)', opacity: (0.25 + 0.5 * r1) * a, filter: `blur(${r3 * 2.5}px)`, boxShadow: '0 0 12px rgba(255,150,60,0.9)'}} />;
    })}
  </AbsoluteFill>
);

const Sweep: React.FC<{lf: number; W: number; H: number}> = ({lf, W, H}) => {
  const x = interpolate(lf, [0, 14], [-W * 0.6, W * 1.2], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const o = interpolate(lf, [0, 3, 12, 16], [0, 0.55, 0.4, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <div style={{position: 'absolute', left: x, top: -H * 0.1, width: W * 0.45, height: H * 1.2, transform: 'rotate(18deg)', background: 'linear-gradient(90deg, rgba(255,170,80,0), rgba(255,200,130,0.9), rgba(255,170,80,0))', filter: 'blur(30px)', opacity: o, mixBlendMode: 'screen'}} />;
};

const Grain: React.FC<{f: number}> = ({f}) => (
  <AbsoluteFill style={{opacity: 0.07, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
    <svg width="100%" height="100%"><filter id={`gn${f % 6}`}><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 6} /></filter><rect width="100%" height="100%" filter={`url(#gn${f % 6})`} /></svg>
  </AbsoluteFill>
);
