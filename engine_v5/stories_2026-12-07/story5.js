const BADGES = [
  { t0: .1, t1: 4.9, text: 'VAULT HEIST', sub: 'mostly 60s and 70s', color: '#ffd23f' },
  { t0: 5.1, t1: 6.9, text: 'BUT HOW?', color: '#ff5a4f' },
  { t0: 7.0, t1: 9.0, text: 'EASTER 2015', sub: 'Hatton Garden, London', color: '#5ab8ff' },
  { t0: 9.1, t1: 11.0, text: 'LIFT SHAFT', color: '#ff7a8a' },
  { t0: 11.1, t1: 13.6, text: 'UP TO £14 MILLION', color: '#7CFC8A' },
  { t0: 13.8, t1: 15.4, text: 'POLICE BUGGED A PUB', color: '#ffd23f' },
  { t0: 15.5, t1: 17.2, text: 'THEY BOASTED', color: '#ff5a4f' }
];
const gv = mkScene('vault', 0, { bg: 0x4b5563, key: .9, amb: .55 });
floorP(gv, TEX.tiles('#6b7280', '#4b5563', [8, 8]), 28, 28); wallP(gv, T.panel('#7b8494', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
safeWall(gv, -3.2, 2.6, -3.4, 8, 6); vaultDoor(gv, 3.8, 2.6, -3.3, 1.5);
box(gv, 2.2, 2.6, .3, TEX.wall('#9ca3af', [2, 2]), 1.0, 1.3, -3.2); box(gv, .9, .9, .35, 0x0b0f14, 1.0, 1.3, -3.1); for (const x of [-.1, 2.1]) box(gv, .15, 2.6, .35, 0x374151, x, 1.3, -3.0);
gemPile(gv, 5.8, -1.8, 40, 1.0); for (const x of [-5.8, -5.0]) box(gv, .8, .7, .6, TEX.label('LOOT', '#111827', '#facc15'), x, .35, -2.4); box(gv, 1.2, .5, .6, 0xdc2626, -1.6, .25, -2.5); cyl(gv, .06, .06, 1.8, 0xfacc15, 5.8, .9, -3.2); glow(gv, .5, .3, .5, 0xfef9c3, -2.6, 4.7, -1.4, 0xfef08a, 1); box(gv, 1.4, .1, 2.4, 0x374151, -6.2, .05, -.2);
const gs = mkScene('street', 200, { bg: 0x1b2338, key: .75, amb: .6, keyColor: 0xbcd0ff });
floorP(gs, TEX.tiles('#3b4252', '#2f3545', [8, 8]), 44, 44); wallP(gs, TEX.sky('#0b1226', '#2a3a66'), 60, 18, 0, 8, -12, 0); stars(gs, 80, 40, 6);
house(gs, -5.4, -5.0, 3.2, 3.6, 0x7c2d12, false, 3); house(gs, -1.8, -5.2, 3.2, 3.4, 0x57534e, false, 3); house(gs, 1.9, -5.0, 3.2, 3.8, 0x92400e, false, 3); house(gs, 5.4, -5.2, 3.2, 3.5, 0x44403c, false, 3);
neon(gs, 'HATTON GARDEN', 0, 6.3, -3.9, 5.6, 1.0, '#fbbf24'); glow(gs, 1.8, 1.0, .1, 0xfef08a, -1.8, 1.2, -4.45, 0xfef08a, .8); glow(gs, 1.8, 1.0, .1, 0xfef08a, 1.9, 1.2, -4.25, 0xfef08a, .8);
box(gs, 1.0, 2.2, 1.0, 0xdc2626, 6.6, 1.1, -1.8); glow(gs, .7, 1.4, .06, 0xfef9c3, 6.6, 1.3, -1.28, 0xfef08a, .6); cyl(gs, .07, .07, 4, 0x1f2937, -3.6, 2, -2.0); place(gs, new THREE.SphereGeometry(.3, 12, 10), M(0xfef08a, null, 0xfde047, 1), -3.6, 4.1, -2.0, { edges: false }); cyl(gs, .07, .07, 4, 0x1f2937, 3.8, 2, -2.0); place(gs, new THREE.SphereGeometry(.3, 12, 10), M(0xfef08a, null, 0xfde047, 1), 3.8, 4.1, -2.0, { edges: false });
place(gs, new THREE.SphereGeometry(.9, 16, 12), M(0xf1f5f9, null, 0xe2e8f0, .9), 7.5, 8.5, -10, { edges: false }); bench(gs, -6.8, -1.6);
const gp = mkScene('pub', 400, { bg: 0x4a3326, key: .95, amb: .6 });
floorP(gp, TEX.wood('#8b5a2b', '#6b4423', [4, 4]), 28, 28); wallP(gp, T.bricks('#7c2d12', [6, 2]), 24, 7, 0, 3.5, -3.6, 0);
pubBar(gp, -1.0, -2.4, 6.2); bottleShelf(gp, -1.0, 2.3, -3.4, 5.6); neon(gp, 'THE PUB', 4.6, 4.4, -3.4, 2.8, .9, '#f472b6'); poster(gp, ['DARTS', 'NIGHT'], '#fef3c7', '#7c2d12', -5.6, 3.2, -3.4, 1.3, 1.7, 0);
box(gp, 1.3, .1, 1.3, TEX.wood('#5b3a1e', '#4a2e16', [1, 1]), 4.8, .85, -1.4); cyl(gp, .08, .08, .85, 0x2b1a0b, 4.8, .42, -1.4); bugMesh(gp, 4.8, .95, -1.4); for (const x of [3.4, 6.2]) cyl(gp, .3, .3, .5, 0x7c2d12, x, .25, -1.4); clock(gp, -5.2, 4.6, -3.5); plant(gp, 6.8, -2.8, 1.1);
const thiefTags = ['GRANDPA', 'GRANDPA', 'GRANDPA'];
const t1 = mkc({ shirtColor: '#374151', accent: '#e5e7eb', tag: 'GRANDPA', hatType: 'cap', hatColor: 0x111827, hairColor: 0xd1d5db }, 'vault', [-2.4, 1.2], .35);
const t2 = mkc({ shirtColor: '#7c2d12', accent: '#fef3c7', tag: 'GRANDPA', hatType: 'beanie', hatColor: 0x1f2937, glasses: true }, 'vault', [-.2, 1.5], 0);
const t3 = mkc({ shirtColor: '#0f766e', accent: '#ccfbf1', tag: 'GRANDPA', hairColor: 0xe5e7eb, glasses: true }, 'vault', [2.2, 1.2], -.35);
const s1 = mkc({ shirtColor: '#374151', accent: '#e5e7eb', tag: 'GRANDPA', hatType: 'cap', hatColor: 0x111827, hairColor: 0xd1d5db }, 'street', [-1.6, 1.3], .3);
const s2 = mkc({ shirtColor: '#7c2d12', accent: '#fef3c7', tag: 'GRANDPA', hatType: 'beanie', hatColor: 0x1f2937, glasses: true }, 'street', [1.2, 1.5], -.3);
const p1 = mkc({ shirtColor: '#374151', accent: '#e5e7eb', tag: 'GRANDPA', hatType: 'cap', hatColor: 0x111827, hairColor: 0xd1d5db }, 'pub', [-3.0, 1.4], .35);
const p2 = mkc({ shirtColor: '#0f766e', accent: '#ccfbf1', tag: 'GRANDPA', hairColor: 0xe5e7eb, glasses: true }, 'pub', [-.4, 1.6], -.15);
const cop = mkc({ shirtColor: '#1e3a8a', accent: '#facc15', tag: 'POLICE', hatType: 'cap', hatColor: 0x1e3a8a }, 'pub', [3.4, 1.6], -.45);
drillMesh(t1.rightHand); pintGlass(p1.rightHand); pintGlass(p2.rightHand);
const CAST = { t1, t2, t3, s1, s2, p1, p2, cop };
act(t1, 0, 'hold_front', 'angry'); act(t2, 0, 'point', 'smirk'); act(t3, 0, 'carry', 'smirk'); act(t1, 1.2, 'dig', 'angry'); act(t2, 2.2, 'point_up', 'happy'); act(t3, 3.0, 'cheer', 'happy');
act(p1, 3.5, 'talk', 'happy'); act(p2, 3.5, 'cheer', 'smirk'); act(cop, 4.0, 'idle', 'smirk');
act(s1, 6.6, 'carry', 'smirk'); act(s2, 6.6, 'point', 'smirk'); act(s1, 8.0, 'talk', 'happy');
act(t1, 9.1, 'dig', 'angry'); act(t2, 9.2, 'think', 'smirk'); act(t3, 11.1, 'cheer', 'happy'); act(t1, 11.2, 'cheer', 'happy'); act(t2, 12.4, 'point_up', 'happy');
act(cop, 13.7, 'point', 'smirk'); act(p1, 14.0, 'talk', 'happy'); act(p2, 15.4, 'cheer', 'happy'); act(cop, 15.5, 'point_up', 'smirk'); act(p1, 15.8, 'cheer', 'happy');
ANIM.push(t => { t2.root.rotation.y; });
const SHOTS = [
  shot(0, 3.5, 'vault', 'far', -.1, { fz: 1.3, fov: 58 }),
  shot(3.5, 5.1, 'pub', 'wide', -1.6, { fz: 1.5 }),
  shot(5.1, 6.9, 'pub', 'wide', -1.9, { fz: 1.5, roll0: .04 }),
  shot(6.9, 9.1, 'street', 'wide', 0, { fz: 1.3, fov: 62 }),
  shot(9.1, 11.1, 'vault', 'far', -.1, { fz: 1.3, roll0: -.04 }),
  shot(11.1, 13.7, 'vault', 'far', .4, { fz: 1.3, roll0: .04 }),
  shot(13.7, 15.5, 'pub', 'wide', 2.0, { fz: 1.2 }),
  shot(15.5, 17.31, 'pub', 'wide', -.8, { fz: 1.5, roll0: -.04 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
