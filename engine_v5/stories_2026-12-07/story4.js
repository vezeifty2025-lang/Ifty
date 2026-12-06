const BADGES = [
  { t0: .1, t1: 4.9, text: 'SHIPPED AS CARGO', color: '#ffd23f' },
  { t0: 5.1, t1: 6.4, text: 'BUT HOW?', color: '#ff5a4f' },
  { t0: 6.6, t1: 10.8, text: '1965', sub: 'Brian Robson, age 19', color: '#5ab8ff' },
  { t0: 10.9, t1: 13.4, text: 'FLIGHT FULL', sub: 'crate rerouted', color: '#ff7a8a' },
  { t0: 13.6, t1: 15.4, text: 'NEARLY 4 DAYS', sub: 'inside the crate', color: '#ff5a4f' },
  { t0: 15.6, t1: 17.3, text: 'LOS ANGELES', color: '#7CFC8A' },
  { t0: 17.5, t1: 20.2, text: 'THEN TO LONDON', color: '#ffd23f' }
];
const gd = mkScene('depot', 0, { bg: 0xd8dde6, key: .95, amb: .55 });
floorP(gd, TEX.tiles('#cbd5e1', '#b6c2d1', [8, 8]), 28, 28); wallP(gd, T.bricks('#8c5a3a', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
sign(gd, 'AIR FREIGHT MELBOURNE', '#1d4ed8', '#f8fafc', 0, 4.9, -3.5, 5.2, .9); poster(gd, ['AUSTRALIA', '1965'], '#fde68a', '#7c2d12', -5.2, 3.2, -3.5, 1.4, 1.8, 0); windowSky(gd, -2.4, 3.3, -3.55, 2.0, 1.4); clock(gd, 6.0, 4.2, -3.5);
shelf(gd, -5.4, 2.2, -3.3, 5, 1.8); crates(gd, 5.6, -2.8, 'FRAGILE', 4); box(gd, 1.6, .15, 1.0, TEX.wood('#a16207', '#8b5a2b', [1, 1]), 0, .25, -2.4); for (let i = 0; i < 3; i++) box(gd, .8, .6, .8, TEX.label('PARCEL', '#a16207', '#fef3c7'), -.6 + i * .6, .65, -2.4); cyl(gd, .35, .35, .3, 0x374151, 3.4, .15, -2.6, {}); plant(gd, 6.8, -1.2, 1.1); bench(gd, -3.8, -2.8); poster(gd, ['FLIGHT', '$$$'], '#fee2e2', '#b91c1c', 3.2, 3.2, -3.5, 1.3, 1.7, 0);
const depotCrate = woodCrate(gd, 2.6, -.2, 1, { h: .75 });
const gt = mkScene('tarmac', 200, { bg: 0xcfe0f0, key: .95, amb: .55 });
runway(gt, 44, 44); wallP(gt, TEX.sky('#6fa8dc', '#e8f1fa'), 60, 18, 0, 8, -12, 0); airplane(gt, -1.5, 1.4, -5.6, 1.7, 0); box(gt, 1.6, 4.2, 1.6, T.panel('#94a3b8', [1, 2]), 7.6, 2.1, -6.5); neon(gt, 'FLIGHT FULL', 3.8, 4.4, -4.8, 3.4, .9, '#f87171'); sign(gt, 'PAN AM', '#1e3a8a', '#e0f2fe', -6.4, 3.5, -4.8, 2.6, .7); cyl(gt, .05, .05, 2.4, 0x9ca3af, -8, 1.2, -2.5); box(gt, .9, .35, .08, T.stripes('#f97316', '#f8fafc', [4, 1]), -7.6, 2.3, -2.5);
for (const x of [-4.4, -3.6]) box(gt, .7, .6, .6, 0x92400e, x, .3, -2.8); box(gt, 3.2, .2, 1.6, 0x475569, 0, .35, -1.1);
const tCrate = woodCrate(gt, 4.4, -1.0, 1, { h: .75 });
const gh = mkScene('hold', 400, { bg: 0x2a3140, key: .85, amb: .5 });
floorP(gh, TEX.metal('#475569'), 28, 28); wallP(gh, T.panel('#334155', [6, 2]), 24, 7, 0, 3.5, -3.6, 0); wallP(gh, T.panel('#3b4658', [4, 2]), 14, 7, -5.4, 3.5, 0, Math.PI / 2);
sign(gh, 'CARGO HOLD', '#b45309', '#fef3c7', 0, 4.6, -3.5, 3.8, .8); crates(gh, -4.6, -2.8, 'MAIL', 4); crates(gh, 5.0, -2.8, 'FRAGILE', 4); box(gh, 1.0, 1.0, 1.0, TEX.label('TOYS', '#2563eb', '#f8fafc'), -2.4, .5, -2.6); box(gh, 1.1, .8, 1.0, TEX.label('FRUIT', '#16a34a', '#f0fdf4'), 2.8, .4, -3.0);
place(gh, new THREE.SphereGeometry(.28, 14, 10), M(0xfde68a, null, 0xfde047, 1), 0, 7.6, -1.6, { edges: false }); cyl(gh, .03, .03, 1.2, 0x111827, 0, 8.2, -1.6); glow(gh, .5, .5, .06, TEX.label('THIS WAY UP', '#fef3c7', '#7f1d1d'), 3.6, 2.2, -3.5, 0xfde68a, .4);
const holdCrate = woodCrate(gh, 0, -.2, 1, { h: .75 });
const gl = mkScene('la', 600, { bg: 0xbfe3f5, key: .95, amb: .55 });
floorP(gl, T.ground('#e0cfa0', '#c4b27a', [8, 8]), 44, 44); wallP(gl, TEX.sky('#4aa3e8', '#fbe6b8'), 60, 18, 0, 8, -12, 0);
mountain(gl, -9, -10, 5, 3.5, 0xa88b5a, false); mountain(gl, 8, -10.5, 6, 4, 0xb09560, false); sign(gl, 'LOS ANGELES', '#c2410c', '#fff7ed', 0, 6.2, -9.5, 6.4, 1.2); airplane(gl, -1.2, 1.5, -6.4, 1.6, 0); for (const x of [-7, -5, 5.5, 7.8]) palm(gl, x, -3.2, 1.2); box(gl, 2.6, 1.0, .9, TEX.wood('#a16207', '#8b5a2b', [1, 1]), -4.4, .5, -1.4); sign(gl, 'CUSTOMS', '#1e3a8a', '#e0f2fe', -4.4, 1.4, -1.4, 2.2, .5); cyl(gl, .06, .06, 3, 0x9ca3af, 7, 1.5, -1.5); box(gl, .9, .6, .06, TEX.label('USA', '#1d4ed8', '#fff'), 7.5, 2.7, -1.5);
const laCrate = woodCrate(gl, 2.0, -.2, 1, { h: .75 });
const b0 = mkc({ shirtColor: '#2563eb', accent: '#dbeafe', tag: 'BRIAN', hairColor: 0x7c2d12 }, 'depot', [-2.2, 1.5], .3);
const b1 = mkc({ shirtColor: '#2563eb', accent: '#dbeafe', tag: 'BRIAN', hairColor: 0x7c2d12 }, 'depot', [2.6, -.2], 0); b1.floorY = .12;
const m1 = mkc({ shirtColor: '#16a34a', accent: '#dcfce7', tag: 'MATE', hatType: 'cap', hatColor: 0x14532d }, 'depot', [.5, .3], Math.PI / 2);
const m2 = mkc({ shirtColor: '#dc2626', accent: '#fee2e2', tag: 'MATE', hairColor: 0x1f2937 }, 'depot', [4.7, .2], -Math.PI / 2);
const handler = mkc({ shirtColor: '#f59e0b', accent: '#fffbeb', tag: 'CREW', hatType: 'helmet', hatColor: 0xf59e0b }, 'tarmac', [6.4, 1.6], -.5);
const b2 = mkc({ shirtColor: '#2563eb', accent: '#dbeafe', tag: 'BRIAN', hairColor: 0x7c2d12 }, 'hold', [0, -.2], 0); b2.floorY = .12;
const b3 = mkc({ shirtColor: '#2563eb', accent: '#dbeafe', tag: 'BRIAN', hairColor: 0x7c2d12 }, 'la', [2.0, -.2], 0); b3.floorY = .12;
const officer = mkc({ shirtColor: '#1e3a8a', accent: '#facc15', tag: 'OFFICER', hatType: 'cap', hatColor: 0x1e3a8a, glasses: true }, 'la', [-1.3, 1.5], .35);
const hammer = new THREE.Group(); place(hammer, new THREE.BoxGeometry(.2, .12, .12), M(0x6b7280), 0, 0, 0, { edges: false }); place(hammer, new THREE.CylinderGeometry(.025, .025, .35, 8), M(0x6b4423), 0, -.18, 0, { edges: false }); m1.rightHand.add(hammer); hammer.position.set(0, -.04, .1);
const CAST = { b0, b1, m1, m2, handler, b2, b3, officer };
act(b0, 0, 'shrug', 'sad'); act(b0, 1.6, 'facepalm', 'sad'); act(b1, 2.2, 'sit_talk', 'happy'); act(b1, 5.2, 'sit_talk', 'smirk'); act(b1, 8.0, 'sit', 'worried');
act(m1, 5.0, 'dig', 'happy'); act(m2, 5.0, 'dig', 'happy'); act(m1, 10.6, 'cheer', 'happy'); act(m2, 10.6, 'cheer', 'happy');
move(handler, 10.8, 13.4, [6.4, 1.6], [2.0, 1.6]); act(handler, 10.8, 'carry', 'neutral'); act(handler, 13.4, 'shrug', 'neutral');
act(b2, 13.6, 'sit_talk', 'worried'); act(b2, 15.0, 'sit_point', 'shocked');
act(officer, 15.5, 'point', 'shocked'); act(b3, 15.6, 'sit_talk', 'shocked'); act(officer, 17.4, 'point_up', 'smirk'); act(b3, 17.5, 'sit_talk', 'happy'); act(b3, 19.2, 'sit_point', 'smirk');
ANIM.push(t => { b0.root.visible = t < 4.95; b1.root.visible = t >= 2.15 && t < 10.8; m1.root.visible = m2.root.visible = t >= 4.95 && t < 10.8; tCrate.position.x = 4.4 - clamp01((t - 10.8) / 2.6) * 3.4; });
const SHOTS = [
  shot(0, 2.2, 'depot', 'wide', -1.2, { fz: 1.2 }),
  shot(2.2, 5.0, 'depot', 'wide', 2.6, { fz: 0, fov: 60 }),
  shot(5.0, 7.2, 'depot', 'wide', 2.6, { fz: .6, roll0: .04 }),
  shot(7.2, 10.8, 'depot', 'wide', 2.4, { fz: .6, shake: [.2, 3, .03] }),
  shot(10.8, 13.5, 'tarmac', 'wide', 3.4, { fz: 1 }),
  shot(13.5, 15.5, 'hold', 'wide', 0, { fz: 0, fov: 60 }),
  shot(15.5, 17.4, 'la', 'wide', .4, { fz: 1 }),
  shot(17.4, 20.34, 'la', 'wide', .4, { fz: 1, roll0: -.04 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
