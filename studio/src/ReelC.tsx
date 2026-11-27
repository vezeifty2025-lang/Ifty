// Reel C: Instagram "Features" 90-minute video test (26 Oct 2026)
import React from 'react';
import {useCurrentFrame, interpolate} from 'remotion';
import {IGReel, Device, YTShorts} from './SocialUI';
import {MasterPrompt} from './ReelA';
import {Y, INK, MUTE, RED, GRN, CL, k, sp, s, hl, parseWords, makeGroups, Label, Head, Tap, tapK, Card, Reelmaker, Scene} from './Kit2';

export const C_FRAMES = 1920;
const U = 'beyond.ifty';
const Art: React.FC<{e?: string}> = ({e = '🎬'}) => <div style={{width: '100%', height: '100%', background: 'radial-gradient(circle at 50% 40%, #4b4f63, #15161c)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 200}}>{e}</div>;

const WS = '0.0 Instagram|0.8 ab|1.2 YouTube|1.7 banne|2.0 ja|2.1 raha|2.3 hai?|2.8 Aakhir|3.4 tak|3.6 dekhiye,|4.3 bataunga|5.0 ki|5.2 abhi|5.6 se|5.9 kya|6.2 taiyari|6.6 karni|6.9 hai,|7.3 taaki|7.6 feature|8.0 aate|8.4 hi|8.7 aap|9.2 aage|9.6 raho.|9.8 26|10.8 October|11.3 ko|11.6 Instagram|12.3 ne|12.5 "Features"|13.1 ka|13.3 test|13.5 shuru|13.8 kiya.|14.4 Ismein|15.0 90|15.3 minute|15.7 tak|15.9 ke|16.0 aade,|16.7 yaani|17.0 horizontal|17.7 videos|18.1 daal|18.3 sakte|18.6 hain,|19.0 aur|19.4 ek|19.5 lambi|20.0 video|20.3 se|20.5 8|21.0 reels|21.5 tak|21.7 jod|22.0 sakte|22.3 hain.|22.5 Instagram|23.6 ke|23.8 head|24.0 Adam|24.4 Mosseri|24.9 khud|25.3 maan|25.5 chuke|25.8 hain|26.0 ki|26.4 woh|26.5 bahut|27.0 samay|27.3 tak|27.5 lambi|28.0 videos|28.3 ke|28.5 khilaaf|28.9 the.|29.4 Waise,|30.0 lambi|30.7 video|31.0 ko|31.2 chhoti|31.7 reels|32.0 mein|32.1 todne|32.5 ke|32.7 liye|32.9 mera|33.3 Master|33.8 Prompt|34.2 kuch|34.5 hi|34.6 seconds|35.0 mein|35.1 script|35.4 bana|35.6 deta|35.9 hai.|36.0 Chahiye?|37.0 Comment|37.7 mein|38.0 Master|38.4 Prompt|38.8 likhiye|39.1 aur|39.5 page|39.8 follow|40.0 kijiye.|40.5 Main|40.8 inbox|41.1 mein|41.2 bhej|41.5 doonga.|42.0 Abhi|42.6 ye|42.8 test|43.1 hai|43.3 kuch|43.8 American|44.3 creators|44.7 ke|44.9 saath.|45.5 India|46.0 mein|46.2 kab|46.4 aayega,|46.8 abhi|47.4 pata|47.6 nahi.|47.9 Toh|48.7 taiyari|49.3 kya|49.5 karein?|49.9 Abhi|50.6 se|50.8 ek|51.1 lambi|51.5 video|51.8 banao|52.2 aur|52.6 uske|52.8 3-4|53.4 hisse|53.9 reels|54.3 ke|54.5 liye|54.6 kaato.|55.4 Feature|55.8 aate|56.2 hi|56.4 aapke|57.0 paas|57.3 content|57.8 taiyar|58.2 hoga.|58.8 Kya|59.4 aap|59.8 Instagram|60.3 pe|60.5 lambi|60.9 video|61.1 dekhoge?|61.9 Comment|62.4 mein|62.7 haan|63.2 ya|63.4 na?';
const W = parseWords(WS);
const G = makeGroups(W, [2.8, 4.3, 7.3, 9.8, 12.5, 14.4, 16.7, 19.0, 20.5, 22.5, 24.9, 26.4, 29.4, 30.7, 32.9, 34.2, 36.0, 37.0, 39.1, 40.5, 42.0, 45.5, 46.8, 47.9, 49.9, 52.2, 55.4, 58.8, 61.9]);

// landscape player (fictional)
const Landscape: React.FC<{f: number; w?: number}> = ({f, w = 940}) => { const h = w * 9 / 16; const pr = (f % 600) / 600; return (
  <div style={{width: w, height: h + 150, borderRadius: 30, overflow: 'hidden', background: '#000', boxShadow: '0 40px 80px rgba(0,0,0,0.6)', border: '10px solid #2b2b2d', fontFamily: 'Inter'}}>
    <div style={{height: h, background: 'linear-gradient(120deg,#3b2a5c,#14151a)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontSize: 130}}>▶️</div>
      <div style={{position: 'absolute', left: 24, top: 20, fontWeight: 800, fontSize: 30, color: '#fff', background: 'rgba(0,0,0,0.5)', padding: '4px 14px', borderRadius: 10}}>Features · test</div>
      <div style={{position: 'absolute', left: 24, right: 24, bottom: 20, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.3)'}}><div style={{width: `${pr * 100}%`, height: '100%', borderRadius: 5, background: '#fff'}} /></div>
      <div style={{position: 'absolute', right: 24, bottom: 40, fontWeight: 800, fontSize: 30, color: '#fff'}}>{Math.floor(pr * 90)}:00 / 90:00</div>
    </div>
    <div style={{padding: '24px 30px', color: '#fff'}}><div style={{fontWeight: 800, fontSize: 38}}>Mera pehla lamba video (example)</div><div style={{fontSize: 28, color: '#a8a8a8', marginTop: 8}}>@{U} · 8 clips linked</div></div>
  </div>); };

const S1: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const rot = k(f, 25, 55); return (<>
  <Label text="BADA BADLAAV?" at={f0} />
  <Head at={f0 + 2} size={80}>Instagram ab {hl('YouTube')} ban raha hai?</Head>
  {rot < 1 ? <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `rotate(${-90 * rot}deg)`, transformOrigin: '540px 880px'}}><Device scale={0.5} y={880}><IGReel bg={<Art />} user={U} /></Device></div>
    : <div style={{position: 'absolute', left: 70, top: 560, transform: `scale(${sp(f, 55)})`}}><Landscape f={f} /></div>}
</>); };
const S2: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Label text="AAKHIR TAK DEKHO" at={f0} />
  <Head at={f0 + 4}>Abhi se ye {hl('taiyari')} karo, feature aate hi aage raho</Head>
  <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontSize: 300, transform: `scale(${sp(f, 10)}) rotate(${Math.sin(f / 10) * 6}deg)`}}>🏁</div>
