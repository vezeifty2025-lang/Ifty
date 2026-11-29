// Toon: data-driven Bangla 2D cartoon story engine (9:16, 1080x1920)
import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, Easing} from 'remotion';
import {loadFonts} from './kit';

const FPS = 30;
type Cast = {skin: string; shirt: string; low?: string; hair?: 'short' | 'bun' | 'bald' | 'long' | 'side'; hairC?: string; beard?: boolean; mus?: boolean; old?: boolean; glasses?: boolean; cap?: boolean; sari?: string; gamchha?: boolean; kid?: boolean; dress?: 'shirt' | 'panjabi' | 'sari' | 'uniform' | 'coat' | 'vest'; lungi?: boolean};
type Ch = {id: string; x: number; y?: number; s?: number; flip?: boolean; expr?: string; pose?: string; walk?: [number, number, number, number]; talk?: [number, number][]; look?: number; e2?: [number, string]};
type Prop = {k: string; x: number; y: number; s?: number; at?: number; text?: string; r?: number; c?: string};
type Scene = {t: number; bg: string; night?: boolean; rain?: boolean; cam?: [number, number, number, number]; shake?: boolean; chars?: Ch[]; props?: Prop[]; chip?: string; card?: {text: string; at?: number; y?: number; c?: string}; flash?: boolean};
type Cap = [number, number, string];
export type ToonSpec = {dur: number; title: string; sub?: string; part?: string; amp: number[]; cast: Record<string, Cast>; scenes: Scene[]; caps: Cap[]};

const ez = Easing.bezier(0.45, 0, 0.25, 1);
const lin = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ez});
const OL = '#1d1a24';

// ---------------- backgrounds ----------------
const Win: React.FC<{x: number; y: number; w: number; h: number; night?: boolean; content?: React.ReactNode}> = ({x, y, w, h, night, content}) => (
  <g>
    <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={8} fill="#7a5233" stroke={OL} strokeWidth={6} />
    <rect x={x} y={y} width={w} height={h} fill={night ? '#16233f' : '#9fd8f5'} />
    {!night && <circle cx={x + w * 0.75} cy={y + h * 0.28} r={34} fill="#ffe27a" />}
    {night && <circle cx={x + w * 0.72} cy={y + h * 0.3} r={26} fill="#f2efd8" />}
    {!night && <path d={`M${x} ${y + h * 0.75} q ${w * 0.25} -60 ${w * 0.5} 0 t ${w * 0.5} 0 V ${y + h} H ${x} Z`} fill="#6cbf6a" />}
    {content}
    <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke="#7a5233" strokeWidth={10} />
    <line x1={x} y1={y + h / 2} x2={x + w} y2={y + h / 2} stroke="#7a5233" strokeWidth={10} />
  </g>);
const Clock: React.FC<{x: number; y: number}> = ({x, y}) => { const f = useCurrentFrame(); return (<g><circle cx={x} cy={y} r={56} fill="#fff8e8" stroke={OL} strokeWidth={7} /><line x1={x} y1={y} x2={x + 30 * Math.sin(f / 90)} y2={y - 30 * Math.cos(f / 90)} stroke={OL} strokeWidth={7} strokeLinecap="round" /><line x1={x} y1={y} x2={x + 40 * Math.sin(f / 8)} y2={y - 40 * Math.cos(f / 8)} stroke="#c0392b" strokeWidth={4} strokeLinecap="round" /></g>); };

const Rickshaw: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-150 -330 Q -40 -470 120 -330 L 120 -300 L -150 -300 Z" fill="#2e7dd1" stroke={OL} strokeWidth={8} />
    <path d="M-140 -330 Q -40 -440 110 -330" fill="none" stroke="#f4c542" strokeWidth={10} />
    <rect x={-130} y={-300} width={230} height={120} rx={14} fill="#d63c3c" stroke={OL} strokeWidth={8} />
    <rect x={-120} y={-200} width={210} height={26} fill="#f4c542" stroke={OL} strokeWidth={5} />
    <line x1={90} y1={-200} x2={300} y2={-150} stroke={OL} strokeWidth={10} />
    <line x1={300} y1={-150} x2={330} y2={-250} stroke={OL} strokeWidth={9} />
    <circle cx={-60} cy={-70} r={80} fill="none" stroke={OL} strokeWidth={10} /><circle cx={-60} cy={-70} r={10} fill={OL} />
    {[0, 1, 2, 3, 4, 5].map(i => <line key={i} x1={-60} y1={-70} x2={-60 + 78 * Math.cos(i)} y2={-70 + 78 * Math.sin(i)} stroke={OL} strokeWidth={3} />)}
    <circle cx={300} cy={-50} r={50} fill="none" stroke={OL} strokeWidth={9} /><circle cx={300} cy={-50} r={8} fill={OL} />
    <line x1={-60} y1={-70} x2={300} y2={-50} stroke={OL} strokeWidth={8} />
  </g>);

