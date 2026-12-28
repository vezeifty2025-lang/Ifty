// What if New Year plans had a ready check? Squad 5/5 ready. Max: "Sorry man, I'm sick tonight." One by one they cancel, 0/5. Hero: "Just me and the TV again." 11:59 doorbell: all four in party hats with pizza. Max: "We cancelled the party. Not you!" Hero: "Ready check. Five out of five!"
export const meta = {
  question: 'Who in <em>YOUR</em> squad would<br>show up at 11:59? 🎉',
  send: 'Send this to your squad 🍕',
  thumb: p => `<div class="thumb" style="opacity:${p};top:40px;left:60px;right:auto;width:1100px;text-align:left"><div style="display:block"><div style="display:inline-block;padding:8px 32px;background:#00e0ff;border-radius:10px;font:bold 44px 'Latin Modern Sans Demi Cond';color:#14002e;letter-spacing:2px;white-space:nowrap;transform:skewX(-8deg);box-shadow:0 0 40px #00e0ff">WHAT IF NEW YEAR PLANS HAD A</div></div><div style="display:block;margin-top:10px"><div style="display:inline-block;padding:0 40px 10px;border-radius:14px;background:#14002e;border:8px solid #3dff9a;box-shadow:0 0 90px rgba(61,255,154,.8),12px 12px 0 #ff2bd6;transform:skewX(-8deg)"><div style="font:bold 150px 'Latin Modern Sans Demi Cond';line-height:1.05;color:#3dff9a;text-shadow:0 0 30px #3dff9a">READY CHECK?</div></div></div></div>`,
};
const P = 120, H = 280;
const F = "'Latin Modern Sans Demi Cond'";
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
const SQUAD = [['YOU', '#ff8a1f'], ['MAX', '#3dff9a'], ['LEO', '#00b4ff'], ['SAM', '#ff3d5a'], ['JAY', '#b46bff']];
const WHY = ['', 'sick 🤒', 'too tired 😴', 'mom said no 🙅', 'wifi lag 📶'];
// ready panel: st per row: 1 ready, 0 waiting, -1 cancelled
const ready = (S, { st = [1, 1, 1, 1, 1], side = 'left', top = 64, gold = false, flip = -1 } = {}) => { const n = st.filter(x => x === 1).length; const c = gold ? '#ffd23f' : n === 5 ? '#3dff9a' : n === 0 ? '#ff3d5a' : '#00e0ff';
  return `<div style="position:absolute;${side}:64px;top:${top}px;width:560px;padding:16px 24px 18px;border-radius:24px;white-space:nowrap;background:linear-gradient(160deg,rgba(10,8,48,.95),rgba(40,10,80,.94));border:6px solid ${c};box-shadow:0 0 ${44 + 16 * Math.sin(S.t * 6)}px ${c}">`
  + `<div style="display:flex;justify-content:space-between;align-items:baseline;font:bold 36px ${F};letter-spacing:3px;color:${c}"><span>🎉 NYE SQUAD</span><span style="font-size:64px;color:#fff;text-shadow:0 0 20px ${c}">${n}/5</span></div>`
  + SQUAD.map(([nm, col], i) => { const s = st[i]; const f = i === flip ? 1 + 0.15 * Math.sin(S.t * 30) : 1;
    return `<div style="display:flex;align-items:center;gap:14px;font:bold 40px ${F};padding:6px 14px;margin:6px 0;border-radius:14px;background:${s === -1 ? 'rgba(255,61,90,.18)' : 'rgba(255,255,255,.08)'};transform:scale(${f})"><span style="width:44px;height:44px;border-radius:50%;background:${col};box-shadow:0 0 14px ${col}"></span><span style="color:#fff">${nm}</span><span style="margin-left:auto;font-size:32px;color:#ff9aa8">${s === -1 ? WHY[i] : ''}</span><span style="width:54px;text-align:center;font-size:40px;color:${s === 1 ? '#3dff9a' : s === -1 ? '#ff3d5a' : '#888'}">${s === 1 ? '✔' : s === -1 ? '✖' : '…'}</span></div>`; }).join('') + `</div>`; };
