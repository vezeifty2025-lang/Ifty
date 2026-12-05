const BADGES = [
  { t0: .1, t1: 3.0, text: 'LONDON, 1814', sub: 'a wave of beer', color: '#ffd23f' },
  { t0: 3.1, t1: 4.0, text: 'BUT HOW?', color: '#ff5a4f' },
  { t0: 4.1, t1: 9.8, text: 'ONE IRON HOOP SLIPPED', sub: 'vat: 3,000+ barrels', color: '#ff9f43' },
  { t0: 9.9, t1: 13.5, text: 'HUNDREDS OF THOUSANDS', sub: 'of gallons', color: '#5ab8ff' },
  { t0: 13.6, t1: 18.5, text: 'COURT: AN ACCIDENT', sub: 'sad day for St Giles', color: '#ff7a8a' },
  { t0: 18.6, t1: 21.0, text: 'GIANT VATS FADED AWAY', color: '#7CFC8A' }
];
function vat(g, x, z, s) { const v = new THREE.Group(); v.position.set(x, 0, z); v.scale.setScalar(s || 1); g.add(v); place(v, new THREE.CylinderGeometry(1.5, 1.5, 4.2, 24), M(0xffffff, TEX.wood('#8b5a2b', '#6b4423', [4, 2])), 0, 2.1, 0); for (const y of [.5, 1.6, 2.7, 3.7]) place(v, new THREE.CylinderGeometry(1.56, 1.56, .14, 24), M(0x1f2937), 0, y, 0, { edges: false }); box(v, 1.5, .6, .06, TEX.label('PORTER', '#fef3c7', '#78350f'), 0, 2.4, 1.52); return v; }
const gbw = mkScene('brewery', 0, { bg: 0xcfb58a, key: 1.1, amb: .85 });
floorP(gbw, TEX.tiles('#a8a29e', '#78716c', [8, 8]), 28, 28); wallP(gbw, T.bricks('#9a3412', [6, 3]), 24, 7, 0, 3.5, -3.8, 0);
vat(gbw, 3.6, -2.0, .9); for (let i = 0; i < 5; i++) cyl(gbw, .42, .42, .8, TEX.wood('#8b5a2b', '#6b4423', [2, 1]), -5.6 + (i % 3) * .95, .4 + Math.floor(i / 3) * .8, -2.8); sign(gbw, 'MEUX BREWERY', '#78350f', '#fef3c7', -2.0, 4.6, -3.7, 4.0, .9); bigScreen(gbw, -2.0, 3.0, -3.7, 2.0, 1.0, '1814', '#fbbf24'); clock(gbw, 6.4, 3.6, -3.7, 0); plant(gbw, -6.4, -1.0, 1.0); crates(gbw, -3.6, -2.7, 'MALT', 3); shaft(gbw, 0, 3.6, -1, .3);
const gst = mkScene('street', 200, { bg: 0x8eb1cf, key: 1.1, amb: .85 });
floorP(gst, T.ground('#7c6f64', '#5a4f46', [8, 8]), 40, 30); wallP(gst, TEX.sky('#60a5fa', '#e0f2fe'), 60, 20, 0, 8, -14, 0);
for (let i = 0; i < 4; i++) house(gst, -7 + i * 4.6, -4.5, 3.6, 4.4 + (i % 2), [0xb45309, 0x9a3412, 0x78716c, 0xa16207][i], 0, 3);
for (const x of [-3, 3.8]) { cyl(gst, .08, .08, 3.4, 0x1f2937, x, 1.7, -2.4); sph(gst, .22, M(0xfef08a, null, 0xfde68a, .9), x, 3.5, -2.4); } sign(gst, 'ST GILES', '#14532d', '#dcfce7', 0, 5.4, -3.6, 3.0, .8); shaft(gst, 0, 3.8, -1, .3);
const wave = new THREE.Group(); wave.position.set(-12, 0, -1.4); gst.add(wave); place(wave, new THREE.BoxGeometry(5, 1.5, 2), M(0xd97706, T.water('#b45309', '#fbbf24', [3, 3])), 0, .75, 0); place(wave, new THREE.BoxGeometry(5.2, .3, 2.2), M(0xfef3c7), 0, 1.6, 0);
const gc = mkScene('court', 400, { bg: 0xd2c6af, key: 1.05, amb: .85 });
floorP(gc, TEX.wood('#8b5a2b', '#6b4423', [5, 5]), 28, 28); wallP(gc, T.panel('#d6c7aa', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
box(gc, 4.0, 1.2, 1.2, TEX.wood('#6b4423', '#5a3a1c', [3, 1]), 3.2, .6, -2.6); box(gc, 1.2, 1.6, 1.2, TEX.wood('#6b4423', '#5a3a1c', [1, 1]), -3.6, .8, -2.6); bigScreen(gc, 0, 3.3, -3.5, 3.0, 1.4, 'ACCIDENT', '#fbbf24'); sign(gc, 'INQUEST', '#1f2937', '#e5e7eb', 3.2, 4.6, -3.5, 3.0, .8); poster(gc, ['1814', 'LAW'], '#fef3c7', '#78350f', -2.4, 3.4, -3.5, 1.3, 1.7, 0); clock(gc, 6.4, 3.6, -3.5); shelf(gc, -5.6, 2.2, -3.4, 5, 1.8); plant(gc, -6.4, -.6, 1.2); plant(gc, 6.6, -.4, 1.2); shaft(gc, 0, 3.6, -1, .3);
const brewer = mkc({ shirtColor: '#78350f', accent: '#fef3c7', tag: 'BREWER', hatType: 'cap', hatColor: 0x44403c }, 'brewery', [-.6, 1.6], .3);
const clerk = mkc({ shirtColor: '#1e3a8a', accent: '#e0f2fe', tag: 'CLERK', hairColor: 0x3b2314 }, 'brewery', [1.4, 1.4], -.3);
const local = mkc({ shirtColor: '#16a34a', accent: '#f0fdf4', tag: 'LOCAL', hairColor: 0x7c2d12 }, 'street', [-1.2, 1.8], .3);
const local2 = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'LOCAL', hatType: 'cap', hatColor: 0x44403c }, 'street', [2.0, 1.6], -.3);
const judge = mkc({ shirtColor: '#111827', accent: '#e5e7eb', tag: 'JUDGE', hairColor: 0xd1d5db, glasses: true }, 'court', [.4, 1.5], .2);
const brew3 = mkc({ shirtColor: '#78350f', accent: '#fef3c7', tag: 'BREWER', hatType: 'cap', hatColor: 0x44403c }, 'court', [-2.0, 1.6], .4);
const CAST = { brewer, clerk, local, local2, judge, brew3 };
act(brewer, 0, 'panic', 'shocked'); act(clerk, 0, 'point_up', 'shocked'); act(brewer, 2.6, 'shrug', 'worried'); act(clerk, 3.2, 'think', 'worried'); act(brewer, 4.2, 'point', 'worried'); act(clerk, 6.2, 'panic', 'shocked'); act(brewer, 7.4, 'panic', 'panic'); act(clerk, 8.6, 'facepalm', 'shocked');
act(local, 9.9, 'panic', 'shocked'); act(local2, 9.9, 'point_up', 'shocked'); act(local, 12.0, 'cheer', 'shocked'); act(local2, 12.2, 'panic', 'panic');
act(judge, 13.6, 'talk', 'sad'); act(brew3, 13.6, 'shrug', 'sad'); act(judge, 16.0, 'point_up', 'neutral'); act(brew3, 17.0, 'facepalm', 'sad');
act(brewer, 18.6, 'think', 'neutral'); act(clerk, 19.2, 'wave', 'neutral'); act(brew3, 19.0, 'wave', 'neutral');
const SHOTS = [
  shot(0, 3.0, 'brewery', 'wide', .4, { fov: 60 }),
  shot(3.0, 4.1, 'brewery', 'med', .4),
  shot(4.1, 9.9, 'brewery', 'wide', .6, { roll0: .03, shake: [8.4, .8, .05] }),
  shot(9.9, 13.6, 'street', 'wide', .4, { fov: 60, shake: [10.0, 1.0, .05] }),
  shot(13.6, 18.6, 'court', 'wide', -.8, { fov: 58 }),
  shot(18.6, 21.3, 'brewery', 'wide', .4, { fov: 58, roll0: -.03 })
];
function updateWorld(t, sh) { const u = Math.max(0, Math.min(1, (t - 9.9) / 3.6)); wave.position.x = -14 + u * 17; wave.visible = (t > 9.8 && t < 13.7); }
