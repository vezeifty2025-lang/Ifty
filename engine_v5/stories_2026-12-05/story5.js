const BADGES = [
  { t0: .1, t1: 4.3, text: 'THREW AWAY MILLIONS', color: '#ffd23f' },
  { t0: 4.5, t1: 6.3, text: 'BUT HOW?', color: '#ff5a4f' },
  { t0: 6.5, t1: 8.8, text: '2013', sub: 'James Howells, Wales', color: '#5ab8ff' },
  { t0: 9.0, t1: 11.0, text: '8,000 BITCOIN', color: '#ffd23f' },
  { t0: 11.2, t1: 13.8, text: 'LANDFILL', color: '#ff5a4f' },
  { t0: 13.9, t1: 16.6, text: 'COUNCIL SAID NO', color: '#ff5a4f' },
  { t0: 16.8, t1: 19.4, text: '2025 COURT', sub: 'claim dismissed', color: '#ffd23f' },
  { t0: 19.6, t1: 21.9, text: 'STILL BURIED', color: '#7CFC8A' }
];
const gh = mkScene('home', 0, { bg: 0x243049, key: 1.0, keyColor: 0xdbeafe, amb: .78 });
floorP(gh, TEX.wood('#7a5a3a', '#684a2e', [5, 5]), 28, 28); wallP(gh, T.panel('#2b3a58', [6, 2]), 22, 7, 0, 3.5, -3.4, 0);
box(gh, 3.4, .1, 1.3, TEX.wood('#6b3f1c', '#5a3416', [2, 1]), 2.2, 1.0, -1.9); for (const x of [.7, 3.7]) box(gh, .2, 1, 1.0, 0x4a2a12, x, .5, -1.9);
bigScreen(gh, 2.2, 1.8, -2.3, 1.7, 1.0, 'BTC', '#facc15'); box(gh, .15, .4, .15, 0x374151, 2.2, 1.25, -2.3); hddMesh(gh, 1.2, 1.09, -1.7, 1.2); for (let i = 0; i < 3; i++) coinMesh(gh, 3.2 + i * .25, 1.08, -1.6, .12, 0);
cyl(gh, .45, .38, .9, 0x475569, -3.0, .45, -1.8); box(gh, .9, .7, .7, 0x1f2937, -4.4, .35, -2.0); for (let i = 0; i < 3; i++) sph(gh, .45, M(0x111827), -3.6 + i * .5, .35, -2.9);
neon(gh, 'BITCOIN', -2.0, 3.8, -3.3, 2.4, .7, '#facc15'); windowSky(gh, 4.8, 3.2, -3.35, 1.8, 1.4, '#0b1020', '#1e3a8a'); stars(gh, 30, 6, 3); plant(gh, -5.8, -2.2, 1.2); clock(gh, 0, 4.4, -3.3); shelf(gh, -1.4, 2.0, -3.2, 6, 1.8); shaft(gh, 0, 3.4, -1, .3);
const gl = mkScene('dump', 200, { bg: 0xb6a98a, key: 1.1, keyColor: 0xfff0d0, amb: .85 });
floorP(gl, T.ground('#78716c', '#57534e', [8, 8]), 44, 44); wallP(gl, TEX.sky('#94a3b8', '#e2e8f0'), 44, 12, 0, 6, -12, 0);
trashMound(gl, -4.2, -4.0, 4.2); trashMound(gl, 2.6, -5.0, 5.0); trashMound(gl, 7.4, -3.0, 3.0); box(gl, 2.4, 1.4, 1.4, 0x16a34a, 5.4, .7, -1.2); box(gl, 1.0, 1.0, 1.4, 0x15803d, 6.8, 1.3, -1.2); for (const x of [4.6, 6.2]) cyl(gl, .4, .4, .3, 0x111827, x, .4, -.4, { rx: Math.PI / 2 }); sign(gl, 'LANDFILL', '#7f1d1d', '#fecaca', -1.2, 3.6, -3.4, 3.0, .8); hddMesh(gl, 1.2, .45, -3.0, 1.6); shaft(gl, 0, 4, 0, .3);
const gc = mkScene('court', 400, { bg: 0x3a2a1c, key: 1.1, keyColor: 0xffe7c0, amb: .8 });
floorP(gc, TEX.wood('#6b4423', '#573719', [5, 5]), 28, 28); wallP(gc, T.panel('#5b4026', [6, 2]), 22, 7, 0, 3.5, -3.6, 0);
box(gc, 3.0, 1.6, 1.0, TEX.wood('#4a2a12', '#3a1f0c', [2, 1]), 0, .8, -2.6); box(gc, 3.2, .12, 1.2, 0x2b1a0a, 0, 1.66, -2.6); poster(gc, ['LAW'], '#fef3c7', '#78350f', -3.8, 3.2, -3.5, 1.4, 1.8, 0); sign(gc, 'COURT', '#1e293b', '#fde68a', 0, 4.4, -3.5, 3.0, .8); box(gc, 2.0, .6, .8, 0x44403c, -4.2, .3, -1.2); box(gc, 2.0, .6, .8, 0x44403c, 4.2, .3, -1.2); plant(gc, -6.0, -2.4, 1.2); plant(gc, 6.0, -2.4, 1.2); clock(gc, 3.8, 3.4, -3.5); shaft(gc, 0, 4, 0, .3);
const jim = mkc({ shirtColor: '#7c3aed', accent: '#f5f3ff', tag: 'JAMES', hairColor: 0x3b2314, glasses: true }, 'home', [-.4, 1.5], .3);
const jimb = mkc({ shirtColor: '#7c3aed', accent: '#f5f3ff', tag: 'JAMES', hairColor: 0x3b2314, glasses: true }, 'dump', [-.8, 1.5], .3);
const official = mkc({ shirtColor: '#1e3a8a', accent: '#facc15', tag: 'COUNCIL', hatType: 'helmet', hatColor: 0xfacc15 }, 'dump', [2.4, 1.2], -.4);
const jimc = mkc({ shirtColor: '#7c3aed', accent: '#f5f3ff', tag: 'JAMES', hairColor: 0x3b2314, glasses: true }, 'court', [-2.0, 1.4], .4);
const judge = mkc({ shirtColor: '#111827', accent: '#f8fafc', tag: 'JUDGE', hairColor: 0xe5e7eb, glasses: true }, 'court', [.4, -1.0], 0); judge.floorY = .0;
const CAST = { jim, jimb, official, jimc, judge };
act(jim, 0, 'cheer', 'shocked'); act(jim, 2.5, 'facepalm', 'sad'); act(jim, 4.5, 'shrug', 'worried'); act(jim, 6.5, 'point', 'neutral'); act(jim, 9.2, 'think', 'worried'); 
act(jimb, 11.2, 'point', 'shocked'); act(jimb, 13.0, 'think', 'sad'); act(official, 11.2, 'idle', 'neutral'); act(official, 13.9, 'point', 'angry'); act(official, 15.2, 'shrug', 'angry'); act(jimb, 14.5, 'panic', 'worried');
act(jimc, 16.8, 'talk', 'worried'); act(jimc, 18.4, 'facepalm', 'sad'); act(jimc, 19.8, 'shrug', 'sad'); act(jimb, 19.6, 'shrug', 'sad'); act(judge, 16.8, 'talk', 'neutral'); act(judge, 18.2, 'point', 'angry'); act(judge, 19.8, 'idle', 'neutral');
const SHOTS = [
  shot(0, 4.5, 'home', 'med', .2, { fov: 60 }),
  shot(4.5, 6.5, 'home', 'close', -.4),
  shot(6.5, 11.2, 'home', 'wide', .5, { roll0: .03 }),
  shot(11.2, 13.9, 'dump', 'wide', .8, { fov: 60 }),
  shot(13.9, 16.8, 'dump', 'wide', .8, { roll0: -.04 }),
  shot(16.8, 19.5, 'court', 'high', -.4),
  shot(19.5, 21.93, 'dump', 'wide', .4, { fov: 60 })
];
function updateWorld(t, sh) { }
