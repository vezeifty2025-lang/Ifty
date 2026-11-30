// Social UI kit: faithful recreations of app screens with FICTIONAL data (no real accounts).
// Coordinates: every screen is drawn for a 1080x1920 phone screen; scale the wrapper to fit.
import React from 'react';

export const IG = {grad: 'linear-gradient(45deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)', blue: '#0095f6', red: '#ff3040'};
const F = 'Inter, InterSB, system-ui';
const Icon = {
  heart: (fill = 'none', c = '#fff', s = 84) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.3 3.2 4.5 7 4.5c2 0 3.6 1.1 5 2.8 1.4-1.7 3-2.8 5-2.8 3.8 0 6.1 3.8 4.6 7.3C19.5 16.4 12 21 12 21z" fill={fill} stroke={fill === 'none' ? c : fill} strokeWidth={1.8} strokeLinejoin="round" /></svg>,
  comment: (c = '#fff', s = 84) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20l1.2-4.1A8.5 8.5 0 1 1 20.5 11.5z" fill="none" stroke={c} strokeWidth={1.8} strokeLinejoin="round" /></svg>,
  send: (c = '#fff', s = 84) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M21.5 3 10.2 14.3M21.5 3l-7 18-4.3-6.7L3.5 10z" fill="none" stroke={c} strokeWidth={1.8} strokeLinejoin="round" /></svg>,
  save: (c = '#fff', s = 84) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V3.5h14z" fill="none" stroke={c} strokeWidth={1.8} strokeLinejoin="round" /></svg>,
  more: (c = '#fff', s = 70) => <svg width={s} height={s} viewBox="0 0 24 24">{[5, 12, 19].map((x) => <circle key={x} cx={x} cy={12} r={1.6} fill={c} />)}</svg>,
  cam: (c = '#fff', s = 70) => <svg width={s} height={s} viewBox="0 0 24 24"><rect x={3} y={6} width={18} height={14} rx={3} fill="none" stroke={c} strokeWidth={1.8} /><circle cx={12} cy={13} r={3.6} fill="none" stroke={c} strokeWidth={1.8} /><path d="M8.5 6l1.5-2.5h4L15.5 6" fill="none" stroke={c} strokeWidth={1.8} /></svg>,
  home: (c = '#fff', s = 70) => <svg width={s} height={s} viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z" fill="none" stroke={c} strokeWidth={1.8} strokeLinejoin="round" /></svg>,
  search: (c = '#fff', s = 70) => <svg width={s} height={s} viewBox="0 0 24 24"><circle cx={10.5} cy={10.5} r={6.5} fill="none" stroke={c} strokeWidth={1.8} /><path d="m15.5 15.5 5 5" stroke={c} strokeWidth={1.8} strokeLinecap="round" /></svg>,
  reels: (c = '#fff', s = 70) => <svg width={s} height={s} viewBox="0 0 24 24"><rect x={3} y={3} width={18} height={18} rx={5} fill="none" stroke={c} strokeWidth={1.8} /><path d="M3 8.5h18M8 3l3 5.5M13.5 3l3 5.5" stroke={c} strokeWidth={1.6} /><path d="M10 12v5l4.5-2.5z" fill={c} /></svg>,
  plus: (c = '#fff', s = 70) => <svg width={s} height={s} viewBox="0 0 24 24"><rect x={3} y={3} width={18} height={18} rx={5} fill="none" stroke={c} strokeWidth={1.8} /><path d="M12 8v8M8 12h8" stroke={c} strokeWidth={1.8} strokeLinecap="round" /></svg>,
};
export {Icon};
const Avatar: React.FC<{s?: number; e?: string; ring?: boolean; bg?: string}> = ({s = 80, e = '🙂', ring, bg = '#ddd'}) => (
  <div style={{width: s, height: s, borderRadius: s, padding: ring ? 5 : 0, background: ring ? IG.grad : 'transparent', boxSizing: 'border-box'}}>
    <div style={{width: '100%', height: '100%', borderRadius: s, background: bg, border: ring ? '4px solid #000' : 'none', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: s * 0.5}}>{e}</div>
  </div>);