</>); };
const S3: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const t2 = s(19.0) - f0; return (<>
  <Label text="26 OCTOBER 2026 · TEST" at={f0} />
  <Head at={f0 + 4}>{f < t2 ? <>{hl('90 minute')} tak horizontal videos</> : <>1 video + {hl('8 reels')} linked</>}</Head>
  <div style={{position: 'absolute', left: 70, top: 420}}><Landscape f={f} /></div>
  {f >= t2 && <div style={{position: 'absolute', left: 70, right: 70, top: 1100, display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 14}}>{Array.from({length: 8}).map((_, i) => <div key={i} style={{height: 210, borderRadius: 14, background: 'linear-gradient(160deg,#4b4f63,#15161c)', border: `4px solid ${Y}`, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 10, fontFamily: 'Inter', fontWeight: 800, fontSize: 30, color: '#fff', transform: `scale(${sp(f, t2 + i * 4)})`}}>{i + 1}</div>)}</div>}
</>); };
const S4: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Label text="INSTAGRAM HEAD" at={f0} />
  <Head at={f0 + 4}>Adam Mosseri ne khud {hl('maana')}</Head>
  <Card style={{position: 'absolute', left: 110, right: 110, top: 480, padding: 60, transform: `scale(${sp(f, 10)})`}}>
    <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 140, color: Y, lineHeight: 0.6}}>“</div>
    <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 62, color: INK, lineHeight: 1.15}}>Woh bahut samay tak Instagram par lambi videos ke <span style={{color: RED}}>khilaaf</span> the.</div>
    <div style={{fontFamily: 'JBMono', fontSize: 26, color: MUTE, marginTop: 30}}>Adam Mosseri, Oct 2026 (paraphrase) · via TechCrunch</div>
  </Card></>); };
