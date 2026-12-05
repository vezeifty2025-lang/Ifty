import React from 'react';
import {Ash, ASH_DEFAULT, ashMeta} from './Ash';
import {Composition, AbsoluteFill, useCurrentFrame, Img, staticFile} from 'remotion';
import {Rules, RULES_DUR} from './Rules';
import {Viral} from './Viral';
import {IG3} from './IG3';
import {Punch} from './Punch';
import {Fomo} from './Fomo';
import {Skip} from './Skip';
import {Demos, DEMO_FRAMES} from './Demos';
import {Tech5, TECH_FRAMES} from './Tech5';
import {TEN, TEN_FRAMES} from './Ten';
import {VARS, VAR_FRAMES} from './Var';
import {TH, TH_FRAMES} from './Thirty';
import {Pro, PRO_FRAMES} from './Pro';
import {Pro2, PRO2_FRAMES} from './Pro2';
import {ReelA, A_FRAMES} from './ReelA';
import {Quiz, Q_FRAMES} from './Quiz';
import {Gem, G_FRAMES} from './Gem';
import {Apk, APK_FRAMES} from './Apk';
import {Live, LIVE_FRAMES} from './Live';
import {Mid, MID_FRAMES} from './Mid';
import {Eng, ENG_DEFAULT, engMeta} from './Eng';
import {FaceEdit} from './FaceEdit';
import {Toon, TOON_DEFAULT, toonMeta} from './Toon';
import {ReelB, B_FRAMES} from './ReelB';
import {ReelC, C_FRAMES} from './ReelC';
import {C, FPS, p, lerp, spr, ease, easeIO, Candle, DrawPath, loadFonts} from './kit';

export const DUR = 38;
const W = 1080;
// beats
const B = {hook: 0, three: 4.2, s1: 7.5, s2: 14.5, s3: 21.5, warn: 28.5, cta: 32.5};

const Txt: React.FC<{t: number; at: number; out?: number; children: React.ReactNode; y: number; size?: number; color?: string; bg?: string}> = ({t, at, out = 999, children, y, size = 76, color = '#fff', bg}) => {
  if (t < at || t > out) return null;
  const k = spr(t, at, 14, 190) * (1 - p(t, out - 0.25, out));
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: y, textAlign: 'center', transform: `scale(${0.85 + 0.15 * k}) translateY(${(1 - k) * 30}px)`, opacity: Math.min(1, k * 2)}}>
      <span style={{fontFamily: "Deva, InterSB", fontSize: size, color, lineHeight: 1.35, background: bg, padding: bg ? '6px 26px' : undefined, borderRadius: 18, WebkitTextStroke: bg ? undefined : '10px #000', paintOrder: 'stroke fill', boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone'}}>{children}</span>
    </div>
  );
};

