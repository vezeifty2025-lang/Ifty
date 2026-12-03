const BADGES = [
  { t0: .1, t1: 3.0, text: '7 STRIKES', sub: 'struck by lightning', color: '#ffd23f' },
  { t0: 3.1, t1: 5.7, text: 'AND LIVED', color: '#7CFC8A' },
  { t0: 6.4, t1: 11.0, text: '1942 - 1977', sub: 'park ranger in Virginia', color: '#5ab8ff' },
  { t0: 13.3, t1: 14.8, text: 'NO EYEBROWS', color: '#ff5a4f' },
  { t0: 15.6, t1: 18.1, text: 'HAIR ON FIRE x2', color: '#ff5a4f' },
  { t0: 18.3, t1: 21.1, text: 'GUINNESS RECORD', color: '#ffd23f' },
  { t0: 21.3, t1: 24.6, text: 'THE SPARK RANGER', color: '#ffd23f' }
];
const BOLTS = [], FLAMES = [];
function bolt(g, x) { const b = new THREE.Group(); b.position.set(x, 0, -1.5); g.add(b); let px = 0; for (let i = 0; i < 6; i++) { const nx = (i % 2 ? .5 : -.5); glow(b, .14, 1.6, .14, 0xfef08a, px, 7.6 - i * 1.3, 0, 0xfef9c3, 1.2).rotation.z = nx * .5; px += nx * .4; } b.visible = false; BOLTS.push(b); return b; }
const gf = mkScene('forest', 0, { bg: 0x9ed8f0, key: 1.15, fogNear: 14, fogFar: 40 });
floorP(gf, T.ground('#4f9a45', '#2c6a2a', [8, 8]), 30, 30); wallP(gf, TEX.sky('#4aa8ee', '#e0f4ff'), 60, 16, 0, 7, -14, 0);
for (let i = 0; i < 10; i++) tree(gf, -8 + i * 1.8, -5 - (i % 3) * 1.1, 2.4 + (i % 2) * .6); for (let i = 0; i < 4; i++) tree(gf, -5 + i * 3.4, -2.9, 1.7);
box(gf, .3, 5, .3, 0x7c4a1e, 4.6, 2.5, -1.4); box(gf, 1.6, 1.0, 1.6, 0x92400e, 4.6, 5.1, -1.4); box(gf, 1.9, .15, 1.9, 0x7f1d1d, 4.6, 5.7, -1.4); sign(gf, 'PARK RANGER', '#14532d', '#d9f99d', -2.4, 3.3, -3.6, 2.8, .7);
poster(gf, ['TRAIL', 'MAP'], '#fef3c7', '#14532d', -4.2, 1.8, -2.2, 1.0, 1.3, 0); plant(gf, -3.6, .2, 1.4); plant(gf, 3.6, .8, 1.2); sph(gf, 1.0, 0x6b7280, 2.6, .5, -2.2); sunMoon(gf, 8, 9, -13, 1.5, 0xfef08a); shaft(gf, 1, 3.4, -1, .3, 2);
const gs = mkScene('storm', 200, { bg: 0x1b2438, key: .6, keyColor: 0xaabfe8, amb: .7, fogNear: 10, fogFar: 34 });
floorP(gs, T.ground('#27432a', '#14261a', [8, 8]), 30, 30); wallP(gs, TEX.sky('#0b1020', '#475569'), 60, 16, 0, 7, -14, 0);
for (let i = 0; i < 10; i++) tree(gs, -8 + i * 1.8, -5 - (i % 3) * 1.1, 2.4 + (i % 2) * .6); for (let i = 0; i < 6; i++) { sph(gs, 1.4 + (i % 2) * .4, M(0x1f2937), -6 + i * 2.4, 6.6, -9, {}); }
box(gs, .3, 5, .3, 0x7c4a1e, 4.6, 2.5, -1.4); box(gs, 1.6, 1.0, 1.6, 0x92400e, 4.6, 5.1, -1.4); box(gs, 1.9, .15, 1.9, 0x7f1d1d, 4.6, 5.7, -1.4); bolt(gs, -1.4); bolt(gs, 2.2); plant(gs, -3.6, .2, 1.4); shaft(gs, 1, 3.4, -1, .3, 2);
const gg = mkScene('station', 400, { bg: 0xe9dfc8, key: 1.15 });
floorP(gg, TEX.wood('#a9703a', '#8b5a2b', [5, 5]), 28, 28); wallP(gg, TEX.wood('#b98a55', '#9a6b3a', [8, 2]), 20, 6.5, 0, 3.2, -3, 0); wallP(gg, TEX.wood('#a97a48', '#8b5a2b', [3, 2]), 12, 6.5, -5, 3.2, 2, Math.PI / 2);
box(gg, 3.0, .12, 1.2, TEX.wood('#5a3416', '#4a2a12', [2, 1]), 2.8, 1.0, -1.9); for (const x of [1.5, 4.1]) box(gg, .22, 1, 1.0, 0x3b200e, x, .5, -1.9); box(gg, .7, .5, .06, TEX.screen('7 / 7', '#fde68a'), 2.4, 1.4, -2.2);
poster(gg, ['GUINNESS', 'RECORD', '7'], '#fef3c7', '#7f1d1d', -3.0, 2.9, -2.9, 1.8, 2.2, 0); poster(gg, ['SPARK', 'RANGER'], '#1e3a8a', '#fde68a', 0.4, 3.0, -2.9, 1.5, 1.9, 0); shelf(gg, 3.2, 2.8, -2.8, 8, 2.2); plant(gg, -4.4, -2.2, 1.3); windowSky(gg, 5.2, 3.0, -2.93, 1.4, 1.2, '#60a5fa', '#e0f2fe'); clock(gg, -1.2, 4.6, -2.9); shaft(gg, 0, 3, -1, .4);
const roy = mkc({ shirtColor: '#15803d', accent: '#fef3c7', tag: 'ROY', hatType: 'cap', hatColor: 0x14532d }, 'forest', [-.6, 1.3], .3);
const roy2 = mkc({ shirtColor: '#15803d', accent: '#fef3c7', tag: 'ROY', hatType: 'cap', hatColor: 0x14532d }, 'storm', [-.4, 1.3], .25);
const roy3 = mkc({ shirtColor: '#15803d', accent: '#fef3c7', tag: 'ROY', hairColor: 0x7c4a1e }, 'station', [-.4, 1.4], .25);
const pal = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'FRIEND', hatType: 'beanie', hatColor: 0x2563eb }, 'station', [2.2, .5], -.4);
const CAST = { roy, roy2, roy3, pal };
const flame = new THREE.Group(); place(flame, new THREE.ConeGeometry(.28, .7, 10), M(0xf97316, null, 0xf97316, 1), 0, .3, 0, { edges: false }); place(flame, new THREE.ConeGeometry(.16, .5, 10), M(0xfde047, null, 0xfde047, 1), 0, .22, .04, { edges: false }); flame.position.y = .1; flame.visible = false; roy2.hatAnchor.add(flame); FLAMES.push(flame);
act(roy, 0, 'wave', 'happy'); act(roy, 3.03, 'idle', 'happy'); act(roy, 4.44, 'shrug', 'worried'); act(roy, 6.2, 'point', 'neutral'); act(roy, 8.5, 'talk', 'neutral'); act(roy, 10.8, 'point_up', 'worried');
act(roy2, 0, 'idle', 'worried'); act(roy2, 11.2, 'panic', 'panic'); act(roy2, 13.2, 'shrug', 'shocked'); act(roy2, 14.9, 'panic', 'panic'); act(roy2, 16.8, 'facepalm', 'shocked');
act(roy3, 0, 'idle', 'neutral'); act(roy3, 18.2, 'hold_front', 'happy'); act(roy3, 20.0, 'cheer', 'happy'); act(roy3, 22.0, 'wave', 'happy'); act(pal, 0, 'idle', 'neutral'); act(pal, 18.3, 'point', 'happy'); act(pal, 21.2, 'cheer', 'happy');
const SHOTS = [
  shot(0, 3.03, 'forest', 'med', -.5, { fov: 60 }),
  shot(3.03, 6.39, 'forest', 'close', -.6),
  shot(6.39, 11.14, 'forest', 'wide', .6, { roll0: .03 }),
  shot(11.14, 14.0, 'storm', 'med', -.4, { fov: 60, roll0: -.05, shake: [.2, .5, .05] }),
  shot(14.0, 17.0, 'storm', 'close', -.4, { shake: [1.0, .5, .05] }),
  shot(17.0, 18.25, 'storm', 'low', -.4, { fov: 60 }),
  shot(18.25, 21.19, 'station', 'wide', .5),
  shot(21.19, 24.6, 'station', 'med', -.2, { fov: 58 })
];
function updateWorld(t, sh) {
  const on = (t > 11.2 && t < 12.9 && (t * 6 % 2) < .8) || (t > 13.1 && t < 13.4) || (t > 14.9 && t < 15.3) || (t > 3.0 && t < 3.0);
  BOLTS.forEach((b, i) => { b.visible = sh.sc === 'storm' && ((t * 4 + i * .5) % 2.2 < .25); });
  FLAMES.forEach(f => { f.visible = t > 15.5 && t < 18.2; f.scale.y = 1 + Math.sin(t * 30) * .25; });
}
