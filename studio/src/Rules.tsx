import React from 'react';
import {AbsoluteFill, useCurrentFrame, OffthreadVideo, Sequence, staticFile} from 'remotion';
import {C, FPS, p, lerp, spr, ease, Candle, loadFonts} from './kit';

export type Step = {tag: string; text: string; kind: 'risk' | 'pause' | 'no2x' | 'wick' | 'equal' | 'wait'};
export type RulesProps = {hook1: string; hook2: string; stamp: string; hookKind: 'drain' | 'doji'; head1: string; head2: string; steps: Step[]; cta1: string; cta2: string; cta3: string};
export const RULES_DUR = 33;
const T0 = {head: 4.2, s: [7.5, 14.0, 20.5], cta: 27.0};
let T = T0;

const Txt: React.FC<{t: number; at: number; out?: number; children: React.ReactNode; y: number; size?: number; color?: string; bg?: string}> = ({t, at, out = 999, children, y, size = 76, color = '#fff', bg}) => {
  if (t < at || t > out) return null;
  const k = spr(t, at, 14, 190) * (1 - p(t, out - 0.25, out));
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: y, textAlign: 'center', transform: `scale(${0.85 + 0.15 * k}) translateY(${(1 - k) * 30}px)`, opacity: Math.min(1, k * 2)}}>
      <span style={{fontFamily: "HindSili, Deva, InterSB", fontSize: size, color, lineHeight: 1.35, background: bg, padding: bg ? '6px 26px' : undefined, borderRadius: 18, WebkitTextStroke: bg ? undefined : '10px #000', paintOrder: 'stroke fill', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{children}</span>
    </div>
  );
};

const Panel: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => (
  <div style={{position: 'absolute', left: 90, top: 680, width: 900, height: 700, borderRadius: 40, background: '#F7F8FA', boxShadow: '0 30px 70px rgba(0,0,0,0.5)', transform: `scale(${0.9 + 0.1 * k})`, opacity: Math.min(1, k * 2), overflow: 'hidden'}}>
    <svg width={900} height={700}>
      {Array.from({length: 16}).map((_, i) => <line key={i} x1={i * 60} x2={i * 60} y1={0} y2={700} stroke={C.grid} strokeWidth={2} />)}
      {Array.from({length: 12}).map((_, i) => <line key={'h' + i} y1={i * 60} y2={i * 60} x1={0} x2={900} stroke={C.grid} strokeWidth={2} />)}
      {children}
    </svg>
  </div>
);

const Drain: React.FC<{t: number}> = ({t}) => {
  const bal = Math.max(0, Math.round(lerp(100, 0, p(t, 0.6, 2.4))));
  return (
    <>
      {[0, 1, 2, 3, 4].map((i) => { const k = p(t, 0.5 + i * 0.35, 0.7 + i * 0.35, ease); return <Candle key={i} x={150 + i * 150} o={180 + i * 70} c={lerp(180 + i * 70, 250 + i * 80, k)} h={170 + i * 70} l={lerp(185 + i * 70, 265 + i * 80, k)} w={80} op={k > 0 ? 1 : 0} />; })}
      {['1X', '2X', '4X', '8X'].map((s, i) => t > 0.6 + i * 0.35 ? <text key={s} x={150 + i * 150} y={150 + i * 70} textAnchor="middle" fontFamily="Anton" fontSize={40} fill={C.ink}>{s}</text> : null)}
      <text x={450} y={640} textAnchor="middle" fontFamily="JBMono" fontSize={96} fill={bal < 30 ? C.bear : C.ink}>${bal}.00</text>
    </>
  );
};

const Doji: React.FC<{t: number; arrows?: boolean}> = ({t, arrows}) => {
  const k = p(t % 100, 0, 1);
  const osc = Math.sin(t * 6) * 14;
  return (
    <>
      <Candle x={450} o={356} c={344} h={lerp(344, 110, Math.min(1, k * 1.5))} l={lerp(356, 600, Math.min(1, k * 1.5))} w={140} glow />
      {arrows && <>
        <g transform={`translate(240,${340 - osc})`}><rect x={-12} y={-20} width={24} height={110} rx={6} fill={C.bull} /><path d="M -40 -10 L 0 -70 L 40 -10 Z" fill={C.bull} /></g>
        <g transform={`translate(660,${360 - osc})`}><rect x={-12} y={-90} width={24} height={110} rx={6} fill={C.bear} /><path d="M -40 10 L 0 70 L 40 10 Z" fill={C.bear} /></g>
      </>}
    </>
  );
};