// ---------- INSTAGRAM REEL VIEWER ----------
export const IGReel: React.FC<{bg?: React.ReactNode; likes?: string; comments?: string; shares?: string; liked?: boolean; user?: string; caption?: string; following?: boolean; hl?: 'like' | 'comment' | 'send' | 'save' | null; time?: string}> = ({bg, likes = '1,204', comments = '48', shares = '12', liked, user = 'chartbyifty', caption = 'Reel ka asli signal… 👀', following, hl = null, time = '9:41'}) => {
  const ring = (on: boolean) => on ? {filter: 'drop-shadow(0 0 18px #FFD60A)', transform: 'scale(1.18)'} : {};
  return (<div style={{position: 'absolute', inset: 0, background: '#000', overflow: 'hidden', fontFamily: F, color: '#fff'}}>
    <div style={{position: 'absolute', inset: 0}}>{bg ?? <div style={{width: '100%', height: '100%', background: 'linear-gradient(160deg,#3a3d4a,#14151a)'}} />}</div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 420, background: 'linear-gradient(rgba(0,0,0,0.45),transparent)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 900, background: 'linear-gradient(transparent,rgba(0,0,0,0.65))'}} />
    <div style={{position: 'absolute', left: 50, right: 50, top: 30, display: 'flex', justifyContent: 'space-between', fontSize: 40, fontWeight: 600}}><span>{time}</span><span>▮▮▮ ◔ ▭</span></div>
    <div style={{position: 'absolute', left: 50, right: 50, top: 130, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}><span style={{fontSize: 62, fontWeight: 800}}>Reels ⌄</span>{Icon.cam()}</div>
    <div style={{position: 'absolute', right: 34, bottom: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 46, fontSize: 34, fontWeight: 600}}>
      <div style={{textAlign: 'center', ...ring(hl === 'like')}}>{Icon.heart(liked ? IG.red : 'none')}<div>{likes}</div></div>
      <div style={{textAlign: 'center', ...ring(hl === 'comment')}}>{Icon.comment()}<div>{comments}</div></div>
      <div style={{textAlign: 'center', ...ring(hl === 'send')}}>{Icon.send()}<div>{shares}</div></div>
      <div style={{textAlign: 'center', ...ring(hl === 'save')}}>{Icon.save()}</div>
      {Icon.more()}
      <div style={{width: 76, height: 76, borderRadius: 16, border: '4px solid #fff', background: '#333'}} />
    </div>
    <div style={{position: 'absolute', left: 40, right: 200, bottom: 330}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 22}}><Avatar s={86} e="📈" bg="#FFD60A" /><span style={{fontSize: 42, fontWeight: 700}}>{user}</span>
        <span style={{fontSize: 36, fontWeight: 700, border: following ? 'none' : '3px solid #fff', background: following ? 'rgba(255,255,255,0.25)' : 'transparent', padding: '6px 24px', borderRadius: 14}}>{following ? 'Following' : 'Follow'}</span></div>
      <div style={{fontSize: 38, marginTop: 22, lineHeight: 1.3}}>{caption}</div>
      <div style={{fontSize: 34, marginTop: 18, opacity: 0.9}}>♫ Original audio · {user}</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 200, background: '#000', display: 'flex', justifyContent: 'space-around', alignItems: 'center', borderTop: '1px solid #222'}}>{Icon.home()}{Icon.search()}{Icon.plus()}{Icon.reels()}<Avatar s={70} e="📈" bg="#FFD60A" /></div>
  </div>);
};

