const BADGES = [
  { t0: .1, t1: 4.6, text: '1 OLIVE = $40,000 / YEAR', sub: 'as the story goes', color: '#ffd23f' },
  { t0: 4.7, t1: 5.9, text: 'BUT HOW?', color: '#ff5a4f' },
  { t0: 6.0, t1: 10.1, text: '1980s', sub: 'American Airlines', color: '#5ab8ff' },
  { t0: 10.2, t1: 13.3, text: 'MOST LEFT IT UNEATEN', sub: 'reportedly', color: '#ff9f43' },
  { t0: 13.4, t1: 17.1, text: 'MILLIONS OF SALADS', sub: '1 olive each', color: '#7CFC8A' },
  { t0: 17.2, t1: 20.1, text: 'NOBODY NOTICED', sub: 'reportedly', color: '#ffd23f' }
];
function salad(g, x, y, z, ol) { cyl(g, .42, .3, .22, 0xf8fafc, x, y, z); cyl(g, .36, .36, .1, 0x65a30d, x, y + .14, z); for (const [dx, dz] of [[-.12, .05], [.1, -.06], [.02, .14]]) sph(g, .07, 0x65a30d, x + dx, y + .22, z + dz); if (ol) sph(g, .09, 0x111827, x, y + .27, z); }
function seatRow(g, x, z, col) { box(g, .9, .15, .8, col, x, .5, z); box(g, .9, .9, .15, col, x, 1.0, z - .35); }
const gcab = mkScene('cabin', 0, { bg: 0xe2e8f0, key: 1.1, amb: .85 });
floorP(gcab, T.stripes('#64748b', '#94a3b8', [20, 1]), 28, 28); wallP(gcab, T.panel('#e2e8f0', [8, 2]), 24, 7, 0, 3.5, -3.6, 0);
for (let i = 0; i < 5; i++) { seatRow(gcab, -5.2 + i * 1.3, -2.6, 0x1d4ed8); windowSky(gcab, -5.2 + i * 1.3, 3.2, -3.55, .9, 1.0); } for (let i = 0; i < 2; i++) salad(gcab, 3.9 + i * 1.0, 1.15, -2.6, 1);
box(gcab, 2.6, 1.0, .9, 0xcbd5e1, 4.4, .5, -2.6); sign(gcab, 'FIRST CLASS', '#1e3a8a', '#e0f2fe', 4.4, 4.5, -3.5, 3.6, .8); bigScreen(gcab, 0, 4.4, -3.4, 2.0, .8, 'SALAD', '#a3e635'); clock(gcab, -6.3, 4.4, -3.4); shaft(gcab, 0, 3.6, -1, .3); plant(gcab, 6.6, -.8, 1.0);
const goff = mkScene('office', 200, { bg: 0xd9c9ae, key: 1.1, amb: .8 });
floorP(goff, TEX.wood('#a77b4f', '#8f6840', [5, 5]), 28, 28); wallP(goff, T.panel('#e5dccb', [6, 2]), 24, 7, 0, 3.5, -3.4, 0);
deskSet(goff, 2.6, -2.0, 'COSTS', '#fbbf24'); bigScreen(goff, -2.0, 3.0, -3.3, 2.8, 1.4, '1 OLIVE?', '#a3e635'); airplane(goff, -4.8, 5.2, -3.0, .35, .4); salad(goff, 2.6, 1.15, -1.4, 1); salad(goff, 3.4, 1.15, -1.4, 0);
poster(goff, ['SAVE', '$$$'], '#fef3c7', '#b45309', 1.0, 3.3, -3.3, 1.3, 1.7, 0); sign(goff, 'AA HEADQUARTERS', '#1e3a8a', '#e0f2fe', 4.6, 4.7, -3.3, 4.2, .8); shelf(goff, -5.2, 2.2, -3.2, 6, 1.9); clock(goff, 6.4, 3.6, -3.3); windowSky(goff, -2.6, 1.0, -3.35, 1.4, 1.0); plant(goff, 6.4, -.8, 1.2); shaft(goff, 0, 3.6, -1, .3);
const gk = mkScene('galley', 400, { bg: 0xd5dbe3, key: 1.1, amb: .85 });
floorP(gk, TEX.tiles('#cbd5e1', '#94a3b8', [8, 8]), 28, 28); wallP(gk, T.panel('#cbd5e1', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
for (let i = 0; i < 12; i++) salad(gk, -4.2 + (i % 6) * .9, 1.15 + Math.floor(i / 6) * .5, -2.7, 0); box(gk, 6, 1.0, 1.0, 0xe5e7eb, -2.0, .5, -2.7); box(gk, 5.8, 1.1, .1, 0xcbd5e1, -2.0, 1.55, -3.2);
bigScreen(gk, 3.8, 3.2, -3.5, 3.0, 1.5, '$40,000', '#facc15'); poster(gk, ['1', 'OLIVE'], '#f7fee7', '#3f6212', 1.2, 3.4, -3.5, 1.3, 1.7, 0); sign(gk, 'GALLEY', '#475569', '#f1f5f9', -2.4, 4.6, -3.5, 2.8, .8); clock(gk, 6.4, 3.6, -3.5); for (let i = 0; i < 5; i++) coinMesh(gk, 4.2 + i * .25, .12 + i * .09, -2.3, .22, 0); plant(gk, 6.4, -.8, 1.2); shaft(gk, 0, 3.6, -1, .3);
const crew = mkc({ shirtColor: '#1e3a8a', accent: '#f8fafc', tag: 'CREW', hatType: 'cap', hatColor: 0x1e3a8a }, 'cabin', [-.6, 1.5], .3);
const pax = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'FLYER', hairColor: 0x3b2314 }, 'cabin', [2.4, 1.3], -.3);
const boss = mkc({ shirtColor: '#111827', accent: '#facc15', tag: 'CRANDALL', hairColor: 0x9ca3af, glasses: true }, 'office', [.2, 1.5], .2);
const aide = mkc({ shirtColor: '#7c3aed', accent: '#f5f3ff', tag: 'AIDE', hairColor: 0x3b2314 }, 'office', [2.8, .4], -.4);
const cr2 = mkc({ shirtColor: '#1e3a8a', accent: '#f8fafc', tag: 'CREW', hatType: 'cap', hatColor: 0x1e3a8a }, 'galley', [-.2, 1.5], .3);
const boss3 = mkc({ shirtColor: '#111827', accent: '#facc15', tag: 'CRANDALL', hairColor: 0x9ca3af, glasses: true }, 'galley', [2.2, 1.5], -.3);
const CAST = { crew, pax, boss, aide, cr2, boss3 };
act(crew, 0, 'hold_front', 'smirk'); act(pax, 0, 'idle', 'neutral'); act(pax, 2.6, 'point_up', 'shocked'); act(crew, 3.6, 'shrug', 'happy'); act(crew, 4.7, 'think', 'worried');
act(boss, 6.0, 'talk', 'neutral'); act(aide, 6.0, 'idle', 'neutral'); act(boss, 8.0, 'point', 'smirk'); act(aide, 9.0, 'think', 'neutral'); act(boss, 10.3, 'think', 'neutral'); act(aide, 11.5, 'shrug', 'neutral'); act(boss, 12.4, 'point_up', 'smirk');
act(cr2, 13.4, 'carry', 'happy'); act(boss3, 13.4, 'point', 'smirk'); act(cr2, 15.0, 'dig', 'neutral'); act(boss3, 16.0, 'point_up', 'happy'); act(boss3, 17.2, 'cheer', 'happy'); act(cr2, 17.4, 'shrug', 'happy'); act(cr2, 19.0, 'wave', 'happy'); act(boss3, 19.2, 'cheer', 'happy');
const SHOTS = [
  shot(0, 4.7, 'cabin', 'wide', .9, { fov: 60 }),
  shot(4.7, 6.0, 'cabin', 'wide', .9),
  shot(6.0, 10.2, 'office', 'wide', 1.4, { roll0: .03 }),
  shot(10.2, 13.4, 'office', 'wide', 1.4, { fov: 60 }),
  shot(13.4, 17.2, 'galley', 'wide', 1.0, { fov: 58 }),
  shot(17.2, 20.2, 'galley', 'wide', 1.0, { roll0: -.03 })
];
function updateWorld(t, sh) { }
