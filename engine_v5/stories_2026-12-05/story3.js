const BADGES = [
  { t0: .1, t1: 3.4, text: 'BURIED IN A CAN', color: '#ffd23f' },
  { t0: 5.0, t1: 9.2, text: 'FRED BAUR', sub: 'the can designer, a chemist', color: '#5ab8ff' },
  { t0: 9.4, t1: 11.2, text: 'DIED 2008', color: '#ff5a4f' },
  { t0: 11.4, t1: 14.2, text: 'ORIGINAL FLAVOR', sub: 'the family chose it', color: '#ffd23f' },
  { t0: 14.4, t1: 16.0, text: 'HIS WISH', color: '#7CFC8A' },
  { t0: 16.1, t1: 18.7, text: 'TRUE LOYALTY', color: '#7CFC8A' }
];
const glab = mkScene('lab', 0, { bg: 0xdbe7f3, key: 1.15, amb: .85 });
floorP(glab, TEX.tiles('#f1f5f9', '#cbd5e1', [8, 8]), 28, 28); wallP(glab, T.panel('#93c5fd', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
box(glab, 4.0, .1, 1.3, TEX.wood('#a16207', '#854d0e', [2, 1]), 1.6, 1.0, -2.2); for (const x of [-.2, 3.4]) box(glab, .2, 1, 1.1, 0x4a2a12, x, .5, -2.2);
for (let i = 0; i < 5; i++) canMesh(glab, .3 + i * .7, 1.35, -2.2, .24, .6, 0xdc2626, 'CRISPS'); canMesh(glab, 3.4, 1.35, -1.8, .24, .6, 0xdc2626, 'CRISPS');
poster(glab, ['STACK', 'CAN'], '#fef3c7', '#7f1d1d', -3.6, 2.8, -3.5, 1.6, 2.0, 0); bigScreen(glab, 1.6, 3.4, -3.5, 3.0, 1.2, 'DESIGN', '#4ade80'); shelf(glab, -4.6, 1.6, -3.4, 6, 2.0); sign(glab, 'FOOD LAB', '#1e3a8a', '#dbeafe', 5.2, 3.8, -3.4, 2.4, .7); plant(glab, 6.0, -2.4, 1.2); clock(glab, -1.6, 4.4, -3.5); shaft(glab, 0, 3.4, -1, .3);
const gst = mkScene('store', 200, { bg: 0xf3e3c3, key: 1.1, amb: .85 });
floorP(gst, TEX.tiles('#f8fafc', '#e2e8f0', [8, 8]), 28, 28); wallP(gst, T.stripes('#ef4444', '#f8fafc', [10, 1]), 24, 7, 0, 3.5, -3.6, 0);
for (let r = 0; r < 3; r++) { box(gst, 6, .08, .8, 0xe2e8f0, 0, .6 + r * .9, -2.8); for (let i = 0; i < 9; i++) canMesh(gst, -2.6 + i * .65, .95 + r * .9, -2.8, .22, .56, [0xdc2626, 0x16a34a, 0xf59e0b][(i + r) % 3], 'CRISPS'); } box(gst, 6, 2.7, .1, 0x94a3b8, 0, 1.35, -3.3); sign(gst, 'DRUG STORE', '#b91c1c', '#fef3c7', 0, 4.4, -3.4, 3.6, .9);
box(gst, 2.2, 1.1, .9, TEX.wood('#8b5a2b', '#7a4a22', [2, 1]), 5.6, .55, -.8); box(gst, .5, .3, .4, 0x374151, 5.6, 1.25, -.8); poster(gst, ['SALE', '$$'], '#fef3c7', '#b91c1c', -4.6, 2.6, -3.5, 1.4, 1.8, 0); vending(gst, -5.6, -2.6); plant(gst, 7.0, -2.2, 1.2); shaft(gst, 0, 3.4, -1, .3);
const ggr = mkScene('grave', 400, { bg: 0x9fc4a8, key: 1.1, amb: .85 });
floorP(ggr, T.ground('#4d7c0f', '#365314', [6, 6]), 40, 40); wallP(ggr, TEX.sky('#7dd3fc', '#e0f2fe'), 40, 12, 0, 6, -12, 0);
grave(ggr, -3.6, -2.4, 1.0); grave(ggr, -1.6, -3.4, .9); grave(ggr, 4.2, -2.8, 1.1); grave(ggr, 6.2, -3.8, .9); tree(ggr, -6.0, -3.2, 1.8); tree(ggr, 7.8, -4.0, 1.6); sph(ggr, 1.0, M(0xfef3c7, null, 0xfde68a, .6), 4.5, 6.0, -10);
box(ggr, 1.0, .1, 1.0, 0x5a3416, 1.4, .06, -1.8); box(ggr, 1.1, 1.3, .25, 0x9ca3af, 1.4, .65, -2.7); box(ggr, .7, .5, .05, TEX.label('R.I.P.', '#9ca3af', '#374151'), 1.4, 1.0, -2.56); canMesh(ggr, 1.4, .32, -1.8, .24, .6, 0xdc2626, 'CRISPS'); for (let i = 0; i < 5; i++) box(ggr, .6, .05, .04, 0x78350f, -6 + i * 3, .4, -4.8); shaft(ggr, 0, 3.4, -1, .3);
const fred = mkc({ shirtColor: '#e2e8f0', accent: '#64748b', tag: 'CHEMIST', hairColor: 0x9ca3af, glasses: true }, 'lab', [-.4, 1.4], .35);
const kid1 = mkc({ shirtColor: '#0ea5e9', accent: '#f0f9ff', tag: 'SON', hairColor: 0x3b2314 }, 'store', [-1.0, 1.3], .3);
const kid2 = mkc({ shirtColor: '#e11d48', accent: '#fff1f2', tag: 'DAUGHTER', hairColor: 0x7c2d12 }, 'store', [1.2, 1.3], -.3);
const clerk = mkc({ shirtColor: '#dc2626', accent: '#fef3c7', tag: 'CLERK', hatType: 'cap', hatColor: 0xdc2626 }, 'store', [5.0, .4], -.4);
const kid1b = mkc({ shirtColor: '#0ea5e9', accent: '#f0f9ff', tag: 'SON', hairColor: 0x3b2314 }, 'grave', [-.6, 1.4], .3);
const kid2b = mkc({ shirtColor: '#e11d48', accent: '#fff1f2', tag: 'DAUGHTER', hairColor: 0x7c2d12 }, 'grave', [2.6, 1.3], -.3);
const CAST = { fred, kid1, kid2, clerk, kid1b, kid2b };
const hc = new THREE.Group(); canMesh(hc, 0, 0, 0, .2, .5, 0xdc2626, 'CRISPS'); kid1.rightHand.add(hc); hc.position.set(0, -.05, .1); hc.visible = false;
act(fred, 0, 'hold_front', 'happy'); act(fred, 3.5, 'think', 'neutral'); act(fred, 5.0, 'point', 'smirk'); act(fred, 6.0, 'talk', 'neutral'); act(fred, 9.4, 'shrug', 'sad');
act(kid1, 0, 'idle', 'neutral'); act(kid1, 10.9, 'point', 'neutral'); act(kid1, 13.0, 'hold_front', 'worried'); act(kid2, 10.9, 'talk', 'worried'); act(kid2, 13.4, 'point_up', 'neutral'); act(clerk, 10.9, 'idle', 'neutral'); act(clerk, 12.8, 'wave', 'happy');
act(kid1b, 14.4, 'hold_front', 'sad'); act(kid2b, 14.4, 'think', 'sad'); act(kid1b, 16.2, 'shrug', 'smirk'); act(kid2b, 17.0, 'cheer', 'happy');
const SHOTS = [
  shot(0, 3.5, 'lab', 'med', -.2, { fov: 60 }),
  shot(3.5, 5.0, 'lab', 'close', -.2),
  shot(5.0, 9.4, 'lab', 'wide', -.1, { roll0: .03 }),
  shot(9.4, 11.4, 'lab', 'low', -.2),
  shot(11.4, 14.4, 'store', 'med', .1, { fov: 58 }),
  shot(14.4, 16.2, 'grave', 'high', 1.0),
  shot(16.2, 18.82, 'grave', 'wide', 1.0, { roll0: -.03 })
];
function updateWorld(t, sh) { hc.visible = t >= 13.0 && t < 14.4; }
