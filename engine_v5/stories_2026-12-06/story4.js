const BADGES = [
  { t0: .1, t1: 4.3, text: 'ROBBED FOR $1', color: '#ffd23f' },
  { t0: 4.4, t1: 5.3, text: 'SO WHY?', color: '#ff5a4f' },
  { t0: 5.4, t1: 9.8, text: '2011', sub: 'no job, no health insurance', color: '#5ab8ff' },
  { t0: 9.9, t1: 12.4, text: 'JAIL = A DOCTOR?', color: '#ff7a8a' },
  { t0: 12.5, t1: 15.2, text: '1 YEAR LATER', sub: 'he walked out', color: '#7CFC8A' },
  { t0: 15.3, t1: 19.3, text: "DON'T COPY THIS", sub: 'doctors are for everyone', color: '#ff5a4f' }
];
function bars(g, x, z, w, h) { for (let i = 0; i <= w / .28; i++) box(g, .06, h, .06, 0x1f2937, x - w / 2 + i * .28, h / 2, z); box(g, w, .08, .08, 0x1f2937, x, h, z); box(g, w, .08, .08, 0x1f2937, x, .5, z); }
function note(ch, txt) { place(ch.rightHand, new THREE.BoxGeometry(.34, .42, .02), M(0xffffff, TEX.label(txt, '#fef9c3', '#111827')), 0, -.05, .12); }
const gb = mkScene('bank', 0, { bg: 0xd9d2bd, key: 1.1, amb: .85 });
floorP(gb, TEX.tiles('#e7e5e4', '#d6d3d1', [8, 8]), 28, 28); wallP(gb, T.panel('#e8dcc2', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
box(gb, 5.4, 1.1, .9, TEX.wood('#7c4a21', '#6b3f1b', [4, 1]), 3.2, .55, -2.3); box(gb, 5.4, 1.5, .08, 0xbae6fd, 3.2, 1.9, -2.3); cyl(gb, 1.4, 1.4, .5, 0x9ca3af, -4.6, 2.2, -3.2, { rx: Math.PI / 2 }); cyl(gb, .5, .5, .55, 0x6b7280, -4.6, 2.2, -3.0, { rx: Math.PI / 2 });
for (let i = 0; i < 4; i++) box(gb, .6, .2, .35, 0x16a34a, 1.4 + i * .5, 1.25, -2.3); sign(gb, 'CITY BANK', '#14532d', '#dcfce7', 0, 4.6, -3.5, 3.8, .9); bigScreen(gb, -1.6, 3.0, -3.5, 2.0, 1.0, '$1', '#4ade80'); clock(gb, 6.4, 3.6, -3.5); plant(gb, -6.2, -1.2, 1.2); poster(gb, ['SAVE', 'MONEY'], '#f0fdf4', '#166534', 2.4, 3.3, -3.5, 1.3, 1.7, 0); shaft(gb, 0, 3.6, -1, .3);
const gh = mkScene('home', 200, { bg: 0xcdbfa8, key: 1.05, amb: .8 });
floorP(gh, TEX.wood('#9a6b3f', '#835733', [5, 5]), 28, 28); wallP(gh, T.panel('#d6c7aa', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
box(gh, 1.8, .6, 1.0, 0x7c3aed, -3.6, .3, -2.6); box(gh, 1.8, .8, .2, 0x7c3aed, -3.6, .8, -3.1); bigScreen(gh, 1.6, 3.0, -3.5, 2.6, 1.3, 'JOB: 0', '#f87171'); poster(gh, ['NO', 'INSURANCE'], '#fee2e2', '#b91c1c', -1.2, 3.2, -3.5, 1.5, 1.9, 0); for (let i = 0; i < 6; i++) box(gh, .5, .06, .4, TEX.label('BILL', '#fef9c3', '#b91c1c'), 4.0 + (i % 3) * .1, .5 + i * .07, -2.6, { ry: i * .3 }); box(gh, 1.4, .5, 1.0, 0x6b4423, 4.0, .25, -2.6);
sign(gh, 'HOME', '#78350f', '#fef3c7', 4.4, 4.6, -3.5, 2.6, .8); windowSky(gh, -5.2, 3.2, -3.55, 1.8, 1.3, '#94a3b8', '#e2e8f0'); clock(gh, 6.4, 3.6, -3.5); plant(gh, -6.4, -.8, 1.2); shaft(gh, 0, 3.6, -1, .3);
const gj = mkScene('jail', 400, { bg: 0x4b5563, key: 1.0, keyColor: 0xdbeafe, amb: .75 });
floorP(gj, TEX.tiles('#6b7280', '#4b5563', [8, 8]), 28, 28); wallP(gj, T.bricks('#6b7280', [6, 3]), 24, 7, 0, 3.5, -3.6, 0);
bars(gj, 0, -1.9, 12, 3.2); box(gj, 2.0, .3, .9, 0x6b7280, -3.6, .45, -2.8); bigScreen(gj, 3.6, 2.9, -3.5, 2.2, 1.1, 'CLINIC +', '#4ade80'); box(gj, 1.2, 1.2, .12, TEX.label('+', '#f8fafc', '#dc2626'), 0, 3.4, -3.5); sign(gj, 'JAIL CLINIC', '#1e3a8a', '#e0f2fe', -2.4, 4.6, -3.5, 3.4, .8); shelf(gj, 5.6, 2.2, -3.4, 5, 1.8); clock(gj, 6.4, 3.6, -3.5); plant(gj, -6.4, -1.0, 1.0); shaft(gj, 0, 3.6, -1, .3);
const rob = mkc({ shirtColor: '#374151', accent: '#d1d5db', tag: 'JAMES', hairColor: 0x9ca3af }, 'bank', [-.4, 1.5], .3);
const teller = mkc({ shirtColor: '#16a34a', accent: '#f0fdf4', tag: 'TELLER', hairColor: 0x7c2d12 }, 'bank', [3.2, -1.1], 0);
const cop = mkc({ shirtColor: '#1e3a8a', accent: '#f8fafc', tag: 'POLICE', hatType: 'cap', hatColor: 0x1e3a8a }, 'bank', [-3.0, 1.6], .5);
const jim = mkc({ shirtColor: '#374151', accent: '#d1d5db', tag: 'JAMES', hairColor: 0x9ca3af }, 'home', [.0, 1.5], .2);
const jim2 = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'JAMES', hairColor: 0x9ca3af }, 'jail', [-1.0, 1.5], .3);
const doc = mkc({ shirtColor: '#f8fafc', accent: '#0ea5e9', tag: 'DOCTOR', hairColor: 0x1f2937, glasses: true }, 'jail', [1.8, 1.3], -.3);
const CAST = { rob, teller, cop, jim, jim2, doc };
note(rob, '$1');
act(rob, 0, 'hold_front', 'smirk'); act(teller, 0, 'panic', 'shocked'); act(teller, 2.7, 'point_up', 'shocked'); act(rob, 2.5, 'idle', 'neutral'); act(cop, 3.4, 'point', 'neutral'); act(rob, 4.3, 'shrug', 'worried'); act(teller, 4.4, 'shrug', 'worried');
act(jim, 5.4, 'shrug', 'sad'); act(jim, 7.0, 'facepalm', 'sad'); act(jim, 8.6, 'point', 'worried');
act(jim2, 9.9, 'think', 'worried'); act(doc, 10.2, 'point_up', 'happy'); act(jim2, 11.8, 'cheer', 'happy'); act(doc, 12.6, 'talk', 'neutral'); act(jim2, 12.6, 'wave', 'happy');
act(jim2, 15.3, 'point', 'worried'); act(doc, 16.3, 'cheer', 'happy'); act(jim2, 17.2, 'wave', 'happy'); act(doc, 18.0, 'wave', 'happy');
const SHOTS = [
  shot(0, 2.7, 'bank', 'wide', -.8, { fov: 60 }),
  shot(2.7, 4.4, 'bank', 'wide', -.8),
  shot(4.4, 5.4, 'bank', 'close', -.4),
  shot(5.4, 9.9, 'home', 'med', .0, { fov: 58, roll0: .03 }),
  shot(9.9, 12.5, 'jail', 'wide', .4, { fov: 60 }),
  shot(12.5, 15.3, 'jail', 'wide', .4, { fov: 60 }),
  shot(15.3, 19.4, 'jail', 'wide', .4, { fov: 58 })
];
function updateWorld(t, sh) { }