const BG: React.FC<{k: string; night?: boolean}> = ({k, night}) => {
  const f = useCurrentFrame();
  const wall = night ? '#5a4f6e' : '#efd9b4';
  if (k === 'village' || k === 'street') {
    const sky = night ? '#141d38' : '#8fd3f4';
    return (<svg width={1080} height={1920} style={{position: 'absolute'}}>
      <rect width={1080} height={1920} fill={sky} />
      {night ? <><circle cx={820} cy={260} r={70} fill="#f2efd8" />{Array.from({length: 40}).map((_, i) => <circle key={i} cx={(i * 263) % 1080} cy={(i * 137) % 800} r={i % 3 + 2} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(f / 20 + i))} />)}</>
        : <><circle cx={830} cy={280} r={90} fill="#ffe27a" /><g transform={`translate(${(f * 0.6) % 1300 - 200} 0)`}><ellipse cx={100} cy={300} rx={120} ry={45} fill="#fff" /><ellipse cx={170} cy={270} rx={80} ry={50} fill="#fff" /></g></>}
      {k === 'village' ? <>
        <path d="M0 1050 Q 300 950 600 1040 T 1080 1000 V 1920 H 0 Z" fill={night ? '#1f3b2c' : '#7cc576'} />
        {[120, 900, 980].map((x, i) => <g key={i}><rect x={x - 16} y={820} width={32} height={260} fill="#6b4425" stroke={OL} strokeWidth={5} /><circle cx={x} cy={800} r={110} fill={night ? '#173a26' : '#3f9a4b'} stroke={OL} strokeWidth={6} /></g>)}
        <g><rect x={300} y={830} width={420} height={260} fill={night ? '#6b5a48' : '#c8a27a'} stroke={OL} strokeWidth={7} /><path d="M270 840 L 510 690 L 750 840 Z" fill={night ? '#5a6470' : '#9aa7b3'} stroke={OL} strokeWidth={7} /><rect x={470} y={950} width={90} height={140} fill="#6b4425" stroke={OL} strokeWidth={6} /><rect x={350} y={900} width={80} height={70} fill={night ? '#f6d26b' : '#2b3a55'} stroke={OL} strokeWidth={6} /></g>
        <path d="M380 1920 Q 520 1400 560 1090 L 640 1090 Q 700 1400 900 1920 Z" fill={night ? '#4a3a2c' : '#c99b67'} />
      </> : <>
        {[0, 1, 2, 3].map(i => <rect key={i} x={i * 280 - 20} y={560 + (i % 2) * 120} width={240} height={700} fill={night ? '#23263d' : '#c9c3d6'} stroke={OL} strokeWidth={5} />)}
        {[0, 1, 2, 3].map(i => [0, 1, 2].map(j => <rect key={i + '' + j} x={i * 280 + 30} y={640 + (i % 2) * 120 + j * 150} width={60} height={80} fill={night ? ((i + j) % 2 ? '#f6d26b' : '#30344f') : '#9fd8f5'} />))}
        <rect y={1180} width={1080} height={740} fill={night ? '#2b2d3a' : '#8d8d94'} />
        <rect x={0} y={1180} width={1080} height={30} fill={night ? '#454757' : '#b5b5bb'} />
        {[0, 1, 2, 3, 4].map(i => <rect key={i} x={i * 260 + 40} y={1520} width={140} height={18} fill="#e9e3c8" opacity={0.7} />)}
        <rect x={880} y={700} width={14} height={500} fill="#555" /><circle cx={887} cy={700} r={26} fill="#ffe9a0" />{night && <circle cx={887} cy={760} r={230} fill="#ffe9a0" opacity={0.12} />}
      </>}
    </svg>);
  }
  if (k === 'school' || k === 'office' || k === 'headroom') {
    return (<svg width={1080} height={1920} style={{position: 'absolute'}}>
      <rect width={1080} height={1920} fill={k === 'school' ? (night ? '#4a5d50' : '#cfe3c8') : (night ? '#5c5448' : '#e8dcc2')} />
      <rect y={1240} width={1080} height={680} fill={night ? '#4b3a2a' : '#a77b52'} />
      {Array.from({length: 9}).map((_, i) => <line key={i} x1={0} y1={1240 + i * 80} x2={1080} y2={1240 + i * 80} stroke="#8a6340" strokeWidth={4} />)}
      {k === 'school' ? <><rect x={150} y={420} width={780} height={420} rx={10} fill="#245a3c" stroke="#7a5233" strokeWidth={22} /><text x={540} y={560} textAnchor="middle" fill="#e8f2e8" fontFamily="HindSili" fontSize={62} opacity={0.85}>বাংলা ব্যাকরণ</text><text x={540} y={680} textAnchor="middle" fill="#e8f2e8" fontFamily="HindSili" fontSize={48} opacity={0.6}>শ্রেণি: সপ্তম</text></>
        : <><Win x={k === 'headroom' ? 560 : 640} y={430} w={k === 'headroom' ? 400 : 300} h={460} night={night} content={k === 'headroom' ? <g transform="translate(0 0)" /> : null} /><rect x={110} y={460} width={300} height={520} fill="#8a5a36" stroke={OL} strokeWidth={7} />{[0, 1, 2].map(i => <g key={i}><line x1={110} y1={600 + i * 130} x2={410} y2={600 + i * 130} stroke={OL} strokeWidth={6} />{[0, 1, 2, 3, 4].map(j => <rect key={j} x={130 + j * 52} y={520 + i * 130} width={36} height={78} fill={['#c0392b', '#2e86c1', '#f1c40f', '#27ae60', '#8e44ad'][(i + j) % 5]} stroke={OL} strokeWidth={3} />)}</g>)}</>}
      <Clock x={k === 'school' ? 980 : 450} y={300} />
    </svg>);
  }
  if (k === 'hospital') {
    return (<svg width={1080} height={1920} style={{position: 'absolute'}}>
      <rect width={1080} height={1920} fill="#cfeaea" /><rect y={1240} width={1080} height={680} fill="#9fbfc0" />
      {Array.from({length: 8}).map((_, i) => <line key={i} x1={i * 150} y1={1240} x2={i * 150 - 200} y2={1920} stroke="#87a9aa" strokeWidth={4} />)}
      <rect x={120} y={360} width={220} height={140} rx={16} fill="#fff" stroke={OL} strokeWidth={6} /><path d="M200 430 h60 M230 400 v60" stroke="#e74c3c" strokeWidth={18} />
      <Win x={680} y={420} w={300} h={400} />
      <g><rect x={820} y={880} width={10} height={420} fill="#888" /><rect x={790} y={880} width={70} height={110} rx={14} fill="#e8f6ff" stroke={OL} strokeWidth={5} /></g>
      <rect x={60} y={1120} width={760} height={60} rx={10} fill="#f4f4f4" stroke={OL} strokeWidth={7} /><rect x={60} y={1180} width={760} height={130} fill="#7fb3d5" stroke={OL} strokeWidth={7} /><rect x={80} y={1310} width={20} height={150} fill="#666" /><rect x={780} y={1310} width={20} height={150} fill="#666" />
      <rect x={70} y={1060} width={190} height={70} rx={30} fill="#fff" stroke={OL} strokeWidth={6} />
    </svg>);
  }
  // home (living room)
  return (<svg width={1080} height={1920} style={{position: 'absolute'}}>
    <rect width={1080} height={1920} fill={wall} />
    {Array.from({length: 12}).map((_, i) => <line key={i} x1={i * 100} y1={0} x2={i * 100} y2={1240} stroke={night ? '#544a66' : '#e6cfa6'} strokeWidth={4} />)}
    <rect y={1240} width={1080} height={680} fill={night ? '#3d2f25' : '#9c6b43'} />
    {Array.from({length: 9}).map((_, i) => <line key={i} x1={0} y1={1240 + i * 80} x2={1080} y2={1240 + i * 80} stroke={night ? '#33271f' : '#875a37'} strokeWidth={4} />)}
    <Win x={620} y={420} w={340} h={420} night={night} />
    <Clock x={260} y={330} />
    <rect x={90} y={620} width={300} height={200} rx={8} fill="#fff8e8" stroke={OL} strokeWidth={6} /><text x={240} y={705} textAnchor="middle" fontFamily="HindSili" fontSize={38} fill="#c0392b">ক্যালেন্ডার</text><text x={240} y={780} textAnchor="middle" fontFamily="HindSili" fontSize={58} fill={OL}>২৮</text>
    {night && <><line x1={540} y1={0} x2={540} y2={260} stroke="#222" strokeWidth={4} /><path d="M490 260 h100 l-20 50 h-60 Z" fill="#f6d26b" stroke={OL} strokeWidth={5} /><ellipse cx={540} cy={700} rx={420} ry={600} fill="#ffd77a" opacity={0.10} /></>}
  </svg>);
};

