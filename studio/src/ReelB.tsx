// Reel B: fresh reels + sequence ranking (Meta, Oct 2026)
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {IGReel, IGProfile, Device} from './SocialUI';
import {MasterPrompt} from './ReelA';
import {Y, INK, MUTE, RED, GRN, CL, k, sp, s, hl, parseWords, makeGroups, Label, Head, Tap, tapK, Card, Reelmaker, Scene} from './Kit2';

export const B_FRAMES = 1920;
const U = 'beyond.ifty';
const Art: React.FC<{e?: string; c?: string}> = ({e = '🎬', c = '#4b4f63'}) => <div style={{width: '100%', height: '100%', background: `radial-gradient(circle at 50% 40%, ${c}, #15161c)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 220}}>{e}</div>;

const WS = '0.0 Instagram|0.4 jo|0.9 reels|1.3 sabse|1.9 zyada|2.3 recommend|2.5 kar|2.8 raha|3.1 hai,|3.6 unmein|3.9 se|4.0 lagbhag|4.4 aadhi|5.0 ek|5.5 din|5.7 se|5.9 bhi|6.1 kam|6.3 purani|6.8 hain.|7.1 Aakhir|7.8 tak|8.0 dekhiye,|8.7 teen|9.1 niyam|9.3 doonga|9.7 jinse|10.3 aapki|10.8 reels|11.0 us|11.3 aadhe|11.7 hisse|12.1 mein|12.2 aayengi.|13.1 Meta|13.5 ne|13.7 October|14.0 mein|14.3 bataya|14.8 ki|15.1 ab|15.4 algorithm|15.8 reels|16.5 ko|16.8 ek-ek|17.4 karke|17.6 nahi,|18.3 ek|18.5 silsile|19.1 mein|19.2 rank|19.4 karta|19.8 hai.|20.3 Matlab|20.7 log|21.3 ek|21.7 ke|21.9 baad|22.1 ek|22.4 jo|22.6 reels|22.8 dekhte|23.3 hain,|23.8 us|24.0 poore|24.5 flow|24.8 ko|25.0 dekha|25.3 jaata|25.6 hai.|26.1 Toh|26.4 pehla|26.8 niyam:|27.3 koi|27.7 nayi|28.0 khabar|28.5 ya|28.6 trend|28.8 aaye,|29.5 toh|29.7 24|30.1 ghante|30.6 ke|30.7 andar|31.0 us|31.2 par|31.4 reel|31.7 daalo.|32.4 Script|32.7 jaldi|33.2 likhni|33.5 hai?|33.9 Mere|34.4 Master|34.6 Prompt|35.1 se|35.3 ye|35.5 kaam|35.8 kuch|36.1 hi|36.2 seconds|36.5 mein|36.7 ho|36.8 jaata|37.1 hai.|37.6 Comment|37.9 mein|38.3 Master|38.6 Prompt|39.0 likhiye|39.3 aur|39.8 page|40.1 follow|40.3 kijiye,|41.0 inbox|41.4 mein|41.6 aa|41.7 jayega.|42.6 Doosra|43.1 niyam:|43.6 ek|44.1 hi|44.2 topic|44.4 pe|44.8 tike|45.1 raho,|45.6 taaki|45.8 aapki|46.4 reel|46.6 us|46.9 silsile|47.4 mein|47.5 fit|47.8 ho.|48.3 Aur|48.6 teesra,|49.2 jo|49.5 sabse|50.1 zyada|50.5 log|50.8 bhoolte|51.1 hain:|51.8 apna|52.2 main|52.5 keyword|52.8 caption|53.3 ki|53.7 pehli|54.1 line|54.3 mein|54.6 aur|55.0 screen|55.2 ke|55.5 text|55.8 mein|56.0 daalo,|56.6 taaki|56.9 Instagram|57.2 samajh|57.8 sake|58.2 ki|58.6 reel|58.9 kis|59.2 ke|59.4 baare|59.6 mein|59.7 hai.|60.1 Aapki|60.8 aakhri|61.3 reel|61.6 kitne|61.9 din|62.1 purani|62.4 hai?|62.8 Comment|63.3 mein|63.4 batao.';
const W = parseWords(WS);
const G = makeGroups(W, [3.6, 5.0, 7.1, 8.7, 10.3, 13.1, 15.1, 18.3, 20.3, 22.4, 23.8, 26.1, 27.3, 29.5, 32.4, 33.9, 35.8, 37.6, 39.3, 41.0, 42.6, 43.6, 45.6, 48.3, 51.8, 54.6, 56.6, 58.6, 60.1, 62.8]);

const AGES: [string, boolean][] = [['2h', true], ['3d', false], ['9h', true], ['1w', false], ['17h', true], ['5d', false], ['40m', true], ['2w', false]];
const S1: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const reveal = f > 120; return (<>
  <Label text="RECOMMENDED REELS" at={f0} />
  <Head at={f0 + 2}>{reveal ? <>Lagbhag {hl('aadhi')} &lt; 1 din purani</> : 'Kaunsi reels aage ja rahi hain?'}</Head>
  <div style={{position: 'absolute', left: 90, right: 90, top: 380, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 22}}>
    {AGES.map(([a, fresh], i) => <div key={i} style={{height: 460, borderRadius: 22, overflow: 'hidden', position: 'relative', transform: `scale(${sp(f, 6 + i * 4)})`, opacity: reveal && !fresh ? 0.3 : 1, outline: reveal && fresh ? `6px solid ${Y}` : 'none'}}>
      <Art e={['🍜', '📱', '🎮', '💪', '📈', '🎨', '🧠', '✈️'][i]} c={['#5a3d2b', '#2b3d5a', '#3d2b5a', '#2b5a3d', '#5a5a2b', '#5a2b4a', '#2b5a5a', '#4a4a4a'][i]} />
      <div style={{position: 'absolute', left: 12, top: 12, fontFamily: 'Inter', fontWeight: 800, fontSize: 34, color: fresh && reveal ? '#111' : '#fff', background: fresh && reveal ? Y : 'rgba(0,0,0,0.6)', padding: '4px 14px', borderRadius: 10}}>{a}</div>
    </div>)}
  </div>
  {reveal && <div style={{position: 'absolute', left: 0, right: 0, top: 1390, textAlign: 'center', fontFamily: 'JBMono', fontSize: 26, color: MUTE, opacity: k(f, 125, 135)}}>Meta, Q3 2026 · illustration</div>}
</>); };
const S2: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Label text="AAKHIR TAK DEKHO" at={f0} />
  <Head at={f0 + 4}>{hl('3 niyam')} jo reel ko us aadhe hisse mein laayein</Head>
  {['⏰ 24 ghante', '🎯 Ek topic', '🔑 Keyword'].map((t, i) => <Card key={i} style={{position: 'absolute', left: 140, right: 140, top: 480 + i * 260, height: 210, display: 'flex', alignItems: 'center', gap: 30, padding: '0 50px', transform: `translateX(${(1 - k(f, 10 + i * 12, 26 + i * 12)) * -1200}px)`}}>
    <span style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 90, color: Y}}>{i + 1}</span><span style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 64, color: f > 120 && i === 2 ? INK : INK, filter: i === 2 && f < 140 ? 'blur(14px)' : 'none'}}>{t}</span></Card>)}
</>); };
const S3: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const off = (f * 9) % 1980; const flow = f > s(20.3) - f0; return (<>
  <Label text="META · OCTOBER 2026" at={f0} />
  <Head at={f0 + 4}>Ek-ek nahi, ek {hl('silsile')} mein rank</Head>
  <Device scale={0.56} y={880}><div style={{position: 'absolute', inset: 0}}>{[0, 1, 2].map((j) => <div key={j} style={{position: 'absolute', left: 0, right: 0, top: j * 1980 - off, height: 1920}}><IGReel bg={<Art e={['📱', '🧠', '📈'][j]} />} user={U} likes={['842', '1,207', '3,402'][j]} /></div>)}</div></Device>
  {flow && <div style={{position: 'absolute', left: 860, top: 360, width: 60, height: 1050, borderRadius: 30, border: `6px solid ${Y}`, borderLeft: 'none', opacity: k(f, s(20.3) - f0, s(20.3) - f0 + 12)}} />}
  {flow && <div style={{position: 'absolute', left: 900, top: 840, fontFamily: 'Inter', fontWeight: 800, fontSize: 40, color: Y, transform: 'rotate(90deg)', transformOrigin: 'left top', whiteSpace: 'nowrap', opacity: k(f, s(20.3) - f0 + 6, s(20.3) - f0 + 18)}}>POORA FLOW</div>}
</>); };
const S4: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const hrs = Math.max(0, 24 - Math.floor(k(f, 20, 150, (x: number) => x) * 24)); return (<>
  <Label text="NIYAM 1" at={f0} />
  <Head at={f0 + 4}>Trend aaye? {hl('24 ghante')} ke andar reel</Head>
  <Card style={{position: 'absolute', left: 140, right: 140, top: 420, height: 300, padding: 40, transform: `scale(${sp(f, 8)})`}}><div style={{fontFamily: 'JBMono', fontSize: 28, color: RED}}>● TRENDING NOW</div><div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 58, color: INK, marginTop: 20, lineHeight: 1.1}}>Instagram ka naya feature launch 🔥</div></Card>
  <svg width={1080} height={1920} style={{position: 'absolute'}}><circle cx={540} cy={1070} r={250} fill="none" stroke="#2e2e2b" strokeWidth={30} /><circle cx={540} cy={1070} r={250} fill="none" stroke={Y} strokeWidth={30} strokeLinecap="round" strokeDasharray={1571} strokeDashoffset={1571 * (1 - hrs / 24)} transform="rotate(-90 540 1070)" /></svg>
  <div style={{position: 'absolute', left: 0, right: 0, top: 990, textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 140, color: INK}}>{hrs}h</div>
</>); };
const S5: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Label text="BONUS" at={f0} />
  <Head at={f0 + 4} size={84}>{hl('Master')} Prompt</Head>
  <MasterPrompt f={f} cta={s(37.6) - f0} txt="Is trend par 24 ghante mein post karne layak reel script likho: hook, 3 points, CTA..." />
</>); };
const S6: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Label text="NIYAM 2" at={f0} />
  <Head at={f0 + 4}>Ek hi {hl('topic')} pe tike raho</Head>
  <Device scale={0.56} y={880}><IGProfile user={U} followers="1,203" />
    <div style={{position: 'absolute', left: 50, right: 50, top: 900, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6}}>{Array.from({length: 9}).map((_, i) => <div key={i} style={{height: 420, background: '#2b2d38', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 120, transform: `scale(${sp(f, 10 + i * 4)})`}}>📱</div>)}</div></Device>
  {f > 60 && <div style={{position: 'absolute', left: 0, right: 0, top: 1410, textAlign: 'center'}}><span style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 44, color: '#111', background: Y, padding: '10px 26px', borderRadius: 14, display: 'inline-block', transform: `scale(${sp(f, 60)})`}}>Ek niche = silsile mein fit ✓</span></div>}
</>); };
const S7: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const t2 = s(54.6) - f0; return (<>
  <Label text="NIYAM 3 · LOG BHOOLTE HAIN" at={f0} />
  <Head at={f0 + 4}>{hl('Keyword')}: caption ki pehli line + screen text</Head>
  <Device scale={0.56} y={880}><IGReel bg={<div style={{width: '100%', height: '100%', background: 'radial-gradient(circle at 50% 40%, #4b4f63, #15161c)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 96, color: '#fff', textAlign: 'center', padding: 40, background: f > t2 ? 'rgba(255,214,10,0.25)' : 'transparent', outline: f > t2 ? `6px solid ${Y}` : 'none', borderRadius: 20}}>REELS VIRAL<br />KAISE KAREIN</div></div>} user={U} caption={f > 40 ? '🔑 reels viral kaise karein: 3 niyam…' : 'Aaj ka video 🙂…'} />
    {f > 40 && f < t2 && <div style={{position: 'absolute', left: 30, right: 190, bottom: 400, height: 70, border: `6px solid ${Y}`, borderRadius: 14}} />}</Device>
</>); };
const S8: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Label text="AB BATAO" at={f0} />
  <Head at={f0 + 4}>Aapki aakhri reel {hl('kitne din')} purani hai?</Head>
  <Device scale={0.56} y={880}><IGReel bg={<Art />} user={U} /><div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 760, background: '#262626', borderRadius: '48px 48px 0 0', padding: 40, boxSizing: 'border-box', fontFamily: 'Inter', color: '#fff', transform: `translateY(${(1 - k(f, 0, 14)) * 760}px)`}}>
    <div style={{textAlign: 'center', fontSize: 40, fontWeight: 800}}>Comments</div>
    {[['rahul.edits', '3 din 😅'], ['priya_creates', 'aaj hi daali ✅'], ['aman.tech', '2 hafte... ab daalta hoon']].map(([u, c], i) => f > 18 + i * 14 ? <div key={i} style={{display: 'flex', gap: 24, marginTop: 46, fontSize: 38}}><div style={{width: 90, height: 90, borderRadius: 45, background: ['#fde68a', '#bfdbfe', '#bbf7d0'][i]}} /><div><div style={{fontWeight: 700, fontSize: 32, color: '#a8a8a8'}}>{u} · now</div><div style={{fontWeight: 800, marginTop: 6}}>{c}</div></div></div> : null)}
  </div></Device>
</>); };

const SC: Scene[] = [[0, S1], [7.1, S2], [13.1, S3], [26.1, S4], [32.4, S5], [42.6, S6], [48.3, S7], [60.1, S8]];
export const ReelB = Reelmaker(SC, W, G);
