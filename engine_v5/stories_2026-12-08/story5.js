
const BADGES = [
  { t0: .1, t1: 2.6, text: 'PENNY VS SKYSCRAPER', color: '#ffd23f' },
  { t0: 2.8, t1: 4.1, text: 'CAN IT KILL?', color: '#ff5a4f' },
  { t0: 4.4, t1: 6.7, text: 'FLAT + LIGHT', sub: 'the air catches it', color: '#5ab8ff' },
  { t0: 8.4, t1: 11.1, text: '25-50 MPH', sub: 'not a bullet', color: '#7CFC8A' },
  { t0: 11.3, t1: 12.2, text: 'JUST A STING', color: '#ffd23f' },
  { t0: 12.3, t1: 14.9, text: 'BUT A FALLING PEN?', sub: 'falls like an arrow', color: '#ff7a8a' }
];
const gs = mkScene('street', 0, { bg: 0xbfe3ff, key: 1.05, amb: .62, fogNear: 30, fogFar: 90 });
floorP(gs, TEX.tiles('#9ca3af', '#8b929c', [10, 10]), 60, 60); skyDome(gs, '#2563eb', '#dbeafe', -34); box(gs, 14, .02, 3, 0x3f444d, 0, .02, -3); skyscraper(gs, 2.8, -3.2, 3.4, 15, '#475569'); skyscraper(gs, -5.5, -6, 3, 11, '#334155'); skyscraper(gs, 7.2, -7, 3, 12, '#52525b'); skyscraper(gs, -10, -9, 3.4, 14, '#3f3f46');
sign(gs, 'EMPIRE TOWER', '#7c2d12', '#fef3c7', 2.8, 3.2, -1.45, 3, .6); bench(gs, 4.6, 1.5); cyl(gs, .05, .05, 3.2, 0x6b7280, -4, 1.6, 1.2); sph(gs, .22, 0xfde68a, -4, 3.3, 1.2, {}); tree(gs, 6.4, 3.0, 1.2); crates(gs, -5.6, 2.4, 'NEWS', 1);
const sid = mkc({ shirtColor: '#0ea5e9', accent: '#e0f2fe', tag: 'SID', hatType: 'cap', hatColor: 0xdc2626 }, 'street', [-.8, 1.8], 0);
const penny1 = pennyMesh(gs, -.8, 20, 1.8, .22); penny1.rotation.x = Math.PI / 2; const penny2 = pennyMesh(gs, -.8, 20, 1.8, .22); const pen1 = penMesh(gs, .6, 30, 1.5, 1.4, 0, Math.PI / 2);
const rf = mkScene('roof', 200, { bg: 0xbfe3ff, key: 1.05, amb: .62, fogNear: 30, fogFar: 90 });
floorP(rf, TEX.tiles('#a1a1aa', '#8e8e98', [8, 8]), 40, 40); skyDome(rf, '#2563eb', '#dbeafe', -30); box(rf, 12, .9, .4, 0x71717a, 0, .45, -2.0); box(rf, .4, .9, 8, 0x71717a, -6, .45, 1.5); box(rf, .4, .9, 8, 0x71717a, 6, .45, 1.5); skyline(rf, -16, 9);
cyl(rf, .3, .3, .8, 0x52525b, 4.4, .4, -.4); box(rf, 1.6, 1.2, 1.2, 0x9ca3af, -4.4, .6, 0); sign(rf, 'ROOF', '#111827', '#facc15', -4.4, 1.5, 0.65, 1.2, .4); cyl(rf, .05, .05, 3, 0x9ca3af, 5.6, 1.5, -1.5);
const rex = mkc({ shirtColor: '#7c3aed', accent: '#ede9fe', tag: 'REX', hatType: 'beanie', hatColor: 0x16a34a }, 'roof', [0, 1.0], 0);
const hp = pennyMesh(rex.rightHand, 0, -.1, .1, .16); hp.rotation.x = Math.PI / 2;
const ar = mkScene('air', 400, { bg: 0x1e293b, key: 1, amb: .6 });
floorP(ar, TEX.tiles('#e5e7eb', '#cbd5e1', [8, 8]), 30, 30); wallP(ar, T.panel('#1e3a8a', [6, 2]), 28, 7, 0, 3.5, -3.8, 0); sign(ar, 'AIR DRAG LAB', '#0f172a', '#22d3ee', 0, 5.2, -3.7, 3.6, .8);
bigScreen(ar, -4.2, 3.2, -3.7, 3.0, 1.8, 'DRAG', '#22d3ee'); bigScreen(ar, 4.2, 3.2, -3.7, 2.6, 1.6, 'FLUTTER', '#facc15'); deskSet(ar, -6, -2.4, 'DATA', '#22d3ee'); plant(ar, 7.3, -2, 1.1); clock(ar, 7, 4.6, -3.7);
const bigPenny = pennyMesh(ar, -.4, 2.2, -1.2, .95); const WIND = []; for (let i = 0; i < 16; i++) WIND.push({ m: place(ar, new THREE.BoxGeometry(.04, .5, .04), M(0xffffff, null, 0x7dd3fc, 1), 0, 0, 0, { edges: false }), x: -2.4 + (i % 8) * .68, ph: i * .13, z: -1.6 + (i % 2) * .8 });
const sci = mkc({ shirtColor: '#f8fafc', accent: '#2563eb', tag: 'LAB', glasses: true, hairColor: 0x1f2937 }, 'air', [2.3, 1.8], -.3);
const CAST = { sid, rex, sci };
act(sid, 0, 'point_up', 'panic'); act(sid, 1.4, 'panic', 'panic'); act(sid, 7.6, 'idle', 'worried'); act(sid, 10.9, 'shrug', 'worried'); act(sid, 11.7, 'shrug', 'smirk'); act(sid, 12.4, 'idle', 'neutral'); act(sid, 13.0, 'panic', 'shocked'); act(sid, 14.0, 'facepalm', 'worried');
act(rex, 2.7, 'hold_front', 'smirk'); act(rex, 3.4, 'point', 'happy');
act(sci, 4.3, 'point', 'happy'); act(sci, 5.8, 'talk', 'happy'); act(sci, 7.0, 'point_up', 'smirk');
ANIM.push(t => {
  const u1 = clamp01((t - .2) / 2.4); penny1.visible = t > .2 && t < 2.8; penny1.position.set(-.8, 13 - 10 * u1 * u1, 1.8); penny1.rotation.z = t * 5;
  hp.visible = t < 3.6; const u2 = clamp01((t - 8.2) / 2.9); penny2.visible = t > 8.2 && t < 11.3; penny2.position.set(-.8 + Math.sin(t * 3) * .5 * (1 - u2), 13 - 11.05 * u2, 1.8 + Math.cos(t * 3) * .2 * (1 - u2)); penny2.rotation.set(Math.sin(t * 5) * .9, 0, Math.cos(t * 4) * .8);
  if (t > 11.1 && t < 11.7) { penny2.visible = true; const q = (t - 11.1) / .6; penny2.position.set(-.8 + q * .5, 1.95 + Math.sin(q * 3.14) * .5, 1.8); penny2.rotation.z = t * 12; }
  const u3 = clamp01((t - 12.6) / .9); pen1.visible = t > 12.5; pen1.position.set(.6, 18 - u3 * u3 * 18 + .5, 1.5); pen1.rotation.z = Math.PI / 2;
  bigPenny.rotation.set(Math.sin(t * 3) * .9, 0, Math.cos(t * 2.3) * .6); bigPenny.position.x = -.4 + Math.sin(t * 1.7) * .4;
  for (const w of WIND) { const u = (t * .7 + w.ph) % 1; w.m.position.set(w.x - .4, .6 + u * 3.2, w.z); w.m.visible = t > 4.3 && t < 8.3; }
});
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
const SHOTS = [
  shot(0, 2.7, 'street', 'custom', 0, { a: [[-1.6, 1.3, 8.6], [-.6, 4.2, 0]], b: [[-1.0, 1.1, 7.2], [-.7, 5.6, 1]], fov: 62 }),
  shot(2.7, 4.25, 'roof', 'custom', 0, { a: [[1.4, 2.0, 5.4], [0, 1.6, 1]], b: [[.6, 2.0, 4.4], [0, 1.6, 1]], fov: 58, roll0: .05 }),
  shot(4.25, 7.2, 'air', 'custom', 0, { a: [[-.6, 2.4, 6.6], [.4, 1.9, -1]], b: [[.4, 2.3, 5.4], [.6, 1.9, -1]], fov: 58 }),
  shot(7.2, 8.4, 'air', 'custom', 0, { a: [[1.6, 2.6, 4.6], [.2, 2.2, -1.2]], b: [[.4, 2.4, 4.0], [-.3, 2.2, -1.2]], fov: 56, roll0: -.05 }),
  shot(8.4, 11.1, 'street', 'custom', 0, { a: [[-1.4, 1.0, 7.8], [-.8, 6.0, 1.8]], b: [[-.9, 1.4, 7.4], [-.8, 2.8, 1.8]], fov: 62 }),
  shot(11.1, 12.4, 'street', 'custom', 0, { a: [[-.2, 2.6, 5.2], [-.8, 2.0, 1.8]], b: [[-.5, 2.5, 4.4], [-.8, 2.0, 1.8]], fov: 54, shake: [.0, .3, .05] }),
  shot(12.4, 15.24, 'street', 'custom', 0, { a: [[.4, 1.0, 7.6], [0, 5.0, 1.6]], b: [[.2, 2.0, 7.0], [-.1, 1.6, 1.6]], fov: 62, shake: [1.0, .5, .06] })
];
