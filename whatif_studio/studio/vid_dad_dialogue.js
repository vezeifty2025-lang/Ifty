// What if dads texted with a dialogue wheel?
export const meta = {
  question: 'What does <em>YOUR</em> dad<br>always reply? 👍',
  send: 'Send this to your dad 💙',
  thumb: p => `<div class="thumb" style="opacity:${p};top:auto;bottom:200px;left:430px;right:auto;text-align:left"><div style="font:400 150px 'Gillius ADF';font-weight:700;line-height:.95;color:#0b1a3a;background:linear-gradient(180deg,#7dfcff,#2fb8ff);padding:18px 44px 26px;border-radius:30px;border:8px solid #0b1a3a;box-shadow:12px 12px 0 #ffe14a,0 0 70px rgba(0,220,255,.7)">DAD'S<br>REPLY WHEEL</div><div style="margin-top:18px;display:flex;gap:18px">${['OK', 'K', '👍'].map(o => `<span style="font:700 70px 'Gillius ADF',Noto Color Emoji;color:#fff;background:#0b1a3a;border:5px solid #ffe14a;border-radius:50px;padding:4px 40px">${o}</span>`).join('')}</div></div>`,
};
const B = 0, K = 40, H = 280;
const vig = c => `<div style="position:absolute;inset:0;box-shadow:inset 0 0 250px 55px ${c}"></div>`;
// radial dialogue wheel (right side). sel: index or -1; opts: [[label,col],...]
function wheel(S, sel, p = 1, opts = [['OK', '#3dff9a'], ['K', '#ffe14a'], ['👍', '#00d8ff']], cx = 1480, cy = 520) {
  if (p <= 0) return '';
  const R = 230, n = opts.length;
  const items = opts.map(([t, col], i) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / n, x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R, on = i === sel;
    return `<div style="position:absolute;left:${x}px;top:${y}px;transform:translate(-50%,-50%) scale(${on ? 1.22 + 0.05 * Math.sin(S.t * 12) : 1});width:190px;height:190px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 86px 'Fira Sans',Noto Color Emoji;color:${on ? '#10082a' : '#fff'};background:${on ? col : 'rgba(16,8,46,.9)'};border:7px solid ${col};box-shadow:0 0 ${on ? 70 : 26}px ${col}">${t}</div>`;
  }).join('');
  return `<div style="position:absolute;inset:0;opacity:${Math.min(1, p * 2)}"><div style="position:absolute;left:${cx}px;top:${cy}px;transform:translate(-50%,-50%);width:560px;height:560px;border-radius:50%;border:6px dashed rgba(255,255,255,.35);background:radial-gradient(circle,rgba(20,10,60,.75),rgba(20,10,60,.2))"></div><div style="position:absolute;left:${cx}px;top:${cy}px;transform:translate(-50%,-50%);font:900 34px 'Fira Sans';color:#fff;letter-spacing:3px;text-align:center">DAD'S<br>REPLY</div>${items}</div>`;
}
// incoming text bubble from son (top left)
const msg = (txt, p, col = '#2fb8ff') => p <= 0 ? '' : `<div style="position:absolute;left:70px;top:96px;max-width:900px;padding:22px 40px;border-radius:40px 40px 40px 8px;background:${col};color:#fff;font:800 60px 'Poppins',Noto Color Emoji;box-shadow:0 0 50px ${col}aa;opacity:${Math.min(1, p * 3)};transform:scale(${0.7 + Math.min(1, p * 3) * 0.3});transform-origin:left top"><div style="font:900 28px 'Fira Sans';letter-spacing:3px;opacity:.8">📱 SON</div>${txt}</div>`;
const dadK = (S, W, mood = 'neutral') => { // dad standing in kitchen at night, phone up
  const { C, place, only, idle } = W; only('KIT'); W.night(0.75);
  place(C.dad, K - 0.4, -1.0, 0.35); idle(C.dad, S.t); C.dad.armR.sh.rotation.set(-1.25, 0, 0.35); C.dad.armR.el.rotation.set(-1.2, 0, 0); C.dad.head.rotation.x = 0.12;
};
const sonBed = (S, W) => { const { C, place, only, idle } = W; only('BED'); W.bloom.strength = 0.15; W.night(0.6); place(C.hero, 3.4, -3.8, -0.4, { seated: true }); idle(C.hero, S.t); };
const hug = (S, W) => {
  const { C, place, idle } = W; W.only('HOME'); W.homeState({ open: 0.9, sky: '#1a1060' }); W.night(0.85);
  place(C.dad, H - 0.85, -3.0, 0.8); place(C.hero, H + 0.49, -3.0, -0.8); idle(C.dad, S.t); idle(C.hero, S.t, 1);
  for (const [c, s] of [[C.dad, -1], [C.hero, 1]]) { c.armL.sh.rotation.set(-1.3, 0, -0.3 * s); c.armR.sh.rotation.set(-1.3, 0, 0.3 * s); c.armL.el.rotation.x = c.armR.el.rotation.x = -0.9; }
};
export const lines = [
  (S, W) => { // hook: big news on screen, dad's wheel hovering
    dadK(S, W); const { lerp, shot } = W;
    S.mood = { dad: 'nervous' }; S.look = { dad: [0.25, 0.1] };
    shot([K + lerp(1.0, 1.3, S.k), 2.5, lerp(5.4, 4.9, S.k)], [K + 1.4, 2.05, -1.0]);
    const sel = Math.floor(S.t * 3) % 3;
    S.h += vig('rgba(0,200,255,.25)') + msg('I GOT THE JOB!! 🎉', 1) + wheel(S, sel);
  },
  (S, W) => { // hero: Dad! I got the job!
    const { C, place, only, idle, lerp, shot } = W; only('BED'); W.bloom.strength = 0.15;
    place(C.hero, -0.4, -1.6, 0.3); idle(C.hero, S.t); C.hero.hips.position.y = 0.92 + Math.abs(Math.sin(S.t * 8)) * 0.14; C.hero.armL.sh.rotation.set(0, 0, -2.6); C.hero.armR.sh.rotation.set(-1.2, 0, 0.3); C.hero.armR.el.rotation.x = -1.3;
    S.mood = { hero: 'happy' };
    shot([lerp(0.3, 0.1, S.k), 2.4, lerp(3.6, 3.2, S.k)], [-0.4, 2.0, -1.6]);
    S.h += vig('rgba(255,200,40,.25)') + W.chip('📱 TO: DAD', { right: 70, top: 96, col: '#2fb8ff' }) + W.chip('💼 OFFER ACCEPTED ✔', { right: 70, top: 200, col: '#3dff9a' });
  },
  (S, W) => { // options: ok, k, thumbs up -> picks thumbs up
    dadK(S, W); const { lerp, shot, seg } = W;
    const pick = seg(S.lt, S.span * 0.72, S.span * 0.78) > 0;
    S.mood = { dad: pick ? 'smug' : 'nervous' }; S.look = { dad: [0.25, 0.1] };
    shot([K + 1.3, 2.5, lerp(5.0, 4.7, S.k)], [K + 1.4, 2.1, -1.0]);
    const hi = S.lt < S.span * 0.3 ? 0 : S.lt < S.span * 0.55 ? 1 : 2;
    S.h += msg('I GOT THE JOB!! 🎉', 1) + wheel(S, hi) + (pick ? `<div class="pop" style="top:660px;background:rgba(0,150,220,.92);font-size:70px">SENT: 👍</div>` : '');
  },
  (S, W) => { // hero: I miss you, Dad.
    sonBed(S, W); const { C, lerp, shot } = W;
    C.hero.armR.sh.rotation.set(-1.1, 0, 0.3); C.hero.armR.el.rotation.x = -1.3; C.hero.head.rotation.x = 0.2; C.hero.body.rotation.x = 0.12;
    S.mood = { hero: 'sad' };
    shot([lerp(1.2, 1.5, S.k), 2.4, -0.6], [3.3, 1.9, -3.7], undefined, 0.004);
    S.h += vig('rgba(40,40,160,.45)') + W.chip('🌙 11:48 PM', { left: 70, top: 96, col: '#9d5cff' }) + W.bubble('I miss you, Dad 🥺', 1180, 300, W.seg(S.lt, 0.3, 0.6));
  },
  (S, W) => { // he picks... K
    dadK(S, W); const { lerp, shot, seg } = W;
    const pick = seg(S.lt, 0.7, 0.8) > 0;
    S.mood = { dad: pick ? 'neutral' : 'sad' }; S.look = { dad: [0.25, 0.12] };
    shot([K + 1.2, 2.5, lerp(4.6, 4.2, S.k)], [K + 1.3, 2.15, -1.0]);
    S.h += vig('rgba(40,40,160,.4)') + msg('I miss you, Dad 🥺', 1, '#9d5cff') + wheel(S, pick ? 1 : -1) + (pick ? `<div class="pop" style="top:700px;background:rgba(80,60,20,.92);font-size:84px">SENT: K.</div>` : '');
  },
  (S, W) => { // twist: drafts
    dadK(S, W); const { lerp, shot, seg } = W;
    S.mood = { dad: 'sad' }; S.look = { dad: [0.2, 0.15] };
    shot([K + 0.3, 2.5, lerp(3.4, 3.0, S.k)], [K + 0.5, 2.2, -1.0]);
    const txt = 'So proud of you, son. I miss you too. ❤️', n = Math.floor(txt.length * Math.min(1, seg(S.lt, 0.3, 1.8)));
    S.h += (S.lt < 0.25 ? W.glitch() : '') + vig('rgba(255,60,140,.3)') + `<div style="position:absolute;right:80px;top:110px;width:760px;padding:26px 34px;border-radius:34px;background:rgba(12,8,34,.94);border:6px solid #ff3d9a;box-shadow:0 0 60px #ff3d9a99"><div style="display:flex;justify-content:space-between;font:900 34px 'Fira Sans';letter-spacing:3px;color:#ff7ac0"><span>📝 DRAFTS</span><span>UNSENT · 214</span></div><div style="margin-top:18px;font:700 54px 'Poppins',Noto Color Emoji;color:#fff;line-height:1.25">${txt.slice(0, n)}<span style="opacity:${Math.sin(S.t * 12) > 0 ? 1 : 0}">|</span></div></div>`;
  },
  (S, W) => { // doorbell
    sonBed(S, W); const { C, lerp, shot, seg } = W;
    C.hero.head.rotation.y = -0.5; C.hero.body.rotation.y = -0.2;
    S.mood = { hero: 'shocked' };
    shot([lerp(1.3, 1.6, S.k), 2.4, -0.4], [3.3, 1.95, -3.7], undefined, 0.004);
    S.h += vig('rgba(255,210,60,.25)') + `<div class="pop" style="top:150px;background:rgba(30,25,70,.9);font-size:70px;opacity:${seg(S.lt, 0.15, 0.35)}">🔔 DING DONG</div>`;
  },
  (S, W) => { // dad at the door: okay, in person
    const o = W.seg(S.lt, 0, 0.6) * 0.9; W.only('HOME'); W.homeState({ open: o, sky: '#1a1060' }); W.night(0.85); const { C, place, idle, lerp, shot, seg } = W;
    const h = seg(S.lt, S.span * 0.55, S.span * 0.8);
    if (h <= 0) { place(C.dad, H - 2.1, -4.6, 0.4); idle(C.dad, S.t); C.dad.armR.sh.rotation.set(-0.3, 0, 2.2); C.dad.armR.el.rotation.z = 0.7; place(C.hero, H + 0.3, -2.4, -0.9); idle(C.hero, S.t, 1); }
    else { hug(S, W); }
    S.mood = { dad: h > 0 ? 'love' : 'happy', hero: h > 0 ? 'love' : 'shocked' };
    shot([H + lerp(0.6, 0.1, S.k), 2.5, lerp(3.6, 3.4, S.k)], [H - 0.6, 2.15, -3.4]);
    S.h += vig('rgba(255,170,60,.25)') + W.chip('❤️ REPLY: IN PERSON', { right: 70, top: 96, col: '#ff3d9a' }) + W.chip('🚗 DROVE 4 HOURS', { left: 70, top: 96, col: '#ffe14a' }).replace('padding', `opacity:${seg(S.lt, 0.8, 1.1)};padding`);
  },
];
export function endScene(S, W) { hug(S, W); W.pose(W.C.dad, S.t, { mood: 'love' }); W.pose(W.C.hero, S.t, { mood: 'love' }); W.shot([H - 0.1, 2.5, 1.4], [H - 0.2, 2.1, -3.0], 1.0, 0.02); }
