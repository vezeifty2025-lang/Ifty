const BADGES = [
  { t0: .1, t1: 4.3, text: '29 MORE YEARS', sub: 'still fighting WWII', color: '#ffd23f' },
  { t0: 6.3, t1: 9.5, text: 'PHILIPPINE ISLAND', color: '#7CFC8A' },
  { t0: 9.7, t1: 13.5, text: 'LEAFLETS = TRICKS', color: '#ff5a4f' },
  { t0: 13.7, t1: 15.2, text: '1974', color: '#ffd23f' },
  { t0: 15.4, t1: 20.6, text: 'ORDER FROM HIS COMMANDER', sub: 'relieved of duty', color: '#7CFC8A' },
  { t0: 20.85, t1: 22.9, text: 'WAR ENDED: 1945', color: '#ff5a4f' }
];
const LEAFLETS = [];
const gj = mkScene('jungle', 0, { bg: 0x9bd9a7, key: 1.1, fogNear: 14, fogFar: 40 });
floorP(gj, T.ground('#3f7d3a', '#1f4d1d', [8, 8]), 30, 30); wallP(gj, TEX.sky('#4fc3a1', '#d9f6c9'), 60, 16, 0, 7, -14, 0);
for (let i = 0; i < 9; i++) tree(gj, -7 + i * 1.8, -5 - (i % 3) * 1.2, 2.2 + (i % 2) * .6); for (let i = 0; i < 5; i++) tree(gj, -5.5 + i * 3.1, -2.8, 1.5 + (i % 2) * .5);
cyl(gj, .6, .7, 1.4, 0x6b7280, 3.2, .7, -1.8); sph(gj, .7, 0x6b7280, 4.2, .5, -1.6); for (let i = 0; i < 6; i++) sph(gj, .5, 0x2f855a, -4 + i * .5, .4, -1.6 + (i % 2) * .3); plant(gj, -3.6, .2, 1.6); plant(gj, 4.6, .6, 1.4);
box(gj, 1.4, 1.0, .1, 0x365314, 1.8, 1.6, -3.0); sign(gj, 'LUBANG', '#14532d', '#d9f99d', -1.8, 3.2, -3.4, 2.4, .7); shaft(gj, 1, 3.4, -1, .3, 2); sunMoon(gj, 8, 9, -13, 1.5, 0xfef08a);
for (let i = 0; i < 8; i++) { const l = box(gj, .4, .02, .3, 0xfffbeb, -3 + i * .85, 5, -.4 - (i % 3) * .6, { ry: i }); LEAFLETS.push(l); }
const gt = mkScene('tent', 200, { bg: 0xe8dcc0, key: 1.1 });
floorP(gt, T.ground('#a8935c', '#6b5a33', [8, 8]), 28, 28); wallP(gt, TEX.wall('#7c8f4a', [6, 2]), 20, 6.5, 0, 3.2, -3.4, 0); wallP(gt, TEX.wall('#71833f', [3, 2]), 12, 6.5, -5, 3.2, 2, Math.PI / 2);
box(gt, 2.6, .12, 1.1, TEX.wood('#6b3f1c', '#5a3416', [2, 1]), 2.8, .9, -2.0); for (const x of [1.7, 3.9]) box(gt, .2, .9, .9, 0x4a2a12, x, .45, -2.0); box(gt, .8, .03, .6, 0xfafaf9, 2.6, .98, -2.0); box(gt, .6, .4, .5, 0x3f3f46, 3.5, 1.2, -2.0);
poster(gt, ['ORDER', 'STOP'], '#fef3c7', '#7f1d1d', -3.0, 2.8, -3.3, 1.6, 2.0, 0); box(gt, 1.8, 1.1, .08, 0x15803d, 0, 3.8, -3.3); sph(gt, .3, 0xdc2626, 0, 3.8, -3.2); box(gt, .1, 3.0, .1, 0x9ca3af, 4.8, 1.5, -2.6); box(gt, 1.2, .6, .05, 0xe5e7eb, 4.4, 2.8, -2.6); crates(gt, -4.4, -1.6, 'SUPPLY', 3); plant(gt, -2.2, -2.6, 1.2); clock(gt, 2.4, 3.8, -3.3); shaft(gt, 0, 3, -1, .4);
const gw = mkScene('calendar', 400, { bg: 0xdfe6ee, key: 1.15 });
floorP(gw, TEX.wood('#c89a64', '#b5834f', [5, 5]), 28, 28); wallP(gw, TEX.wall('#e8eef5', [6, 2]), 20, 6.5, 0, 3.2, -3, 0); wallP(gw, TEX.wall('#dce4ee', [3, 2]), 12, 6.5, -5, 3.2, 2, Math.PI / 2);
box(gw, 2.4, 3.0, .12, T.poster(['1945', 'PEACE'], '#fef9c3', '#14532d', 'WAR ENDED'), -1.6, 2.8, -2.9); box(gw, 2.4, 3.0, .12, T.poster(['1974', 'HOME'], '#dbeafe', '#1e3a8a', 'FINALLY'), 1.8, 2.8, -2.9);
windowSky(gw, 4.8, 2.8, -2.93, 1.6, 1.4, '#60a5fa', '#e0f2fe'); plant(gw, -4.4, -2.2, 1.3); shelf(gw, 5.0, 1.2, -2.8, 5, 1.4); clock(gw, 0.1, 4.8, -2.9); shaft(gw, 0, 3, -1, .4);
const onoda = mkc({ shirtColor: '#6b7d3a', accent: '#fef3c7', tag: 'SOLDIER', hatType: 'cap', hatColor: 0x4d5a2a }, 'jungle', [-.6, 1.3], .3);
const onoda2 = mkc({ shirtColor: '#6b7d3a', accent: '#fef3c7', tag: 'SOLDIER', hatType: 'cap', hatColor: 0x4d5a2a }, 'tent', [-.2, 1.4], .35);
const cmdr = mkc({ shirtColor: '#1f2937', accent: '#fde68a', tag: 'COMMANDER', hatType: 'cap', hatColor: 0x111827, glasses: true }, 'tent', [2.2, .6], -.4);
const onoda3 = mkc({ shirtColor: '#6b7d3a', accent: '#fef3c7', tag: 'SOLDIER', hairColor: 0x3b2314 }, 'calendar', [-.4, 1.3], .2);
const CAST = { onoda, onoda2, cmdr, onoda3 };
const lf = new THREE.Group(); box(lf, .3, .02, .22, 0xfffbeb, 0, 0, .08, { edges: true }); onoda.rightHand.add(lf);
act(onoda, 0, 'point', 'angry'); act(onoda, 2.0, 'idle', 'worried'); act(onoda, 4.4, 'shrug', 'worried'); act(onoda, 6.2, 'hold_front', 'angry'); act(onoda, 8.5, 'idle', 'angry'); act(onoda, 9.9, 'panic', 'angry'); act(onoda, 11.8, 'hold_front', 'angry');
act(onoda2, 0, 'idle', 'neutral'); act(onoda2, 15.4, 'idle', 'angry'); act(onoda2, 17.2, 'think', 'worried'); act(onoda2, 19.0, 'facepalm', 'sad'); act(cmdr, 0, 'idle', 'neutral'); act(cmdr, 15.4, 'talk', 'neutral'); act(cmdr, 17.4, 'point', 'neutral'); act(cmdr, 19.4, 'hold_front', 'neutral');
act(onoda3, 0, 'idle', 'neutral'); act(onoda3, 20.8, 'shrug', 'sad'); act(onoda3, 22.0, 'facepalm', 'sad');
const SHOTS = [
  shot(0, 4.37, 'jungle', 'med', -.5, { fov: 60, roll0: .03 }),
  shot(4.37, 6.2, 'jungle', 'close', -.6),
  shot(6.2, 9.7, 'jungle', 'wide', .1),
  shot(9.7, 13.69, 'jungle', 'low', -.6, { fov: 60, roll0: -.04 }),
  shot(13.69, 17.0, 'tent', 'wide', .8),
  shot(17.0, 20.8, 'tent', 'close', .1, { fov: 56 }),
  shot(20.8, 22.9, 'calendar', 'med', -.2, { fov: 60 })
];
function updateWorld(t, sh) { LEAFLETS.forEach((l, i) => { const u = ((t * .9 + i * .73) % 4.4) / 4.4; l.position.y = 5.2 - u * 5; l.rotation.x = Math.sin(t * 3 + i) * .6; l.rotation.z = Math.cos(t * 2.4 + i) * .5; l.visible = t > 8.6 && t < 14.2; }); }
