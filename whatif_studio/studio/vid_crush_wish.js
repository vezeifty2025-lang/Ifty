// What if New Year wishes had a confirm button? Friend: pick money. Hero picks "she texts me back". Loading stuck at 99 %. Then her text: "I made a wish too. I picked you." Confirm!
export const meta = {
  question: 'What would <em>YOU</em> pick<br>for your 2027 wish? ✨',
  send: 'Send this to your crush 💘',
  thumb: p => `<div class="thumb" style="opacity:${p};top:50px;left:60px;right:auto;width:1100px;text-align:left"><div style="display:inline-block;white-space:nowrap;padding:16px 46px 24px;border-radius:30px;background:rgba(14,6,50,.92);border:7px solid #ff3d9a;box-shadow:0 0 90px rgba(255,61,154,.8),0 0 0 14px rgba(0,224,255,.5)"><div style="display:block;font:bold 46px Loma;color:#00e0ff;letter-spacing:2px">what if new year wishes had a</div><div style="display:block;font:bold 110px Loma;line-height:1;color:#fff;text-shadow:0 0 30px #ff3d9a,5px 5px 0 #ff3d9a">CONFIRM ✓</div><div style="display:block;font:bold 56px Loma;color:#ffe14a;text-shadow:0 0 24px #ffe14a">BUTTON?</div></div></div>`,
};
const P = 120;
const F = 'Loma';
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 240px 50px ${c}"></div>`;
const OPTS = [['💰', 'MONEY'], ['⭐', 'FAME'], ['💬', 'SHE TEXTS ME BACK']];
// wish menu panel: sel index, confirmed flag, timer
const wish = (S, { sel = -1, ok = false, timer = null, side = 'right', top = 70, title = '✨ PICK ONE WISH FOR 2027', opts = OPTS, p = 1 } = {}) => p <= 0 ? '' : `<div style="position:absolute;${side}:70px;top:${top}px;width:660px;padding:18px 26px 22px;border-radius:28px;white-space:nowrap;background:linear-gradient(160deg,rgba(14,6,50,.95),rgba(70,10,90,.95));border:6px solid #00e0ff;box-shadow:0 0 ${50 + 20 * Math.sin(S.t * 6)}px #00e0ff;opacity:${Math.min(1, p * 3)}"><div style="display:flex;font:bold 34px ${F};letter-spacing:2px;color:#00e0ff">${title}${timer !== null ? `<b style="margin-left:auto;color:#ffe14a">⏱ ${timer}</b>` : ''}</div>${opts.map(([ic, tx], i) => { const on = i === sel; return `<div style="display:flex;align-items:center;gap:16px;margin:12px 0;padding:12px 18px;border-radius:18px;background:${on ? 'linear-gradient(90deg,#ff3d9a,#7d3cff)' : 'rgba(255,255,255,.07)'};border:4px solid ${on ? '#fff' : '#3a2a7a'};box-shadow:${on ? '0 0 30px #ff3d9a' : 'none'};transform:scale(${on ? 1.04 : 1})"><span style="font:46px Noto Color Emoji">${ic}</span><span style="font:bold 46px ${F};color:#fff">${tx}</span>${on ? `<b style="margin-left:auto;font:bold 46px ${F};color:#ffe14a">${ok ? '✓' : '◀'}</b>` : ''}</div>`; }).join('')}<div style="margin-top:8px;text-align:center;padding:10px;border-radius:18px;background:${ok ? '#3dff9a' : 'rgba(255,255,255,.1)'};font:bold 48px ${F};color:${ok ? '#063a20' : '#9a8acc'};box-shadow:${ok ? '0 0 40px #3dff9a' : 'none'}">${ok ? 'CONFIRMED ✓' : 'CONFIRM?'}</div></div>`;
const loadBar = (S, v, { top = 70, side = 'right' } = {}) => `<div style="position:absolute;${side}:70px;top:${top}px;width:660px;padding:18px 26px 24px;border-radius:28px;white-space:nowrap;background:rgba(14,6,50,.95);border:6px solid #ffe14a;box-shadow:0 0 50px #ffe14a"><div style="font:bold 36px ${F};color:#ffe14a">💬 GRANTING WISH…</div><div style="display:flex;align-items:center;gap:20px;margin-top:14px"><div style="flex:1;height:40px;border-radius:20px;background:#241a50;overflow:hidden"><div style="height:100%;width:${v}%;background:linear-gradient(90deg,#ff3d9a,#ffe14a);box-shadow:0 0 20px #ffe14a"></div></div><b style="font:bold 80px ${F};color:#fff">${Math.floor(v)}%</b></div>${v >= 99 ? `<div style="margin-top:10px;font:bold 40px ${F};color:#ff3d5a;opacity:${0.6 + 0.4 * Math.sin(S.t * 10)}">⚠ STUCK</div>` : ''}</div>`;
const phone = (S, p, txt, { left = 70, top = 90 } = {}) => p <= 0 ? '' : `<div style="position:absolute;zoom:1.25;left:${left - 15}px;top:${top - 20}px;width:560px;padding:22px 24px 28px;border-radius:44px;background:#14082e;border:8px solid #2a1860;box-shadow:0 0 70px rgba(255,61,154,.7);opacity:${Math.min(1, p * 3)};transform:translateY(${(1 - Math.min(1, p * 3)) * 40}px)"><div style="font:bold 32px ${F};color:#ff9ad8;margin-bottom:14px"><span style="font-family:Noto Color Emoji">💘</span> HER · 12:00 AM</div><div style="display:inline-block;padding:18px 26px;border-radius:30px 30px 30px 8px;background:#ff3d9a;color:#fff;font:bold 44px ${F};white-space:normal;line-height:1.2">${txt}</div></div>`;
const fireworks = (S, a = 1) => [...Array(7)].map((_, i) => { const q = (S.t * 0.55 + i / 7) % 1; const cols = ['#ff3d9a', '#00e0ff', '#ffe14a', '#3dff9a', '#b46bff']; const c = cols[i % 5]; return `<div style="position:absolute;left:${180 + (i * 263) % 1560}px;top:${90 + (i * 97) % 300}px;width:${40 + q * 220}px;height:${40 + q * 220}px;margin:-${20 + q * 110}px 0 0 -${20 + q * 110}px;border-radius:50%;border:6px dotted ${c};box-shadow:0 0 40px ${c};opacity:${a * (1 - q)}"></div>`; }).join('');
const hearts = (S, a = 1) => [...Array(12)].map((_, i) => { const q = (S.t * 0.4 + i / 12) % 1; return `<div style="position:absolute;left:${120 + (i * 151) % 1700}px;top:${900 - q * 900}px;font:${36 + (i % 3) * 14}px Noto Color Emoji;opacity:${a * (1 - q)}">${['💘', '✨', '💗'][i % 3]}</div>`; }).join('');
const park = (S, W) => { W.only('PARK'); W.parkMode(false); };
const bench = (W, k, x, ry = 0) => { W.place(W.C[k], P + x, -1.02, ry, { seated: true }); W.C[k].root.position.y = 0.1; };
const duo = (S, W) => { bench(W, 'hero', -0.7, 0.3); bench(W, 'friend', 0.7, -0.3); W.idle(W.C.hero, S.t); W.idle(W.C.friend, S.t, 1); };
export const lines = [
  (S, W) => { // hook: wish menu with confirm button already on screen, cursor hopping
    park(S, W); duo(S, W); const { C, lerp, shot } = W;
    S.mood = { hero: 'nervous', friend: 'happy' }; S.look = { hero: [0.3, 0], friend: [-0.3, 0] };
    shot([P + lerp(0.3, 0.5, S.k), 3.1, lerp(6.0, 5.7, S.k)], [P + 0.6, 2.95, -1.0]);
    S.h += vig('rgba(0,224,255,.22)') + fireworks(S, 0.6) + wish(S, { sel: Math.floor(S.t * 3) % 3 });
  },
  (S, W) => { // pick one wish for next year (timer)
    park(S, W); duo(S, W); const { C, lerp, shot } = W; C.hero.armR.sh.rotation.set(-0.4, 0, 2.6); C.hero.armR.el.rotation.x = -1.8;
    S.mood = { hero: 'nervous', friend: 'smug' }; S.look = { hero: [0.1, 0.1], friend: [-0.3, 0] };
    shot([P + lerp(0.5, 0.4, S.k), 2.75, lerp(5.2, 4.9, S.k)], [P + 0.8, 2.4, -1.0]);
    S.h += wish(S, { timer: Math.max(1, 10 - Math.floor(S.lt * 2)), sel: -1 });
  },
  (S, W) => { // friend: bro, pick money!
    park(S, W); const { C, place, idle, lerp, shot } = W; place(C.friend, P + 0.3, -1.4, -0.15); idle(C.friend, S.t, 1);
    C.friend.armL.sh.rotation.set(0, 0, -2.6 - 0.2 * Math.sin(S.t * 9)); C.friend.armR.sh.rotation.set(0, 0, 2.6 + 0.2 * Math.sin(S.t * 9)); C.friend.armL.el.rotation.x = C.friend.armR.el.rotation.x = -0.3;
    S.mood = { friend: 'happy' }; S.look = { friend: [-0.1, 0] };
    shot([P + lerp(0.5, 0.4, S.k), 2.7, lerp(5.2, 4.9, S.k)], [P + 0.9, 2.35, -1.4]);
    S.h += wish(S, { sel: 0 }) + W.chip('💸 FRIEND VOTE: MONEY x100', { left: 70, top: 70, col: '#3dff9a' });
  },
  (S, W) => { // hero: no. i pick... she texts me back (cursor moves, confirm)
    park(S, W); duo(S, W); const { C, lerp, shot, seg } = W;
    const q = seg(S.lt, 0.5, 1.6); C.hero.armR.sh.rotation.set(-1.4, 0, -0.3); C.hero.armR.el.rotation.x = -0.2;
    S.mood = { hero: q < 1 ? 'nervous' : 'love', friend: 'shocked' }; S.look = { hero: [0.1, 0], friend: [-0.35, 0] };
    shot([P + lerp(0.3, 0.2, S.k), 2.75, lerp(5.2, 4.9, S.k)], [P + 0.7, 2.4, -1.0]);
    S.h += wish(S, { sel: q < 0.4 ? 0 : q < 0.8 ? 1 : 2, ok: seg(S.lt, 1.8, 2.0) >= 1 }) + (q >= 1 ? hearts(S, 0.6) : '');
  },
  (S, W) => { // loading 99 %, stuck
    park(S, W); duo(S, W); const { C, lerp, shot, seg } = W; W.FPHONE.visible = false;
    C.hero.armL.sh.rotation.set(-1.3, 0, 0.2); C.hero.armL.el.rotation.x = -1.4; C.hero.head.rotation.x = 0.15;
    S.mood = { hero: 'nervous', friend: 'smug' }; S.look = { hero: [0, -0.2], friend: [-0.3, 0] };
    shot([P + lerp(0.6, 0.6, S.k), 2.8, lerp(5.6, 5.2, S.k)], [P + 0.9, 2.45, -1.0]);
    const v = Math.min(99, 99 * (1 - Math.pow(1 - seg(S.lt, 0.1, 1.2), 3)));
    S.h += vig(`rgba(255,60,80,${v >= 99 ? 0.2 + 0.1 * Math.sin(S.t * 10) : 0.1})`) + loadBar(S, v);
  },
  (S, W) => { // friend: told you, should have picked money
    park(S, W); duo(S, W); const { C, lerp, shot } = W; W.cross(C.friend);
    S.mood = { friend: 'smug', hero: 'sad' }; S.look = { friend: [-0.35, 0], hero: [0.1, -0.2] };
    shot([P + lerp(-0.6, -0.7, S.k), 2.7, lerp(5.2, 4.9, S.k)], [P - 0.9, 2.4, -1.0]);
    S.h += loadBar(S, 99, { side: 'left' }) + W.chip('😏 FRIEND: "TOLD YOU"', { right: 70, top: 760, col: '#ffd23f' });
  },
  (S, W) => { // twist: his phone lights up (midnight, fireworks)
    park(S, W); duo(S, W); const { C, lerp, shot, seg } = W;
    S.mood = { hero: 'shocked', friend: 'shocked' }; S.look = { hero: [0.1, 0.1], friend: [-0.3, 0.1] };
    shot([P + lerp(0.6, 0.6, S.k), 2.8, lerp(5.6, 5.1, S.k)], [P + 0.9, 2.45, -1.0]);
    const q = seg(S.lt, 0.2, 0.6);
    S.h += vig('rgba(255,61,154,.3)') + fireworks(S, 1) + loadBar(S, q > 0.5 ? 100 : 99) + (q > 0 && q < 1 ? W.glitch() : '') + W.pop('📳 1 NEW MESSAGE', q, 'linear-gradient(90deg,#ff3d9a,#7d3cff)', 770);
  },
  (S, W) => { // her text: happy new year, i made a wish too, i picked you (girl alone with her own wish screen)
    park(S, W); const { C, place, idle, lerp, shot, seg } = W; place(C.girl, P + 1.0, -1.4, -0.25); idle(C.girl, S.t, 2);
    C.girl.armL.sh.rotation.set(-1.3, 0, 0.2); C.girl.armL.el.rotation.x = -1.4; C.girl.armR.sh.rotation.set(0, 0, 0.5);
    S.mood = { girl: 'love' }; S.look = { girl: [-0.2, -0.1] };
    shot([P + lerp(1.5, 1.3, S.k), 2.6, lerp(4.9, 4.5, S.k)], [P + 1.0, 2.2, -1.4]);
    const t = seg(S.lt, 0.1, 2.4); const msg = 'Happy New Year 🎆 I made a wish too. I picked you.';
    const n = Math.ceil(t * msg.length); const shown = [...msg].slice(0, n).join('').replace('🎆', '<span style="font-family:Noto Color Emoji">🎆</span>');
    S.h += vig('rgba(255,61,154,.3)') + hearts(S, 0.8) + phone(S, 1, shown || '…') + wish(S, { title: '✨ HER WISH FOR 2027', opts: [['💰', 'MONEY'], ['🎓', 'GOOD GRADES'], ['💘', 'HIM']], sel: 2, ok: true }).replace('width:660px', 'width:560px');
  },
  (S, W) => { // hero: best wish ever. confirm! (jumps, friend shocked)
    park(S, W); const { C, place, idle, lerp, shot, seg } = W;
    place(C.hero, P - 0.6, -1.4, 0.4); place(C.friend, P + 0.8, -1.5, -0.4); idle(C.hero, S.t); idle(C.friend, S.t, 1);
    C.hero.root.position.y += Math.abs(Math.sin(S.t * 7)) * 0.35;
    C.hero.armL.sh.rotation.set(0, 0, -2.9); C.hero.armR.sh.rotation.set(0, 0, 2.9);
    C.friend.armL.sh.rotation.set(0, 0, -2.4); C.friend.armR.sh.rotation.set(0, 0, 2.4);
    S.mood = { hero: 'love', friend: 'shocked' }; S.look = { hero: [0.3, 0], friend: [-0.35, 0] };
    shot([P + lerp(-0.1, 0.2, S.k), 3.0, lerp(5.9, 6.2, S.k)], [P + 0.1, 2.75, -1.4]);
    const q = seg(S.lt, 0.3, 0.8);
    S.h += fireworks(S, 1) + hearts(S, 1) + (q > 0 ? `<div style="position:absolute;left:50%;top:70px;transform:translateX(-50%) scale(${0.7 + 0.3 * q});opacity:${q};padding:14px 50px;border-radius:26px;background:linear-gradient(135deg,#3dff9a,#00e0ff);border:6px solid #fff;box-shadow:0 0 80px #3dff9a;white-space:nowrap;text-align:center"><div style="font:bold 34px ${F};letter-spacing:6px;color:#063a20">★ WISH GRANTED ★</div><div style="font:bold 80px ${F};color:#fff;text-shadow:3px 3px 0 #063a20">💘 CONFIRMED ✓</div></div>` : '');
  },
];
export function endScene(S, W) { park(S, W); duo(S, W); W.pose(W.C.friend, S.t, { mood: 'happy' }); W.pose(W.C.hero, S.t, { mood: 'love' }); W.shot([P, 2.8, 5.0], [P, 2.2, -1.0], 1.0, 0.02); }
