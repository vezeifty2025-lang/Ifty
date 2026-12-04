const BADGES = [
  { t0: .1, t1: 4.2, text: 'NO COKE, SO... FANTA', color: '#ffd23f' },
  { t0: 4.4, t1: 5.9, text: 'BUT HOW?', color: '#ff5a4f' },
  { t0: 6.1, t1: 9.9, text: '1940', sub: 'wartime embargo, Germany', color: '#5ab8ff' },
  { t0: 10.0, t1: 14.8, text: 'MAX KEITH', sub: '"use your imagination"', color: '#ffd23f' },
  { t0: 15.3, t1: 19.3, text: 'WHEY + APPLE PULP', sub: 'leftovers', color: '#ff9f43' },
  { t0: 19.5, t1: 24.6, text: 'FANTA = FANTASIE', sub: 'German for imagination', color: '#7CFC8A' }
];
const gf = mkScene('factory', 0, { bg: 0xc9b79a, key: 1.1, amb: .85 });
floorP(gf, TEX.tiles('#d6d3d1', '#a8a29e', [8, 8]), 28, 28); wallP(gf, T.bricks('#9a3412', [6, 3]), 24, 7, 0, 3.5, -3.6, 0);
for (let i = 0; i < 12; i++) bottleMesh(gf, -3.6 + (i % 6) * .5, 1.05, -2.5 - Math.floor(i / 6) * .5, 1, 0xdc2626, 'COLA'); box(gf, 4.2, 1.0, 2.0, T.stripes('#7f1d1d', '#991b1b', [4, 1]), -2.2, .5, -2.8); crates(gf, 3.4, -2.6, 'COLA', 4); bigScreen(gf, 1.2, 3.4, -3.4, 2.6, 1.2, 'EMPTY', '#f87171'); sign(gf, 'COLA FACTORY', '#b91c1c', '#fef3c7', -2.4, 4.4, -3.4, 3.8, .9); box(gf, 5, .15, .8, 0x57534e, 0, .8, -.9); clock(gf, 5.0, 3.6, -3.4); plant(gf, 6.2, -2.2, 1.2); shaft(gf, 0, 3.6, -1, .3);
const gem = mkScene('harbor', 200, { bg: 0x9fc3df, key: 1.1, amb: .85 });
floorP(gem, T.water('#1d6fa5', '#7dd3fc', [6, 6]), 50, 50); box(gem, 14, .5, 4.0, TEX.wood('#8b6b45', '#765836', [4, 1]), 0, .25, 1.5); wallP(gem, TEX.sky('#60a5fa', '#e0f2fe'), 50, 16, 0, 8, -14, 0);
shipMesh(gem, -3.0, .2, -5.0, 1.3, 0x7f1d1d, .2); crates(gem, 3.6, -.4, 'COLA', 3); sign(gem, 'EMBARGO', '#7f1d1d', '#fecaca', 3.0, 3.2, -3.0, 3.0, 1.0); box(gem, .1, 2.2, .1, 0x374151, 3.0, 1.1, -3.0); box(gem, 4.0, .1, .1, 0xdc2626, 1.4, .9, 1.4); for (const x of [-.6, 3.4]) box(gem, .12, 1, .12, 0x374151, x, .5, 1.4); sph(gem, 1.0, M(0xfef3c7, null, 0xfde68a, .7), 6.5, 7, -13); shaft(gem, 0, 4, 0, .3);
const gk = mkScene('kitchen', 400, { bg: 0xf3e6c8, key: 1.15, amb: .88 });
floorP(gk, TEX.tiles('#fde68a', '#fcd34d', [8, 8]), 28, 28); wallP(gk, T.panel('#fed7aa', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
box(gk, 4.4, 1.0, 1.4, 0x9ca3af, 1.2, .5, -2.4); box(gk, 4.6, .12, 1.6, 0xe5e7eb, 1.2, 1.05, -2.4); cyl(gk, .55, .55, .9, 0xcbd5e1, -.2, 1.55, -2.4); cyl(gk, .55, .55, .9, 0xf97316, 1.4, 1.55, -2.4); cyl(gk, .55, .55, .9, 0xfef3c7, 3.0, 1.55, -2.4);
for (let i = 0; i < 6; i++) bottleMesh(gk, -3.6 + i * .5, .08, -2.0, 1.1, 0xf97316, 'FIZZ'); for (let i = 0; i < 5; i++) sph(gk, .22, M([0xdc2626, 0x84cc16, 0xf59e0b][i % 3]), -3.8 + i * .3, 1.2, -2.6); sign(gk, 'NEW DRINK LAB', '#c2410c', '#fff7ed', 1.2, 4.4, -3.4, 3.8, .9); poster(gk, ['FANTA', '1940'], '#fff7ed', '#c2410c', -4.4, 3.0, -3.5, 1.5, 1.9, 0); shelf(gk, 5.6, 2.2, -3.3, 5, 1.8); plant(gk, 6.2, -.8, 1.2); shaft(gk, 0, 3.6, -1, .3);
const keith = mkc({ shirtColor: '#1f2937', accent: '#facc15', tag: 'BOSS', hairColor: 0x111827, glasses: true }, 'factory', [-.2, 1.5], .3);
const worker = mkc({ shirtColor: '#a16207', accent: '#fef3c7', tag: 'WORKER', hatType: 'cap', hatColor: 0x78350f }, 'factory', [2.4, 1.3], -.4);
const keith2 = mkc({ shirtColor: '#1f2937', accent: '#facc15', tag: 'BOSS', hairColor: 0x111827, glasses: true }, 'harbor', [-.6, 1.5], .3);
const sailor = mkc({ shirtColor: '#2563eb', accent: '#eff6ff', tag: 'CLERK', hairColor: 0x3b2314 }, 'harbor', [2.0, 1.3], -.4);
const keith3 = mkc({ shirtColor: '#1f2937', accent: '#facc15', tag: 'BOSS', hairColor: 0x111827, glasses: true }, 'kitchen', [-.3, 1.6], .35);
const chem = mkc({ shirtColor: '#f8fafc', accent: '#64748b', tag: 'CHEMIST', hatType: 'beanie', hatColor: 0xf8fafc }, 'kitchen', [1.5, 1.0], -.3);
const sales = mkc({ shirtColor: '#f97316', accent: '#fff7ed', tag: 'SALESMAN', hairColor: 0x7c2d12 }, 'kitchen', [2.9, 1.3], -.5);
const CAST = { keith, worker, keith2, sailor, keith3, chem, sales };
act(keith, 0, 'point', 'shocked'); act(keith, 3.0, 'shrug', 'worried'); act(keith, 4.4, 'think', 'worried'); act(worker, 0, 'idle', 'neutral'); act(worker, 3.2, 'panic', 'shocked');
act(keith2, 6.1, 'talk', 'worried'); act(keith2, 8.4, 'facepalm', 'sad'); act(sailor, 6.1, 'point', 'neutral'); act(sailor, 8.0, 'shrug', 'sad');
act(keith2, 10.0, 'point_up', 'neutral'); act(keith2, 12.4, 'talk', 'smirk');
act(keith3, 15.3, 'hold_front', 'smirk'); act(chem, 15.3, 'dig', 'neutral'); act(keith3, 17.0, 'think', 'neutral'); act(sales, 19.5, 'point_up', 'happy'); act(sales, 21.0, 'cheer', 'happy'); act(keith3, 19.6, 'cheer', 'happy'); act(chem, 19.6, 'wave', 'happy');
const SHOTS = [
  shot(0, 4.4, 'factory', 'med', .1, { fov: 60 }),
  shot(4.4, 6.1, 'factory', 'close', -.2),
  shot(6.1, 10.0, 'harbor', 'wide', .5, { roll0: .03 }),
  shot(10.0, 15.3, 'harbor', 'low', -.6, { fov: 60 }),
  shot(15.3, 19.5, 'kitchen', 'wide', 1.0, { fov: 58 }),
  shot(19.5, 22.4, 'kitchen', 'wide', 1.4),
  shot(22.4, 24.75, 'kitchen', 'wide', 1.2, { roll0: -.03 })
];
function updateWorld(t, sh) { }