// ---------------- character ----------------
const Person: React.FC<{c: Cast; ch: Ch; amp: number[]; sceneT: number}> = ({c, ch, amp}) => {
  const f = useCurrentFrame(); const t = f / FPS;
  let x = ch.x; let walking = false;
  if (ch.walk) { const [x0, x1, t0, t1] = ch.walk; x = lin(t, t0, t1, x0, x1); walking = t > t0 && t < t1; }
  let expr = ch.expr ?? 'neutral'; if (ch.e2 && t >= ch.e2[0]) expr = ch.e2[1];
  const talking = (ch.talk ?? []).some(([a, b]) => t >= a && t <= b);
  const a = talking ? Math.min(1, (amp[f] ?? 0) * 2.2) : 0;
  const s = (ch.s ?? 1) * 1.12 * (c.kid ? 0.74 : 1);
  const breath = 1 + 0.012 * Math.sin(f / 14 + ch.x);
  const bob = walking ? -Math.abs(Math.sin(t * 9)) * 16 : 0;
  const blink = ((f + Math.round(ch.x)) % 110) < 4;
  const leg = walking ? Math.sin(t * 9) * 24 : 0;
  const crying = expr === 'cry';
  const sad = expr === 'sad' || crying;
  const pose = ch.pose ?? 'down';
  const sw = walking ? Math.sin(t * 9) * 20 : Math.sin(f / 22 + ch.x) * 3;
  // arm angles (deg) rotate from shoulder, 0 = straight down
  let la = 8 + sw, ra = -8 - sw, lf = 0, rf = 0;
  if (pose === 'hold') { la = -40; lf = -70; ra = 40; rf = 70; }
  if (pose === 'point') { ra = -100; rf = 0; }
  if (pose === 'wipe') { la = -150 + Math.sin(f / 6) * 6; lf = -40; }
  if (pose === 'raise') { la = 150 + Math.sin(f / 5) * 10; ra = -150 - Math.sin(f / 5) * 10; }
  if (pose === 'give') { ra = -80; rf = -10; }
  if (pose === 'hands') { la = -35; lf = -60; ra = 35; rf = 60; }
  if (pose === 'face') { la = -150; lf = -30; ra = 150; rf = 30; }
  const look = ch.look ?? 0;
  const skin = c.skin; const dress = c.dress ?? 'shirt';
  const torsoBottom = dress === 'panjabi' ? -170 : dress === 'sari' ? -10 : -250;
  const Arm: React.FC<{side: number; ang: number; fore: number}> = ({side, ang, fore}) => (
    <g transform={`translate(${side * 60} -470) rotate(${ang})`}>
      <rect x={-17} y={-5} width={34} height={130} rx={17} fill={dress === 'vest' ? skin : (dress === 'sari' ? (c.sari ?? '#c2185b') : c.shirt)} stroke={OL} strokeWidth={6} />
      <g transform={`translate(0 118) rotate(${fore})`}><rect x={-15} y={-6} width={30} height={110} rx={15} fill={skin} stroke={OL} strokeWidth={6} /><circle cx={0} cy={108} r={20} fill={skin} stroke={OL} strokeWidth={6} /></g>
    </g>);
  const mouthOpen = a > 0.08 ? 6 + a * 26 : 0;
  return (
    <g transform={`translate(${x} ${(ch.y ?? 1540) + bob}) scale(${(ch.flip ? -1 : 1) * s} ${s})`}>
      <ellipse cx={0} cy={6} rx={110} ry={20} fill="#000" opacity={0.18} />
      <g transform={`scale(1 ${breath})`}>
        {/* legs */}
        {dress !== 'sari' && <>
          {c.lungi ? <path d="M-70 -260 L 70 -260 L 85 -20 L -85 -20 Z" fill={c.low ?? '#3b6ea8'} stroke={OL} strokeWidth={7} /> : <>
            <g transform={`rotate(${leg} -30 -260)`}><rect x={-62} y={-262} width={52} height={250} rx={18} fill={c.low ?? '#3a3f58'} stroke={OL} strokeWidth={7} /></g>
            <g transform={`rotate(${-leg} 30 -260)`}><rect x={10} y={-262} width={52} height={250} rx={18} fill={c.low ?? '#3a3f58'} stroke={OL} strokeWidth={7} /></g></>}
          {c.lungi && <>{[0, 1, 2, 3].map(i => <line key={i} x1={-75 + i * 45} y1={-255} x2={-80 + i * 50} y2={-25} stroke="#ffffff55" strokeWidth={8} />)}</>}
          <ellipse cx={-40 + leg * 0.6} cy={-8} rx={40} ry={18} fill="#3a2a20" stroke={OL} strokeWidth={5} />
          <ellipse cx={40 - leg * 0.6} cy={-8} rx={40} ry={18} fill="#3a2a20" stroke={OL} strokeWidth={5} />
        </>}
        {/* torso */}
        {dress === 'sari' ? <>
          <path d="M-75 -490 Q 0 -515 75 -490 L 120 -10 L -120 -10 Z" fill={c.sari ?? '#c2185b'} stroke={OL} strokeWidth={7} />
          <path d="M-120 -40 L 120 -40" stroke="#f4c542" strokeWidth={14} />
          <path d="M60 -495 Q -10 -400 -100 -250" stroke="#f4c542" strokeWidth={16} fill="none" opacity={0.9} />
        </> : <path d={`M-72 -495 Q 0 -515 72 -495 L 82 ${torsoBottom} L -82 ${torsoBottom} Z`} fill={dress === 'vest' ? '#e9e6dc' : c.shirt} stroke={OL} strokeWidth={7} />}
        {dress === 'shirt' && <><path d="M-30 -500 L 0 -460 L 30 -500" fill="#fff" stroke={OL} strokeWidth={5} />{[0, 1, 2, 3].map(i => <circle key={i} cx={0} cy={-440 + i * 45} r={6} fill="#fff" stroke={OL} strokeWidth={3} />)}</>}
        {dress === 'uniform' && <><path d="M-30 -500 L 0 -460 L 30 -500" fill="#fff" stroke={OL} strokeWidth={5} /><rect x={22} y={-450} width={36} height={36} fill="#1f4e8c" stroke={OL} strokeWidth={3} /></>}
        {dress === 'panjabi' && <line x1={0} y1={-500} x2={0} y2={-380} stroke={OL} strokeWidth={5} />}
        {dress === 'coat' && <><path d="M-72 -495 L -10 -330 L -82 -250 Z" fill="#fff" stroke={OL} strokeWidth={5} /><path d="M72 -495 L 10 -330 L 82 -250 Z" fill="#fff" stroke={OL} strokeWidth={5} /><path d="M-20 -480 q 20 60 40 0" stroke="#555" strokeWidth={6} fill="none" /><circle cx={20} cy={-420} r={14} fill="#999" /></>}
        {c.gamchha && <path d="M-75 -495 Q 0 -440 75 -495 L 60 -470 Q 0 -420 -60 -470 Z" fill="#d84545" stroke={OL} strokeWidth={5} />}
        <Arm side={-1} ang={la} fore={lf} /><Arm side={1} ang={ra} fore={rf} />
        {/* neck + head */}
        <rect x={-20} y={-540} width={40} height={50} fill={skin} stroke={OL} strokeWidth={6} />
        <g transform={`translate(${look * 6} ${-640 + (sad ? 8 : 0)}) rotate(${(sad ? 6 : 0) + Math.sin(f / 40) * 2 + (talking ? Math.sin(f / 5) * 2 : 0)})`}>
          {(c.hair === 'long' || c.hair === 'bun') && <path d="M-88 -10 Q -95 120 -70 150 L 70 150 Q 95 120 88 -10 Z" fill={c.hairC ?? '#1b1413'} />}
          <ellipse cx={-86} cy={10} rx={16} ry={24} fill={skin} stroke={OL} strokeWidth={6} /><ellipse cx={86} cy={10} rx={16} ry={24} fill={skin} stroke={OL} strokeWidth={6} />
          <ellipse cx={0} cy={0} rx={86} ry={100} fill={skin} stroke={OL} strokeWidth={7} />
          {c.hair !== 'bald' && <path d={c.hair === 'side' ? 'M-88 -10 Q -90 -110 0 -104 Q 90 -110 88 -10 Q 60 -70 -20 -60 Q -60 -60 -88 -10 Z' : 'M-88 -5 Q -92 -112 0 -106 Q 92 -112 88 -5 Q 70 -60 0 -62 Q -70 -60 -88 -5 Z'} fill={c.hairC ?? '#1b1413'} stroke={OL} strokeWidth={5} />}
          {c.hair === 'bald' && <path d="M-88 10 Q -92 -40 -70 -50 M88 10 Q 92 -40 70 -50" stroke={c.hairC ?? '#bbb'} strokeWidth={16} fill="none" />}
          {c.hair === 'bun' && <circle cx={0} cy={-112} r={34} fill={c.hairC ?? '#1b1413'} stroke={OL} strokeWidth={5} />}
          {c.cap && <path d="M-80 -50 Q 0 -150 80 -50 Z" fill="#fafafa" stroke={OL} strokeWidth={6} />}
          {c.old && <><path d="M-50 -40 q 20 -8 40 0 M10 -40 q 20 -8 40 0" stroke="#a0704a" strokeWidth={3} fill="none" /></>}
          {/* brows */}
          <g stroke={c.old ? '#ddd' : '#1b1413'} strokeWidth={9} strokeLinecap="round">
            <line x1={-52} y1={-28 + (sad ? 0 : 0)} x2={-18} y2={sad ? -40 : expr === 'angry' ? -18 : expr === 'surprised' ? -44 : -32} />
            <line x1={52} y1={-28} x2={18} y2={sad ? -40 : expr === 'angry' ? -18 : expr === 'surprised' ? -44 : -32} />
          </g>
          {/* eyes */}
          {blink || expr === 'closed' ? <g stroke={OL} strokeWidth={6} fill="none"><path d="M-50 4 q 15 10 30 0" /><path d="M20 4 q 15 10 30 0" /></g>
            : expr === 'happy' ? <g stroke={OL} strokeWidth={7} fill="none" strokeLinecap="round"><path d="M-52 8 q 17 -20 34 0" /><path d="M18 8 q 17 -20 34 0" /></g>
            : <g>{[-35, 35].map(ex => <g key={ex}><ellipse cx={ex} cy={2} rx={expr === 'surprised' ? 22 : 19} ry={expr === 'surprised' ? 27 : 23} fill="#fff" stroke={OL} strokeWidth={5} /><circle cx={ex + look * 6} cy={sad ? 8 : 4} r={11} fill="#2a1a12" /><circle cx={ex + look * 6 + 4} cy={sad ? 4 : 0} r={4} fill="#fff" />{crying && <ellipse cx={ex} cy={20} rx={20} ry={9} fill="#8fd3ff" opacity={0.7} />}</g>)}</g>}
          {c.glasses && <g fill="none" stroke={OL} strokeWidth={6}><circle cx={-35} cy={2} r={30} /><circle cx={35} cy={2} r={30} /><line x1={-5} y1={0} x2={5} y2={0} /></g>}
          {(expr === 'sad' || crying || expr === 'happy') && <><ellipse cx={-55} cy={42} rx={18} ry={9} fill="#ff7a7a" opacity={0.35} /><ellipse cx={55} cy={42} rx={18} ry={9} fill="#ff7a7a" opacity={0.35} /></>}
          {crying && [-38, 38].map((ex, i) => { const p = ((f + i * 17) % 40) / 40; return <g key={ex}><path d={`M${ex} 26 q ${ex > 0 ? 8 : -8} 40 ${ex > 0 ? 4 : -4} 80`} stroke="#8fd3ff" strokeWidth={6} fill="none" opacity={0.6} /><ellipse cx={ex + (ex > 0 ? 6 : -6)} cy={30 + p * 70} rx={7} ry={10} fill="#8fd3ff" opacity={1 - p * 0.5} /></g>; })}
          {/* nose */}
          <path d="M0 10 q 10 22 -6 28" stroke={OL} strokeWidth={5} fill="none" />
          {c.mus && <path d="M-34 52 q 34 -18 68 0 q -34 8 -68 0 Z" fill={c.old ? '#ddd' : '#1b1413'} />}
          {/* mouth */}
          {mouthOpen > 0 ? <ellipse cx={0} cy={66} rx={20 + a * 6} ry={mouthOpen / 2 + 4} fill="#6b1d1d" stroke={OL} strokeWidth={5} />
            : expr === 'happy' ? <path d="M-30 58 q 30 34 60 0 Z" fill="#6b1d1d" stroke={OL} strokeWidth={5} />
            : expr === 'smile' ? <path d="M-26 60 q 26 22 52 0" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
            : expr === 'surprised' ? <ellipse cx={0} cy={68} rx={14} ry={18} fill="#6b1d1d" stroke={OL} strokeWidth={5} />
            : crying ? <path d={`M-28 76 q 28 ${-22 + Math.sin(f / 3) * 4} 56 0`} stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
            : sad ? <path d="M-24 74 q 24 -18 48 0" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
            : expr === 'angry' ? <path d="M-24 70 h 48" stroke={OL} strokeWidth={7} strokeLinecap="round" />
            : <path d="M-20 64 q 20 10 40 0" stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />}
          {c.beard && <path d="M-80 20 Q -70 130 0 140 Q 70 130 80 20 Q 60 90 0 96 Q -60 90 -80 20 Z" fill={c.old ? '#e4e4e4' : '#1b1413'} stroke={OL} strokeWidth={4} />}
        </g>
      </g>
    </g>);
};