// ---------- INSTAGRAM SHARE SHEET ----------
export const IGShare: React.FC<{sent?: number[]; names?: string[]; tapIndex?: number}> = ({sent = [], names = ['rahul.edits', 'priya_creates', 'aman.tech', 'neha.vlogs', 'dost_creator', 'karan.reels'], tapIndex = -1}) => (
  <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 1200, background: '#262626', borderRadius: '48px 48px 0 0', fontFamily: F, color: '#fff', padding: '30px 40px', boxSizing: 'border-box'}}>
    <div style={{width: 110, height: 10, borderRadius: 5, background: '#555', margin: '0 auto 30px'}} />
    <div style={{height: 96, borderRadius: 24, background: '#363636', display: 'flex', alignItems: 'center', gap: 20, padding: '0 30px', fontSize: 38, color: '#a8a8a8'}}>{Icon.search('#a8a8a8', 50)}Search</div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '46px 20px', marginTop: 50}}>
      {names.map((n, i) => <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, transform: i === tapIndex ? 'scale(0.92)' : 'none'}}>
        <div style={{position: 'relative'}}><Avatar s={170} e={['😎', '🙂', '🤓', '😄', '🧑‍💻', '😃'][i % 6]} bg={['#fde68a', '#bfdbfe', '#bbf7d0', '#fecaca', '#ddd6fe', '#fed7aa'][i % 6]} />
          {sent.includes(i) && <div style={{position: 'absolute', right: -6, bottom: -6, width: 62, height: 62, borderRadius: 31, background: IG.blue, border: '6px solid #262626', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, fontWeight: 800}}>✓</div>}</div>
        <span style={{fontSize: 30, color: '#f5f5f5'}}>{n}</span></div>)}
    </div>
    <div style={{position: 'absolute', left: 40, right: 40, bottom: 60, height: 110, borderRadius: 22, background: sent.length ? IG.blue : '#1a4c72', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 42, fontWeight: 700}}>{sent.length ? `Send separately (${sent.length})` : 'Send'}</div>
  </div>);

// ---------- INSTAGRAM REEL INSIGHTS ----------
export const IGInsights: React.FC<{views?: string; reached?: string; skip?: string; watch?: string; likes?: string; comments?: string; shares?: string; saves?: string; hl?: string; retention?: number[]}> = ({views = '1,240', reached = '1,018', skip = '68%', watch = '4s', likes = '1,204', comments = '48', shares = '12', saves = '31', hl, retention = [1, 0.46, 0.38, 0.33, 0.3, 0.28, 0.26, 0.25]}) => {
  const Row: React.FC<{k: string; v: string}> = ({k, v}) => (<div style={{display: 'flex', justifyContent: 'space-between', padding: '26px 0', fontSize: 40, background: hl === k ? 'rgba(255,214,10,0.18)' : 'transparent', borderRadius: 14, paddingLeft: hl === k ? 16 : 0, paddingRight: hl === k ? 16 : 0}}><span>{k}</span><span style={{fontWeight: 700}}>{v}</span></div>);
  const pts = retention.map((r, i) => `${(i / (retention.length - 1)) * 960},${20 + (1 - r) * 260}`).join(' ');
  return (<div style={{position: 'absolute', inset: 0, background: '#000', fontFamily: F, color: '#fff', padding: '150px 50px 0', boxSizing: 'border-box'}}>
    <div style={{display: 'flex', alignItems: 'center', gap: 30, fontSize: 52, fontWeight: 800}}><span>←</span>Reel insights</div>
    <div style={{display: 'flex', gap: 26, marginTop: 40}}><div style={{width: 200, height: 300, borderRadius: 16, background: 'linear-gradient(160deg,#3a3d4a,#14151a)'}} /><div style={{fontSize: 34, color: '#a8a8a8', lineHeight: 1.5}}>Reel ka asli signal… 👀<br />25 Nov · Duration 0:51</div></div>
    <div style={{fontSize: 44, fontWeight: 800, marginTop: 50}}>Overview</div>
    <Row k="Views" v={views} /><Row k="Accounts reached" v={reached} /><Row k="Skip rate" v={skip} /><Row k="Average watch time" v={watch} />
    <div style={{fontSize: 36, color: '#a8a8a8', marginTop: 20}}>Retention</div>
    <svg width={980} height={300} style={{marginTop: 10}}><polyline points={pts} fill="none" stroke={IG.blue} strokeWidth={6} /><polyline points={`0,300 ${pts} 960,300`} fill="rgba(0,149,246,0.15)" stroke="none" /></svg>
    <div style={{fontSize: 44, fontWeight: 800, marginTop: 30}}>Interactions</div>
    <Row k="Likes" v={likes} /><Row k="Comments" v={comments} /><Row k="Shares" v={shares} /><Row k="Saves" v={saves} />
  </div>);
};

