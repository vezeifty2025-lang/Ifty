const BADGES = [
  { t0: .1, t1: 3.0, text: 'MILLION-DOLLAR PEN?', color: '#ffd23f' },
  { t0: 3.1, t1: 5.7, text: 'AND RUSSIA: A PENCIL', color: '#ff9f43' },
  { t0: 5.9, t1: 8.2, text: 'MYTH BUSTED', color: '#ff5a4f' },
  { t0: 9.0, t1: 12.2, text: 'GRAPHITE DUST = DANGER', color: '#ff9f43' },
  { t0: 14.0, t1: 17.1, text: '~$1 MILLION', sub: 'his own money', color: '#7CFC8A' },
  { t0: 18.0, t1: 20.3, text: '~$3 EACH', color: '#ffd23f' },
  { t0: 20.4, t1: 22.2, text: 'SOVIETS BOUGHT TOO', color: '#ff5a4f' },
  { t0: 22.5, t1: 24.0, text: 'THE MYTH', sub: 'was the only waste', color: '#ffd23f' }
];
function earthTex() { return canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#1e5fbf'; c.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { c.fillStyle = ['#3f9d4e', '#e5e7eb', '#2f855a'][i % 3]; c.globalAlpha = .9; c.beginPath(); c.ellipse(rnd() * w, rnd() * h, 20 + rnd() * 40, 10 + rnd() * 30, rnd() * 3, 0, 7); c.fill(); } c.globalAlpha = 1; }); }
const gs6 = mkScene('space', 0, { bg: 0x1b2a4a, key: 1.0, keyColor: 0xeaf2ff, amb: .75 });
floorP(gs6, T.panel('#4b5563', [9, 9]), 30, 30); wallP(gs6, T.panel('#6b7280', [7, 3]), 26, 8, 0, 4, -3, 0); wallP(gs6, T.panel('#5b6472', [4, 3]), 14, 8, -6, 4, 3, Math.PI / 2);
for (const x of [-3.6, 0, 3.6]) { cyl(gs6, 1.0, 1.0, .25, 0x1f2937, x, 3.4, -2.85, { rx: Math.PI / 2 }); cyl(gs6, .85, .85, .1, M(0xffffff, earthTex(), 0x6aa0ff, .35), x, 3.4, -2.7, { rx: Math.PI / 2 }); }
for (let i = 0; i < 4; i++) box(gs6, 1.3, .9, .5, TEX.screen(['O2', 'POWER', 'TEMP', 'VOLT'][i], ['#4ade80', '#facc15', '#22d3ee', '#f87171'][i]), -4.2 + i * 2.8, 1.2, -2.5);
box(gs6, 14, .6, .8, 0x374151, 0, .3, -2.5); for (let i = 0; i < 12; i++) glow(gs6, .16, .16, .1, 0x111827, -6 + i * 1.1, .7, -2.1, i % 2 ? 0x22c55e : 0xf59e0b, .9);
sign(gs6, 'APOLLO', '#1e3a8a', '#ffffff', -5.6, 5.4, -2.9, 2.4, .6); sign(gs6, 'NO SPARKS', '#7f1d1d', '#fde68a', 5.6, 5.4, -2.9, 2.6, .6); box(gs6, 1.6, 1.6, 1.0, 0x9ca3af, 5.8, .8, -1.2); box(gs6, .9, 2.4, .5, 0x6b7280, -6.4, 1.2, -1.8); shaft(gs6, 0, 4, -1, .4);
const pencil = new THREE.Group(); pencil.position.set(2.2, 2.9, 1.0); gs6.add(pencil); place(pencil, new THREE.CylinderGeometry(.05, .05, 1.4, 8), M(0xfacc15), 0, 0, 0, { rz: Math.PI / 2 }); place(pencil, new THREE.ConeGeometry(.05, .2, 8), M(0xe7c28a), -.8, 0, 0, { rz: Math.PI / 2 }); place(pencil, new THREE.ConeGeometry(.02, .08, 8), M(0x111827), -.92, 0, 0, { rz: Math.PI / 2 });
const dust = []; for (let i = 0; i < 26; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(.045, 6, 5), new THREE.MeshBasicMaterial({ color: 0x1f2937 })); d.visible = false; gs6.add(d); dust.push(d); }
const gw6 = mkScene('workshop', 200, { bg: 0xdcc9a3, key: 1.1, keyColor: 0xfff0cf });
floorP(gw6, TEX.wood('#b88556', '#9a6b3a', [7, 7]), 30, 30); wallP(gw6, TEX.wall('#e6d5ad', [6, 2]), 24, 7, 0, 3.4, -3, 0); wallP(gw6, TEX.wall('#d8c598', [3, 2]), 14, 7, -6, 3.4, 3, Math.PI / 2);
box(gw6, 5.0, .15, 1.4, TEX.wood('#6b3f1c', '#5a3416', [3, 1]), 0, 1.0, -2.0); for (const x of [-2.3, 2.3]) box(gw6, .3, 1, 1.1, 0x4a2a12, x, .5, -2.0);
for (let i = 0; i < 6; i++) cyl(gw6, .05, .05, .7, [0x2563eb, 0xdc2626, 0x111827][i % 3], -1.6 + i * .5, 1.2, -1.9, { rz: Math.PI / 2 }); cyl(gw6, .25, .25, .3, 0x9ca3af, 1.8, 1.25, -2.0); box(gw6, .8, .55, .06, TEX.screen('PRESSURE', '#22d3ee'), 2.6, 1.6, -2.4);
box(gw6, 2.4, 1.6, .08, T.poster(['SPACE', 'PEN'], '#1e3a8a', '#fde68a', 'MY OWN MONEY'), -4.0, 3.0, -2.9); box(gw6, 2.8, 2.0, .06, T.checker('#c9ad7a', '#a98c58', [10, 7]), 4.2, 3.1, -2.93); for (let i = 0; i < 5; i++) box(gw6, .08, .6 + i * .1, .08, 0x9ca3af, 3.4 + i * .4, 3.1, -2.85);
windowSky(gw6, 0, 3.6, -2.93, 2.4, 1.4, '#93c5fd', '#fef3c7'); clock(gw6, -1.8, 4.9, -2.9); plant(gw6, 5.8, -2.2, 1.3); shelf(gw6, -4.2, 1.9, -2.8, 7, 1.8); shaft(gw6, 0, 3.2, -1, .5);
const gn6 = mkScene('nasa', 400, { bg: 0xdfe7f2 });
floorP(gn6, TEX.tiles('#e5e7eb', '#cbd5e1', [8, 8]), 30, 30); wallP(gn6, TEX.wall('#e2e8f0', [6, 2]), 24, 7, 0, 3.4, -3, 0); wallP(gn6, TEX.wall('#cbd5e1', [3, 2]), 14, 7, -6, 3.4, 3, Math.PI / 2);
box(gn6, 3.4, .95, .9, TEX.wood('#4b5563', '#374151', [2, 1]), 1.4, .48, -.2); box(gn6, 3.6, .08, 1.1, 0xe2e8f0, 1.4, 1.0, -.2); box(gn6, 1.0, .5, .06, TEX.screen('ORDER', '#4ade80'), .6, 1.4, -.4); sign(gn6, '$2.95', '#14532d', '#bbf7d0', 2.2, 1.35, -.2, 1.0, .4);
poster(gn6, ['PURCHASING'], '#1e3a8a', '#fde68a', -3.4, 2.9, -2.9, 1.8, 1.9, 0); poster(gn6, ['SPACE', 'PENS'], '#7f1d1d', '#fde68a', 5.0, 2.9, -2.9, 1.6, 1.9, 0); windowSky(gn6, 0.4, 3.0, -2.93, 2.4, 1.6, '#60a5fa', '#e0f2fe'); clock(gn6, 0.4, 4.7, -2.9); plant(gn6, -5.2, -2.2, 1.3); shelf(gn6, 3.4, 4.3, -2.8, 7, 1.6); crates(gn6, 5.6, -1.4, 'PENS', 3); shaft(gn6, 0.4, 3, -1, .5);
function mkc(o, sc, h, ang) { const c = createCharacter(o); c.ox = SCENES[sc].ox; c.home = h; c.baseAngle = ang || 0; return c; }
const AST = { shirtColor: '#f8fafc', accent: '#1d4ed8', tag: 'ASTRO', hatType: 'helmet', hatColor: 0xe5e7eb };
const ast1 = mkc(AST, 'space', [-.4, 1.6], .3);
const paul = mkc({ shirtColor: '#ea580c', accent: '#fef3c7', tag: 'PAUL', glasses: true, hairColor: 0x7a7a7a }, 'workshop', [-.3, 1.6], .3);
const clerk = mkc({ shirtColor: '#334155', accent: '#fde68a', tag: 'NASA', glasses: true }, 'nasa', [1.4, -1.2], 0), ivan = mkc({ shirtColor: '#b91c1c', accent: '#fde68a', tag: 'IVAN', hatType: 'beanie', hatColor: 0x3a1010 }, 'nasa', [-1.0, 1.5], .45);
const CAST = { ast1, paul, clerk, ivan };
const penProp = new THREE.Group(); place(penProp, new THREE.CylinderGeometry(.04, .04, .6, 10), M(0x1d4ed8), 0, 0, 0, { rz: Math.PI / 2 }); place(penProp, new THREE.ConeGeometry(.04, .12, 10), M(0xe5e7eb), .36, 0, 0, { rz: -Math.PI / 2 }); penProp.position.set(0, -.05, .1); ast1.rightHand.add(penProp);
const penP = penProp.clone(); paul.rightHand.add(penP);
act(ast1, 0, 'hold_front', 'smirk'); act(ast1, 3.1, 'shrug', 'worried'); act(ast1, 6.0, 'think', 'worried'); act(ast1, 8.6, 'panic', 'shocked'); act(ast1, 11.0, 'facepalm', 'worried');
act(ast1, 22.4, 'cheer', 'happy');
act(paul, 0, 'idle', 'neutral'); act(paul, 12.4, 'cheer', 'happy'); act(paul, 14.0, 'hold_front', 'happy'); act(paul, 16.0, 'point_up', 'smirk');
act(clerk, 0, 'idle', 'neutral'); act(clerk, 17.4, 'talk', 'smirk'); act(clerk, 18.8, 'point', 'happy'); act(clerk, 21.0, 'hold_front', 'smirk');
act(ivan, 0, 'idle', 'neutral'); act(ivan, 17.6, 'wave', 'happy'); act(ivan, 20.5, 'cheer', 'happy');
const SHOTS = [
  shot(0, 3.0, 'space', 'med', -.2, { fov: 62 }),
  shot(3.0, 6.2, 'space', 'wide', .4),
  shot(6.2, 9.0, 'space', 'close', -.4, { roll0: .05 }),
  shot(9.0, 12.4, 'space', 'high', -.1),
  shot(12.4, 17.3, 'workshop', 'med', -.3, { fov: 62 }),
  shot(17.3, 20.4, 'nasa', 'wide', .3),
  shot(20.4, 22.4, 'nasa', 'close', -1.0, { fov: 56 }),
  shot(22.4, 24.02, 'space', 'low', -.3, { fov: 62 })
];
function updateWorld(t, sh) {
  pencil.rotation.set(t * .3, t * .5, Math.sin(t) * .3); pencil.position.set(2.0 + Math.sin(t * .8) * .4, 3.0 + Math.sin(t * 1.1) * .25, 1.0);
  const on = t > 7.2 && t < 12.6 && sh.sc === 'space'; dust.forEach((d, i) => { d.visible = on; const k = t * .9 + i * 1.3; d.position.set(1.2 + Math.cos(k) * (.5 + (i % 5) * .35), 2.2 + Math.sin(k * 1.3) * (.8 + (i % 4) * .2), .6 + Math.sin(k * .7) * .6); });
}
