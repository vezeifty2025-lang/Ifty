const BADGES = [
  { t0: .1, t1: 3.1, text: '17 SUBMARINES', sub: 'owned by a soda company', color: '#ffd23f' },
  { t0: 6.5, t1: 8.7, text: 'WORTHLESS ABROAD', sub: 'the Soviet ruble', color: '#ff5a4f' },
  { t0: 12.0, t1: 16.6, text: '17 SUBS + 3 SHIPS', color: '#7CFC8A' },
  { t0: 19.3, t1: 21.6, text: 'SCRAP', color: '#ff5a4f' }
];
const sdocks = ['dock', 'dock2'];
function pier(g) {
  const w = floorP(g, T.water('#0e7490', '#a5f3fc', [9, 9]), 40, 40); w.position.y = -.35;
  box(g, 11, .3, 7, TEX.wood('#9a6b3a', '#7a4f26', [4, 2]), 0, -.15, 1.2); for (let i = -5; i <= 5; i += 2.5) cyl(g, .18, .18, 1.6, 0x57341a, i, .1, 4.8);
  for (let i = -4; i <= 4; i += 2) cyl(g, .12, .12, .7, 0x4b3320, i, .35, 4.6);
  box(g, 11, .08, .08, 0xfacc15, 0, .65, 4.6);
}
const gd = mkScene('dock', 0, { bg: 0xa5e4f5, fogNear: 22, fogFar: 60 });
pier(gd); wallP(gd, TEX.sky('#38bdf8', '#e0f7ff'), 60, 14, 0, 6, -24, 0);
subMesh(gd, -3.2, -.1, -5, 1.7, 0x3b4a5e, .1); subMesh(gd, 3.2, -.1, -6.6, 1.7, 0x1f2937, -.08); subMesh(gd, -7, -.1, -8.5, 1.7, 0x475569, .15); subMesh(gd, 8, -.1, -9.5, 1.7, 0x334155, 0);
const gsh = shipMesh(gd, 9, -.1, -5, 1.0, 0x64748b, 1.4);
crates(gd, -4.4, 1.0, 'PEPSI', 3); crates(gd, 4.3, .4, 'PEPSI', 4); sign(gd, 'PEPSI PORT', '#1d4ed8', '#ffffff', 4.2, 3.3, -.8, 3.0, .75);
cyl(gd, .06, .06, 3.2, 0x57534e, 4.2, 1.6, -.8); sph(gd, .5, 0xf8fafc, -9, 8, -22); shaft(gd, 2, 3, -1, .4);
const go2 = mkScene('office', 200, { bg: 0xe6dcc8 });
floorP(go2, TEX.wood('#a9703a', '#8b5a2b', [6, 6]), 30, 30); wallP(go2, T.bricks('#9a5b3f', [6, 2]), 24, 6, 0, 3, -3, 0); wallP(go2, T.bricks('#8f5338', [3, 2]), 14, 6, -6, 3, 3, Math.PI / 2);
box(go2, 5.5, .15, 1.6, TEX.wood('#6b3f1c', '#5a3416', [3, 1]), 0, 1.0, -1.4); for (const x of [-2.4, 2.4]) box(go2, .3, 1, 1.2, 0x4a2a12, x, .5, -1.4);
box(go2, 1.3, .08, .8, 0xf8fafc, -1.4, 1.1, -1.4); box(go2, .6, .45, .06, TEX.screen('RUBLE', '#f87171'), 1.4, 1.35, -1.5);
poster(go2, ['RUBLE', '?'], '#7f1d1d', '#fde68a', -3.4, 2.7, -2.9, 1.5, 1.9, 0); box(go2, 1.8, 1.1, .08, 0xb91c1c, 3.5, 2.8, -2.9); sph(go2, .25, 0xfacc15, 3.5, 2.8, -2.82);
windowSky(go2, 0, 3.0, -2.93, 2.4, 1.5, '#5b8def', '#cfe3ff'); clock(go2, -1.4, 4.3, -2.9); plant(go2, -4.8, -2.2, 1.3); plant(go2, 4.8, -2.2); shelf(go2, 3.4, 1.4, -2.8, 6, 1.5); shaft(go2, 0, 2.5, -1, .5);
const gs = mkScene('scrap', 400, { bg: 0xf3b27a, key: 1.1, keyColor: 0xffd6a0 });
floorP(gs, T.ground('#7c5a3a', '#3f2a18', [8, 8]), 40, 40); wallP(gs, TEX.sky('#f59e0b', '#fde68a'), 60, 14, 0, 6, -16, 0);
for (let i = 0; i < 9; i++) box(gs, 1.2 + (i % 3) * .5, .8 + (i % 4) * .5, 1.2, T.ground(['#8a5a3c', '#6b7280', '#92400e'][i % 3], '#2a1a10', [1, 1]), -6 + i * 1.5, .5, -4 - (i % 2) * 1.2, { ry: i * .3 });
subMesh(gs, 2, .55, -7, 1.2, 0x7c5a4a, .4).rotation.z = .25; cyl(gs, .5, .5, 1.1, 0x92400e, -4.6, .55, .4); glow(gs, .4, .2, .4, 0xf97316, -4.6, 1.15, .4, 0xf97316, 1);
cyl(gs, .12, .12, 7, 0x6b7280, 5, 3.5, -3); box(gs, 5, .25, .25, 0x6b7280, 3, 7, -3); sign(gs, 'SCRAP YARD', '#7c2d12', '#fde68a', 0, 3.3, -3.2, 4, .9); sph(gs, 1.0, M(0xfff1cc, null, 0xfff1cc, 1), -8, 5, -14); shaft(gs, -3, 3, -1, -.3);
function mkc(o, sc, h, ang) { const c = createCharacter(o); c.ox = SCENES[sc].ox; c.home = h; c.baseAngle = ang || 0; return c; }
const dan1 = mkc({ shirtColor: '#1d4ed8', accent: '#ffffff', tag: 'PEPSI', hairColor: 0x2b1b10 }, 'dock', [-.9, 1.6], .3);
const dan2 = mkc({ shirtColor: '#1d4ed8', accent: '#ffffff', tag: 'PEPSI', hairColor: 0x2b1b10 }, 'office', [-1.2, 1.4], .5);
const ivan2 = mkc({ shirtColor: '#b91c1c', accent: '#fde68a', tag: 'IVAN', hatType: 'beanie', hatColor: 0x3a1010 }, 'office', [1.6, 1.3], -.5);

