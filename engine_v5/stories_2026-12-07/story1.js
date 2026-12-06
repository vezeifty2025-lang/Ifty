const BADGES = [
  { t0: .1, t1: 4.8, text: 'SOLDIERS VS BIRDS', color: '#ffd23f' },
  { t0: 5.0, t1: 6.3, text: 'BUT HOW?', color: '#ff5a4f' },
  { t0: 6.5, t1: 10.0, text: '1932', sub: 'about 20,000 emus', color: '#5ab8ff' },
  { t0: 10.3, t1: 12.5, text: '2 MACHINE GUNS', color: '#ff7a8a' },
  { t0: 12.7, t1: 14.5, text: 'SCATTERED', color: '#7CFC8A' },
  { t0: 14.7, t1: 16.6, text: 'ARMY PULLED OUT', color: '#ffd23f' },
  { t0: 16.8, t1: 18.9, text: 'EMUS: STILL THERE', color: '#ff5a4f' }
];
const gf = mkScene('farm', 0, { bg: 0xbfe3f5, key: .95, amb: .5 });
floorP(gf, wheatTex([8, 8]), 40, 40); wallP(gf, TEX.sky('#4aa3e8', '#f6ecd0'), 60, 18, 0, 8, -10, 0);
barn(gf, -5.4, -6.2, 1.2); fence(gf, -9, 9, -3.4); cyl(gf, .9, .9, 1.2, 0xd9b44a, 6.2, .6, -5.2); cyl(gf, .15, .3, 4, 0xe5e7eb, 3.4, 2, -7.2);
for (let i = 0; i < 4; i++) box(gf, .12, 1.8, .05, 0xf8fafc, 3.4, 4.2, -6.9, { rz: i * Math.PI / 2 + .3 });
sign(gf, 'WHEAT FARM', '#7c2d12', '#fef3c7', 0, 3.8, -8.6, 3.6, .9); place(gf, new THREE.SphereGeometry(1.2, 16, 12), M(0xfde047, null, 0xfde047, 1), -8, 9, -9, { edges: false });
for (const [x, z] of [[-3, -2], [2, -1.5], [5.5, -2.2], [-6.5, -1.2], [8, -1]]) wheatPatch(gf, x, z, 26, 3.2, 1.6);
tree(gf, 8.5, -6, 1.3); tree(gf, -9, -5, 1.1); sph(gf, .9, 0xffffff, -2, 7, -9.5); sph(gf, 1.2, 0xffffff, -1, 7.2, -9.5); sph(gf, .8, 0xffffff, 6, 8, -9.5);
const go = mkScene('outback', 200, { bg: 0xf6d9a8, key: .95, amb: .5 });
floorP(go, T.ground('#c1692b', '#8c4a12', [8, 8]), 44, 44); wallP(go, TEX.sky('#e8873a', '#fbe6b8'), 60, 18, 0, 8, -11, 0);
mountain(go, -9, -9, 4, 3.4, 0xa0522d, false); mountain(go, 7, -10, 5, 3.8, 0x9a4a22, false); mountain(go, 0, -10.5, 3, 2.4, 0xb4632b, false);
for (const [x, z] of [[-6, -3], [-1, -4.5], [4, -3.5], [8, -2], [-8, -1]]) { sph(go, .6, 0x7a8a4a, x, .4, z); sph(go, .45, 0x8c9a58, x + .5, .3, z + .2); }
tree(go, -8, -6, 1.2); cyl(go, .3, .5, 1.1, 0xb4632b, 6.5, .55, -2.5); cyl(go, .3, .5, .8, 0xb4632b, 7.4, .4, -3); box(go, .7, 1.5, .08, TEX.label('DANGER', '#fde047', '#7f1d1d'), -3.5, 1.1, -4, {}); cyl(go, .05, .05, 1.2, 0x6b4423, -3.5, .6, -4.05);
place(go, new THREE.SphereGeometry(1.4, 16, 12), M(0xfff1b8, null, 0xfde68a, 1), 9, 8, -10, { edges: false });
const gc = mkScene('camp', 400, { bg: 0xe9d3a6, key: .95, amb: .5 });
floorP(gc, T.ground('#b87a3a', '#8c5a22', [8, 8]), 44, 44); wallP(gc, TEX.sky('#7fb6e6', '#f6ecd0'), 60, 18, 0, 8, -10, 0);
tent(gc, -5.5, -4, 0x65723a, 1.2); tent(gc, -2.5, -5, 0x707f3d, 1.1); cyl(gc, .05, .05, 4.5, 0x9ca3af, 3.2, 2.25, -4.5); box(gc, 1.6, .9, .04, T.stripes('#ef4444', '#f8fafc', [3, 1]), 4.05, 4.0, -4.5); box(gc, 1.9, .9, 1.1, 0x4b5320, 6.5, .75, -3.5); box(gc, .9, .7, 1.1, 0x3f4a1c, 7.7, .7, -3.5); cyl(gc, .35, .35, .15, 0x111827, 6.0, .35, -2.9, { rx: Math.PI / 2 }); cyl(gc, .35, .35, .15, 0x111827, 7.4, .35, -2.9, { rx: Math.PI / 2 });
crates(gc, -.6, -4.2, 'AMMO', 3); for (let i = 0; i < 5; i++) cyl(gc, .35, .35, .5, 0xc9b27a, 1.1 + i * .7, .25, -4.8, { rz: 0 }); sign(gc, 'ARMY CAMP', '#365314', '#fef3c7', 0, 4.2, -8.5, 3.6, .9); fence(gc, -9, 9, -7.5); place(gc, new THREE.SphereGeometry(1.1, 16, 12), M(0xfde047, null, 0xfde047, 1), 8, 8, -9, { edges: false });
const em = [], mk = (g, x, z, s, col) => { const e = emu(g, s, col); e.root.position.set(x, 0, z); return e; };
const farmEm = [[-4, -2.2], [-2.5, -2.8], [1.5, -2.4], [3.5, -2.9], [5, -2.0], [-7, -2.4]].map((p, i) => { const e = mk(gf, p[0], p[1], 1, [0x4a3a28, 0x3f3122, 0x55442f][i % 3]); emuPath(e, [[0, p[0], p[1]], [20, p[0] + .0001, p[1]]], i); return e; });
const outEm = [];
[[3.5, -2.2], [5, -1.0], [6.4, -2.6], [4.2, -3.6], [7.6, -1.6], [5.6, -4.2], [8.4, -3.2]].forEach((p, i) => { const e = mk(go, p[0], p[1], 1, [0x4a3a28, 0x3f3122, 0x55442f][i % 3]); const dest = [[9, 2.5], [10, -6], [6, 3], [2, -7], [11, 0], [4, -8], [12, -4]][i]; const dx = (i % 2 ? .6 : -.5);
  emuPath(e, [[0, p[0], p[1]], [3.0, p[0] + 1.2, p[1] - .5], [3.6, p[0] - .6, p[1] + .6], [5.6, p[0] + 1.6, p[1]], [6.4, p[0] - .8, p[1] + .8], [12.45, p[0] + 1, p[1] + 1], [14.2, dest[0], dest[1]], [20, dest[0] + 3, dest[1]]], i); outEm.push(e); });