const S5: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Label text="BONUS" at={f0} />
  <Head at={f0 + 4} size={84}>{hl('Master')} Prompt</Head>
  <MasterPrompt f={f} cta={s(37.0) - f0} txt="Is lambi video ko 4 chhoti reels mein todo: har reel ka hook, script aur CTA likho..." />
</>); };
const S6: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const t2 = s(45.5) - f0; return (<>
  <Label text="ABHI KA SACH" at={f0} />
  <Head at={f0 + 4}>Sirf {hl('test')}: kuch US creators ke saath</Head>
  <div style={{position: 'absolute', left: 0, right: 0, top: 520, textAlign: 'center'}}><span style={{display: 'inline-block', fontFamily: 'Inter', fontWeight: 800, fontSize: 120, color: '#fff', border: `12px solid ${RED}`, padding: '10px 50px', borderRadius: 24, transform: `rotate(-6deg) scale(${sp(f, 10)})`}}>🇺🇸 TEST</span></div>
  {f >= t2 && <div style={{position: 'absolute', left: 0, right: 0, top: 900, textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 100, color: INK, transform: `scale(${sp(f, t2)})`}}>🇮🇳 India: <span style={{color: Y}}>?</span></div>}
</>); };
const S7: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const cut = k(f, 70, 130, (x: number) => x); return (<>
  <Label text="TAIYARI" at={f0} />
  <Head at={f0 + 4}>1 lambi video {hl('→')} 3-4 reels</Head>
  <div style={{position: 'absolute', left: 90, right: 90, top: 500, height: 140, borderRadius: 20, background: 'linear-gradient(90deg,#5a3d2b,#2b3d5a,#3d2b5a,#2b5a3d)', border: '4px solid #2e2e2b', transform: `scale(${sp(f, 10)})`}} />
  {[0.25, 0.5, 0.75].map((x, i) => cut > (i + 1) / 4 && <div key={i} style={{position: 'absolute', left: 90 + 900 * x - 4, top: 470, width: 8, height: 200, background: Y}} />)}
  {cut > 0.05 && <div style={{position: 'absolute', left: 90 + 900 * cut - 50, top: 400, fontSize: 90}}>✂️</div>}
  {f > 140 && <div style={{position: 'absolute', left: 90, right: 90, top: 760, display: 'flex', justifyContent: 'space-between'}}>{[0, 1, 2, 3].map((i) => <div key={i} style={{width: 200, transform: `scale(${sp(f, 140 + i * 6)})`}}><Device scale={0.17} x={100} y={190}><IGReel bg={<Art e={['🎬', '💡', '📈', '🔥'][i]} />} user={U} /></Device></div>)}</div>}
</>); };
const S8: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const v = Math.round(interpolate(f, [20, 120], [50, 72], CL)); return (<>
  <Label text="AB AAP BATAO" at={f0} />
  <Head at={f0 + 4}>Instagram pe {hl('lambi video')} dekhoge?</Head>
  {[['Haan 👍', v, GRN], ['Na 👎', 100 - v, RED]].map(([t, p, c], i) => <Card key={i} style={{position: 'absolute', left: 140, right: 140, top: 500 + i * 230, height: 180, overflow: 'hidden', transform: `scale(${sp(f, 8 + i * 6)})`}}>
    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${p}%`, background: (c as string) + '55'}} />
    <div style={{position: 'absolute', left: 40, top: 0, bottom: 0, display: 'flex', alignItems: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 64, color: INK}}>{t as string}</div></Card>)}
  <div style={{position: 'absolute', left: 0, right: 0, top: 980, textAlign: 'center', fontFamily: 'JBMono', fontSize: 26, color: MUTE}}>poll illustration · comment mein batao</div>
</>); };

const SC: Scene[] = [[0, S1], [2.8, S2], [9.8, S3], [22.5, S4], [29.4, S5], [42.0, S6], [47.9, S7], [58.8, S8]];
export const ReelC = Reelmaker(SC, W, G);