const dan4 = mkc({ shirtColor: '#1d4ed8', accent: '#ffffff', tag: 'PEPSI', hairColor: 0x2b1b10 }, 'scrap', [0, 1.6], 0);
const CAST = { dan1, dan2, ivan2, dan4 };
act(dan1, 0, 'point', 'shocked'); act(dan1, 1.8, 'panic', 'shocked');
act(dan2, 0, 'idle', 'neutral'); act(dan2, 3.6, 'shrug', 'worried'); act(dan2, 6.4, 'think', 'worried');
const rub = new THREE.Group(); addToonMesh(rub, new THREE.BoxGeometry(.4, .02, .22), createToonMat(0xffffff, TEX.label('RUBLE', '#a3e635', '#14532d')), 1.06); rub.position.set(0, -.05, .1); ivan2.rightHand.add(rub);
act(ivan2, 0, 'idle', 'neutral'); act(ivan2, 3.6, 'hold_front', 'smirk'); act(ivan2, 7.0, 'talk', 'happy'); act(ivan2, 8.4, 'point', 'happy');
act(dan4, 0, 'idle', 'neutral'); act(dan4, 16.9, 'shrug', 'sad'); act(dan4, 19.2, 'facepalm', 'sad'); act(dan4, 20.4, 'shrug', 'worried');
// second dock visit reuses dan1 via moves: dan1 stays at the dock; for 8.6-16.8 he cheers beside the line of ships
act(dan1, 8.6, 'cheer', 'happy'); act(dan1, 11.4, 'point', 'happy'); act(dan1, 14.6, 'cheer', 'happy'); act(dan1, 16.8, 'idle', 'neutral');
const SHOTS = [
  shot(0, 3.2, 'dock', 'wide', -.4),
  shot(3.2, 6.2, 'office', 'wide', .2),
  shot(6.2, 8.6, 'office', 'close', 1.6, { roll0: -.05 }),
  shot(8.6, 12.4, 'dock', 'pan', 0),
  shot(12.4, 16.8, 'dock', 'high', -.9),
  shot(16.8, 19.2, 'scrap', 'med', 0, { fov: 60 }),
  shot(19.2, 21.7, 'scrap', 'low', 0, { roll0: .06 })
];
function updateWorld(t, sh) { gsh.position.y = -.1 + Math.sin(t * 1.5) * .06; gsh.rotation.z = Math.sin(t * 1.2) * .02; }
