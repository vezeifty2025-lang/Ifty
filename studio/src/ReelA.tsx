// Reel A: Instagram Content Protection (17 Nov 2026)
import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate} from 'remotion';
import {IGReel, IGShare, Device, Icon} from './SocialUI';
import {Y, INK, MUTE, RED, GRN, CL, k, sp, s, hl, parseWords, makeGroups, Label, Head, Tap, tapK, Card, Reelmaker, Scene} from './Kit2';

export const A_FRAMES = 1960;
const U = 'beyond.ifty';
const Art: React.FC<{tag?: string}> = ({tag}) => <div style={{width: '100%', height: '100%', background: 'radial-gradient(circle at 50% 40%, #4b4f63, #15161c)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}><div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 120, color: '#fff', textAlign: 'center', lineHeight: 1}}>MY<br />REEL 🎬</div>{tag && <div style={{marginTop: 40, fontFamily: 'Inter', fontWeight: 800, fontSize: 50, color: '#fff', background: 'rgba(0,0,0,0.4)', padding: '8px 24px', borderRadius: 12}}>{tag}</div>}</div>;
const F = 'Inter, InterSB';

// --- extra app screens (fictional data) ---
const ProTools: React.FC<{hl?: boolean}> = ({hl: h}) => (<div style={{position: 'absolute', inset: 0, background: '#000', color: '#fff', fontFamily: F, padding: '150px 50px', boxSizing: 'border-box'}}>
  <div style={{fontSize: 52, fontWeight: 800}}>‹  Professional dashboard</div>
  <div style={{fontSize: 38, color: '#a8a8a8', marginTop: 50}}>Your tools</div>
  {[['📊', 'Insights', ''], ['🛡️', 'Content protection', 'NEW'], ['💰', 'Monetisation', ''], ['🤝', 'Partnership ads', ''], ['🎬', 'Trial reels', '']].map(([e, n, b], i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 30, padding: '36px 20px', marginTop: 10, borderRadius: 20, background: h && i === 1 ? 'rgba(255,214,10,0.18)' : 'transparent', border: h && i === 1 ? `3px solid ${Y}` : '3px solid transparent'}}>
    <span style={{fontSize: 60}}>{e}</span><span style={{fontSize: 46, fontWeight: 700, flex: 1}}>{n}</span>{b && <span style={{fontSize: 30, fontWeight: 800, background: '#0095f6', padding: '6px 18px', borderRadius: 10}}>{b}</span>}<span style={{fontSize: 50, color: '#666'}}>›</span></div>)}
</div>);
const Matches: React.FC<{f: number}> = ({f}) => (<div style={{position: 'absolute', inset: 0, background: '#000', color: '#fff', fontFamily: F, padding: '150px 50px', boxSizing: 'border-box'}}>
  <div style={{fontSize: 52, fontWeight: 800}}>‹  Content protection</div>
  <div style={{fontSize: 36, color: '#a8a8a8', marginTop: 20}}>We found possible copies of your original reels.</div>
  <div style={{fontSize: 44, fontWeight: 800, marginTop: 50}}>Matches <span style={{color: Y}}>({Math.min(3, Math.floor(Math.max(0, f - 20) / 15))})</span></div>
  {['copy.reels99', 'viral_hub.4u', 'reelz.daily'].map((u, i) => f > 20 + i * 15 ? <div key={i} style={{display: 'flex', gap: 30, alignItems: 'center', marginTop: 40, transform: `translateX(${(1 - k(f, 20 + i * 15, 32 + i * 15)) * 600}px)`}}>
    <div style={{width: 170, height: 300, borderRadius: 16, background: 'linear-gradient(160deg,#4b4f63,#15161c)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 80}}>🎬</div>
    <div style={{flex: 1}}><div style={{fontSize: 40, fontWeight: 700}}>@{u}</div><div style={{fontSize: 32, color: '#a8a8a8', marginTop: 8}}>{['12K', '8.4K', '3.1K'][i]} views · matches your reel</div><div style={{marginTop: 14, display: 'inline-block', fontSize: 28, fontWeight: 800, color: '#111', background: Y, padding: '6px 16px', borderRadius: 10}}>Tracking</div></div></div> : null)}
</div>);
const OPTS = ['Track', 'Hide on Instagram & Facebook', 'Add "Original by" link', 'Release'];
const CopySheet: React.FC<{on: number}> = ({on}) => (<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 1050, background: '#262626', borderRadius: '48px 48px 0 0', color: '#fff', fontFamily: F, padding: '40px 50px', boxSizing: 'border-box'}}>
  <div style={{width: 110, height: 10, borderRadius: 5, background: '#555', margin: '0 auto 40px'}} />
  <div style={{fontSize: 44, fontWeight: 800}}>Match from @copy.reels99</div>
  <div style={{fontSize: 34, color: '#a8a8a8', marginTop: 10}}>Choose what happens to this copy</div>
  {OPTS.map((o, i) => <div key={i} style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 34, padding: '30px 30px', borderRadius: 24, background: on === i ? 'rgba(255,214,10,0.2)' : '#333', border: on === i ? `4px solid ${Y}` : '4px solid transparent', fontSize: 42, fontWeight: 700}}>
    <span style={{width: 70, height: 70, borderRadius: 35, background: on === i ? Y : '#444', color: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 800}}>{i + 1}</span>{o}</div>)}
