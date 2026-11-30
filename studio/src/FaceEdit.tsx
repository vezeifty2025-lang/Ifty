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
  const idx = Math.max(0, p.phrases.findIndex((ph) => t >= ph.start && t < ph.end));
  const ph = p.phrases[idx] ?? p.phrases[p.phrases.length - 1];
  const prev = p.phrases[idx - 1];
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
          filter: `brightness(${g('bri')}) contrast(${g('con')}) saturate(${g('sat')}) sepia(0.18)`}} />
        {/* extra halo (base layer already has the disc behind the person) */}
        <div style={{position: 'absolute', left: p.glow.x * W - p.glow.r * pulse, top: p.glow.y * H - p.glow.r * pulse, width: p.glow.r * 2 * pulse, height: p.glow.r * 2 * pulse, borderRadius: '50%',
          background: `radial-gradient(circle, ${cur.hue} 0%, rgba(255,120,30,0.55) 38%, rgba(194,87,26,0.18) 62%, rgba(0,0,0,0) 72%)`, mixBlendMode: 'screen', opacity: glowA * 0.18, filter: 'blur(18px)'}} />
      </AbsoluteFill>
      {/* warm wash + soft vignette */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(255,140,60,0.10), rgba(255,110,40,0.06) 50%, rgba(40,15,5,0.35))', mixBlendMode: 'soft-light'}} />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 55%, rgba(10,4,2,${ph.level === 1 ? 0.55 : 0.38}) 100%)`}} />
      {/* light leak at turns */}
      <AbsoluteFill style={{background: 'radial-gradient(circle at 85% 15%, rgba(255,170,80,1), rgba(255,120,40,0) 60%)', opacity: flash, mixBlendMode: 'screen'}} />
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
              <span key={wi} style={{display: 'inline-block', margin: '0 0.3em', fontFamily: 'Galada, HindSili', fontSize: fsz, color: c, opacity: on ? 1 : 0.0,
                transform: `scale(${sc}) rotate(${wobble * 0.6}deg) translateY(${wobble}px)`,
                WebkitTextStroke: '2px rgba(140,52,10,0.9)',
                textShadow: `0 0 ${isKey ? 34 : 22}px rgba(255,140,40,${isKey ? 0.95 : 0.75}), 0 0 6px rgba(255,170,70,0.8), 0 4px 10px rgba(0,0,0,0.55)`}}>{w.w}</span>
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
    const r = interpolate(lf, [0, 20], [400, 700], {extrapolateRight: 'clamp'});
    const o = interpolate(lf, [0, 18], [0.9, 0], {extrapolateRight: 'clamp'});
    return <div style={{position: 'absolute', left: W * 0.5 - r, top: H * 0.5 - r, width: r * 2, height: r * 2, borderRadius: '50%', border: '6px solid rgba(255,170,70,1)', opacity: o, boxShadow: '0 0 40px rgba(255,140,40,0.9)'}} />;
  }
  if (ph.graphic === 'question') {
    const bob = Math.sin(lf / 6) * 8;
    return <div style={{position: 'absolute', right: 110, top: H * 0.2 + bob, fontFamily: 'Anton, HindSili', fontSize: 170, color: '#FFD27A', transform: `scale(${s})`, textShadow: '0 0 40px rgba(255,140,40,0.9)'}}>?</div>;
  }
  return null;
};
