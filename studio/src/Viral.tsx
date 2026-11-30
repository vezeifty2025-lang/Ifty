import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FPS, p, spr, loadFonts} from './kit';

export type ViralProps = {T: number[]; dur: number};
const BULL = '#089981', BEAR = '#F23645', GOLD = '#FFD600', INK = '#0b1220', PURPLE = '#8b5cf6';
const F = 'HindSili, InterSB';

const Txt: React.FC<{t: number; at: number; out?: number; y: number; size?: number; color?: string; bg?: string; fg?: string; children: React.ReactNode}> = ({t, at, out = 999, y, size = 76, color = '#fff', bg, fg, children}) => {
  if (t < at || t > out) return null;
  const k = spr(t, at, 14, 190) * (1 - p(t, out - 0.25, out));
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', transform: `scale(${0.85 + 0.15 * k}) translateY(${(1 - k) * 30}px)`, opacity: Math.min(1, k * 2)}}>
      <span style={{fontFamily: F, fontSize: size, color: fg ?? color, lineHeight: 1.3, background: bg, padding: bg ? '6px 26px' : undefined, borderRadius: 18, WebkitTextStroke: bg ? undefined : '9px #000', paintOrder: 'stroke fill', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{children}</span>
    </div>
  );
};

const Card: React.FC<{t: number; at: number; out: number; children: React.ReactNode}> = ({t, at, out, children}) => {
  if (t < at || t > out) return null;
  const k = spr(t, at + 0.2, 16, 160) * (1 - p(t, out - 0.3, out));
  return (
    <div style={{position: 'absolute', left: 90, top: 640, width: 900, height: 720, borderRadius: 44, background: '#F7F8FA', boxShadow: '0 30px 80px rgba(0,0,0,0.55)', transform: `scale(${0.88 + 0.12 * k}) rotate(${(1 - k) * -3}deg)`, opacity: Math.min(1, k * 2), overflow: 'hidden'}}>
      <svg width={900} height={720}>{children}</svg>
    </div>
  );
};

// 1: stopwatch 3-2-1
const Watch: React.FC<{l: number}> = ({l}) => {
  const n = Math.max(1, 3 - Math.floor(Math.max(0, l - 0.6) / 0.8));
  const a = Math.min(1, Math.max(0, (l - 0.6) / 2.4));
  return (<>
    <circle cx={450} cy={340} r={220} fill="#fff" stroke={INK} strokeWidth={18} />
    <rect x={420} y={88} width={60} height={40} rx={8} fill={INK} />
    <path d={`M 450 340 L 450 140 A 200 200 0 ${a > 0.5 ? 1 : 0} 1 ${450 + 200 * Math.sin(2 * Math.PI * a)} ${340 - 200 * Math.cos(2 * Math.PI * a)} Z`} fill={BEAR} opacity={0.85} />
    <text x={450} y={410} textAnchor="middle" fontFamily="Anton" fontSize={200} fill={INK}>{n}s</text>
    <text x={450} y={660} textAnchor="middle" fontFamily="Oswald" fontSize={48} fill={BEAR}>HOOK IN 3 SECONDS</text>
  </>);
};
// 2: likes vs sends bars
const Bars: React.FC<{l: number}> = ({l}) => {
  const a = spr(l, 0.8, 18, 120), b = spr(l, 1.6, 18, 120);
  return (<>
    <text x={250} y={120} textAnchor="middle" fontSize={90}>❤️</text>
    <text x={650} y={120} textAnchor="middle" fontSize={90}>📤</text>
    <rect x={170} y={580 - 160 * a} width={160} height={160 * a} rx={16} fill="#cbd5e1" />
    <rect x={570} y={580 - 400 * b} width={160} height={400 * b} rx={16} fill={BULL} />
    <text x={250} y={640} textAnchor="middle" fontFamily="Oswald" fontSize={44} fill={INK}>LIKES</text>
    <text x={650} y={640} textAnchor="middle" fontFamily="Oswald" fontSize={44} fill={BULL}>DM SENDS</text>
    {l > 2.6 && <text x={650} y={160 + 0} textAnchor="middle" fontFamily="Anton" fontSize={70} fill={BULL} opacity={spr(l, 2.6)}>#1 SIGNAL</text>}
  </>);
};
// 3: loop
const Loop: React.FC<{l: number}> = ({l}) => {
  const r = l * 140;
  return (<>
    <g transform={`rotate(${r} 450 300)`}>
      <circle cx={450} cy={300} r={170} fill="none" stroke={PURPLE} strokeWidth={26} strokeDasharray="800 270" strokeLinecap="round" />
      <path d="M 610 250 l 40 -10 l -10 50 z" fill={PURPLE} />
    </g>
    <text x={450} y={330} textAnchor="middle" fontFamily="Anton" fontSize={96} fill={INK}>×3</text>
    <text x={450} y={590} textAnchor="middle" fontFamily="Anton" fontSize={62} fill={BULL} opacity={spr(l, 1.2)}>15s × 3  &gt;  60s × 1</text>
    <text x={450} y={665} textAnchor="middle" fontFamily="Oswald" fontSize={40} fill={INK} opacity={spr(l, 1.8)}>WATCH TIME + REPLAYS</text>
  </>);
};
// 4: phone with captions, muted
const Phone: React.FC<{l: number}> = ({l}) => {
  const w = Math.min(3, Math.floor(l / 0.6));
  return (<>
    <rect x={300} y={60} width={300} height={540} rx={40} fill={INK} />
    <rect x={318} y={90} width={264} height={480} rx={26} fill="#1e293b" />
    {[0, 1, 2].map(i => i < w ? <rect key={i} x={340} y={300 + i * 56} width={220 - i * 40} height={38} rx={10} fill={GOLD} /> : null)}
    <g transform="translate(640 120)" opacity={spr(l, 0.4)}>
      <circle cx={60} cy={60} r={62} fill={BEAR} />
      <path d="M 30 45 h 20 l 25 -22 v 74 l -25 -22 h -20 z" fill="#fff" />
      <path d="M 84 40 l 22 40 M 106 40 l -22 40" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
    </g>
    <text x={450} y={665} textAnchor="middle" fontFamily="Oswald" fontSize={44} fill={INK}>TEXT ON SCREEN = MORE WATCH TIME</text>
  </>);
};
// 5: original vs copy
const Orig: React.FC<{l: number}> = ({l}) => {
  const s = spr(l, 0.5, 10, 220), c = spr(l, 1.4, 14, 160);
  return (<>
    <g transform={`translate(240 300) scale(${s}) rotate(-6)`}>
      <rect x={-170} y={-80} width={340} height={160} rx={20} fill={BULL} />
      <text x={0} y={25} textAnchor="middle" fontFamily="Anton" fontSize={70} fill="#fff">ORIGINAL ✓</text>
    </g>
    <g transform="translate(660 300)" opacity={0.95}>
      <rect x={-150} y={-70} width={300} height={140} rx={20} fill="#cbd5e1" />
      <text x={0} y={22} textAnchor="middle" fontFamily="Anton" fontSize={64} fill="#64748b">COPY</text>
      <path d={`M -150 -70 L ${-150 + 300 * c} ${-70 + 140 * c}`} stroke={BEAR} strokeWidth={18} strokeLinecap="round" />
    </g>
    <text x={450} y={560} textAnchor="middle" fontFamily="Anton" fontSize={64} fill={INK} opacity={spr(l, 2)}>DAILY POST 📅</text>
    <text x={450} y={650} textAnchor="middle" fontFamily="Oswald" fontSize={40} fill={INK} opacity={spr(l, 2.4)}>ORIGINALITY IS REWARDED</text>
  </>);
};

export const Viral: React.FC<ViralProps> = ({T}) => {
  loadFonts();
  const t = useCurrentFrame() / FPS;
  const [h, pr, a, b, c, d, e, cta] = T;
  const pts = [a, b, c, d, e];
  const cur = pts.filter(x => t >= x).length; // 0..5
  const sx = t > 1.9 && t < 2.3 ? Math.sin(t * 90) * 10 * (2.3 - t) / 0.4 : 0;
  const ends = [b, c, d, e, cta];
  const V = [Watch, Bars, Loop, Phone, Orig];
  const tags = ['নিয়ম ১', 'নিয়ম ২ (সবচেয়ে জরুরি)', 'নিয়ম ৩', 'নিয়ম ৪', 'নিয়ম ৫'];
  const lines = ['প্রথম ৩ সেকেন্ডেই হুক', 'লাইকের চেয়ে DM শেয়ার দামি', 'ছোট রিল, বারবার দেখা', 'স্ক্রিনে লেখা দাও', 'অরিজিনাল + রোজ পোস্ট'];
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 38%, #1d2740 0%, #0a0e15 78%)', transform: `translateX(${sx}px)`}}>
      {/* progress bar */}
      {t >= a && t < cta && <div style={{position: 'absolute', left: 90, right: 90, top: 70, height: 16, borderRadius: 8, background: 'rgba(255,255,255,0.15)'}}>
        <div style={{width: `${(cur / 5) * 100}%`, height: '100%', borderRadius: 8, background: GOLD}} />
        <div style={{position: 'absolute', right: 0, top: 26, fontFamily: 'Anton', fontSize: 40, color: GOLD}}>{cur}/5</div>
      </div>}
      {/* hook */}
      <Txt t={t} at={0} out={pr} y={420} size={96}>রিলে ভিউ আসে না? 😩</Txt>
      <Txt t={t} at={1.7} out={pr} y={700} size={84} color="#ff5c5c">১০০ ভিউতেই আটকে আছো?</Txt>
      {t > 2 && t < pr && <div style={{position: 'absolute', left: 540, top: 1080, transform: `translate(-50%,-50%) rotate(-6deg) scale(${spr(t, 2, 10, 220)})`, fontFamily: 'Anton', fontSize: 110, color: '#fff', background: BEAR, padding: '6px 34px', borderRadius: 18, boxShadow: '10px 10px 0 #000', whiteSpace: 'nowrap'}}>0 VIEWS?</div>}
      {/* promise */}
      <Txt t={t} at={pr} out={a} y={560} size={104}>৫টা নিয়ম 👇</Txt>
      <Txt t={t} at={pr + 1.2} out={a} y={760} size={92} color={GOLD}>২ নম্বরটা ৯০% ক্রিয়েটর জানে না 👀</Txt>
      {/* points */}
      {pts.map((s, i) => <React.Fragment key={i}>
        <Txt t={t} at={s} out={ends[i]} y={190} size={54} bg={i === 1 ? BEAR : BULL}>{tags[i]}</Txt>
        <Txt t={t} at={s + 0.3} out={ends[i]} y={320} size={80}>{lines[i]}</Txt>
        <Card t={t} at={s} out={ends[i]}>{React.createElement(V[i], {l: t - s})}</Card>
      </React.Fragment>)}
      {/* CTA */}
      <Txt t={t} at={cta} y={420} size={86}>কোন নিয়মটা জানতে না?</Txt>
      <Txt t={t} at={cta + 0.9} y={720} size={70} bg={PURPLE}>কমেন্টে লেখো 👇</Txt>
      <Txt t={t} at={cta + 1.8} y={880} size={70} bg={GOLD} fg="#111">বন্ধুকে পাঠাও 📤</Txt>
      <Txt t={t} at={cta + 2.7} y={1040} size={70} bg={BEAR}>ফলো করো, রোজ টিপস 🔔</Txt>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1460, textAlign: 'center', fontFamily: 'Archivo', fontSize: 34, color: '#fff', letterSpacing: 6, opacity: 0.8}}>CHART BY IFTY</div>
    </AbsoluteFill>
  );
};