// ---------- INSTAGRAM PROFILE HEADER ----------
export const IGProfile: React.FC<{posts?: string; followers?: string; following?: string; user?: string}> = ({posts = '86', followers = '1,203', following = '210', user = 'chartbyifty'}) => (
  <div style={{position: 'absolute', inset: 0, background: '#000', fontFamily: F, color: '#fff', padding: '150px 50px', boxSizing: 'border-box'}}>
    <div style={{fontSize: 56, fontWeight: 800}}>{user} ⌄</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 60, marginTop: 50}}><Avatar s={230} e="📈" ring bg="#FFD60A" />
      {[[posts, 'posts'], [followers, 'followers'], [following, 'following']].map(([n, l], i) => <div key={i} style={{textAlign: 'center'}}><div style={{fontSize: 54, fontWeight: 800}}>{n}</div><div style={{fontSize: 34}}>{l}</div></div>)}</div>
    <div style={{fontSize: 38, fontWeight: 700, marginTop: 40}}>Chart by Ifty</div><div style={{fontSize: 36, color: '#ddd', marginTop: 8}}>Creator tips · Hinglish 🇮🇳</div>
    <div style={{display: 'flex', gap: 20, marginTop: 40}}>{['Edit profile', 'Share profile'].map((b) => <div key={b} style={{flex: 1, height: 90, borderRadius: 18, background: '#363636', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, fontWeight: 700}}>{b}</div>)}</div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 6, marginTop: 60}}>{Array.from({length: 9}).map((_, i) => <div key={i} style={{height: 420, background: ['#2b2d38', '#3a2b2b', '#2b3a33'][i % 3]}} />)}</div>
  </div>);

// ---------- TIKTOK FOR YOU ----------
export const TikTok: React.FC<{bg?: React.ReactNode; likes?: string; comments?: string; saves?: string; shares?: string; user?: string; caption?: string}> = ({bg, likes = '12.4K', comments = '318', saves = '902', shares = '1,104', user = '@chartbyifty', caption = 'Reel ka asli signal 👀 #creatortips'}) => (
  <div style={{position: 'absolute', inset: 0, background: '#000', fontFamily: F, color: '#fff', overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0}}>{bg ?? <div style={{width: '100%', height: '100%', background: 'linear-gradient(160deg,#25232e,#0d0c12)'}} />}</div>
    <div style={{position: 'absolute', top: 130, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 50, fontSize: 44, fontWeight: 700}}><span style={{opacity: 0.6}}>Following</span><span style={{borderBottom: '6px solid #fff', paddingBottom: 10}}>For You</span></div>
    <div style={{position: 'absolute', right: 30, bottom: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 44, fontSize: 32, fontWeight: 700}}>
      <div style={{position: 'relative'}}><Avatar s={110} e="📈" bg="#FFD60A" /><div style={{position: 'absolute', left: 34, bottom: -20, width: 42, height: 42, borderRadius: 21, background: '#fe2c55', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34}}>+</div></div>
      {[['♥', likes], ['💬', comments], ['🔖', saves], ['↪', shares]].map(([i, n]) => <div key={n} style={{textAlign: 'center'}}><div style={{fontSize: 80}}>{i}</div>{n}</div>)}
      <div style={{width: 96, height: 96, borderRadius: 48, background: 'conic-gradient(#333,#111,#333)', border: '14px solid #222'}} />
    </div>
    <div style={{position: 'absolute', left: 40, right: 220, bottom: 300, fontSize: 40}}><div style={{fontWeight: 800}}>{user}</div><div style={{marginTop: 14, lineHeight: 1.3}}>{caption}</div><div style={{marginTop: 14, fontSize: 34}}>♫ original sound</div></div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 190, background: '#000', display: 'flex', justifyContent: 'space-around', alignItems: 'center', fontSize: 30}}>{['Home', 'Friends', '＋', 'Inbox', 'Profile'].map((x) => <span key={x} style={x === '＋' ? {background: '#fff', color: '#000', padding: '10px 36px', borderRadius: 16, fontSize: 50, boxShadow: '-6px 0 0 #25f4ee, 6px 0 0 #fe2c55'} : {}}>{x}</span>)}</div>
  </div>);

