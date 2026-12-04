const BADGES = [
  { t0: .1, t1: 3.3, text: 'STOLEN = FAMOUS', color: '#ffd23f' },
  { t0: 5.4, t1: 8.5, text: 'AUGUST 1911', sub: 'the Louvre, Paris', color: '#5ab8ff' },
  { t0: 8.6, t1: 11.2, text: 'IT WALKED OUT', color: '#ff5a4f' },
  { t0: 11.4, t1: 14.8, text: 'THOUSANDS CAME', sub: 'to stare at an empty wall', color: '#ffd23f' },
  { t0: 15.0, t1: 18.9, text: 'MISSING 2 YEARS', sub: 'found in Florence', color: '#ff5a4f' },
  { t0: 19.3, t1: 22.2, text: 'GLOBAL STAR', color: '#7CFC8A' }
];
const glv = mkScene('louvre', 0, { bg: 0x3b2f24, key: 1.1, keyColor: 0xffe7c0, amb: .8 });
floorP(glv, TEX.wood('#8a5a2e', '#744a24', [5, 5]), 28, 28); wallP(glv, T.panel('#7c2d3a', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
const monaFrame = framedArt(glv, 0, 2.4, -3.45, 1.3, 1.7, 0); framedArt(glv, -4.2, 2.6, -3.45, 1.6, 1.2, 0); framedArt(glv, 4.2, 2.6, -3.45, 1.6, 1.2, 0); sign(glv, 'LOUVRE', '#1e293b', '#fde68a', 0, 4.9, -3.4, 3.0, .7);
box(glv, 3.2, .3, 1.2, 0x44403c, 0, .15, -2.4); for (const x of [-2.1, 2.1]) { cyl(glv, .08, .08, 1.0, 0xb8860b, x, .5, -1.4); } box(glv, 4.4, .05, .05, 0xb91c1c, 0, .95, -1.4); bench(glv, -3.6, -1.8); bench(glv, 3.8, -1.8); plant(glv, -5.8, -2.4, 1.2); plant(glv, 5.8, -2.4, 1.2); shaft(glv, 0, 3.4, -1, .3);
const gwl = mkScene('wall', 200, { bg: 0x2e2b36, key: 1.1, keyColor: 0xffe7c0, amb: .8 });
floorP(gwl, TEX.wood('#8a5a2e', '#744a24', [5, 5]), 28, 28); wallP(gwl, T.panel('#7c2d3a', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
box(gwl, 1.3, 1.7, .04, 0x4a2a2a, 0, 2.4, -3.5); sign(gwl, 'EMPTY', '#7f1d1d', '#fecaca', 0, 2.4, -3.4, 1.4, .5); box(gwl, .08, .08, .12, 0xb8860b, -.4, 3.2, -3.45); framedArt(gwl, -4.2, 2.6, -3.45, 1.6, 1.2, 0); framedArt(gwl, 4.2, 2.6, -3.45, 1.6, 1.2, 0); bench(gwl, -4.4, -1.8); bench(gwl, 4.6, -1.8); plant(gwl, -6.0, -2.4, 1.2); plant(gwl, 6.0, -2.4, 1.2); sign(gwl, 'LOUVRE', '#1e293b', '#fde68a', 0, 4.9, -3.4, 3.0, .7); shaft(gwl, 0, 3.4, -1, .3);
const gfl = mkScene('florence', 400, { bg: 0xe9c99a, key: 1.15, amb: .85 });
floorP(gfl, TEX.tiles('#d6b98c', '#b99a6c', [8, 8]), 28, 28); wallP(gfl, T.bricks('#c2410c', [6, 3]), 24, 7, 0, 3.5, -3.6, 0);
box(gfl, 1.6, .9, 1.0, TEX.wood('#6b3f1c', '#5a3416', [2, 1]), -3.2, .45, -2.4); box(gfl, 1.6, .15, 1.1, 0x4a2a12, -3.2, .95, -2.4); framedArt(gfl, 2.8, 2.2, -3.45, 1.3, 1.7, 0); sign(gfl, 'FIRENZE', '#7f1d1d', '#fde68a', 0, 4.6, -3.4, 3.0, .8); windowSky(gfl, -3.0, 3.3, -3.55, 1.8, 1.4, '#38bdf8', '#fde68a'); shelf(gfl, 5.2, 2.0, -3.3, 5, 1.8); plant(gfl, -6.0, -2.4, 1.2); plant(gfl, 6.0, -2.4, 1.2); crates(gfl, 4.6, -2.0, 'ART', 3); shaft(gfl, 0, 3.4, -1, .3);
const peru = mkc({ shirtColor: '#f8fafc', accent: '#94a3b8', tag: 'WORKER', hatType: 'cap', hatColor: 0x44403c }, 'louvre', [-1.0, 1.3], .5);
const guard = mkc({ shirtColor: '#1e3a8a', accent: '#facc15', tag: 'GUARD', hatType: 'cap', hatColor: 0x1e3a8a }, 'louvre', [1.2, 1.1], -.4);
const v1 = mkc({ shirtColor: '#dc2626', accent: '#fef2f2', tag: 'VISITOR', hairColor: 0x3b2314 }, 'wall', [-1.8, 1.4], .2);
const v2 = mkc({ shirtColor: '#0ea5e9', accent: '#f0f9ff', tag: 'VISITOR', hairColor: 0x111827 }, 'wall', [.3, 1.2], 0);
const v3 = mkc({ shirtColor: '#16a34a', accent: '#f0fdf4', tag: 'VISITOR', hatType: 'beanie', hatColor: 0xf59e0b }, 'wall', [2.4, 1.4], -.2);
const dealer = mkc({ shirtColor: '#7c3aed', accent: '#f5f3ff', tag: 'DEALER', hairColor: 0x111827, glasses: true }, 'florence', [1.4, 1.3], -.3);
const peru2 = mkc({ shirtColor: '#f8fafc', accent: '#94a3b8', tag: 'WORKER', hatType: 'cap', hatColor: 0x44403c }, 'florence', [-1.2, 1.4], .4);
const CAST = { peru, guard, v1, v2, v3, dealer, peru2 };
const art = new THREE.Group(); box(art, .5, .65, .06, 0xb8860b, 0, 0, 0); box(art, .4, .52, .07, 0x6b4c2a, 0, 0, .01); peru.rightHand.add(art); art.position.set(0, -.05, .22); art.visible = false;
act(peru, 0, 'idle', 'neutral'); act(peru, 3.2, 'think', 'smirk'); act(peru, 5.6, 'point', 'neutral'); act(peru, 7.5, 'hold_both', 'smirk'); move(peru, 8.6, 10.9, [-1.0, 1.3], [-6.0, 1.3]);
act(guard, 0, 'idle', 'neutral'); act(guard, 5.6, 'talk', 'neutral'); act(guard, 9.0, 'shrug', 'shocked');
act(v1, 11.4, 'point', 'shocked'); act(v2, 11.4, 'shrug', 'worried'); act(v2, 13.2, 'think', 'neutral'); act(v3, 11.4, 'facepalm', 'sad'); act(v3, 13.4, 'shrug', 'sad'); act(v1, 13.5, 'talk', 'worried');
act(peru2, 14.9, 'hold_front', 'worried'); act(peru2, 17.5, 'point', 'neutral'); act(dealer, 14.9, 'idle', 'neutral'); act(dealer, 17.9, 'point_up', 'shocked'); act(dealer, 19.4, 'cheer', 'happy'); act(peru2, 19.4, 'shrug', 'sad');
const SHOTS = [
  shot(0, 3.4, 'louvre', 'med', 0, { fov: 62 }),
  shot(3.4, 5.5, 'louvre', 'high', 0),
  shot(5.5, 8.6, 'louvre', 'wide', 0, { roll0: .03 }),
  shot(8.6, 11.4, 'louvre', 'custom', 0, { fov: 62, a: [[-.2, 1.7, 6.6], [-1.0, 1.6, 1.0]], b: [[-3.4, 1.7, 6.2], [-4.6, 1.6, 1.0]] }),
  shot(11.4, 14.9, 'wall', 'wide', .2, { roll0: -.03 }),
  shot(14.9, 19.2, 'florence', 'med', .1, { fov: 58 }),
  shot(19.2, 22.27, 'florence', 'wide', .5)
];
function updateWorld(t, sh) { monaFrame.visible = t < 9.0; art.visible = t >= 7.6 && t < 11.0; }
