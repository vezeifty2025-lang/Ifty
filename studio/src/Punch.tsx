import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FPS, p, spr, loadFonts} from './kit';

// "Punch" theme: black + neon, camera punches, count-ups, flashes, scribble circles.
const RED = '#ff2e4d', GREEN = '#00e08a', GOLD = '#ffd400', CYAN = '#22d3ee', F = 'Deva, InterSB';
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const eo = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);

const Word: React.FC<{t: number; at: number; out?: number; y: number; size?: number; color?: string; bg?: string; fg?: string; rot?: number; children: React.ReactNode}> = ({t, at, out = 999, y, size = 80, color = '#fff', bg, fg, rot = 0, children}) => {
  if (t < at || t > out) return null;
  const k = spr(t, at, 11, 260);
  const o = 1 - p(t, out - 0.2, out);
  return (<div style={{position: 'absolute', left: 50, right: 50, top: y, textAlign: 'center', opacity: o, transform: `scale(${1.6 - 0.6 * k}) rotate(${rot}deg)`, filter: `blur(${(1 - k) * 8}px)`}}>
    <span style={{fontFamily: F, fontWeight: 800, fontSize: size, color: fg ?? color, lineHeight: 1.3, background: bg, padding: bg ? '4px 24px' : undefined, borderRadius: 14, WebkitTextStroke: bg ? undefined : '8px #000', paintOrder: 'stroke fill', textShadow: bg ? undefined : `0 0 30px ${color}66`}}>{children}</span>
  </div>);
};
const Flash: React.FC<{t: number; at: number; color?: string}> = ({t, at, color = '#fff'}) => {
  const k = 1 - p(t, at, at + 0.18);
  return t >= at && t < at + 0.2 ? <AbsoluteFill style={{background: color, opacity: 0.55 * k}} /> : null;
};
const Count: React.FC<{t: number; at: number; out: number; to: number; color: string; y: number; label: string; prefix?: string}> = ({t, at, out, to, color, y, label, prefix = '₹'}) => {
  if (t < at || t > out) return null;
  const v = Math.round(to * eo((t - at) / 1.0));
  const s = spr(t, at, 10, 240);
  return (<div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', transform: `scale(${0.7 + 0.3 * s})`}}>
    <div style={{fontFamily: 'Anton', fontSize: 210, color, textShadow: `0 0 50px ${color}aa`, letterSpacing: 2}}>{prefix}{v.toLocaleString('en-IN')}</div>
    <div style={{fontFamily: F, fontSize: 52, color: '#fff', marginTop: -10}}>{label}</div>
  </div>);
};
// hand-drawn circle around a region
const Scribble: React.FC<{t: number; at: number; cx: number; cy: number; rx: number; ry: number; color?: string}> = ({t, at, cx, cy, rx, ry, color = GOLD}) => {
  if (t < at) return null;
  const k = eo((t - at) / 0.5);
  const pts = Array.from({length: 60}, (_, i) => { const a = (i / 59) * Math.PI * 2.2 - 0.4; const w = 1 + 0.05 * Math.sin(i * 1.7); return `${cx + Math.cos(a) * rx * w},${cy + Math.sin(a) * ry * w}`; });
  return (<svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}><polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" strokeDasharray={3000} strokeDashoffset={3000 * (1 - k)} /></svg>);
};
// chart where price runs through a removed stop loss
const SLChart: React.FC<{l: number}> = ({l}) => {
  const n = Math.min(14, Math.floor(l * 5));
  const ys = [700, 690, 710, 730, 720, 760, 800, 790, 850, 900, 940, 1000, 1060, 1120];
  const slVis = l < 1.6;
  return (<svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
    {ys.slice(0, n).map((y, i) => { const up = i > 0 && y < ys[i - 1]; const top = Math.min(y, i ? ys[i - 1] : y - 20); const h = Math.max(24, Math.abs(y - (i ? ys[i - 1] : y - 20))); return <g key={i}><line x1={140 + i * 58} x2={140 + i * 58} y1={top - 25} y2={top + h + 25} stroke={up ? GREEN : RED} strokeWidth={5} /><rect x={120 + i * 58} y={top} width={40} height={h} fill={up ? GREEN : RED} rx={4} /></g>; })}
    <line x1={100} x2={980} y1={800} y2={800} stroke={GOLD} strokeWidth={6} strokeDasharray="20 14" opacity={slVis ? 1 : 0.25} />
    <text x={980} y={785} textAnchor="end" fontFamily="Anton" fontSize={44} fill={GOLD} opacity={slVis ? 1 : 0.25}>STOP LOSS</text>
    {!slVis && <text x={540} y={1260} textAnchor="middle" fontFamily="Anton" fontSize={90} fill={RED} opacity={spr(l, 1.6)}>-₹10,525</text>}
  </svg>);
};
const RR: React.FC<{l: number}> = ({l}) => {
  const a = eo((l - 0.6) / 0.6), b = eo((l - 1.3) / 0.8);
  return (<svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
    <rect x={250} y={1180 - 220 * a} width={220} height={220 * a} rx={16} fill={RED} />
    <rect x={610} y={1180 - 440 * b} width={220} height={440 * b} rx={16} fill={GREEN} />
    <text x={360} y={1250} textAnchor="middle" fontFamily="Anton" fontSize={60} fill={RED}>RISK 1</text>
    <text x={720} y={1250} textAnchor="middle" fontFamily="Anton" fontSize={60} fill={GREEN}>REWARD 2</text>
    <text x={540} y={1380} textAnchor="middle" fontFamily="Anton" fontSize={130} fill={GOLD} opacity={spr(l, 2.2)}>1 : 2</text>
  </svg>);
};

