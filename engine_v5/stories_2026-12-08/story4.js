
const BADGES = [
  { t0: .1, t1: 3.2, text: 'LIGHTS DIM ON TAKEOFF', color: '#ffd23f' },
  { t0: 3.4, t1: 5.5, text: 'SO WHY?', color: '#ff5a4f' },
  { t0: 5.7, t1: 7.0, text: 'POWER CUT?', sub: 'in an emergency', color: '#ff7a8a' },
  { t0: 7.2, t1: 9.4, text: 'EYES NEED TIME', sub: 'to adjust to the dark', color: '#5ab8ff' },
  { t0: 9.6, t1: 11.2, text: 'HEAD START', color: '#facc15' },
  { t0: 11.4, t1: 14.9, text: 'SEE THE EXIT', sub: 'signs and floor lights', color: '#7CFC8A' }
];
const gc = mkScene('cabin', 0, { bg: 0x1e293b, key: 1.0, amb: .7, fogNear: 22, fogFar: 60 });
cabinShell(gc, 36); cabinSeats(gc, -1.5, 9);
for (let i = 0; i < 9; i++) { box(gc, 1.9, .5, 1.1, 0xcbd5e1, -3.0, 3.35, 2 - i * 3); box(gc, 1.9, .5, 1.1, 0xcbd5e1, 3.0, 3.35, 2 - i * 3); }
glow(gc, 2.4, .5, .12, TEX.label('EXIT', '#052e16', '#4ade80'), 0, 3.5, -16, 0x16a34a, .9); glow(gc, 2.4, .5, .12, TEX.label('EXIT', '#052e16', '#4ade80'), 0, 3.5, 2.6, 0x16a34a, .9);
for (let i = 0; i < 16; i++) { glow(gc, .1, .03, .5, 0x16a34a, -.78, .03, 3 - i * 1.4, 0x22c55e, 1); glow(gc, .1, .03, .5, 0x16a34a, .78, .03, 3 - i * 1.4, 0x22c55e, 1); }
for (let i = 0; i < 6; i++) box(gc, .5, .12, .6, 0xe2e8f0, 0, 3.8, 1 - i * 3);
const ava = mkc({ shirtColor: '#1e3a8a', accent: '#facc15', tag: 'AVA', hatType: 'cap', hatColor: 0xdc2626, hairColor: 0x7c2d12 }, 'cabin', [-.3, .8], 0);
const pax = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'PAX', hairColor: 0x1f2937 }, 'cabin', [.3, -2.2], 0);
const rw = mkScene('runway', 200, { bg: 0xffb36b, key: 1.0, amb: .6, fogNear: 30, fogFar: 90 });
floorP(rw, T.ground('#3a3f47', '#2b2f36', [10, 10]), 70, 70); skyDome(rw, '#f97316', '#fde68a', -30); box(rw, 60, .03, 3, 0x2f343c, 0, .03, -4); for (let i = 0; i < 14; i++) box(rw, 2, .04, .2, 0xfef3c7, -24 + i * 4, .06, -4);
sunMoon(rw, -6, 7.5, -26, 3.2, 0xfff1b8); sign(rw, 'RUNWAY 27', '#111827', '#facc15', 5, 2.4, -7.6, 3, .8); cyl(rw, .05, .05, 2.4, 0x6b7280, 5, 1.2, -7.6); tree(rw, -14, -9, 1.6); tree(rw, 12, -10, 1.4); for (let i = 0; i < 8; i++) glow(rw, .2, .2, .2, 0xfde68a, -14 + i * 4, .15, -2.4, 0xfacc15, 1);
const plane = airplane(rw, -9, .9, -4, 1.2, 0);
const CAST = { ava, pax };
move(ava, 7.2, 7.8, [-.3, .8], [-.3, 5.8]); move(ava, 9.2, 9.9, [-.3, 5.8], [-.3, .8]); act(ava, 0, 'hold_front', 'smirk'); act(ava, 1.4, 'point_up', 'happy'); act(ava, 2.6, 'shrug', 'worried'); act(ava, 5.7, 'talk', 'worried'); act(ava, 7.7, 'point', 'shocked'); act(ava, 9.5, 'talk', 'happy'); act(ava, 11.4, 'point_up', 'happy'); act(ava, 13.4, 'cheer', 'happy');
act(pax, 0, 'idle', 'neutral'); act(pax, 2.0, 'think', 'worried'); act(pax, 6.8, 'panic', 'panic'); act(pax, 8.4, 'shrug', 'worried'); act(pax, 9.6, 'idle', 'happy'); act(pax, 11.6, 'point', 'happy'); act(pax, 13.4, 'cheer', 'happy');
ANIM.push(t => { plane.position.x = -9 + Math.max(0, t - 3.2) * 5.5; plane.position.y = .9 + Math.max(0, t - 4.4) * Math.max(0, t - 4.4) * .9; plane.rotation.z = Math.min(.35, Math.max(0, t - 4.4) * .2); });
function updateWorld(t, sh) { for (const f of ANIM) f(t);
  if (sh.sc === 'cabin') { let a = .7, k = 1.0, h = .35, r = .5; if (t > 1.8) { const u = clamp01((t - 1.8) / .8); a = .7 - .55 * u; k = 1.0 - .8 * u; h = .35 - .27 * u; r = .5 - .4 * u; }
    if (t > 6.6) { const u = clamp01((t - 6.6) / .3); a = .15 - .13 * u; k = .2 - .2 * u; h = .08 - .07 * u; r = .1 - .1 * u; }
    if (t > 7.6) { const u = clamp01((t - 7.6) / 1.8); a = .02 + .2 * u; k = .08 * u; h = .01 + .12 * u; r = .1 * u; } if (t > 9.6) { a = .22; k = .08; h = .13; r = .1; }
    ambient.intensity = a; keyLight.intensity = k; hemi.intensity = h; rimLight.intensity = r; } }
const SHOTS = [
  shot(0, 3.3, 'cabin', 'custom', 0, { a: [[-.6, 2.1, 8.6], [0, 1.6, 0]], b: [[.2, 2.2, 7.6], [0, 1.8, .4]], fov: 60 }),
  shot(3.3, 5.7, 'runway', 'custom', 0, { a: [[-4, 1.4, 6.6], [-3, 1.2, -4]], b: [[2, 2.4, 6.6], [3, 2.4, -4]], fov: 58 }),
  shot(5.7, 7.6, 'cabin', 'custom', 0, { a: [[-.6, 2.0, 6.8], [0, 1.7, -.6]], b: [[.4, 2.2, 5.9], [.1, 1.8, -.8]], fov: 58, shake: [1.0, .5, .05], roll0: .05 }),
  shot(7.6, 9.6, 'cabin', 'custom', 0, { a: [[0, 1.7, 4.4], [0, 2.0, -9]], b: [[0, 1.9, 3.4], [0, 2.6, -13]], fov: 62 }),
  shot(9.6, 11.4, 'cabin', 'custom', 0, { a: [[-.6, 2.1, 7.0], [0, 1.7, -.6]], b: [[.4, 2.2, 6.2], [0, 1.8, -.8]], fov: 58 }),
  shot(11.4, 15.24, 'cabin', 'custom', 0, { a: [[0, 1.5, 5.8], [0, 2.0, -10]], b: [[0, 2.0, 4.8], [0, 2.4, -14]], fov: 62 })
];