const campEm = [[-4, -9.3], [-2, -9.3], [0, -9.3], [2, -9.3], [4, -9.3]].map((p, i) => { const e = mk(gc, p[0], p[1], 1, 0x4a3a28); emuPath(e, [[0, p[0], p[1]], [20, p[0], p[1]]], i * 2); return e; });
const farmer = mkc({ shirtColor: '#a16207', accent: '#fef3c7', tag: 'FARMER', hatType: 'cap', hatColor: 0xd9a441 }, 'farm', [-1.2, 1.4], .35);
const sgt = mkc({ shirtColor: '#4b5320', accent: '#fef3c7', tag: 'SERGEANT', hatType: 'helmet', hatColor: 0x556b2f }, 'outback', [-2.4, 1.2], -.45);
const gnr = mkc({ shirtColor: '#4b5320', accent: '#fef3c7', tag: 'GUNNER', hatType: 'helmet', hatColor: 0x556b2f, glasses: true }, 'outback', [-.2, 1.7], -.2);
const sgt2 = mkc({ shirtColor: '#4b5320', accent: '#fef3c7', tag: 'SERGEANT', hatType: 'helmet', hatColor: 0x556b2f }, 'camp', [-1.6, 1.0], .3);
const gnr2 = mkc({ shirtColor: '#4b5320', accent: '#fef3c7', tag: 'GUNNER', hatType: 'helmet', hatColor: 0x556b2f, glasses: true }, 'camp', [.7, 1.5], -.2);
machGun(gnr.rightHand); machGun(sgt.rightHand); machGun(gnr2.rightHand);
const CAST = { farmer, sgt, gnr, sgt2, gnr2 };
const T_ = { a: wt('Soldiers'), b: wt('but'), c: wt('After') };
act(sgt, 0, 'hold_both', 'angry'); act(gnr, 0, 'hold_both', 'angry'); act(sgt, 2.2, 'point', 'angry'); act(gnr, 3.4, 'shrug', 'worried'); act(sgt, 4.4, 'facepalm', 'sad');
act(farmer, 5.6, 'panic', 'panic'); act(farmer, 8.3, 'point', 'angry'); act(farmer, 9.6, 'facepalm', 'sad');
act(sgt2, 10.2, 'talk', 'smirk'); act(gnr2, 10.2, 'hold_both', 'smirk'); act(sgt2, 11.6, 'point_up', 'smirk'); act(gnr2, 11.8, 'cheer', 'happy');
act(sgt, 12.5, 'panic', 'panic'); act(gnr, 12.6, 'panic', 'shocked');
move(sgt2, 14.6, 16.5, [-1.6, 1.0], [-6.5, 1.6]); move(gnr2, 14.7, 16.6, [.7, 1.5], [-5.2, 2.0]); act(sgt2, 14.6, 'carry', 'sad'); act(gnr2, 14.7, 'carry', 'sad');
act(farmer, 16.7, 'facepalm', 'worried'); act(farmer, 17.9, 'shrug', 'shocked');
const SHOTS = [
  shot(0, 3.3, 'outback', 'wide', -1.3, { fz: 1, fov: 60 }),
  shot(3.3, 5.75, 'outback', 'custom', 0, { a: [[2.2, .9, 6.2], [4.6, 1.4, -1.5]], b: [[3.6, 1.1, 5.0], [5.2, 1.5, -1.5]], fov: 60, roll0: .05 }),
  shot(5.75, 10.2, 'farm', 'wide', -1.0, { fz: 1, fov: 62 }),
  shot(10.2, 12.5, 'camp', 'wide', -.5, { fz: 1.2 }),
  shot(12.5, 14.6, 'outback', 'far', 1.5, { fz: 0, shake: [.1, .8, .05], roll0: -.05 }),
  shot(14.6, 16.7, 'camp', 'wide', -3, { fz: 1.2 }),
  shot(16.7, 18.98, 'farm', 'wide', -1.2, { fz: 1.2 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