const Mini: React.FC<{kind: Step['kind']; t: number; at: number; st?: any}> = ({kind, t, at, st = {}}) => {
  const k = p(t, at + 0.3, at + 1.3, ease);
  const s = spr(t, at + 1.6);
  if (kind === 'risk') return (<>
    <circle cx={450} cy={340} r={200} fill="#e5e7eb" />
    <path d={`M 450 340 L 450 140 A 200 200 0 0 1 ${450 + 200 * Math.sin(2 * Math.PI * 0.05 * k)} ${340 - 200 * Math.cos(2 * Math.PI * 0.05 * k)} Z`} fill={C.bull} />
    <text x={450} y={370} textAnchor="middle" fontFamily="Anton" fontSize={110} fill={C.ink}>{st.big ?? `${Math.round((st.pct ?? 5) * k)}%`}</text>
    <text x={450} y={630} textAnchor="middle" fontFamily="Oswald" fontSize={44} fill={C.bull} opacity={s}>{st.sub ?? 'MAX RISK / TRADE'}</text></>);
  if (kind === 'pause') return (<>
    <circle cx={450} cy={330} r={200} fill="none" stroke={C.ink} strokeWidth={14} />
    <path d={`M 450 330 L 450 140 A 190 190 0 ${k > 0.5 ? 1 : 0} 1 ${450 + 190 * Math.sin(2 * Math.PI * k)} ${330 - 190 * Math.cos(2 * Math.PI * k)} Z`} fill={C.amber} opacity={0.8} />
    <text x={450} y={360} textAnchor="middle" fontFamily="Anton" fontSize={100} fill={C.ink}>{st.big ?? '30 MIN'}</text>
    <text x={450} y={630} textAnchor="middle" fontFamily="Oswald" fontSize={44} fill={C.amber} opacity={s}>{st.sub ?? '2 LOSSES → STOP'}</text></>);
  if (kind === 'no2x') return (<>
    <text x={450} y={420} textAnchor="middle" fontFamily="Anton" fontSize={260} fill={C.ink}>2X</text>
    <path d={`M 230 520 L ${lerp(230, 670, s)} ${lerp(520, 160, s)}`} stroke={C.bear} strokeWidth={30} strokeLinecap="round" />
    <text x={450} y={630} textAnchor="middle" fontFamily="Oswald" fontSize={44} fill={C.bear} opacity={s}>{st.sub ?? 'NO MARTINGALE'}</text></>);
  if (kind === 'wick') return (<><Doji t={t - at} /><ellipse cx={450} cy={220} rx={50} ry={110} fill="none" stroke={C.pink} strokeWidth={8} opacity={s} /><ellipse cx={450} cy={490} rx={50} ry={110} fill="none" stroke={C.pink} strokeWidth={8} opacity={s} /></>);
  if (kind === 'equal') return (<><Doji t={t - at + 2} arrows /><text x={450} y={660} textAnchor="middle" fontFamily="Anton" fontSize={60} fill={C.ink} opacity={s}>50 / 50</text></>);
  return (<>
    <Candle x={330} o={356} c={344} h={150} l={560} w={110} />
    <rect x={500} y={160} width={140} height={400} rx={16} fill="none" stroke={C.ink} strokeWidth={6} strokeDasharray="18 12" opacity={k} />
    <text x={570} y={380} textAnchor="middle" fontFamily="Anton" fontSize={80} fill={C.ink} opacity={k}>?</text>
    <text x={450} y={650} textAnchor="middle" fontFamily="Oswald" fontSize={44} fill={C.purple} opacity={s}>WAIT FOR NEXT CANDLE</text></>);
};

