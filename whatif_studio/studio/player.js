import * as W from './world.js';
const { C, pose, idle, seg, ease, lerp, shot, hideAll, only, composer } = W;
const name = new URLSearchParams(location.search).get('v');
const TL = await (await fetch(`./${name}/timeline.json`)).json(); // {lines:[{s,d,text,sp}], end, env:[...]}
const spec = await import(`./vid_${name}.js`);
const ui = document.getElementById('ui');
const SPK = { HERO: 'hero', GIRL: 'girl', MOM: 'mom', TEACH: 'teach', FRIEND: 'friend', BOSS: 'boss', DAD: 'dad', QUIET: 'quiet' };
function caption(L, lt) {
  const words = L.text.split(' '); const per = L.d / words.length; const i = Math.max(0, Math.min(words.length - 1, Math.floor(lt / per)));
  const st = Math.floor(i / 4) * 4; const chunk = words.slice(st, st + 4);
  return `<div class="cap"><span>${chunk.map((w, j) => `<b class="${st + j === i ? 'on' : ''}">${w}</b>`).join(' ')}</span></div>`;
}
window.renderAt = function (t) {
  hideAll(); W.bloom.strength = 0.35;
  const tk = TL.env[Math.min(TL.env.length - 1, Math.floor(t * 24))] || 0;
  let idx = TL.lines.findIndex((L, i) => t < (TL.lines[i + 1] ? TL.lines[i + 1].s : TL.end));
  let h = '';
  if (idx < 0 || t >= TL.end) { // end card
    const S = { t, lt: t - TL.end, k: seg(t, TL.end, TL.end + 2.2), tk: 0, h: '' };
    spec.endScene(S, W); h = S.h;
    const p = seg(t, TL.end, TL.end + 0.3);
    h += `<div class="end" style="opacity:${p}"><h1>${spec.meta.question}</h1>${spec.meta.send ? `<div class="snd">${spec.meta.send}</div>` : ''}<div class="f">FOLLOW FOR A NEW WHAT IF DAILY</div></div>`;
  } else {
    const L = TL.lines[idx]; const nextS = TL.lines[idx + 1] ? TL.lines[idx + 1].s : TL.end;
    const lt = t - L.s; const span = nextS - L.s;
    const S = { t, lt, k: Math.min(1, lt / span), span, d: L.d, tk: lt < L.d + 0.1 ? tk : 0, h: '', i: idx };
    spec.lines[idx](S, W); W.bloom.strength = Math.min(W.bloom.strength, 0.42);
    const who = SPK[L.sp];
    if (who && C[who].root.visible) pose(C[who], t, { mood: S.mood?.[who] || 'neutral', talk: S.tk, look: S.look?.[who] || [0, 0] });
    for (const k in C) if (C[k].root.visible && k !== who) pose(C[k], t, { mood: S.mood?.[k] || 'neutral', look: S.look?.[k] || [0, 0], blinkPh: k.length });
    S.after?.(); h = S.h;
    if (idx === 0 && t < 2.6) h += spec.meta.thumb(1 - seg(t, 2.2, 2.6));
    if (lt < L.d + 0.15) h += caption(L, lt);
  }
  ui.innerHTML = h; composer.render(); return true;
};
window.ready = true;