const fireworks = (S, a = 1) => [...Array(7)].map((_, i) => { const q = (S.t * 0.55 + i / 7) % 1; const c = ['#ff3d9a', '#00e0ff', '#ffe14a', '#3dff9a', '#b46bff'][i % 5]; return `<div style="position:absolute;left:${180 + (i * 263) % 1560}px;top:${90 + (i * 97) % 300}px;width:${40 + q * 220}px;height:${40 + q * 220}px;margin:-${20 + q * 110}px 0 0 -${20 + q * 110}px;border-radius:50%;border:6px dotted ${c};box-shadow:0 0 40px ${c};opacity:${a * (1 - q)}"></div>`; }).join('');
const park = (S, W) => { W.only('PARK'); W.parkMode(true); };
const home = (S, W, k = 0.55, open = 0) => { W.only('HOME'); W.homeState({ open, sky: '#2a1a6a' }); W.night(k); };
const solo = (S, W) => { W.place(W.C.hero, H + 2.0, -2.95, 0, { seated: true }); W.idle(W.C.hero, S.t, 1); };
const thumbs = (ch, s = 1) => { ch.armR.sh.rotation.set(-1.2, 0, -0.3 * s); ch.armR.el.rotation.x = -1.2; };
export const lines = [
  (S, W) => { // hook: ready check panel already on screen, 5/5 green, hero excited on the couch with party decor
    home(S, W, 0.7); solo(S, W); W.PARTY.visible = true; const { C, lerp, shot } = W;
    C.hero.armL.sh.rotation.set(0, 0, -2.5); C.hero.armR.sh.rotation.set(0, 0, 2.5); C.hero.armL.el.rotation.x = C.hero.armR.el.rotation.x = -0.5 - 0.2 * Math.sin(S.t * 8);
    S.mood = { hero: 'happy' }; S.look = { hero: [-0.2, 0] };
    shot([H + lerp(1.6, 1.8, S.k), 2.9, lerp(4.6, 4.3, S.k)], [H + 1.6, 3.1, -2.9]);
    S.h += vig('rgba(61,255,154,.2)') + ready(S, { st: [1, 1, 1, 1, 1] }).replace('left:64px', 'right:64px').replace('top:64px', 'top:auto;bottom:150px');
  },
  (S, W) => { // squad: five out of five ready (park, everyone thumbs up)
    park(S, W); const { C, place, idle, lerp, shot, seg } = W;
    [['hero', 0.4], ['friend', 1.4], ['quiet', 2.4], ['bully', 3.4], ['heroP', 4.4]].forEach(([k, x], i) => { place(C[k], P + x, -1.4 - (i % 2) * 0.5, -0.1 * (x - 2.4)); idle(C[k], S.t, i); if (seg(S.lt, 0.15 * i, 0.15 * i + 0.3) > 0.5) thumbs(C[k]); });
    S.mood = { hero: 'happy', friend: 'happy', quiet: 'happy', bully: 'smug', heroP: 'happy' };
    shot([P + lerp(1.2, 1.4, S.k), 3.0, lerp(7.4, 7.0, S.k)], [P + 1.0, 2.35, -1.6]);
    const k = Math.floor(seg(S.lt, 0, 1.0) * 5.01);
    S.h += ready(S, { st: [0, 1, 2, 3, 4].map(i => i < k ? 1 : 0) });
  },
  (S, W) => { // max: sorry man, I'm sick tonight (fake cough, phone)
    park(S, W); const { C, place, idle, lerp, shot } = W; place(C.friend, P + 1.2, -1.4, -0.2); idle(C.friend, S.t, 1); W.FPHONE.visible = true;
    C.friend.armL.sh.rotation.set(-1.9, 0, 0.5); C.friend.armL.el.rotation.x = -1.6 - 0.15 * Math.sin(S.t * 14);
    S.mood = { friend: 'nervous' }; S.look = { friend: [-0.15, 0] };
    shot([P + lerp(0.3, 0.1, S.k), 2.6, lerp(4.9, 4.5, S.k)], [P + 0.3, 2.25, -1.4]);
    S.h += ready(S, { st: [1, -1, 1, 1, 1], flip: 1 }) + W.chip('🤥 FAKE COUGH DETECTED', { right: 70, top: 70, col: '#ffd23f' }).replace('padding', `opacity:${W.seg(S.lt, 0.8, 1.2)};padding`);
  },
  (S, W) => { // one by one they cancel. zero out of five
    home(S, W, 0.5); solo(S, W); const { C, lerp, shot, seg } = W;
    S.mood = { hero: 'shocked' }; S.look = { hero: [-0.3, 0] };
    shot([H + lerp(1.0, 1.2, S.k), 2.9, lerp(5.0, 4.6, S.k)], [H + 1.1, 2.65, -2.9]);
    const k = Math.floor(seg(S.lt, 0.1, 2.0) * 4.01); const st = [k >= 4 ? -1 : 1, -1, k >= 1 ? -1 : 1, k >= 2 ? -1 : 1, k >= 3 ? -1 : 1];
    S.h += vig(`rgba(255,40,80,${0.15 + 0.1 * Math.sin(S.t * 10)})`) + ready(S, { st, flip: [1, 2, 3, 4, 0][Math.min(4, k)] });
  },
  (S, W) => { // hero: cool. just me and the tv again (alone, dark)
    home(S, W, 0.4); solo(S, W); const { C, lerp, shot } = W; C.hero.head.rotation.x = 0.15; W.cross(C.hero);
    S.mood = { hero: 'sad' }; S.look = { hero: [0, -0.1] };
    shot([H + lerp(2.3, 2.1, S.k), 2.6, lerp(4.2, 3.8, S.k)], [H + 2.0, 2.2, -2.9]);
    S.h += vig('rgba(0,120,255,.3)') + W.chip('📺 SOLO MODE', { left: 70, top: 70, col: '#00b4ff' }) + W.chip('🎆 0/5', { left: 70, top: 170, col: '#ff3d5a' });
  },
  (S, W) => { // 11:59. the doorbell rings
    home(S, W, 0.45); solo(S, W); const { C, lerp, shot, seg } = W; C.hero.head.rotation.y = 0.5;
    S.mood = { hero: 'shocked' }; S.look = { hero: [-0.4, 0] };
    shot([H + lerp(0.2, 0.0, S.k), 3.0, lerp(5.4, 5.0, S.k)], [H + 0.2, 2.6, -3.6]);
    const q = seg(S.lt, 0.5, 0.9); const sh = q > 0 ? Math.sin(S.t * 50) * 6 : 0;
    S.h += W.chip('🕰 11:59 PM', { left: 70, top: 70, col: '#b46bff' }) + `<div style="position:absolute;left:50%;top:300px;transform:translate(calc(-50% + ${sh}px),0) scale(${0.6 + 0.4 * q});opacity:${q};font:bold 130px ${F};color:#ffd23f;text-shadow:0 0 40px #ffd23f,5px 5px 0 #2a0060;white-space:nowrap">🔔 DING DONG!</div>` + (q > 0 && q < 1 ? W.glitch() : '');
  },
  (S, W) => { // max: we cancelled the party. not you! (all four at the door, hats, pizza)
    home(S, W, 0.75, Math.min(1, S.lt / 0.5) * 0.9); W.PARTY.visible = true; const { C, place, idle, lerp, shot } = W;
    place(C.friend, H - 1.3, -3.4, 0.35); place(C.quiet, H - 2.5, -4.3, 0.3); place(C.bully, H - 0.3, -4.2, 0.1); place(C.heroP, H - 3.4, -3.6, 0.5);
    ['friend', 'quiet', 'bully', 'heroP'].forEach((k, i) => idle(C[k], S.t, i)); W.PIZZA.visible = true; W.HATS.friend.visible = true; W.HATS.bully.visible = true;
    C.quiet.armR.sh.rotation.set(0, 0, 2.5); C.heroP.armL.sh.rotation.set(0, 0, -2.5); C.bully.armR.sh.rotation.set(0, 0, 2.4);
    S.mood = { friend: 'happy', quiet: 'happy', bully: 'happy', heroP: 'happy' };
    shot([H + lerp(-0.6, -0.8, S.k), 2.9, lerp(3.4, 3.0, S.k)], [H - 1.2, 2.5, -3.9]);
    S.h += ready(S, { st: [0, 1, 1, 1, 1] }).replace('left:64px', 'right:64px');
  },
  (S, W) => { // hero: ready check. five out of five! (party, fireworks)
    home(S, W, 0.8, 0.9); W.party(S.t); const { C, place, lerp, shot, seg } = W;
    [['heroP', -1.8], ['quiet', -0.6], ['hero', 0.6], ['friend', 1.8], ['bully', 3.0]].forEach(([k, x], i) => { place(C[k], H + x, -2.2 - (i % 2) * 0.4, 0); W.dance(C[k], S.t, i); });
    W.PIZZA.visible = true;
    S.mood = { hero: 'happy', friend: 'happy', quiet: 'happy', bully: 'happy', heroP: 'happy' };
    shot([H + lerp(0.6, 0.6, S.k), 2.95, lerp(6.0, 5.6, S.k)], [H + 0.6, 2.4, -2.4]);
    const q = seg(S.lt, 0.6, 1.0);
    S.h += fireworks(S, 0.9) + ready(S, { st: [1, 1, 1, 1, 1], gold: true }).replace('top:64px', 'top:64px;zoom:0.8') + W.pop('🎆 HAPPY NEW YEAR', q, 'linear-gradient(90deg,#ff2bd6,#ffb000)', 760);
  },
];
export function endScene(S, W) { home(S, W, 0.8, 0.9); W.party(S.t); [['heroP', -1.8], ['quiet', -0.6], ['hero', 0.6], ['friend', 1.8], ['bully', 3.0]].forEach(([k, x], i) => { W.place(W.C[k], H + x, -2.4, 0); W.pose(W.C[k], S.t, { mood: 'happy' }); }); W.shot([H + 0.6, 2.9, 5.6], [H + 0.6, 2.1, -2.4], 1.0, 0.02); }
