// What if life had fast travel? The party was next door.
export const meta = {
  question: 'Who would <em>YOU</em><br>walk 10 miles for? 💘',
  send: 'Send this to your best friend 💘',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:150px;left:40px;right:auto;width:900px;text-align:center"><div style="display:inline-block;padding:14px 56px 28px;border-radius:999px;background:radial-gradient(circle at 50% 30%,rgba(40,255,200,.95),rgba(0,90,160,.95));border:8px solid #fff;box-shadow:0 0 100px rgba(40,255,200,.8),0 14px 0 #00304a"><div style="font:700 italic 58px 'Liberation Serif';color:#00304a">what if life had</div><div style="font:700 150px 'Liberation Serif';line-height:.9;color:#fff;text-shadow:0 0 30px #00ffd0,5px 5px 0 #00304a">FAST TRAVEL?</div></div></div>`,
};
const H = 280, P = 120;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 250px 55px ${c}"></div>`;
// map panel with two pins and a distance line
const map = (S, { dist = '10.0 MI', near = false, btn = true, err = 0, p = 1, left = 70, top = 96 } = {}) => p <= 0 ? '' : `<div style="position:absolute;left:${left}px;top:${top}px;width:620px;padding:20px 24px 24px;border-radius:30px;background:linear-gradient(160deg,rgba(0,40,70,.95),rgba(20,0,60,.95));border:6px solid #2bffd0;box-shadow:0 0 70px #2bffd099;opacity:${Math.min(1, p * 3)}"><div style="font:900 34px 'Fira Sans';letter-spacing:4px;color:#2bffd0">🗺️ WORLD MAP</div><div style="position:relative;height:250px;margin-top:12px;border-radius:20px;background:repeating-linear-gradient(0deg,rgba(43,255,208,.12) 0 2px,transparent 2px 40px),repeating-linear-gradient(90deg,rgba(43,255,208,.12) 0 2px,transparent 2px 40px),#0a1a3a;overflow:hidden"><div style="position:absolute;left:60px;top:150px;font:64px Noto Color Emoji">🏠</div><div style="position:absolute;left:44px;top:220px;font:800 22px 'Fira Sans';color:#fff">YOU</div><div style="position:absolute;left:${near ? 150 : 470}px;top:${near ? 140 : 30}px;font:${70 + 8 * Math.sin(S.t * 6)}px Noto Color Emoji">📍</div><div style="position:absolute;left:${near ? 136 : 440}px;top:${near ? 220 : 110}px;font:800 22px 'Fira Sans';color:#ff7ad8">HER PARTY 🎉</div><div style="position:absolute;right:16px;bottom:12px;padding:6px 16px;border-radius:14px;background:#ff3d9a;font:900 34px 'Fira Sans';color:#fff">${dist}</div></div>${btn ? `<div style="margin-top:16px;padding:14px;border-radius:18px;text-align:center;font:900 46px 'Fira Sans',Noto Color Emoji;background:${err ? '#5a0b22' : '#2bffd0'};color:${err ? '#ff6a80' : '#00304a'};box-shadow:0 0 ${24 + 14 * Math.sin(S.t * 6)}px ${err ? '#ff2b4a' : '#2bffd0'}">${err ? '🚫 LOCKED' : '⚡ FAST TRAVEL'}</div>` : ''}</div>`;
const errBox = (p) => p <= 0 ? '' : `<div style="position:absolute;right:70px;top:96px;width:720px;padding:28px 36px;border-radius:26px;background:rgba(40,0,20,.95);border:7px solid #ff2b4a;box-shadow:0 0 90px #ff2b4acc;opacity:${Math.min(1, p * 3)};transform:scale(${0.8 + Math.min(1, p * 3) * 0.2}) translateX(${Math.sin(p * 40) * (1 - p) * 20}px)"><div style="font:900 60px 'Fira Sans',Noto Color Emoji;color:#ff2b4a">❌ ERROR</div><div style="font:800 46px 'Fira Sans',Noto Color Emoji;color:#fff;line-height:1.3">You can't fast travel<br>while <b style="color:#ffd23f">MOM 👀</b> is nearby.</div></div>`;
const phone = (S, p, { left = 70, top = 240 } = {}) => p <= 0 ? '' : `<div style="position:absolute;left:${left}px;top:${top}px;width:540px;padding:22px 24px 28px;border-radius:44px;background:#14082e;border:8px solid #2a1860;box-shadow:0 0 60px rgba(255,80,200,.6);opacity:${Math.min(1, p * 3)};transform:translateY(${(1 - Math.min(1, p * 3)) * 40}px)"><div style="font:800 30px 'Fira Sans',Noto Color Emoji;color:#ff9ad8;margin-bottom:14px">💘 HER</div><div style="display:inline-block;padding:18px 26px;border-radius:30px 30px 30px 8px;background:#ff3d9a;color:#fff;font:800 44px 'Poppins',Noto Color Emoji;line-height:1.2">come to my New Year party? 🎉</div></div>`;
const snow = (S, a = 1, n = 22) => [...Array(n)].map((_, i) => { const q = (S.t * 0.35 + i / n) % 1; return `<div style="position:absolute;left:${(i * 173) % 1900 + Math.sin(q * 6 + i) * 30}px;top:${q * 1100 - 50}px;font:${28 + i % 3 * 14}px Noto Color Emoji;opacity:${0.8 * a}">❄️</div>`; }).join('');
const ring = (S, p) => p <= 0 ? '' : `<div style="position:absolute;left:50%;top:46%;width:${300 + p * 900}px;height:${300 + p * 900}px;transform:translate(-50%,-50%) rotate(${S.t * 300}deg);border-radius:50%;border:18px dashed #2bffd0;box-shadow:0 0 80px #2bffd0,inset 0 0 80px #ff2bd6;opacity:${1 - p * 0.6}"></div>`;
const room = (S, W, k = 0.5) => { const { C, place, only, idle, night } = W; only('BED'); W.bloom.strength = 0.15; night(k); place(C.hero, 0.4, -1.0, 0.25); idle(C.hero, S.t); };
const holdPhone = C => { C.hero.armL.sh.rotation.set(-1.0, 0, 0.3); C.hero.armR.sh.rotation.set(-1.0, 0, -0.3); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -1.3; C.hero.head.rotation.x = 0.2; };
const partyRoom = (S, W) => { const { C, place, only, idle, homeState, party, dance } = W; only('HOME'); homeState({ open: 1, sky: '#2a2a7a' }); party(S.t);
  place(C.girl, H + 1.2, -2.2, -0.3); dance(C.girl, S.t); place(C.friend, H + 2.4, -2.6, -0.4); dance(C.friend, S.t, 1.3); };