// ---------- YOUTUBE SHORTS ----------
export const YTShorts: React.FC<{bg?: React.ReactNode; likes?: string; comments?: string; user?: string; title?: string}> = ({bg, likes = '8.2K', comments = '214', user = '@chartbyifty', title = 'Reel ka asli signal 👀'}) => (
  <div style={{position: 'absolute', inset: 0, background: '#0f0f0f', fontFamily: F, color: '#fff', overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0}}>{bg ?? <div style={{width: '100%', height: '100%', background: 'linear-gradient(160deg,#2a2a2a,#0f0f0f)'}} />}</div>
    <div style={{position: 'absolute', right: 36, bottom: 360, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 46, fontSize: 30}}>
      {[['👍', likes], ['👎', 'Dislike'], ['💬', comments], ['↪', 'Share'], ['⟳', 'Remix']].map(([i, n]) => <div key={n} style={{textAlign: 'center'}}><div style={{width: 110, height: 110, borderRadius: 55, background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 54}}>{i}</div><div style={{marginTop: 8}}>{n}</div></div>)}
    </div>
    <div style={{position: 'absolute', left: 40, right: 220, bottom: 320}}><div style={{display: 'flex', alignItems: 'center', gap: 20, fontSize: 38, fontWeight: 700}}><Avatar s={80} e="📈" bg="#FFD60A" />{user}<span style={{background: '#fff', color: '#0f0f0f', padding: '10px 26px', borderRadius: 40, fontSize: 32}}>Subscribe</span></div><div style={{marginTop: 20, fontSize: 40}}>{title}</div></div>
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 190, background: '#0f0f0f', display: 'flex', justifyContent: 'space-around', alignItems: 'center', fontSize: 30, borderTop: '1px solid #272727'}}>{['Home', 'Shorts', '＋', 'Subscriptions', 'You'].map((x) => <span key={x} style={x === 'Shorts' ? {fontWeight: 800} : {opacity: 0.8}}>{x}</span>)}</div>
  </div>);

// ---------- FACEBOOK REEL ----------
export const FBReel: React.FC<{bg?: React.ReactNode; likes?: string; comments?: string; shares?: string; page?: string; caption?: string}> = ({bg, likes = '2.1K', comments = '96', shares = '340', page = 'Chart by Ifty', caption = 'Reel ka asli signal 👀'}) => (
  <div style={{position: 'absolute', inset: 0, background: '#000', fontFamily: F, color: '#fff', overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0}}>{bg ?? <div style={{width: '100%', height: '100%', background: 'linear-gradient(160deg,#1c2b4a,#0a0f1c)'}} />}</div>
    <div style={{position: 'absolute', left: 40, right: 40, top: 130, display: 'flex', justifyContent: 'space-between', fontSize: 52, fontWeight: 800}}><span>Reels</span><span>⌕ 👤</span></div>
    <div style={{position: 'absolute', right: 36, bottom: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 46, fontSize: 32, fontWeight: 600}}>{[['👍', likes], ['💬', comments], ['↪', shares], ['⋯', '']].map(([i, n], j) => <div key={j} style={{textAlign: 'center'}}><div style={{fontSize: 76}}>{i}</div>{n}</div>)}</div>
    <div style={{position: 'absolute', left: 40, right: 200, bottom: 320}}><div style={{display: 'flex', alignItems: 'center', gap: 20, fontSize: 40, fontWeight: 700}}><Avatar s={86} e="📈" bg="#FFD60A" />{page} · <span style={{color: '#4599ff'}}>Follow</span></div><div style={{marginTop: 20, fontSize: 38}}>{caption}</div></div>
  </div>);

