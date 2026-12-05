const BADGES = [
  { t0: .1, t1: 4.6, text: 'UP TO 2.4 MILLION BABIES', color: '#ffd23f' },
  { t0: 4.8, t1: 6.1, text: 'BUT HOW?', color: '#ff5a4f' },
  { t0: 6.3, t1: 10.5, text: 'AS A TEEN', sub: 'surgery needed blood', color: '#5ab8ff' },
  { t0: 10.7, t1: 14.3, text: 'RARE ANTIBODY', sub: 'anti-D', color: '#ff7a8a' },
  { t0: 14.5, t1: 17.8, text: '1,173 DONATIONS', sub: '60+ years', color: '#7CFC8A' },
  { t0: 18.0, t1: 21.5, text: 'THANK YOU', sub: 'James Harrison', color: '#ffd23f' }
];
const gn = mkScene('nursery', 0, { bg: 0xf6d5e0, key: 1.15, amb: .9 });
floorP(gn, TEX.tiles('#fde7ef', '#f9c9d9', [8, 8]), 28, 28); wallP(gn, T.panel('#fbcfe8', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
for (const x of [-4.4, -2.2, 4.6]) { box(gn, 1.4, .5, .9, TEX.wood('#e7c9a1', '#d6b182', [2, 1]), x, .55, -2.6); box(gn, 1.3, .12, .8, T.stripes('#f9a8d4', '#fff', [5, 1]), x, .86, -2.6); sph(gn, .22, 0xfcd7b6, x, 1.05, -2.6); }
poster(gn, ['BABIES', '2.4M'], '#fff7ed', '#be185d', 0, 3.2, -3.5, 1.5, 1.9, 0); windowSky(gn, -2.6, 3.4, -3.55, 2.0, 1.4); sign(gn, 'NURSERY', '#be185d', '#fff1f2', 2.6, 4.5, -3.5, 3.2, .8); shelf(gn, 5.4, 2.2, -3.4, 5, 1.8); clock(gn, -5.4, 3.6, -3.5); plant(gn, 6.2, -2.0, 1.2); plant(gn, -6.0, -2.2, 1.2); shaft(gn, 0, 3.6, -1, .3);
const gh = mkScene('hospital', 200, { bg: 0xcfe6f2, key: 1.15, amb: .88 });
floorP(gh, TEX.tiles('#e0f2fe', '#bae6fd', [8, 8]), 28, 28); wallP(gh, T.panel('#bae6fd', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
box(gh, 2.4, .5, 1.1, 0xf1f5f9, 2.6, .6, -2.5); box(gh, 2.2, .14, 1.0, T.stripes('#7dd3fc', '#f8fafc', [6, 1]), 2.6, .93, -2.5); box(gh, .8, .2, .6, 0xffffff, 1.8, 1.1, -2.5); cyl(gh, .04, .04, 2.2, 0x94a3b8, 4.2, 1.1, -2.2); box(gh, .35, .5, .1, TEX.label('BLOOD', '#dc2626', '#fef2f2'), 4.2, 2.1, -2.2);
bigScreen(gh, -2.2, 3.0, -3.5, 2.4, 1.2, 'SURGERY', '#f87171'); poster(gh, ['HOSPITAL', 'CARE'], '#f0f9ff', '#0369a1', 0, 3.2, -3.5, 1.4, 1.8, 0); sign(gh, 'HOSPITAL', '#0369a1', '#e0f2fe', 4.2, 4.6, -3.5, 3.2, .8); shelf(gh, -5.2, 2.2, -3.4, 5, 1.8); clock(gh, 6.0, 3.6, -3.5); plant(gh, -6.0, -2.0, 1.2); plant(gh, 6.4, -.8, 1.2); shaft(gh, 0, 3.6, -1, .3);
const gd = mkScene('donate', 400, { bg: 0xf3d6d6, key: 1.15, amb: .88 });
floorP(gd, TEX.tiles('#f1f5f9', '#cbd5e1', [8, 8]), 28, 28); wallP(gd, T.panel('#fecaca', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
chair(gd, 0, -.3, 0xb91c1c); box(gd, .5, .7, .08, 0xb91c1c, 0, .85, -.58); for (let i = 0; i < 4; i++) bottleMesh(gd, 3.2 + i * .45, 1.3, -2.7, 1, 0xdc2626, 'BLOOD'); box(gd, 2.2, 1.0, .9, 0xe5e7eb, 3.8, .5, -2.7);
bigScreen(gd, -2.4, 3.0, -3.5, 2.6, 1.3, '1,173', '#4ade80'); poster(gd, ['DONATE', 'BLOOD'], '#fff1f2', '#b91c1c', 1.0, 3.2, -3.5, 1.4, 1.8, 0); sign(gd, 'BLOOD SERVICE', '#b91c1c', '#fee2e2', 4.2, 4.6, -3.5, 3.6, .8); shelf(gd, -5.4, 2.2, -3.4, 6, 1.9); clock(gd, 6.2, 3.6, -3.5); plant(gd, -6.2, -2.0, 1.2); plant(gd, 6.4, -.8, 1.2); shaft(gd, 0, 3.6, -1, .3);
const mum = mkc({ shirtColor: '#ec4899', accent: '#fdf2f8', tag: 'MUM', hairColor: 0x7c2d12 }, 'nursery', [-2.0, 1.5], .3);
const doc1 = mkc({ shirtColor: '#f8fafc', accent: '#0ea5e9', tag: 'DOCTOR', hairColor: 0x1f2937, glasses: true }, 'nursery', [1.4, 1.4], -.3);
const teen = mkc({ shirtColor: '#2563eb', accent: '#dbeafe', tag: 'TEEN', hairColor: 0x3b2314 }, 'hospital', [-.6, 1.5], .3);
const surg = mkc({ shirtColor: '#14b8a6', accent: '#f0fdfa', tag: 'SURGEON', hatType: 'cap', hatColor: 0x14b8a6 }, 'hospital', [1.0, 1.2], -.3);
const james = mkc({ shirtColor: '#16a34a', accent: '#f0fdf4', tag: 'JAMES', hairColor: 0xd1d5db }, 'donate', [0, -.1], 0);
const nurse = mkc({ shirtColor: '#f8fafc', accent: '#ef4444', tag: 'NURSE', hairColor: 0x7c2d12 }, 'donate', [-2.2, 1.5], .3);
const james3 = mkc({ shirtColor: '#16a34a', accent: '#f0fdf4', tag: 'JAMES', hairColor: 0xd1d5db }, 'nursery', [.2, 1.5], 0);
const CAST = { mum, doc1, teen, surg, james, nurse, james3 };
act(doc1, 0, 'point_up', 'shocked'); act(mum, 0, 'cheer', 'happy'); act(doc1, 3.8, 'talk', 'happy'); act(mum, 4.8, 'think', 'neutral');
act(teen, 6.2, 'panic', 'worried'); act(surg, 6.2, 'talk', 'neutral'); act(teen, 8.5, 'cheer', 'happy'); act(surg, 9.3, 'point_up', 'happy');
act(nurse, 10.7, 'point', 'happy'); act(james, 10.7, 'sit_talk', 'happy'); act(james, 13.0, 'sit_point', 'smirk');
act(james, 14.5, 'sit_talk', 'happy'); act(nurse, 15.0, 'cheer', 'happy'); act(nurse, 16.7, 'point_up', 'happy');
act(james3, 18.0, 'wave', 'happy'); act(mum, 18.0, 'cheer', 'happy'); act(doc1, 18.2, 'cheer', 'happy'); act(james3, 20.0, 'cheer', 'happy');
const SHOTS = [
  shot(0, 3.1, 'nursery', 'wide', -.3, { fov: 60 }),
  shot(3.1, 6.2, 'nursery', 'med', .2),
  shot(6.2, 10.6, 'hospital', 'wide', .4, { roll0: .03 }),
  shot(10.6, 14.4, 'donate', 'med', -.6, { fov: 58 }),
  shot(14.4, 17.9, 'donate', 'low', -.5, { fov: 60 }),
  shot(17.9, 21.55, 'nursery', 'wide', .2, { fov: 58 })
];
function updateWorld(t, sh) { }