export const Rules: React.FC<RulesProps> = (P) => {
  T = (P as any).T ?? T0;
  loadFonts();
  const t = useCurrentFrame() / FPS;
  const idx = t < T.s[0] ? -1 : t < T.s[1] ? 0 : t < T.s[2] ? 1 : t < T.cta ? 2 : 3;
  const panelK = t < T.head ? spr(t, 0) : t < T.s[0] ? 1 - p(t, T.head, T.head + 0.3) : t < T.cta ? spr(t, T.s[0]) : 1 - p(t, T.cta, T.cta + 0.3);
  const sx = t > 2.5 && t < 2.9 ? Math.sin(t * 90) * 10 * (2.9 - t) / 0.4 : 0;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #1b2535 0%, #0a0e15 80%)', transform: `translateX(${sx}px)`}}>
      {(P as any).faceVideo && <>
        <Sequence durationInFrames={Math.round(T.head * FPS)}><AbsoluteFill style={{scale: String(1.08 + 0.06 * Math.min(1, t / T.head))}}><OffthreadVideo src={staticFile((P as any).faceVideo)} muted startFrom={Math.round(0.3 * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill><AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.6) 100%)'}} /></Sequence>
        <Sequence from={Math.round(T.cta * FPS)}><AbsoluteFill style={{scale: String(1.05 + 0.02 * Math.max(0, t - T.cta))}}><OffthreadVideo src={staticFile((P as any).faceVideo)} muted startFrom={Math.round(5.5 * FPS)} style={{width: '100%', height: '100%', objectFit: 'cover'}} /></AbsoluteFill><AbsoluteFill style={{background: 'rgba(5,8,14,0.55)'}} /></Sequence>
      </>}
      <AbsoluteFill style={{transform: `scale(${1 + 0.03 * Math.sin(t * 0.5)})`}}>
        {panelK > 0.01 && !((P as any).faceVideo && t < T.head) && <Panel k={panelK}>
          {t < T.head && (P.hookKind === 'drain' ? <Drain t={t} /> : <Doji t={t} arrows />)}
          {idx >= 0 && idx < 3 && <Mini kind={P.steps[idx].kind} t={t} at={T.s[idx]} st={P.steps[idx]} />}
        </Panel>}
      </AbsoluteFill>
      <Txt t={t} at={0} out={2.5} y={260} size={80}>{P.hook1}</Txt>
      <Txt t={t} at={2.5} out={T.head} y={240} size={88} color="#ff5c5c">{P.hook2}</Txt>
      {t > 2.6 && t < T.head && <div style={{position: 'absolute', left: 540, top: (P as any).faceVideo ? 1300 : 1030, transform: `translate(-50%,-50%) rotate(-6deg) scale(${spr(t, 2.6, 10, 220)})`, fontFamily: 'Anton', fontSize: 96, color: '#fff', background: C.bear, padding: '4px 30px', borderRadius: 16, boxShadow: '8px 8px 0 #000', whiteSpace: 'nowrap'}}>{P.stamp}</div>}
      <Txt t={t} at={T.head} out={T.s[0]} y={640} size={92}>{P.head1}</Txt>
      <Txt t={t} at={T.head + 0.5} out={T.s[0]} y={800} size={124} color="#FFD600">{P.head2}</Txt>
      {P.steps.map((s, i) => <React.Fragment key={i}>
        <Txt t={t} at={T.s[i]} out={i < 2 ? T.s[i + 1] : T.cta} y={200} size={54} bg={i === 2 ? '#F23645' : '#089981'}>{s.tag}</Txt>
        <Txt t={t} at={T.s[i] + 0.3} out={i < 2 ? T.s[i + 1] : T.cta} y={330} size={68}>{s.text}</Txt>
      </React.Fragment>)}
      <Txt t={t} at={T.cta} y={540} size={84}>{P.cta1}</Txt>
      <Txt t={t} at={T.cta + 1.0} y={900} size={70} bg="#8b5cf6">{P.cta2}</Txt>
      <Txt t={t} at={T.cta + 2.0} y={1080} size={58} bg="#FFD600" color="#111">{P.cta3}</Txt>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1460, textAlign: 'center', fontFamily: 'Archivo', fontSize: 34, color: '#fff', letterSpacing: 6, opacity: 0.8}}>CHART BY IFTY</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1520, textAlign: 'center', fontFamily: 'InterSB', fontSize: 22, color: 'rgba(255,255,255,0.6)'}}>Educational only • Not financial advice</div>
    </AbsoluteFill>
  );
};
