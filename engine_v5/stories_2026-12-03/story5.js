const BADGES = [
  { t0: .1, t1: 4.3, text: 'BOMBS MADE OF BATS', color: '#ffd23f' },
  { t0: 6.0, t1: 9.0, text: 'TINY FIRE CHARGES', color: '#ff9f43' },
  { t0: 9.3, t1: 11.3, text: 'DROP OVER JAPAN', color: '#ff5a4f' },
  { t0: 14.2, t1: 16.3, text: '1943 TEST', color: '#7CFC8A' },
  { t0: 17.0, t1: 19.5, text: 'THEIR OWN HANGAR!', color: '#ff5a4f' },
  { t0: 19.7, t1: 21.3, text: 'BATS WIN', color: '#ffd23f' }
];
const gl5 = mkScene('lab', 0, { bg: 0xcfd5c2, key: 1.1 });
floorP(gl5, TEX.tiles('#d6dccb', '#b9c3a9', [8, 8]), 30, 30); wallP(gl5, TEX.wall('#a8bfa0', [6, 2]), 24, 7, 0, 3.4, -3, 0); wallP(gl5, TEX.wall('#9fb597', [3, 2]), 14, 7, -6, 3.4, 3, Math.PI / 2);
box(gl5, 5.2, .15, 1.4, TEX.wood('#6b4a2a', '#5a3d20', [3, 1]), 0, 1.0, -2.0); for (const x of [-2.4, 2.4]) box(gl5, .3, 1, 1.1, 0x4a2a12, x, .5, -2.0);
for (const [x, c] of [[-1.8, 0xdc2626], [-1.2, 0x2563eb], [-.6, 0x16a34a]]) { cyl(gl5, .16, .2, .5, 0xe0f2fe, x, 1.35, -2.0); cyl(gl5, .12, .12, .3, c, x, 1.3, -2.0); }
for (let i = 0; i < 3; i++) { box(gl5, 1.0, .9, .7, 0x374151, 1.0 + i * 1.0, 1.55, -2.2); box(gl5, .9, .8, .05, 0x111827, 1.0 + i * 1.0, 1.55, -1.83); for (let k = 0; k < 4; k++) box(gl5, .03, .8, .04, 0x9ca3af, .7 + i * 1.0 + k * .2, 1.55, -1.8); }
box(gl5, .9, 1.2, .1, T.poster(['PROJECT', 'X-RAY'], '#14532d', '#bbf7d0', 'SECRET'), -4.2, 3.0, -2.9); box(gl5, 1.0, 1.5, .1, T.poster(['BAT', 'PLAN'], '#fef9c3', '#7f1d1d', ''), -3.0, 3.0, -2.9);
shelf(gl5, 3.6, 3.2, -2.8, 8, 2.4); windowSky(gl5, 0.2, 3.6, -2.93, 2.6, 1.5, '#93c5fd', '#fef3c7'); clock(gl5, -1.8, 4.9, -2.9); plant(gl5, 5.4, -2.2, 1.3); airplane(gl5, 3.6, 4.4, -2.5, .35, .3); for (const x of [-2, 0, 2]) { cyl(gl5, .03, .03, .5, 0x9ca3af, x, 4.9, -2.4); batMesh(gl5, x, 4.4, -2.4, .9).rotation.z = Math.PI; } shaft(gl5, 0.2, 3, -1, .5);
const gb5 = mkScene('base', 200, { bg: 0x0b1230, key: .7, keyColor: 0x8fb0ff, amb: .45, fogNear: 24, fogFar: 70 });
floorP(gb5, T.ground('#2f3a2c', '#141a12', [8, 8]), 50, 50); wallP(gb5, TEX.sky('#050816', '#1b2a5c'), 90, 24, 0, 10, -24, 0);
const stars5 = stars(gb5, 160, 60, 5); sph(gb5, 1.6, M(0xfff7d6, null, 0xfff7d6, 1), -9, 11, -22);
box(gb5, 8, 4.4, 4.2, TEX.metal('#6b7280'), -1.4, 2.2, -6); box(gb5, 8.4, .5, 4.6, 0x374151, -1.4, 4.6, -6); box(gb5, 3.4, 3.4, .1, 0x111827, -1.4, 1.8, -3.85); sign(gb5, 'HANGAR 4', '#b45309', '#fef3c7', -1.4, 4.1, -3.8, 3, .7);
airplane(gb5, 6.5, .9, -4.5, .8, 1.2); box(gb5, 1.8, .9, 1.0, 0x365314, 4.2, .6, -1.5); cyl(gb5, .3, .3, .2, 0x111827, 3.6, .3, -.95, { rx: Math.PI / 2 }); cyl(gb5, .3, .3, .2, 0x111827, 4.8, .3, -.95, { rx: Math.PI / 2 });
crates(gb5, -6.2, -1.8, 'BATS', 3); crates(gb5, 8.6, -1.0, 'FUEL', 2); cyl(gb5, .05, .05, 4, 0x57534e, 8.4, 2, -2.8); for (let i = 0; i < 6; i++) box(gb5, .14, 1.2, .05, 0x9ca3af, -8 + i * 1.6, .6, -2.4);
sign(gb5, 'CARLSBAD ARMY AIR FIELD', '#14532d', '#d1fae5', 3.4, 3.4, -3.2, 3.8, .65); cyl(gb5, 1.2, 1.2, 4.5, 0x78716c, -9, 2.2, -4); shaft(gb5, -6, 4, -1, .6, 1.2);
const flames = []; for (const [x, y, s] of [[-3.2, 4.8, 1.3], [-1.4, 5.0, 1.8], [-.4, 4.8, 1.2], [.6, 4.9, 1.5]]) { const f = new THREE.Mesh(new THREE.ConeGeometry(.5 * s, 1.7 * s, 10), new THREE.MeshBasicMaterial({ color: 0xff4a00, fog: false })); f.position.set(x, y, -4.0); f.userData.s = s; gb5.add(f); const f2 = new THREE.Mesh(new THREE.ConeGeometry(.28 * s, 1.1 * s, 8), new THREE.MeshBasicMaterial({ color: 0xffc400, fog: false })); f2.position.set(x, y - .2, -3.9); f2.userData.s = s; gb5.add(f2); flames.push(f, f2); }
const fireLight = new THREE.PointLight(0xff7a1a, 0, 18); fireLight.position.set(200 - 1.4, 3, -2); scene.add(fireLight);
const flyers = []; for (let i = 0; i < 9; i++) { const b = batMesh(gb5, 0, 3, -1, 1.0); b.visible = false; flyers.push(b); }
const gc5 = mkScene('cave', 400, { bg: 0x1a1030, key: .8, keyColor: 0xc7b8ff, amb: .85 });
floorP(gc5, T.ground('#4b3f63', '#1e1530', [8, 8]), 40, 40); wallP(gc5, T.ground('#3a2f52', '#150e26', [6, 3]), 40, 14, 0, 6, -6, 0);
for (let i = 0; i < 10; i++) cone5(gc5, -7 + i * 1.6, 8.5 - (i % 3) * .6, -5.4, .4 + (i % 3) * .15, 1.6 + (i % 4) * .5);
function cone5(g, x, y, z, r, h) { return place(g, new THREE.ConeGeometry(r, h, 8), M(0x5b4a7a), x, y, z, { rz: Math.PI }); }
const hang = []; for (let i = 0; i < 12; i++) { const b = batMesh(gc5, -6 + i * 1.1, 6.6 - (i % 3) * .5, -5.2, 1.0); b.rotation.z = Math.PI; hang.push(b); }
sph(gc5, 1.3, M(0xfff7d6, null, 0xfff7d6, 1), 6, 9, -5.5); box(gc5, 1.6, 1.3, 1.6, 0x57534e, -5, .65, -2); box(gc5, 1.2, .9, 1.2, 0x6b7280, 5.5, .45, -2.5); shaft(gc5, 2, 4, -2, -.5, 1.2);
function mkc(o, sc, h, ang) { const c = createCharacter(o); c.ox = SCENES[sc].ox; c.home = h; c.baseAngle = ang || 0; return c; }
const DOC = { shirtColor: '#f8fafc', accent: '#2563eb', tag: 'DENTIST', glasses: true, hairColor: 0x6b5b45 };
const GEN = { shirtColor: '#3f6212', accent: '#fde68a', tag: 'GENERAL', hatType: 'cap', hatColor: 0x3f6212 };
const doc1 = mkc(DOC, 'lab', [-.6, 1.5], .35), gen2 = mkc(GEN, 'base', [-.8, 1.7], .3), sol2 = mkc({ shirtColor: '#57534e', accent: '#fde68a', tag: 'SOLDIER', hatType: 'helmet', hatColor: 0x4d5a2b }, 'base', [1.9, 1.3], -.5), sol3 = mkc({ shirtColor: '#57534e', accent: '#fde68a', tag: 'SOLDIER', hatType: 'helmet', hatColor: 0x4d5a2b }, 'cave', [.6, 1.5], .2);
const CAST = { doc1, gen2, sol2, sol3 };
const batHand = new THREE.Group(); batHand.position.set(0, .05, .1); doc1.rightHand.add(batHand); const hb = batMesh(batHand, 0, 0, 0, .55); sph(batHand, .06, M(0xdc2626, null, 0xdc2626, .8), 0, -.12, 0);
act(doc1, 0, 'hold_front', 'happy'); act(doc1, 4.6, 'point_up', 'happy'); act(doc1, 6.0, 'talk', 'smirk'); act(doc1, 8.0, 'point', 'smirk'); act(doc1, 9.3, 'cheer', 'happy'); act(doc1, 11.0, 'idle', 'smirk');
act(gen2, 0, 'idle', 'neutral'); act(gen2, 11.5, 'think', 'worried'); act(gen2, 13.9, 'shrug', 'shocked'); act(gen2, 16.3, 'panic', 'shocked'); act(gen2, 18.4, 'facepalm', 'angry');
act(sol2, 0, 'idle', 'neutral'); act(sol2, 11.5, 'wave', 'worried'); act(sol2, 14.0, 'point', 'shocked'); act(sol2, 16.3, 'panic', 'panic'); act(sol2, 18.6, 'shrug', 'worried');
act(sol3, 0, 'idle', 'worried'); act(sol3, 19.7, 'shrug', 'sad'); act(sol3, 20.7, 'facepalm', 'sad');
const SHOTS = [
  shot(0, 2.6, 'lab', 'close', -.6, { fov: 52 }),
  shot(2.6, 4.6, 'lab', 'med', -.2, { fov: 62 }),
  shot(4.6, 9.2, 'lab', 'wide', 0),
  shot(9.2, 11.5, 'lab', 'low', -.4),
  shot(11.5, 14.0, 'base', 'wide', .5, { roll0: .04 }),
  shot(14.0, 16.4, 'base', 'high', .5),
  shot(16.4, 19.6, 'base', 'wide', .3, { shake: [.2, 2.8, .035] }),
  shot(19.6, 21.3, 'cave', 'med', .6, { fov: 64 })
];
function updateWorld(t, sh) {
  const fr = t > 16.4 ? 1 : 0; flames.forEach((f, i) => { f.visible = !!fr; f.scale.y = 1 + .25 * Math.sin(t * 14 + i * 2); f.scale.x = 1 + .1 * Math.sin(t * 11 + i); }); fireLight.intensity = fr * (1.6 + .5 * Math.sin(t * 17));
  flyers.forEach((b, i) => { const on = t > 13.9 && t < 21.4 && sh.sc === 'base'; b.visible = on; const a = t * 1.8 + i * .9, r = 2.5 + (i % 4) * .9; b.position.set(-1.4 + Math.cos(a) * r, 2.2 + (i % 3) * 1.3 + Math.sin(t * 2 + i) * .4, -.5 + Math.sin(a) * 2.0); b.rotation.y = -a; b.userData.wl.rotation.z = Math.sin(t * 22 + i) * .8; b.userData.wr.rotation.z = -Math.sin(t * 22 + i) * .8; });
  hang.forEach((b, i) => { b.userData.wl.rotation.z = Math.sin(t * 3 + i) * .08; });
  hb.userData.wl.rotation.z = Math.sin(t * 9) * .5; hb.userData.wr.rotation.z = -Math.sin(t * 9) * .5;
}