// ---------- INSTAGRAM DM CHAT (colours/specs ported from MiniMock, MIT, github.com/minianon/MiniMock) ----------
export const IGDM: React.FC<{name?: string; msgs: {me?: boolean; text?: string; reel?: boolean; at?: number}[]; f?: number}> = ({name = 'dost_creator', msgs, f = 999}) => (
  <div style={{position: 'absolute', inset: 0, background: '#000', fontFamily: F, color: '#fff'}}>
    <div style={{position: 'absolute', left: 0, right: 0, top: 120, height: 150, display: 'flex', alignItems: 'center', gap: 26, padding: '0 40px', borderBottom: '1px solid #262626'}}>
      <span style={{fontSize: 60}}>‹</span><Avatar s={100} e="🧑‍💻" bg="#ddd6fe" />
      <div><div style={{fontSize: 42, fontWeight: 700}}>{name} <span style={{color: '#3797f0'}}>✔</span></div><div style={{fontSize: 30, color: '#a8a8a8'}}>Active now</div></div>
      <span style={{marginLeft: 'auto', fontSize: 50}}>📞 📹</span></div>
    <div style={{position: 'absolute', left: 30, right: 30, top: 320, display: 'flex', flexDirection: 'column', gap: 22}}>
      {msgs.filter((m) => (m.at ?? 0) <= f).map((m, i) => <div key={i} style={{alignSelf: m.me ? 'flex-end' : 'flex-start', maxWidth: 700}}>
        {m.reel ? <div style={{width: 420, height: 620, borderRadius: 22, overflow: 'hidden', background: 'linear-gradient(160deg,#4b4f63,#15161c)', position: 'relative'}}>
          <div style={{position: 'absolute', left: 20, top: 20, display: 'flex', alignItems: 'center', gap: 14, fontSize: 30, fontWeight: 700}}><Avatar s={60} e="📈" bg="#FFD60A" />chartbyifty</div>
          <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 70, fontWeight: 800, textAlign: 'center'}}>MY<br />REEL 🎬</div>
          <div style={{position: 'absolute', right: 20, top: 20}}>{Icon.reels('#fff', 50)}</div></div>
          : <div style={{background: m.me ? '#3797f0' : '#262626', color: '#fff', fontSize: 40, padding: '22px 30px', borderRadius: 44}}>{m.text}</div>}
      </div>)}
    </div>
    <div style={{position: 'absolute', left: 30, right: 30, bottom: 60, height: 110, borderRadius: 55, background: '#262626', display: 'flex', alignItems: 'center', padding: '0 40px', fontSize: 38, color: '#a8a8a8'}}>📷  Message...</div>
  </div>);

// Phone frame: iPhone 16 Pro style (titanium rails, Dynamic Island, side buttons, USB-C chin).
// Design ported from frameOS PhoneFrame.tsx (MIT, github.com/Daniel-wambua/frameOS), scaled for a 1080x1920 screen.
export const Device: React.FC<{children: React.ReactNode; scale?: number; x?: number; y?: number; zoom?: number; zx?: number; zy?: number; dark?: boolean}> = ({children, scale = 0.5, x = 540, y = 960, zoom = 1, zx = 540, zy = 960, dark = true}) => {
  const body = dark ? '#2b2b2d' : '#a9aaac', rail = dark ? '#3e3e42' : '#c8c9cb', btn = dark ? '#222224' : '#9a9b9d';
  const BS = 36, BT = 42, BB = 60, R = 174; // bezels/radius in screen px (frameOS 12/14/20/58 x3)
  const W = 1080 + BS * 2, H = 1920 + BT + BB;
  const b = (side: 'left' | 'right', top: string, h: number) => <div style={{position: 'absolute', [side]: -12, top, width: 12, height: h, borderRadius: side === 'left' ? '6px 0 0 6px' : '0 6px 6px 0', background: btn, boxShadow: 'inset 0 3px 0 rgba(255,255,255,0.06)'}} />;
  return (<div style={{position: 'absolute', left: x - (W * scale) / 2, top: y - (H * scale) / 2, width: W * scale, height: H * scale}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `scale(${scale})`, transformOrigin: '0 0'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: R, background: body, boxShadow: `inset 0 0 0 3px ${rail}, inset 0 3px 0 rgba(255,255,255,0.07), 0 0 0 3px rgba(0,0,0,0.75), 0 24px 60px -12px rgba(0,0,0,0.65), 0 120px 240px -36px rgba(0,0,0,0.95)`}}>
        {b('left', '14%', 84)}{b('left', '22%', 132)}{b('left', '33%', 132)}{b('right', '28%', 216)}
      </div>
      <div style={{position: 'absolute', left: BS, top: BT, width: 1080, height: 1920, borderRadius: R - 24, overflow: 'hidden', background: '#000'}}>
        <div style={{position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: `${zx}px ${zy}px`}}>{children}</div>
        <div style={{position: 'absolute', left: 540 - 165, top: 24, width: 330, height: 96, borderRadius: 60, background: '#0a0a0a', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 40, boxSizing: 'border-box'}}><div style={{width: 30, height: 30, borderRadius: 15, background: '#1a1a1a', boxShadow: 'inset 0 0 0 6px rgba(255,255,255,0.10)'}} /></div>
        <div style={{position: 'absolute', left: 540 - 200, bottom: 20, width: 400, height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.5)'}} />
      </div>
    </div>
  </div>);
};