// ---------------- props ----------------
const PropEl: React.FC<{p: Prop}> = ({p}) => {
  const f = useCurrentFrame(); const t = f / FPS;
  if (p.at !== undefined && t < p.at) return null;
  const pop = p.at !== undefined ? Math.min(1, interpolate(t - p.at, [0, 0.35], [0.3, 1], {extrapolateRight: 'clamp', easing: Easing.out(Easing.back(2))})) : 1;
  const s = (p.s ?? 1) * pop;
  let el: React.ReactNode = null;
  const T = (txt: string, y: number, size: number, col = OL) => <text x={0} y={y} textAnchor="middle" fontFamily="HindSili" fontSize={size} fill={col}>{txt}</text>;
  switch (p.k) {
    case 'sweets': el = <g><ellipse cx={0} cy={0} rx={110} ry={90} fill="#b5651d" stroke={OL} strokeWidth={7} /><ellipse cx={0} cy={-80} rx={80} ry={20} fill="#8a4a14" stroke={OL} strokeWidth={6} />{[-40, 0, 40].map(x => <circle key={x} cx={x} cy={-88} r={22} fill="#fff1d6" stroke={OL} strokeWidth={4} />)}<path d="M-60 -10 q 60 30 120 0" stroke="#f4c542" strokeWidth={8} fill="none" /></g>; break;
    case 'paper': el = <g transform={`rotate(${p.r ?? -4})`}><rect x={-150} y={-190} width={300} height={380} rx={8} fill={p.c ?? '#f3e2a9'} stroke={OL} strokeWidth={6} />{T(p.text ?? 'মার্কশিট', -120, 40)}{[0, 1, 2, 3, 4].map(i => <line key={i} x1={-110} y1={-60 + i * 50} x2={110} y2={-60 + i * 50} stroke="#b09a5a" strokeWidth={5} />)}{(p as any).stamp !== '' && <g transform="rotate(-14)"><rect x={-90} y={60} width={180} height={80} rx={10} fill="none" stroke="#d62828" strokeWidth={8} />{T((p as any).stamp ?? 'ফেল', 120, 56, '#d62828')}</g>}</g>; break;
    case 'result': el = <g><rect x={-170} y={-120} width={340} height={240} rx={20} fill="#fff" stroke={OL} strokeWidth={7} />{T(p.text ?? 'জিপিএ ৫', 30, 80, p.c ?? '#1e8e3e')}{T('ফলাফল', -60, 40)}</g>; break;
    case 'trunk': el = <g><rect x={-160} y={-110} width={320} height={190} rx={12} fill="#3d6b8a" stroke={OL} strokeWidth={7} /><rect x={-160} y={-110} width={320} height={50} fill="#2c5069" stroke={OL} strokeWidth={6} /><rect x={-18} y={-80} width={36} height={44} fill="#f4c542" stroke={OL} strokeWidth={4} /></g>; break;
    case 'tiffin': el = <g>{[0, 1, 2].map(i => <rect key={i} x={-70} y={-60 - i * 50} width={140} height={48} rx={10} fill="#c9d1d9" stroke={OL} strokeWidth={6} />)}<path d="M-50 -170 q 50 -60 100 0" stroke={OL} strokeWidth={8} fill="none" /></g>; break;
    case 'rice': el = <g><ellipse cx={0} cy={0} rx={120} ry={46} fill="#e8eef2" stroke={OL} strokeWidth={6} /><ellipse cx={0} cy={-10} rx={90} ry={30} fill="#fffef6" />{[-40, -10, 25, 50].map(x => <circle key={x} cx={x} cy={-18} r={5} fill="#eee6c8" />)}<path d="M-30 -60 q 10 -30 0 -50 M10 -60 q 10 -30 0 -50" stroke="#ccc" strokeWidth={5} fill="none" opacity={0.5 + 0.4 * Math.sin(f / 8)} /></g>; break;
    case 'envelope': el = <g transform={`rotate(${p.r ?? 6})`}><rect x={-140} y={-90} width={280} height={180} rx={8} fill="#e7d1a1" stroke={OL} strokeWidth={6} /><path d="M-140 -90 L 0 10 L 140 -90" fill="none" stroke={OL} strokeWidth={6} />{[-60, 0, 60].map(x => <circle key={x} cx={x} cy={60} r={20} fill="#d4a017" stroke={OL} strokeWidth={4} />)}{T(p.text ?? 'বেতন', -30, 36, '#7a4b12')}</g>; break;
    case 'file': el = <g><rect x={-130} y={-170} width={260} height={340} rx={10} fill="#f6f2e4" stroke={OL} strokeWidth={6} /><rect x={-130} y={-170} width={260} height={60} fill="#3b82c4" />{T(p.text ?? 'রোগী: হামিদ', -10, 38)}{T('বয়স: ৭২', 50, 34)}</g>; break;
    case 'desk': el = <g><rect x={-300} y={-30} width={600} height={50} fill="#8a5a36" stroke={OL} strokeWidth={7} /><rect x={-280} y={20} width={30} height={220} fill="#6b4425" stroke={OL} strokeWidth={5} /><rect x={250} y={20} width={30} height={220} fill="#6b4425" stroke={OL} strokeWidth={5} /></g>; break;
    case 'bench': el = <g><rect x={-240} y={-20} width={480} height={40} fill="#8a5a36" stroke={OL} strokeWidth={6} /><rect x={-220} y={20} width={24} height={150} fill="#6b4425" /><rect x={196} y={20} width={24} height={150} fill="#6b4425" /></g>; break;
    case 'rickshaw': el = <Rickshaw x={0} y={0} />; break;
    case 'bell': el = <g transform={`rotate(${Math.sin(f / 2) * 18})`}><path d="M-60 40 Q -60 -70 0 -70 Q 60 -70 60 40 Z" fill="#f4c542" stroke={OL} strokeWidth={7} /><circle cx={0} cy={50} r={14} fill={OL} /></g>; break;
    case 'heart': el = <path d="M0 40 C -90 -20 -50 -90 0 -50 C 50 -90 90 -20 0 40 Z" fill="#e63946" stroke={OL} strokeWidth={6} />; break;
    case 'bangle': el = <g>{[-45, 45].map(x => <g key={x}><circle cx={x} cy={0} r={70} fill="none" stroke={OL} strokeWidth={30} /><circle cx={x} cy={0} r={70} fill="none" stroke="#f4c542" strokeWidth={20} /><circle cx={x} cy={0} r={70} fill="none" stroke="#fff3b0" strokeWidth={4} strokeDasharray="10 30" /></g>)}</g>; break;
    case 'tin': el = <g><rect x={-130} y={-120} width={260} height={210} rx={30} fill="#b8c2cc" stroke={OL} strokeWidth={7} /><rect x={-140} y={-140} width={280} height={50} rx={18} fill="#d63c3c" stroke={OL} strokeWidth={7} /><rect x={-100} y={-50} width={200} height={90} rx={8} fill="#fff8e8" stroke={OL} strokeWidth={5} />{T(p.text ?? 'টাকা', 12, 34)}</g>; break;
    case 'karela': el = <g><ellipse cx={0} cy={20} rx={150} ry={50} fill="#e8eef2" stroke={OL} strokeWidth={6} />{[-60, 10, 70].map((x, i) => <g key={x} transform={`rotate(${-20 + i * 18} ${x} 0)`}><ellipse cx={x} cy={0} rx={22} ry={70} fill="#4f9a3a" stroke={OL} strokeWidth={5} />{[-40, -15, 10, 35].map(y => <circle key={y} cx={x} cy={y} r={6} fill="#6fc24f" />)}</g>)}</g>; break;
    case 'diary': el = <g transform={`rotate(${p.r ?? -5})`}><rect x={-170} y={-200} width={340} height={400} rx={12} fill="#7a3e2b" stroke={OL} strokeWidth={7} /><rect x={-150} y={-180} width={300} height={360} rx={6} fill="#fff8e8" stroke={OL} strokeWidth={4} /><text x={0} y={-20} textAnchor="middle" fontFamily="HindSili" fontSize={36} fill="#1d3a8a">{(p.text ?? 'ডায়েরি').split('\n').map((l, i) => <tspan key={i} x={0} dy={i ? 48 : 0}>{l}</tspan>)}</text></g>; break;
    case 'phone': el = <g><rect x={-110} y={-200} width={220} height={400} rx={30} fill="#222" stroke={OL} strokeWidth={7} /><rect x={-95} y={-170} width={190} height={340} rx={14} fill={p.c ?? '#3b82c4'} />{T(p.text ?? '', 10, 36, '#fff')}</g>; break;
    case 'text': el =T(p.text ?? '', 0, 70, p.c ?? '#fff'); break;
  }
  return <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>{el}</g>;
};

