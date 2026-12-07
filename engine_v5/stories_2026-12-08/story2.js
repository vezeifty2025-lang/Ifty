
const BADGES = [
  { t0: .1, t1: 3.5, text: 'RADIOACTIVE BANANA?', color: '#ffd23f' },
  { t0: 3.7, t1: 4.5, text: 'BUT HOW?', color: '#ff5a4f' },
  { t0: 4.7, t1: 6.6, text: 'POTASSIUM', sub: 'bananas are full of it', color: '#facc15' },
  { t0: 6.8, t1: 8.5, text: 'POTASSIUM-40', sub: 'a tiny part is radioactive', color: '#ff7a8a' },
  { t0: 8.7, t1: 11.3, text: '0.1 µSv', sub: 'one banana', color: '#5ab8ff' },
  { t0: 11.5, t1: 14.9, text: '100 BANANAS = 1 DAY', sub: 'of natural background', color: '#7CFC8A' }
];
const gk = mkScene('kitchen', 0, { bg: 0xfde7c2, key: 1.05, amb: .62 });
floorP(gk, T.checker('#f8fafc', '#fca5a5', [10, 10]), 30, 30); wallP(gk, T.panel('#fde68a', [6, 2]), 28, 7, 0, 3.5, -3.6, 0);
box(gk, 6.5, .9, 1.1, 0x92400e, -3, .45, -3.0); box(gk, 6.5, .08, 1.2, 0xf1f5f9, -3, .94, -3.0); box(gk, 1.3, 2.6, 1.0, 0xe2e8f0, 4.4, 1.3, -3.0); box(gk, 1.3, .06, .06, 0x94a3b8, 4.4, 1.9, -2.5);
windowSky(gk, 0, 3.0, -3.5, 2.4, 1.8, '#60a5fa', '#e0f2fe'); box(gk, 3, .1, .7, 0x92400e, -3.2, 3.4, -3.3); for (let i = 0; i < 5; i++) cyl(gk, .14, .12, .3, [0xef4444, 0x22c55e, 0xf59e0b][i % 3], -4.2 + i * .45, 3.6, -3.3);
for (let i = 0; i < 4; i++) bananaMesh(gk, -3.8 + i * .5, 1.0, -3.0, .35, i * .4, .1); cyl(gk, .5, .4, .25, 0x7c2d12, -2.6, 1.1, -3.0);
bigScreen(gk, 2.6, 3.0, -3.5, 1.8, 1.0, 'CLOCK', '#22d3ee'); sign(gk, 'KITCHEN', '#9a3412', '#fef3c7', -4.8, 4.8, -3.5, 2.4, .6); plant(gk, 6.4, -2, 1.1); box(gk, 1.6, .06, 1.6, 0xfef3c7, 1.2, .8, -1.2); for (const dx of [-.7, .7]) for (const dz of [-.7, .7]) box(gk, .07, .8, .07, 0x7c2d12, 1.2 + dx, .4, -1.2 + dz); shaft(gk, 0, 2.5, -1, .4);
const bo = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'BO', hatType: 'cap', hatColor: 0x1d4ed8 }, 'kitchen', [-.4, 1.8], .15);
const hb = bananaMesh(bo.rightHand, 0, -.38, .12, .42, 1.57, 0);
const geiger = new THREE.Group(); place(geiger, new THREE.BoxGeometry(.5, .4, .2), M(0xffffff, TEX.label('GEIGER', '#111827', '#4ade80')), 0, 0, 0); geiger.position.set(0, -.1, .1); bo.leftHand.add(geiger);
const at = mkScene('atoms', 200, { bg: 0x172554, key: .95, amb: .6 });
floorP(at, TEX.tiles('#334155', '#1e293b', [8, 8]), 30, 30); wallP(at, T.panel('#1e3a8a', [6, 2]), 28, 7, 0, 3.5, -3.8, 0); sign(at, 'ATOM LAB', '#0f172a', '#22d3ee', 0, 5.2, -3.7, 3, .8);
bigScreen(at, -4.2, 3.0, -3.7, 2.6, 1.6, 'K', '#facc15'); bigScreen(at, 4.4, 3.0, -3.7, 2.6, 1.6, 'K-40', '#f87171'); deskSet(at, -5.6, -2.4, 'DATA', '#22d3ee'); deskSet(at, 5.8, -2.4, 'DATA', '#fbbf24'); plant(at, 7.3, -2, 1.1); clock(at, 7, 4.6, -3.7);
bananaMesh(at, 0, 1.6, -1.6, 1.15, 0, 0); cyl(at, .7, .8, .4, 0x475569, 0, .2, -1.6); box(at, 2.2, .3, .08, TEX.label('K-40', '#0b1020', '#f87171'), 0, 3.6, -3.6);
const ATOMS = []; for (let i = 0; i < 18; i++) { const hot = i === 7; const a = sphM(at, hot ? .38 : .26, hot ? M(0xd10000, null, 0xff1500, .7) : M(0x2b3a55), -3.6 + (i % 6) * 1.45, 1.5 + Math.floor(i / 6) * .85, -1.0); ATOMS.push({ a, hot, ph: i }); }
const sci = mkc({ shirtColor: '#f8fafc', accent: '#2563eb', tag: 'LAB', glasses: true, hairColor: 0x1f2937 }, 'atoms', [1.7, 1.7], -.25);
const sc = mkScene('scale', 400, { bg: 0xd9e6f2, key: 1.05, amb: .62 });
floorP(sc, TEX.tiles('#e5e7eb', '#cbd5e1', [8, 8]), 30, 30); wallP(sc, T.panel('#0f766e', [6, 2]), 28, 7, 0, 3.5, -3.8, 0); sign(sc, 'RADIATION CHECK', '#0f172a', '#4ade80', 0, 5.2, -3.7, 4, .8);
bigScreen(sc, -3.3, 3.2, -3.7, 3.0, 1.8, '0.1 uSv', '#4ade80'); bigScreen(sc, 3.6, 3.2, -3.7, 3.0, 1.8, '1 DAY', '#facc15');
for (let i = 0; i < 28; i++) bananaMesh(sc, 3.2 + (i % 7) * .55 - 1.6, .18 + Math.floor(i / 7) * .3, -2.3 + (i % 3) * .15, .45, i * .3, 0);
box(sc, 3.6, .3, .1, TEX.label('x100 = 1 DAY', '#0f172a', '#ffd23f'), 3.2, 1.8, -2.0); bananaMesh(sc, -3.2, 1.0, -2.3, .7, .3, 0); cyl(sc, .6, .7, .25, 0x475569, -3.2, .12, -2.3);
deskSet(sc, -6, -2.4, 'DATA', '#22d3ee'); poster(sc, ['SAFE', 'DOSE'], '#0f172a', '#4ade80', 7, 3.0, -3.7, 1.3, 1.7, 0); plant(sc, 7.4, -1.6, 1.1); clock(sc, -7.3, 4.6, -3.7); shaft(sc, 0, 3, -1, -.4);
const sci2 = mkc({ shirtColor: '#f8fafc', accent: '#16a34a', tag: 'LAB', glasses: true, hairColor: 0x5c3317 }, 'scale', [-.2, 1.8], .1);
const CAST = { bo, sci, sci2 };
act(bo, 0, 'hold_front', 'shocked'); act(bo, 1.6, 'panic', 'panic'); act(bo, 3.0, 'shrug', 'worried'); act(bo, 12.6, 'hold_front', 'happy'); act(bo, 14.0, 'cheer', 'happy');
act(sci, 3.8, 'point', 'happy'); act(sci, 5.6, 'talk', 'happy'); act(sci, 7.0, 'point_up', 'shocked');
act(sci2, 8.6, 'point', 'smirk'); act(sci2, 10.4, 'talk', 'happy'); act(sci2, 12.0, 'cheer', 'happy');
ANIM.push(t => { for (const q of ATOMS) { if (q.hot) { const k = .8 + .35 * Math.sin(t * 9); q.a.scale.setScalar(k); } q.a.position.y += Math.sin(t * 2 + q.ph) * .0007; } hb.rotation.y = 1.57 + Math.sin(t * 2) * .2; geiger.rotation.z = Math.sin(t * 25) * .05 * (t < 3.5 ? 1 : 0); });
const SHOTS = [
  shot(0, 3.6, 'kitchen', 'med', -.4, { fz: 1.8, fov: 58 }),
  shot(3.6, 6.6, 'atoms', 'custom', 0, { a: [[-.6, 2.4, 6.0], [0, 1.6, -1.6]], b: [[.6, 2.2, 4.8], [0, 1.6, -1.6]], fov: 58 }),
  shot(6.6, 8.6, 'atoms', 'custom', 0, { a: [[-2.9, 2.5, 3.4], [-2.15, 2.3, -1.0]], b: [[-2.5, 2.4, 2.6], [-2.15, 2.35, -1.0]], fov: 54, roll0: .06 }),
  shot(8.6, 11.4, 'scale', 'med', -.2, { fz: 1.8, fov: 58, roll0: -.04 }),
  shot(11.4, 13.4, 'scale', 'custom', 0, { a: [[3.0, 2.0, 5.4], [3.0, 1.0, -2]], b: [[1.6, 1.6, 4.4], [3.0, .9, -2]], fov: 60 }),
  shot(13.4, 15.24, 'kitchen', 'med', -.4, { fz: 1.8 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