</div>);
const Comments: React.FC<{f: number; at: number}> = ({f, at}) => (<div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 960, background: '#262626', borderRadius: '48px 48px 0 0', padding: 40, boxSizing: 'border-box', fontFamily: F, color: '#fff', transform: `translateY(${(1 - k(f, at, at + 14)) * 960}px)`}}>
  <div style={{textAlign: 'center', fontSize: 40, fontWeight: 800}}>Comments</div>
  {[['rahul.edits', 'MASTER PROMPT 🙏'], ['priya_creates', 'MASTER PROMPT'], ['aman.tech', 'bhai MASTER PROMPT bhejo 🔥'], ['neha.vlogs', 'MASTER PROMPT pls']].map(([u, c], i) => f > at + 16 + i * 12 ? <div key={i} style={{display: 'flex', gap: 24, marginTop: 46, fontSize: 38, transform: `translateX(${(1 - k(f, at + 16 + i * 12, at + 26 + i * 12)) * 300}px)`}}><div style={{width: 90, height: 90, borderRadius: 45, background: ['#fde68a', '#bfdbfe', '#bbf7d0', '#fecaca'][i]}} /><div><div style={{fontWeight: 700, fontSize: 32, color: '#a8a8a8'}}>{u} · now</div><div style={{fontWeight: 800, marginTop: 6}}>{c}</div></div></div> : null)}
</div>);
export const MasterPrompt: React.FC<{f: number; cta: number; txt: string}> = ({f, cta, txt}) => { const n = Math.floor(txt.length * k(f, 20, 110, (x: number) => x)); return (<>
  {f < cta && <Card style={{position: 'absolute', left: 110, right: 110, top: 400, height: 560, padding: 46, opacity: k(f, 6, 18)}}>
    <div style={{fontFamily: 'JBMono', fontSize: 26, color: MUTE}}>master_prompt.txt</div>
    <div style={{fontFamily: 'JBMono', fontSize: 40, color: INK, marginTop: 24, lineHeight: 1.4}}>{txt.slice(0, n)}<span style={{color: Y, opacity: f % 20 < 10 ? 1 : 0}}>▍</span></div>
    {n >= txt.length && <div style={{position: 'absolute', right: 40, bottom: 30, fontFamily: 'Inter', fontWeight: 800, fontSize: 40, color: '#111', background: Y, padding: '8px 22px', borderRadius: 12}}>⚡ seconds mein</div>}</Card>}
  {f >= cta && <Device scale={0.56} y={880}><IGReel bg={<Art />} user={U} following={f > cta + 12} /><Comments f={f} at={cta + 20} />{f > cta + 2 && f < cta + 22 && <Tap x={330} y={1428} tap={(f - cta - 2) / 20} />}</Device>}
</>); };