const Card: React.FC<{children: React.ReactNode; k: number}> = ({children, k}) => (
  <div style={{position: 'absolute', left: 60, top: 640, width: 960, height: 760, borderRadius: 40, overflow: 'hidden', background: '#F7F8FA', boxShadow: '0 30px 70px rgba(0,0,0,0.5)', transform: `scale(${0.9 + 0.1 * k})`, opacity: Math.min(1, k * 2)}}>
    <Img src={staticFile('bg_grid.png')} style={{position: 'absolute', width: 1080, height: 1080, left: -60, top: -160, opacity: 0.9}} />
    <svg width={960} height={760} style={{position: 'absolute'}}>{children}</svg>
    <div style={{position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 80% 75% at 50% 50%, rgba(0,0,0,0) 65%, rgba(60,64,72,0.35) 100%)'}} />
  </div>
);

const SUP = 520; // support line y inside card
const Hook: React.FC<{t: number}> = ({t}) => {
  const brk = p(t, 1.6, 2.2, ease);
  const cs = [[120, 380, 450], [220, 450, 400], [320, 400, 470], [420, 470, 500]];
  return (
    <>
      <DrawPath d={`M 40 ${SUP} H 920`} k={p(t, 0.1, 0.6)} color={C.bull} width={6} len={900} />
      <text x={48} y={SUP - 14} fontFamily="Oswald" fontSize={30} fill={C.bull}>SUPPORT?</text>
      {cs.map(([x, o, c], i) => <Candle key={i} x={x} o={o} c={c} h={Math.min(o, c) - 15} l={Math.max(o, c) + 15} w={56} op={p(t, 0.15 + i * 0.12, 0.3 + i * 0.12)} />)}
      <Candle x={560} o={500} c={lerp(500, 690, brk)} h={490} l={lerp(505, 710, brk)} w={90} glow />
      {t > 1.0 && <g opacity={p(t, 1.0, 1.2)}><rect x={600} y={440} width={150} height={56} rx={12} fill={C.bull} /><text x={675} y={478} textAnchor="middle" fontFamily="Anton" fontSize={34} fill="#fff">BUY ↑</text></g>}
    </>
  );
};

const S1: React.FC<{t: number}> = ({t}) => {
  // price bounces 3 times off support
  const pts = [[40, 200], [170, 500], [280, 300], [400, 505], [510, 280], [630, 500], [760, 220], [900, 120]];
  const d = pts.map((q, i) => `${i ? 'L' : 'M'} ${q[0]} ${q[1]}`).join(' ');
  const k = p(t, B.s1 + 0.4, B.s1 + 3.4, easeIO);
  return (
    <>
      <line x1={30} x2={930} y1={SUP} y2={SUP} stroke={C.bull} strokeWidth={6} strokeDasharray="18 10" />
      <DrawPath d={d} k={k} color={C.ink} width={7} len={2200} />
      {[[170, 1.4], [400, 2.3], [630, 3.1]].map(([x, at], i) => {
        const s = spr(t, B.s1 + at);
        return s > 0 ? <g key={i}><circle cx={x} cy={SUP} r={34 * s} fill="none" stroke={C.pink} strokeWidth={7} /><text x={x} y={SUP + 70} textAnchor="middle" fontFamily="Anton" fontSize={42} fill={C.pink} opacity={s}>{i + 1}</text></g> : null;
      })}
    </>
  );
};

const S2: React.FC<{t: number}> = ({t}) => {
  const k = p(t, B.s2 + 0.5, B.s2 + 2.0, ease);
  const ring = p(t, B.s2 + 2.4, B.s2 + 3.0);
  return (
    <>
      <line x1={30} x2={930} y1={SUP} y2={SUP} stroke={C.bull} strokeWidth={6} strokeDasharray="18 10" />
      {[[200, 300, 360], [320, 360, 420], [440, 420, 470]].map(([x, o, c], i) => <Candle key={i} x={x} o={o} c={c} h={o - 15} l={c + 15} w={60} op={0.6} />)}
      <Candle x={620} o={470} c={420} h={400} l={lerp(480, 650, k)} w={110} glow />
      {k > 0.5 && <g opacity={p(k, 0.5, 1)}>
        <path d={`M 720 640 L 720 560`} stroke={C.bull} strokeWidth={12} />
        <path d="M 695 580 L 720 540 L 745 580 Z" fill={C.bull} />
        <text x={760} y={620} fontFamily="Anton" fontSize={36} fill={C.bull}>BUYERS</text>
      </g>}
      {ring > 0 && <ellipse cx={620} cy={565} rx={60} ry={100} fill="none" stroke={C.pink} strokeWidth={8} strokeDasharray="520" strokeDashoffset={520 * (1 - ring)} />}
    </>
  );
};

const S3: React.FC<{t: number}> = ({t}) => {
  const k = p(t, B.s3 + 0.5, B.s3 + 1.6, ease);
  const x = spr(t, B.s3 + 2.6);
  return (
    <>
      <line x1={30} x2={930} y1={SUP} y2={SUP} stroke={x > 0 ? C.bear : C.bull} strokeWidth={6} strokeDasharray="18 10" />
      {[[200, 420, 470], [320, 470, 500], [440, 500, 480]].map(([cx, o, c], i) => <Candle key={i} x={cx} o={o} c={c} h={Math.min(o, c) - 15} l={Math.max(o, c) + 15} w={60} op={0.6} />)}
      <Candle x={600} o={480} c={lerp(480, 640, k)} h={470} l={lerp(485, 660, k)} w={110} glow />
      {k > 0.9 && <text x={680} y={620} fontFamily="Oswald" fontSize={30} fill={C.bear}>CLOSE BELOW</text>}
      {x > 0 && <g transform={`translate(480,${SUP}) scale(${x})`}><path d="M -60 -60 L 60 60 M 60 -60 L -60 60" stroke={C.bear} strokeWidth={18} strokeLinecap="round" /></g>}
    </>
  );
};

const Warn: React.FC<{t: number}> = ({t}) => {
  const k = spr(t, B.warn + 0.3);
  return (
    <>
      <line x1={30} x2={930} y1={SUP} y2={SUP} stroke={C.amber} strokeWidth={6} strokeDasharray="18 10" />
      <DrawPath d={`M 40 250 L 300 380 L 470 ${SUP} L 640 360 L 900 300`} k={p(t, B.warn, B.warn + 1.2)} color={C.ink} width={7} len={1300} />
      <circle cx={470} cy={SUP} r={30} fill="none" stroke={C.amber} strokeWidth={7} opacity={k} />
      <text x={470} y={SUP + 80} textAnchor="middle" fontFamily="Anton" fontSize={40} fill={C.amber} opacity={k}>ONLY 1 TOUCH</text>
    </>
  );
};

const Main: React.FC = () => {
  loadFonts();
  const t = useCurrentFrame() / FPS;
  const sec = t < B.three ? 'hook' : t < B.s1 ? 'three' : t < B.s2 ? 's1' : t < B.s3 ? 's2' : t < B.warn ? 's3' : t < B.cta ? 'warn' : 'cta';
  const cardK = t < B.three ? spr(t, 0) : t < B.s1 ? 1 - p(t, B.three, B.three + 0.3) : t < B.cta ? spr(t, B.s1) : 1 - p(t, B.cta, B.cta + 0.3);
  const zoom = 1 + 0.03 * Math.sin(t * 0.5);
  const sx = (t > 2.2 && t < 2.6 ? Math.sin(t * 90) * 10 * (2.6 - t) / 0.4 : 0) + (t > B.s3 + 2.6 && t < B.s3 + 3.0 ? Math.sin(t * 90) * 8 : 0);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #1b2535 0%, #0a0e15 80%)', transform: `translateX(${sx}px)`}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`}}>
        {cardK > 0.01 && <Card k={cardK}>
          {sec === 'hook' && <Hook t={t} />}
          {sec === 's1' && <S1 t={t} />}
          {sec === 's2' && <S2 t={t} />}
          {sec === 's3' && <S3 t={t} />}
          {sec === 'warn' && <Warn t={t} />}
        </Card>}
      </AbsoluteFill>
      {/* top text per beat */}
      <Txt t={t} at={0.0} out={2.25} y={260}>सपोर्ट पर <span style={{color: '#7CFFB2'}}>BUY</span> किया...</Txt>
      <Txt t={t} at={2.25} out={B.three} y={240} size={92} color="#ff5c5c">सपोर्ट टूट गया! 😱</Txt>
      <Txt t={t} at={2.6} out={B.three} y={420} size={60} bg="#F23645">क्योंकि वो नकली सपोर्ट था</Txt>
      <Txt t={t} at={B.three} out={B.s1} y={640} size={96}>असली सपोर्ट पहचानने के</Txt>
      <Txt t={t} at={B.three + 0.5} out={B.s1} y={800} size={130} color="#FFD600">3 संकेत 👇</Txt>
      <Txt t={t} at={B.s1} out={B.s2} y={200} size={54} bg="#089981">संकेत 1</Txt>
      <Txt t={t} at={B.s1 + 0.3} out={B.s2} y={330} size={70}>कम से कम 2-3 बार छूकर ऊपर लौटा</Txt>
      <Txt t={t} at={B.s2} out={B.s3} y={200} size={54} bg="#089981">संकेत 2</Txt>
      <Txt t={t} at={B.s2 + 0.3} out={B.s3} y={330} size={70}>नीचे लंबी विक = बायर्स ने ऊपर धकेला</Txt>
      <Txt t={t} at={B.s3} out={B.warn} y={200} size={54} bg="#F23645">संकेत 3</Txt>
      <Txt t={t} at={B.s3 + 0.3} out={B.warn} y={330} size={66}>बॉडी नीचे क्लोज़ हुई तो वो अब सपोर्ट नहीं</Txt>
      <Txt t={t} at={B.warn} out={B.cta} y={250} size={74} color="#FFB020">सिर्फ़ 1 बार छुए लेवल पर</Txt>
      <Txt t={t} at={B.warn + 0.4} out={B.cta} y={420} size={62} bg="#F23645">एंट्री मत लीजिए ❌</Txt>
      <Txt t={t} at={B.cta} y={560} size={84}>आपके चार्ट में नकली सपोर्ट दिखा?</Txt>
      <Txt t={t} at={B.cta + 1.0} y={900} size={70} bg="#8b5cf6">कमेंट में लिखिए 👇</Txt>
      <Txt t={t} at={B.cta + 2.2} y={1080} size={58} bg="#FFD600" color="#111">फ़ॉलो करें, रोज़ 1 ट्रेडिंग टिप</Txt>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1460, textAlign: 'center', fontFamily: 'Archivo', fontSize: 34, color: '#fff', letterSpacing: 6, opacity: 0.8}}>CHART BY IFTY</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1520, textAlign: 'center', fontFamily: 'InterSB', fontSize: 22, color: 'rgba(255,255,255,0.6)'}}>Educational only • Not financial advice</div>
    </AbsoluteFill>
  );
};

