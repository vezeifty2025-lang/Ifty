const BADGES = [
  { t0: .1, t1: 2.6, text: '10,000 BITCOIN', sub: '= 2 PIZZAS', color: '#ffd23f' },
  { t0: 5.0, t1: 8.6, text: 'MAY 2010', sub: 'forum offer: pizza for bitcoin', color: '#7CFC8A' },
  { t0: 11.4, t1: 14.9, text: '$41', sub: 'a stranger paid', color: '#7CFC8A' },
  { t0: 16.5, t1: 18.6, text: 'WORTH ALMOST NOTHING', color: '#ff5a4f' },
  { t0: 19.6, t1: 22.4, text: 'HUNDREDS OF MILLIONS', sub: 'value changes with the price', color: '#ffd23f' }
];
const gh = mkScene('home', 0, { bg: 0x243049, key: 1.0, keyColor: 0xdbeafe, amb: .75 });
floorP(gh, TEX.wood('#7a5a3a', '#684a2e', [5, 5]), 28, 28); wallP(gh, T.panel('#2b3a58', [6, 2]), 20, 6, 0, 3, -3, 0); wallP(gh, T.panel('#26334f', [4, 2]), 12, 6, -5, 3, 3, Math.PI / 2);
box(gh, 3.4, .1, 1.3, TEX.wood('#6b3f1c', '#5a3416', [2, 1]), 2.6, 1.0, -1.7); for (const x of [1.1, 4.1]) box(gh, .2, 1, 1.0, 0x4a2a12, x, .5, -1.7);
bigScreen(gh, 2.6, 1.8, -2.1, 1.7, 1.0, 'BTC', '#facc15'); box(gh, .15, .4, .15, 0x374151, 2.6, 1.25, -2.1); bigScreen(gh, 4.0, 1.7, -2.05, 1.0, .8, 'FORUM', '#22d3ee');
box(gh, .9, .05, .35, 0x1f2937, 2.4, 1.07, -1.5); pizzaMesh(gh, 1.5, 1.08, -1.7, .3);
for (let i = 0; i < 4; i++) box(gh, .7, .1, .7, TEX.label('PIZZA', '#f8fafc', '#dc2626'), -3.6, .08 + i * .11, -1.8, { ry: i * .2 });
neon(gh, 'PIZZA?', -2.0, 3.5, -2.9, 2.2, .7, '#f472b6'); poster(gh, ['BTC', '2010'], '#1e293b', '#facc15', -4.2, 2.6, -2.9, 1.4, 1.8, 0);
windowSky(gh, .6, 3.2, -2.93, 2.0, 1.4, '#0b1020', '#1e3a8a'); stars(gh, 40, 6, 3.0); plant(gh, -5.2, -2.1, 1.2); clock(gh, 4.6, 3.8, -2.9); shelf(gh, -.6, 1.5, -2.8, 6, 1.6); shaft(gh, 1.6, 2.6, -1, .5);
const gsh = mkScene('shop', 200, { bg: 0xf3d9b0 });
floorP(gsh, TEX.tiles('#f1e4c9', '#d9b88a', [8, 8]), 28, 28); wallP(gsh, T.stripes('#dc2626', '#f8fafc', [10, 1]), 20, 6, 0, 3, -3, 0); wallP(gsh, TEX.wall('#e8c9a0', [3, 2]), 12, 6, -5, 3, 3, Math.PI / 2);
box(gsh, 4.2, 1.1, 1.0, TEX.wood('#8b5a2b', '#7a4a22', [2, 1]), 2.0, .55, -1.2); box(gsh, 4.4, .1, 1.2, 0xe2e8f0, 2.0, 1.15, -1.2); box(gsh, .7, .5, .5, 0x374151, 1.2, 1.45, -1.2); bigScreen(gsh, 1.2, 1.9, -1.4, .8, .5, 'ORDER', '#4ade80');
box(gsh, 2.2, 2.2, 1.0, 0x7f1d1d, 4.8, 1.1, -2.3); box(gsh, 1.2, .7, .1, 0x1f2937, 4.8, 1.2, -1.76); pizzaMesh(gsh, 3.6, 1.24, -1.2, .35); pizzaMesh(gsh, 2.6, 1.24, -1.2, .35);
sign(gsh, 'PIZZA SHOP', '#b91c1c', '#fef3c7', 0, 3.8, -2.9, 3.6, .9); poster(gsh, ['MENU', '$41'], '#fef3c7', '#b91c1c', -3.2, 2.6, -2.9, 1.5, 1.9, 0); clock(gsh, 2.6, 3.0, -2.9); plant(gsh, -4.4, -2.2, 1.2); shaft(gsh, 0, 2.6, -1, .4);
const gv = mkScene('vault', 400, { bg: 0x2a2012, key: 1.15, keyColor: 0xffe7a8, amb: .8 });
floorP(gv, TEX.tiles('#3b2f1e', '#2b2216', [8, 8]), 28, 28); wallP(gv, T.panel('#4b3a22', [6, 2]), 22, 7, 0, 3.5, -3.6, 0);
for (let i = 0; i < 40; i++) coinMesh(gv, -2.4 + (i % 8) * .6 + (Math.floor(i / 8) % 2) * .3, .14 + Math.floor(i / 8) * .13, -1.6 - (i % 3) * .3, .3, 0);
for (let i = 0; i < 22; i++) coinMesh(gv, 2.2 + (i % 6) * .5, .14 + Math.floor(i / 6) * .13, -1.5 - (i % 2) * .3, .28, 0);
sign(gv, 'BTC VAULT', '#78350f', '#fde68a', 0, 2.6, -3.5, 3.0, .8); box(gv, 1.7, 3.6, .2, 0x374151, -5.5, 1.8, -3.4); box(gv, 1.7, 3.6, .2, 0x374151, 5.5, 1.8, -3.4);
for (let i = 0; i < 6; i++) box(gv, .9, .5, .5, TEX.label('$$$', '#14532d', '#bbf7d0'), -4 + i * .4, .25 + (i % 2) * .5, -2.7); sph(gv, .9, M(0xfacc15, null, 0xf59e0b, .5), 0, 3.0, -3.3); shaft(gv, 0, 3, -1, .3);
const laz1 = mkc({ shirtColor: '#0f766e', accent: '#ecfeff', tag: 'LASZLO', hairColor: 0x5c3317, glasses: true }, 'home', [-.8, 1.4], .3);
const stranger = mkc({ shirtColor: '#7c3aed', accent: '#f5f3ff', tag: 'STRANGER', hatType: 'cap', hatColor: 0x111827 }, 'shop', [-1.2, 1.4], .5);
const cashier = mkc({ shirtColor: '#dc2626', accent: '#fef3c7', tag: 'CASHIER', hatType: 'cap', hatColor: 0xdc2626 }, 'shop', [2.4, .2], -.35);
const laz3 = mkc({ shirtColor: '#0f766e', accent: '#ecfeff', tag: 'LASZLO', hairColor: 0x5c3317, glasses: true }, 'vault', [.2, 1.5], 0);
const CAST = { laz1, stranger, cashier, laz3 };
pizzaBox(laz1.rightHand); pizzaBox(cashier.rightHand); const cn = new THREE.Group(); coinMesh(cn, 0, 0, .05, .14, 0); stranger.rightHand.add(cn);
act(laz1, 0, 'hold_front', 'happy'); act(laz1, 2.63, 'shrug', 'worried'); act(laz1, 3.9, 'point', 'neutral'); act(laz1, 6.3, 'talk', 'happy'); act(laz1, 9.0, 'think', 'neutral'); act(laz1, 10.6, 'point', 'happy'); act(laz1, 15.3, 'shrug', 'sad'); act(laz1, 17.0, 'idle', 'worried');
act(stranger, 0, 'idle', 'neutral'); act(stranger, 11.4, 'hold_front', 'smirk'); act(stranger, 13.2, 'wave', 'happy'); act(cashier, 0, 'idle', 'neutral'); act(cashier, 11.6, 'talk', 'happy'); act(cashier, 13.4, 'hold_front', 'happy');
act(laz3, 0, 'idle', 'neutral'); act(laz3, 18.8, 'panic', 'shocked'); act(laz3, 19.9, 'facepalm', 'shocked'); act(laz3, 21.3, 'shrug', 'sad');
const SHOTS = [
  shot(0, 2.63, 'home', 'med', -.5, { fov: 60 }),
  shot(2.63, 4.97, 'home', 'close', -.7),
  shot(4.97, 8.2, 'home', 'wide', .6, { roll0: .03 }),
  shot(8.2, 11.35, 'home', 'high', -.2),
  shot(11.35, 13.3, 'shop', 'wide', .5),
  shot(13.3, 15.17, 'shop', 'close', 1.8, { fov: 56 }),
  shot(15.17, 18.71, 'home', 'low', -.7, { fov: 60 }),
  shot(18.71, 20.5, 'vault', 'med', .2, { roll0: -.04 }),
  shot(20.5, 22.4, 'vault', 'wide', .2)
];
function updateWorld(t, sh) { }