const WS = '0.0 Aapki|0.4 reel|0.8 koi|1.2 aur|1.5 apne|1.7 naam|1.9 se|2.0 chala|2.2 raha|2.5 hai?|2.8 Ab|3.4 Instagram|3.8 khud|4.4 use|4.6 pakdega.|5.4 Aakhir|6.0 tak|6.1 dekhiye,|6.8 teesra|7.3 option|7.5 sabse|8.2 kaam|8.4 ka|8.6 hai.|9.1 17|9.5 November|10.1 se|10.3 Instagram|10.8 ne|11.2 naya|11.5 feature|11.7 shuru|12.1 kiya|12.4 hai,|12.9 Content|13.2 Protection.|14.1 Ye|14.7 aapki|15.0 original|15.5 videos|15.8 ki|16.1 copies|16.4 khud|17.0 dhoondhta|17.4 hai,|17.8 aur|18.0 har|18.3 copy|18.6 par|18.9 aapko|19.3 chaar|19.8 options|20.0 deta|20.4 hai.|20.5 Pehla,|21.8 sirf|22.0 track|22.3 karo.|22.9 Doosra,|23.9 copy|24.1 ko|24.4 Instagram|24.8 aur|25.3 Facebook|25.6 se|26.0 hide|26.3 kar|26.5 do.|26.8 Aur|27.2 haan,|27.8 ek|28.1 Master|28.5 Prompt|28.8 hai|29.0 mere|29.3 paas,|29.8 jisse|30.2 original|30.5 script|30.9 likhne|31.4 ka|31.5 kaam|31.9 kuch|32.3 hi|32.4 seconds|32.6 mein|32.8 ho|33.0 jaata|33.2 hai.|33.6 Chahiye?|34.5 Comment|34.9 mein|35.3 Master|35.7 Prompt|36.1 likhiye|36.5 aur|36.9 page|37.2 follow|37.5 kar|37.8 lijiye.|38.2 Main|38.5 inbox|38.8 mein|39.0 bhej|39.3 doonga.|39.9 Ab|40.2 teesra|40.7 option,|41.3 sabse|41.9 kaam|42.2 ka.|42.4 Copy|43.1 par|43.4 "Original|43.9 by"|44.3 ka|44.7 credit|44.9 link|45.2 lagwa|45.6 do.|45.8 Matlab|46.3 chori|46.8 wali|47.1 reels|47.3 dekhne|47.7 wale|47.9 bhi|48.1 aapki|48.7 profile|49.0 par|49.3 aayenge!|50.0 Chautha,|50.8 chaho|51.4 toh|51.7 use|52.1 chhod|52.4 do.|52.8 Ye|53.2 Professional|53.6 tools|53.9 mein|54.1 milega.|54.7 Ye|55.1 abhi|55.4 dheere|55.9 dheere|56.2 roll|56.3 out|56.5 ho|56.7 raha|56.9 hai,|57.2 isliye|57.7 aapke|58.2 account|58.4 par|58.7 abhi|59.1 na|59.3 dikhe,|59.6 toh|59.9 jald|60.2 aayega.|60.5 Ye|61.2 reel|61.4 us|61.8 dost|62.1 ko|62.2 bhejo,|62.7 jiski|63.2 reels|63.5 koi|64.0 copy|64.2 karta|64.6 hai.';
const W = parseWords(WS);
const G = makeGroups(W, [2.8, 5.4, 9.1, 12.9, 14.1, 17.8, 20.5, 22.9, 26.8, 27.8, 29.8, 33.6, 36.5, 38.2, 39.9, 42.4, 45.8, 48.1, 50.0, 52.8, 54.7, 57.2, 59.6, 60.5, 62.7]);