// ---------------- rain / overlays ----------------
const Rain: React.FC = () => { const f = useCurrentFrame(); return (<svg width={1080} height={1920} style={{position: 'absolute'}}>{Array.from({length: 120}).map((_, i) => { const x = (i * 97) % 1100; const y = ((i * 211) + f * 38) % 2000 - 80; return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 60} stroke="#cfe3ff" strokeWidth={3} opacity={0.45} />; })}</svg>); };

const SceneView: React.FC<{sc: Scene; spec: ToonSpec; end: number}> = ({sc, spec}) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const [z0, z1, cx, cy] = sc.cam ?? [1, 1.06, 540, 1100];
  const next = spec.scenes[spec.scenes.indexOf(sc) + 1]; const e = next ? next.t : spec.dur;
  const z = lin(t, sc.t, e, z0, z1);
  const sh = sc.shake ? Math.sin(f * 1.7) * 5 : 0;
  return (<AbsoluteFill style={{transform: `translate(${sh}px, ${sh * 0.6}px) scale(${z})`, transformOrigin: `${cx}px ${cy}px`}}>
    <BG k={sc.bg} night={sc.night} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      {(sc.props ?? []).filter(p => ['desk', 'bench', 'rickshaw', 'trunk'].includes(p.k)).map((p, i) => <PropEl key={'b' + i} p={p} />)}
      {(sc.chars ?? []).map((ch, i) => <Person key={i} c={spec.cast[ch.id]} ch={ch} amp={spec.amp} sceneT={sc.t} />)}
      {(sc.props ?? []).filter(p => !['desk', 'bench', 'rickshaw', 'trunk'].includes(p.k)).map((p, i) => <PropEl key={'p' + i} p={p} />)}
    </svg>
    {sc.rain && <Rain />}
    {sc.night && <AbsoluteFill style={{background: 'rgba(10,20,60,0.18)'}} />}
  </AbsoluteFill>);
};