export const Punch: React.FC<{T: number[]; dur: number}> = ({T}) => {
  loadFonts();
  const t = useCurrentFrame() / FPS;
  const [h, pr, a, b, c, cta] = T;
  // camera punch on every beat
  const beats = [0, 1.6, pr, a, b, c, cta];
  const punch = beats.reduce((m, x) => m + (t >= x && t < x + 0.35 ? (1 - (t - x) / 0.35) * 0.06 : 0), 0);
  const shake = t > 1.6 && t < 2.0 ? Math.sin(t * 95) * 14 * (2.0 - t) / 0.4 : 0;
  const bgHue = t < pr ? RED : t < a ? CYAN : t < c ? RED : GREEN;
  return (
    <AbsoluteFill style={{background: '#050507', overflow: 'hidden'}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, ${bgHue}33 0%, transparent 60%)`}} />
      {/* moving grid */}
      <svg width={1080} height={1920} style={{position: 'absolute', opacity: 0.12}}>{Array.from({length: 20}).map((_, i) => <line key={i} x1={0} x2={1080} y1={(i * 110 + t * 60) % 2200 - 100} y2={(i * 110 + t * 60) % 2200 - 100} stroke="#fff" strokeWidth={2} />)}</svg>
      <AbsoluteFill style={{transform: `scale(${1 + punch}) translateX(${shake}px)`}}>
        {/* HOOK */}
        <Word t={t} at={0} out={pr} y={250} size={84}>जीतते हो</Word>
        <Count t={t} at={0.25} out={pr} to={4366} color={GREEN} y={380} label="औसत जीत (प्रति तिमाही)" />
        <Word t={t} at={1.4} out={pr} y={800} size={84}>हारते हो</Word>
        <Count t={t} at={1.6} out={pr} to={10525} color={RED} y={930} label="औसत हार (प्रति तिमाही)" />
        {t > 1.6 && t < pr && <Scribble t={t} at={2.1} cx={540} cy={1060} rx={430} ry={150} color={RED} />}
        {t > 2.4 && t < pr && <div style={{position: 'absolute', left: 540, top: 1460, transform: `translate(-50%,-50%) rotate(-5deg) scale(${spr(t, 2.4, 9, 260)})`, fontFamily: 'Anton', fontSize: 100, color: '#fff', background: RED, padding: '4px 30px', borderRadius: 14, boxShadow: '10px 10px 0 #000', whiteSpace: 'nowrap'}}>ACCOUNT ZERO</div>}
        {/* PROMISE */}
        <Word t={t} at={pr} out={a} y={420} size={70} color={CYAN}>SEBI स्टडी (अगस्त 2026)</Word>
        <Count t={t} at={pr + 0.3} out={a} to={15} prefix="" color={GOLD} y={560} label="% तिमाहियाँ ही प्रॉफिट में" />
        <Word t={t} at={pr + 2.2} out={a} y={1100} size={80}>असली वजह आख़िर में 👀</Word>
        {/* MISTAKE 1 */}
        <Word t={t} at={a} out={b} y={200} size={56} bg={RED}>गलती 1</Word>
        <Word t={t} at={a + 0.2} out={b} y={320} size={78}>लॉस को चलने देना</Word>
        {t >= a && t < b && <SLChart l={t - a} />}
        <Flash t={t} at={a + 1.6} color={RED} />
        {/* MISTAKE 2 */}
        <Word t={t} at={b} out={c} y={200} size={56} bg={RED}>गलती 2</Word>
        <Word t={t} at={b + 0.2} out={c} y={320} size={78}>प्रॉफिट जल्दी काटना</Word>
        <Word t={t} at={b + 1.0} out={c} y={700} size={96} color={GREEN} rot={-3}>छोटा प्रॉफिट 😬</Word>
        <Word t={t} at={b + 2.2} out={c} y={950} size={110} color={RED} rot={3}>बड़ा लॉस 💀</Word>
        {/* REAL REASON */}
        <Word t={t} at={c} out={cta} y={200} size={56} bg={GOLD} fg="#111">असली वजह</Word>
        <Word t={t} at={c + 0.2} out={cta} y={320} size={84}>रिस्क : रिवॉर्ड</Word>
        {t >= c && t < cta && <RR l={t - c} />}
        <Flash t={t} at={c} color={GOLD} />
        {/* CTA */}
        <Word t={t} at={cta} y={480} size={80}>आप भी लॉस चलने देते हो?</Word>
        <Word t={t} at={cta + 0.8} y={760} size={72} bg="#8b5cf6">कमेंट में "हाँ" 👇</Word>
        <Word t={t} at={cta + 1.6} y={920} size={72} bg={GOLD} fg="#111">दोस्त को भेजो 📤</Word>
        <Word t={t} at={cta + 2.4} y={1080} size={72} bg={RED}>फ़ॉलो करो 🔔</Word>
      </AbsoluteFill>
      <Flash t={t} at={0} />
      <Flash t={t} at={1.6} color={RED} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 1600, textAlign: 'center', fontFamily: 'Archivo', fontSize: 30, color: '#fff', letterSpacing: 6, opacity: 0.7}}>CHART BY IFTY</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1650, textAlign: 'center', fontFamily: 'InterSB', fontSize: 22, color: 'rgba(255,255,255,0.55)'}}>Source: SEBI study, Aug 2026 (median per quarter) • Educational only</div>
    </AbsoluteFill>
  );
};