const S1: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Label text="REEL CHORI?" at={f0} />
  <Head at={f0 + 2}>Aapki reel, {hl('kisi aur')} ke naam se 😳</Head>
  <Device scale={0.4} x={300} y={880}><IGReel bg={<Art tag="ORIGINAL" />} user={U} likes="1,204" /></Device>
  {f > 18 && <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${sp(f, 18)})`, transformOrigin: '780px 880px'}}><Device scale={0.4} x={780} y={880}><IGReel bg={<Art tag="COPY" />} user="copy.reels99" likes="12.4K" /></Device></div>}
  {f > 40 && <div style={{position: 'absolute', left: 600, top: 520, fontFamily: 'Inter', fontWeight: 800, fontSize: 70, color: '#fff', background: RED, padding: '6px 26px', borderRadius: 14, transform: `rotate(-8deg) scale(${sp(f, 40)})`, boxShadow: '10px 10px 0 #000'}}>CHORI!</div>}
  {f > 84 && <div style={{position: 'absolute', left: 0, right: 0, top: 1380, textAlign: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 52, color: Y, transform: `scale(${sp(f, 84)})`}}>🛡️ Ab Instagram khud pakdega</div>}
</>); };
const S2: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Label text="AAKHIR TAK DEKHO" at={f0} />
  <Head at={f0 + 4}>4 options. {hl('Teesra')} sabse kaam ka.</Head>
  <div style={{position: 'absolute', left: 100, right: 100, top: 420, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40}}>
    {[1, 2, 3, 4].map((n, i) => <Card key={n} style={{height: 380, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', border: n === 3 ? `4px solid ${Y}` : '2px solid #2e2e2b', transform: `scale(${sp(f, 8 + i * 6) * (n === 3 ? 1 + 0.05 * Math.sin(f / 5) : 1)})`}}>
      <div style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 140, color: n === 3 ? Y : '#3a3a36'}}>{n}</div><div style={{fontSize: 70}}>{n === 3 ? '❓' : '🔒'}</div></Card>)}
  </div></>); };
const S3: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Label text="17 NOVEMBER 2026" at={f0} />
  <Head at={f0 + 4}>Naya feature: {hl('Content Protection')}</Head>
  <Device scale={0.56} y={880} zoom={1 + 0.2 * k(f, 70, 100)} zx={540} zy={526}><ProTools hl={f > 60} />{f > 80 && <Tap x={500} y={526} tap={tapK(f, 100)} />}</Device>
</>); };
const S4: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Label text="KHUD DHOONDHTA HAI" at={f0} />
  <Head at={f0 + 4}>Copies ka {hl('pata')} khud chalega</Head>
  <Device scale={0.56} y={880}><Matches f={f} /></Device>
</>); };
const S5: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const t2 = s(22.9) - f0; const on = f < t2 ? 0 : 1; return (<>
  <Label text={f < t2 ? 'OPTION 1' : 'OPTION 2'} at={f0} />
  <Head at={f0 + 4}>{f < t2 ? <>Sirf {hl('track')} karo</> : <>Instagram + Facebook se {hl('hide')}</>}</Head>
  <Device scale={0.56} y={880}><IGReel bg={<Art tag="COPY" />} user="copy.reels99" likes="12.4K" /><CopySheet on={on} /><Tap x={540} y={on ? 1327 : 1163} tap={tapK(f, on ? t2 + 10 : 20)} />
    {on === 1 && f > t2 + 30 && <div style={{position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Inter', fontWeight: 800, fontSize: 70, color: '#fff', opacity: k(f, t2 + 30, t2 + 40)}}>🚫 Copy hidden</div>}
  </Device></>); };
const S6: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Label text="BONUS" at={f0} />
  <Head at={f0 + 4} size={84}>{hl('Master')} Prompt</Head>
  <MasterPrompt f={f} cta={s(34.5) - f0} txt="Mere is topic par ek ORIGINAL reel script likho: hook, promise, 3 points, CTA..." />
</>); };
const S7: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const lk = s(45.8) - f0; const fol = Math.round(interpolate(f, [lk + 10, lk + 90], [1203, 1287], CL)); return (<>
  <Label text="OPTION 3 · SABSE KAAM KA" at={f0} />
  <Head at={f0 + 4}>Copy par {hl('"Original by"')} link</Head>
  {f < lk ? <Device scale={0.56} y={880}><IGReel bg={<Art tag="COPY" />} user="copy.reels99" likes="12.4K" /><CopySheet on={2} /><Tap x={540} y={1491} tap={tapK(f, 40)} /></Device>
    : <Device scale={0.56} y={880}><IGReel bg={<Art tag="COPY" />} user="copy.reels99" likes="12.4K" />
      <div style={{position: 'absolute', left: 40, right: 200, bottom: 660, background: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(10px)', borderRadius: 20, padding: '20px 28px', fontFamily: 'Inter', fontSize: 38, fontWeight: 700, color: '#fff', transform: `scale(${sp(f, lk)})`}}>✨ Original by <span style={{color: Y}}>@{U}</span> ›</div>
      <Tap x={420} y={1240} tap={tapK(f, lk + 20)} /></Device>}
  {f >= lk + 30 && <Card style={{position: 'absolute', left: 300, right: 300, top: 1380, padding: '16px 20px', textAlign: 'center', transform: `scale(${sp(f, lk + 30)})`}}><span style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 46, color: INK}}>followers <span style={{color: GRN}}>{fol.toLocaleString('en-IN')} ↑</span></span></Card>}
</>); };
const S8: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Label text="OPTION 4" at={f0} />
  <Head at={f0 + 4}>Chaho toh {hl('release')} kar do</Head>
  <Device scale={0.56} y={880}><IGReel bg={<Art tag="COPY" />} user="copy.reels99" likes="12.4K" /><CopySheet on={3} /><Tap x={540} y={1655} tap={tapK(f, 20)} /></Device>
</>); };
const S9: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; return (<>
  <Label text="KAHAN MILEGA" at={f0} />
  <Head at={f0 + 4}>Professional tools {hl('→')} Content protection</Head>
  <Device scale={0.56} y={880}><ProTools hl /></Device>
  {f > 60 && <div style={{position: 'absolute', left: 0, right: 0, top: 1410, textAlign: 'center'}}><span style={{fontFamily: 'Inter', fontWeight: 800, fontSize: 44, color: '#111', background: Y, padding: '10px 26px', borderRadius: 14, display: 'inline-block', transform: `scale(${sp(f, 60)})`}}>⏳ Rolling out · jald aayega</span></div>}
</>); };
const S10: React.FC<{f0: number}> = ({f0}) => { const f = useCurrentFrame() - f0; const up = k(f, 0, 14); return (<>
  <Label text="AB TUMHARI BAARI" at={f0} />
  <Head at={f0 + 4}>Us {hl('dost')} ko bhejo jiski reels copy hoti hain</Head>
  <Device scale={0.56} y={880}><IGReel bg={<Art />} user={U} /><div style={{position: 'absolute', inset: 0, transform: `translateY(${(1 - up) * 1200}px)`}}><IGShare sent={f >= 48 ? [4] : []} tapIndex={tapK(f, 40) ? 4 : -1} names={['rahul.edits', 'priya_creates', 'aman.tech', 'neha.vlogs', 'dost_creator', 'karan.reels']} /></div><Tap x={interpolate(f, [10, 38], [700, 540], CL)} y={interpolate(f, [10, 38], [1600, 1287], CL)} tap={tapK(f, 40)} /></Device>
</>); };

const SC: Scene[] = [[0, S1], [5.4, S2], [9.1, S3], [14.1, S4], [20.5, S5], [26.8, S6], [39.9, S7], [50.0, S8], [52.8, S9], [60.5, S10]];
export const ReelA = Reelmaker(SC, W, G);