export const Toon: React.FC<ToonSpec> = (spec) => {
  loadFonts();
  const f = useCurrentFrame(); const t = f / FPS;
  const idx = spec.scenes.reduce((a, s, i) => (t >= s.t ? i : a), 0);
  const sc = spec.scenes[idx]; const prev = spec.scenes[idx - 1];
  const fadeIn = prev ? lin(t, sc.t, sc.t + 0.3, 0, 1) : 1;
  const cap = spec.caps.find(([a, b]) => t >= a && t < b);
  const capIn = cap ? lin(t, cap[0], cap[0] + 0.18, 0, 1) : 0;
  const chip = sc.chip; const chipA = chip ? lin(t, sc.t + 0.1, sc.t + 0.5, 0, 1) : 0;
  const card = sc.card; const cardA = card ? lin(t, card.at ?? sc.t + 0.2, (card.at ?? sc.t + 0.2) + 0.35, 0, 1) : 0;
  const titleA = lin(t, 0, 0.25, 0, 1) * lin(t, 3.2, 3.6, 1, 0);
  const renderCap = (s: string) => s.split(/(\*[^*]+\*)/).map((w, i) => w.startsWith('*') ? <span key={i} style={{color: '#FFD43B'}}>{w.slice(1, -1)}</span> : <span key={i}>{w}</span>);
  return (<AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
    {prev && fadeIn < 1 && <SceneView sc={prev} spec={spec} end={sc.t} />}
    <AbsoluteFill style={{opacity: fadeIn}}><SceneView sc={sc} spec={spec} end={0} /></AbsoluteFill>
    {sc.flash && <AbsoluteFill style={{background: '#fff', opacity: lin(t, sc.t, sc.t + 0.4, 0.8, 0)}} />}
    <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(0,0,0,0) 70%, rgba(0,0,0,0.55) 86%, rgba(0,0,0,0.75) 100%)'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 60%, rgba(0,0,0,0.35) 100%)'}} />
    {/* hook title */}
    {titleA > 0 && <div style={{position: 'absolute', top: 150, left: 50, right: 50, textAlign: 'center', fontFamily: 'HindSili', fontSize: 74, lineHeight: 1.25, whiteSpace: 'pre-line', color: '#fff', opacity: titleA, transform: `scale(${0.9 + 0.1 * titleA})`, textShadow: '0 0 4px #000, 0 6px 0 #000, 0 0 24px rgba(0,0,0,0.8)', WebkitTextStroke: '3px #000', paintOrder: 'stroke fill'}}>{renderCap(spec.title)}</div>}
    {spec.part && <div style={{position: 'absolute', top: 70, right: 50, background: '#e63946', color: '#fff', fontFamily: 'HindSili', fontSize: 40, padding: '6px 24px', borderRadius: 30, border: '4px solid #000'}}>{spec.part}</div>}
    {chip && <div style={{position: 'absolute', top: 330, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: chipA, transform: `translateY(${(1 - chipA) * -30}px)`}}><div style={{background: '#fff8e8', border: '6px solid #1d1a24', borderRadius: 40, padding: '10px 40px', fontFamily: 'HindSili', fontSize: 50, color: '#1d1a24', boxShadow: '0 8px 0 #1d1a24'}}>{chip}</div></div>}
    {card && cardA > 0 && <div style={{position: 'absolute', top: card.y ?? 430, left: 90, right: 90, textAlign: 'center', background: card.c ?? '#fff8e8', border: '7px solid #1d1a24', borderRadius: 30, padding: '26px 30px', fontFamily: 'HindSili', fontSize: 58, lineHeight: 1.3, whiteSpace: 'pre-line', color: '#1d1a24', boxShadow: '0 12px 0 #1d1a24', opacity: cardA, transform: `scale(${0.8 + 0.2 * cardA}) rotate(${-1.5}deg)`}}>{renderCap(card.text)}</div>}
    {cap && <div style={{position: 'absolute', bottom: 360, left: 60, right: 60, textAlign: 'center', fontFamily: 'HindSili', fontSize: 64, lineHeight: 1.3, whiteSpace: 'pre-line', color: '#fff', opacity: capIn, transform: `translateY(${(1 - capIn) * 12}px)`, WebkitTextStroke: '10px #000', paintOrder: 'stroke fill', textShadow: '0 6px 10px rgba(0,0,0,0.6)'}}>{renderCap(cap[2])}</div>}
    <div style={{position: 'absolute', top: 80, left: 50, fontFamily: 'Inter', fontSize: 26, color: 'rgba(255,255,255,0.55)', letterSpacing: 2}}>Beyond Logic By Ifty</div>
  </AbsoluteFill>);
};

export const toonMeta = ({props}: any) => ({durationInFrames: Math.round((props.dur ?? 10) * FPS)});
export const TOON_DEFAULT: ToonSpec = {dur: 5, title: 'টেস্ট', amp: [], cast: {a: {skin: '#c68a5e', shirt: '#3b82c4'}}, scenes: [{t: 0, bg: 'home', chars: [{id: 'a', x: 540, expr: 'sad'}]}], caps: [[0, 5, 'টেস্ট *ক্যাপশন*']]};
