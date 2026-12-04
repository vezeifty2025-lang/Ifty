const BADGES = [
  { t0: .1, t1: 4.3, text: 'NO ROOMS BEHIND', color: '#ffd23f' },
  { t0: 4.9, t1: 6.3, text: 'SO WHY?', color: '#ff5a4f' },
  { t0: 6.5, t1: 9.0, text: '23-24 LEINSTER GARDENS', sub: 'London', color: '#5ab8ff' },
  { t0: 9.1, t1: 12.8, text: '1860s', sub: 'a railway cut through the street', color: '#ffd23f' },
  { t0: 13.2, t1: 18.7, text: '5 FT THICK WALL', sub: 'built to hide the gap', color: '#ff5a4f' },
  { t0: 18.9, t1: 22.9, text: 'OPEN TRAIN TRACKS', color: '#7CFC8A' }
];
const gt = mkScene('street', 0, { bg: 0xb9c7da, key: 1.1, amb: .8 });
floorP(gt, T.ground('#6b7280', '#4b5563', [8, 8]), 40, 40); box(gt, 30, .08, 4.5, 0x374151, 0, .03, 3.0);
house(gt, -5.2, -3.4, 2.8, 5.0, 0xb45309, false); house(gt, -2.4, -3.4, 2.8, 5.0, 0xa16207, false); house(gt, .4, -3.4, 2.8, 5.0, 0x92400e, true); house(gt, 3.2, -3.4, 2.8, 5.0, 0x92400e, true); house(gt, 6.0, -3.4, 2.8, 5.0, 0xb45309, false);
sign(gt, '23', '#0f172a', '#fde68a', .4, 1.6, -2.62, .5, .35); sign(gt, '24', '#0f172a', '#fde68a', 3.2, 1.6, -2.62, .5, .35); box(gt, .6, .08, .6, 0x57534e, -7.4, 2.2, -2.2); tree(gt, 8.2, -1.8, 1.2); tree(gt, -8.0, -1.8, 1.2); cyl(gt, .06, .06, 3, 0x1f2937, -1.0, 1.5, -1.8); sph(gt, .25, M(0xfef08a, null, 0xfde68a, .9), -1.0, 3.1, -1.8); shaft(gt, 0, 4, 0, .3);
const gb = mkScene('behind', 200, { bg: 0x6b7a8f, key: .95, keyColor: 0xdbeafe, amb: .75 });
floorP(gb, T.ground('#44403c', '#292524', [8, 8]), 40, 40); box(gb, 6.2, 5.0, .6, T.bricks('#92400e', [3, 3]), 1.8, 2.5, -3.0);
for (let i = 0; i < 3; i++) box(gb, .25, 4.6, 1.8, 0x57534e, -.2 + i * 2.0, 2.3, -4.0, { rx: -.5 }); rails(gb, -1.4, 26); rails(gb, -.2, 26);
const stm = trainCar(gb, -14, 0, -2.2, 5, 0x1f2937, 0xdc2626); cyl(gb, .3, .3, 1.2, 0x111827, -12.0, 3.4, -2.2); for (let i = 0; i < 6; i++) sph(gb, .5 + i * .12, M(0xe5e7eb), -12 + i * .5, 4.2 + i * .35, -2.2);
sign(gb, 'WALL ONLY', '#7f1d1d', '#fecaca', 1.8, 5.5, -2.6, 2.6, .7); poster(gb, ['NO', 'ROOMS'], '#fef3c7', '#b91c1c', -4.0, 3.0, -3.0, 1.4, 1.8, 0); stars(gb, 30, 8, 5); shaft(gb, 0, 4, 0, .3);
const gw = mkScene('workers', 400, { bg: 0xcdb892, key: 1.15, amb: .85 });
floorP(gw, T.ground('#92400e', '#78350f', [8, 8]), 40, 40); box(gw, 6, .08, 3.2, 0x57534e, 0, .02, -.4); house(gw, -5.4, -3.6, 2.8, 5.0, 0xb45309, false); house(gw, 5.4, -3.6, 2.8, 5.0, 0xa16207, false);
for (let i = 0; i < 4; i++) box(gw, .6, .5, .6, 0x78350f, -2 + i * 1.3, .25, -2.8, { ry: i }); box(gw, 1.2, .8, .9, TEX.wood('#8b5a2b', '#7a4a22', [1, 1]), 3.2, .4, -2.4); cyl(gw, .04, .04, 1.4, 0x6b4423, -3.0, .8, -1.0, { rz: .5 }); box(gw, .4, .08, .3, 0x9ca3af, -2.5, .05, -.5); sign(gw, '1860s', '#1e3a8a', '#e0f2fe', 0, 4.6, -3.0, 2.2, .8); tree(gw, 8.5, -2.4, 1.2); shaft(gw, 0, 4, 0, .3);
const tourist = mkc({ shirtColor: '#0ea5e9', accent: '#f0f9ff', tag: 'TOURIST', hairColor: 0x3b2314 }, 'street', [-.6, 1.5], .3);
const pizza = mkc({ shirtColor: '#dc2626', accent: '#fef3c7', tag: 'PIZZA', hatType: 'cap', hatColor: 0xdc2626 }, 'street', [1.2, 1.3], -.3);
const guy = mkc({ shirtColor: '#16a34a', accent: '#f0fdf4', tag: 'VISITOR', hairColor: 0x111827, glasses: true }, 'behind', [-1.2, 2.0], .3);
const w1 = mkc({ shirtColor: '#a16207', accent: '#fef3c7', tag: 'WORKER', hatType: 'cap', hatColor: 0x78350f }, 'workers', [-1.2, 1.4], .3);
const w2 = mkc({ shirtColor: '#ea580c', accent: '#fff7ed', tag: 'WORKER', hatType: 'helmet', hatColor: 0xfacc15 }, 'workers', [1.6, 1.3], -.3);
const CAST = { tourist, pizza, guy, w1, w2 };
pizzaBox(pizza.rightHand);
act(tourist, 0, 'point', 'shocked'); act(tourist, 3.2, 'think', 'worried'); act(tourist, 5.0, 'shrug', 'worried'); act(tourist, 6.5, 'point', 'neutral'); act(pizza, 0, 'hold_front', 'worried'); act(pizza, 3.3, 'shrug', 'worried'); act(pizza, 6.6, 'point_up', 'shocked');
act(guy, 18.9, 'point', 'shocked'); act(guy, 20.4, 'cheer', 'happy'); act(guy, 21.8, 'shrug', 'happy');
act(w1, 9.1, 'dig', 'neutral'); act(w1, 12.8, 'idle', 'neutral'); act(w1, 14.7, 'hold_front', 'neutral'); act(w2, 9.1, 'point', 'neutral'); act(w2, 11.0, 'talk', 'neutral'); act(w2, 13.2, 'point_up', 'happy'); act(w2, 16.0, 'cheer', 'happy');
const SHOTS = [
  shot(0, 4.9, 'street', 'wide', .3, { fov: 60 }),
  shot(4.9, 6.5, 'street', 'close', -.6),
  shot(6.5, 9.1, 'street', 'low', .3, { roll0: .03 }),
  shot(9.1, 13.2, 'workers', 'med', 0, { fov: 58 }),
  shot(13.2, 18.9, 'workers', 'high', 0),
  shot(18.9, 22.9, 'behind', 'wide', .5, { fov: 60 })
];
function updateWorld(t, sh) { const u = Math.max(0, Math.min(1, (t - 19.5) / 3)); stm.position.x = -14 + u * 24; }