export const lines = [
  (S, W) => { // hook: map already open, fast travel button glowing
    room(S, W, 0.5); const { C, lerp, shot } = W; holdPhone(C); S.mood = { hero: 'love' };
    shot([lerp(-1.6, -1.8, S.k), 2.7, lerp(5.6, 5.2, S.k)], [-1.3, 2.25, -1.0]);
    S.h += vig('rgba(43,255,208,.3)') + snow(S, 0.35, 10) + map(S, {});
  },
  (S, W) => { // she texted
    room(S, W, 0.6); const { C, lerp, shot, seg } = W; holdPhone(C); S.mood = { hero: 'love' };
    shot([lerp(-0.2, -0.5, S.k), 2.6, lerp(4.6, 4.2, S.k)], [-0.1, 2.1, -1.0]);
    S.h += vig('rgba(255,61,154,.3)') + phone(S, seg(S.lt, 0.1, 0.4)) + W.chip('📳 NEW MESSAGE', { right: 70, top: 96, col: '#ff3d9a' });
  },
  (S, W) => { // fast travel! right now!
    room(S, W, 0.6); const { C, lerp, shot, seg } = W; C.hero.armL.sh.rotation.set(0, 0, -2.6); C.hero.armR.sh.rotation.set(0, 0, 2.6); C.hero.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 8)) * 0.12;
    S.mood = { hero: 'happy' };
    shot([lerp(0.6, 0.4, S.k), 2.5, lerp(5.0, 4.6, S.k)], [0.4, 2.0, -1.0]);
    S.h += ring(S, seg(S.lt, 0.4, S.span)) + map(S, { p: 1, top: 96 }).replace('left:70px', 'left:auto;right:70px');
  },
  (S, W) => { // error: mom is nearby
    room(S, W, 0.6); const { C, place, idle, lerp, shot, seg, cross } = W; place(C.mom, -1.6, -1.8, 0.5); idle(C.mom, S.t, 2); cross(C.mom);
    C.hero.armL.sh.rotation.set(-0.3, 0, -1.2); C.hero.armR.sh.rotation.set(-0.3, 0, 1.2); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.5;
    S.mood = { hero: 'shocked', mom: 'angry' }; S.look = { mom: [0.3, 0] };
    shot([lerp(-0.3, -0.6, S.k), 2.8, lerp(5.8, 5.4, S.k)], [-0.6, 2.45, -1.3]);
    S.h += vig(`rgba(255,20,60,${0.3 + 0.12 * Math.sin(S.t * 10)})`) + map(S, { err: 1 }) .replace('top:96px', 'top:96px;transform:scale(.8);transform-origin:left top') + errBox(seg(S.lt, 0.1, 0.5));
  },
  (S, W) => { // fine, I'll walk
    const { C, place, only, parkMode, walk, lerp, shot, seg } = W; only('PARK'); parkMode(false); W.bloom.strength = 0.6;
    const k = seg(S.lt, 0, S.span); place(C.hero, P + lerp(-1.5, 1.5, k), 0.4, 1.0); walk(C.hero, S.t, 8); C.hero.armL.sh.rotation.x = Math.sin(S.t * 8) * 0.4; C.hero.armR.sh.rotation.x = -Math.sin(S.t * 8) * 0.4;
    S.mood = { hero: 'smug' };
    shot([P + lerp(-0.6, 1.6, k), 2.9, 7.0], [P + lerp(-1.2, 1.2, k), 2.3, 0.4]);
    S.h += snow(S, 0.6) + W.chip('🚶 WALKING… 10.0 MI', { left: 70, top: 96, col: '#2bffd0' }) + W.chip('⏱ ETA: 3 HOURS', { right: 70, top: 96, col: '#ffd23f' }).replace('padding', `opacity:${seg(S.lt, 0.9, 1.2)};padding`);
  },
  (S, W) => { // snow, traffic, dog chase
    const { C, place, only, parkMode, walk, lerp, shot, seg, dog } = W; only('PARK'); parkMode(false); W.bloom.strength = 0.6;
    const k = seg(S.lt, 0, S.span); place(C.hero, P + lerp(-0.6, 2.6, k), 0.6, 1.1); walk(C.hero, S.t, 16); C.hero.armL.sh.rotation.set(-1.4 + Math.sin(S.t * 16) * 0.5, 0, -0.3); C.hero.armR.sh.rotation.set(-1.4 - Math.sin(S.t * 16) * 0.5, 0, 0.3);
    dog(P + lerp(-2.4, 1.0, k), 1.0, 1.2, S.t, { mode: 'run', mood: 'angry' });
    S.mood = { hero: 'panic' };
    shot([P + lerp(-0.4, 1.6, k), 2.8, 7.2], [P + lerp(-0.8, 1.8, k), 2.1, 0.6]);
    S.h += snow(S, 1, 30) + vig(`rgba(255,40,60,${0.2 + 0.1 * Math.sin(S.t * 12)})`) + W.chip(`🚶 ${(lerp(9, 0.2, k)).toFixed(1)} MI LEFT`, { left: 70, top: 96, col: '#2bffd0' }) + W.chip('⚠️ ENEMY: DOG', { right: 70, top: 96, col: '#ff2b4a' });
  },
  (S, W) => { // twist: party next door the whole time
    partyRoom(S, W); const { C, place, idle, lerp, shot, seg } = W; place(C.hero, H - 0.9, -0.8, 0.4); idle(C.hero, S.t); C.hero.head.rotation.x = 0.2; C.hero.body.rotation.x = 0.15;
    C.hero.armL.sh.rotation.set(0.1, 0, 0.2); C.hero.armR.sh.rotation.set(0.1, 0, -0.2);
    S.mood = { hero: 'sad', girl: 'happy', friend: 'happy' };
    shot([H + lerp(0.2, -0.1, S.k), 2.8, lerp(5.6, 5.3, S.k)], [H + 0.1, 2.45, -1.6]);
    S.h += vig('rgba(255,43,214,.3)') + map(S, { near: true, dist: '0.01 MI', btn: false, p: seg(S.lt, 0.3, 0.6), left: 70, top: 96 }).replace('width:620px', 'width:620px;transform:scale(.72);transform-origin:left top') + W.chip('📍 NEXT DOOR', { right: 70, top: 96, col: '#ffd23f' }).replace('padding', `opacity:${seg(S.lt, 1.0, 1.3)};padding`);
  },
  (S, W) => { // bro, she is your neighbor
    partyRoom(S, W); const { C, place, idle, lerp, shot, seg } = W;
    place(C.friend, H + 0.2, -1.2, 0.3); idle(C.friend, S.t, 1); C.friend.armR.sh.rotation.set(-1.6, 0, 0.6); C.friend.armR.el.rotation.x = -1.6; C.friend.armL.sh.rotation.set(0, 0, -1.8);
    place(C.hero, H - 1.1, -0.9, 0.6); idle(C.hero, S.t); C.hero.head.rotation.x = 0.15;
    S.mood = { friend: 'shocked', hero: 'nervous', girl: 'love' }; S.look = { friend: [-0.4, 0], hero: [0.4, 0] };
    shot([H + lerp(-0.6, -0.8, S.k), 2.7, lerp(5.2, 4.9, S.k)], [H - 0.5, 2.2, -1.2]);
    S.h += vig('rgba(43,255,208,.28)') + W.chip('🏠 ➡️ 🏠 DISTANCE: 12 STEPS', { left: 70, top: 96, col: '#ffd23f' }).replace('padding', `opacity:${seg(S.lt, 0.3, 0.6)};padding`);
  },
];
export function endScene(S, W) { partyRoom(S, W); const { C, place, idle } = W; place(C.hero, 280 - 0.4, -1.0, 0.3); W.dance(C.hero, S.t, 0.7); W.pose(C.hero, S.t, { mood: 'happy' }); W.pose(C.girl, S.t, { mood: 'love' }); W.pose(C.friend, S.t, { mood: 'happy' }); W.shot([280 + 0.4, 2.6, 5.6], [280 + 0.6, 2.0, -1.6], 1.0, 0.02); }