export const Root: React.FC = () => (<>
  <Composition id="Main" component={Main} durationInFrames={DUR * 30} fps={30} width={1080} height={1920} />
  <Composition id="Live" component={Live} durationInFrames={LIVE_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Mid" component={Mid} durationInFrames={MID_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Toon" component={Toon as any} durationInFrames={150} fps={30} width={1080} height={1920} defaultProps={TOON_DEFAULT as any} calculateMetadata={toonMeta} />
  <Composition id="Eng" component={Eng} durationInFrames={90} fps={30} width={1080} height={1920} defaultProps={ENG_DEFAULT} calculateMetadata={engMeta} />
  <Composition id="Apk" component={Apk} durationInFrames={APK_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Gem" component={Gem} durationInFrames={G_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Quiz" component={Quiz} durationInFrames={Q_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="ReelA" component={ReelA} durationInFrames={A_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="ReelB" component={ReelB} durationInFrames={B_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="ReelC" component={ReelC} durationInFrames={C_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Pro2" component={Pro2} durationInFrames={PRO2_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Pro" component={Pro} durationInFrames={PRO_FRAMES} fps={30} width={1080} height={1920} />
  {TH.map((C, i) => <Composition key={"t"+i} id={`Th${i + 1}`} component={C} durationInFrames={TH_FRAMES} fps={30} width={1080} height={1920} />)}
  {VARS.map((C, i) => <Composition key={"v"+i} id={`Var${i + 1}`} component={C} durationInFrames={VAR_FRAMES} fps={30} width={1080} height={1920} />)}
  {TEN.map((C, i) => <Composition key={i} id={`Ten${i + 1}`} component={C} durationInFrames={TEN_FRAMES} fps={30} width={1080} height={1920} />)}
  <Composition id="Tech5" component={Tech5} durationInFrames={TECH_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Demos" component={Demos} durationInFrames={DEMO_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Skip" component={Skip as any} durationInFrames={52*30} fps={30} width={1080} height={1920} defaultProps={{dur:52}} calculateMetadata={({props}: any) => ({durationInFrames: Math.round(props.dur * 30)})} />
  <Composition id="Fomo" component={Fomo as any} durationInFrames={40*30} fps={30} width={1080} height={1920} defaultProps={{T:[0.15,4,11,17,23,30],dur:36}} calculateMetadata={({props}: any) => ({durationInFrames: Math.round(props.dur * 30)})} />
  <Composition id="Punch" component={Punch as any} durationInFrames={40*30} fps={30} width={1080} height={1920} defaultProps={{T:[0.15,5,11,17,23,30],dur:36}} calculateMetadata={({props}: any) => ({durationInFrames: Math.round(props.dur * 30)})} />
  <Composition id="IG3" component={IG3 as any} durationInFrames={40*30} fps={30} width={1080} height={1920} defaultProps={{T:[0.15,4,9,15,21,28],dur:34}} calculateMetadata={({props}: any) => ({durationInFrames: Math.round(props.dur * 30)})} />
  <Composition id="Viral" component={Viral as any} durationInFrames={60*30} fps={30} width={1080} height={1920} defaultProps={{T:[0.15,3.75,12.63,24.28,36.33,43.28,48.0,55.75],dur:63.12}} calculateMetadata={({props}: any) => ({durationInFrames: Math.round(props.dur * 30)})} />
  <Composition id="FaceEdit" component={FaceEdit as any} durationInFrames={111} fps={30} width={1080} height={1920} defaultProps={{src:"face/f690.mp4",dur:3.7,cropTop:0.14,glow:{x:0.5,y:0.36,r:380},faceY:0.42,phrases:[]}} calculateMetadata={({props}: any) => ({durationInFrames: Math.round(props.dur * 30)})} />
  <Composition id="Rules" component={Rules as any} durationInFrames={RULES_DUR * 30} fps={30} width={1080} height={1920} defaultProps={{}} calculateMetadata={({props}: any) => ({durationInFrames: Math.round((props.dur ?? RULES_DUR) * 30)})} />
  <Composition id="Ash" component={Ash as any} durationInFrames={90} fps={30} width={1080} height={1920} defaultProps={ASH_DEFAULT} calculateMetadata={ashMeta as any} />
</>);
