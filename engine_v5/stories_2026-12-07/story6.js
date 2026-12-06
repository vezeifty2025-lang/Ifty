const BADGES = [
  { t0: .1, t1: 4.9, text: 'SURVIVED ALL THREE', color: '#ffd23f' },
  { t0: 5.1, t1: 6.5, text: 'SO WHY?', color: '#ff5a4f' },
  { t0: 6.6, t1: 10.2, text: 'A STEWARDESS', sub: 'supporting her family', color: '#5ab8ff' },
  { t0: 10.3, t1: 12.7, text: '1911', sub: 'Olympic hits a warship', color: '#ff7a8a' },
  { t0: 12.9, t1: 14.9, text: '1912', sub: 'Titanic sinks', color: '#ff5a4f' },
  { t0: 15.1, t1: 17.4, text: '1916', sub: 'Britannic hits a mine', color: '#ff7a8a' },
  { t0: 17.6, t1: 19.7, text: 'SHE LIVED', color: '#7CFC8A' },
  { t0: 19.9, t1: 21.8, text: 'AT SEA UNTIL 1950', color: '#ffd23f' }
];
const gk = mkScene('deck', 0, { bg: 0xbfe3f5, key: .95, amb: .55 });
floorP(gk, TEX.wood('#c89a64', '#b5834f', [6, 6]), 24, 16, 0); wallP(gk, TEX.sky('#4aa3e8', '#e8f4fb'), 60, 18, 0, 8, -12, 0);
{ const sea = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), M(0xffffff, T.water('#1e6fa8', '#8ed1fc', [10, 5]))); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -.8, -22); gk.add(sea); }
for (let x = -7; x <= 7; x += 1.4) cyl(gk, .05, .05, 1.1, 0xf8fafc, x, .55, -3.2); box(gk, 15, .08, .08, 0xf8fafc, 0, 1.1, -3.2); box(gk, 15, .08, .08, 0xf8fafc, 0, .6, -3.2);
lifeboat(gk, -4.6, 2.3, -4.2, 1.2, 0); lifeboat(gk, 4.8, 2.3, -4.2, 1.2, 0); lifebuoy(gk, -1.6, 1.6, -3.1, 1.4); lifebuoy(gk, 2.0, 1.6, -3.1, 1.4); funnel(gk, -2.0, 4.8, -8, 1.8, 0xf59e0b); funnel(gk, 2.4, 4.8, -8, 1.8, 0xf59e0b);
box(gk, 1.4, .9, .9, 0x7c2d12, -6.4, .45, -1.2); box(gk, 1.4, .1, .95, 0x92400e, -6.4, .95, -1.2); bench(gk, 6.0, -1.6); sign(gk, 'RMS OLYMPIC', '#1e3a8a', '#f8fafc', 0, 3.6, -3.4, 3.8, .8); place(gk, new THREE.SphereGeometry(1.1, 16, 12), M(0xfff1b8, null, 0xfde68a, 1), 8, 9, -11, { edges: false });
const g1 = mkScene('sea1', 200, { bg: 0xbfe3f5, key: .95, amb: .55 });
seaFloor(g1); wallP(g1, TEX.sky('#4aa3e8', '#e8f4fb'), 80, 18, 0, 8, -16, 0);
const olym = liner(g1, 0, 0, -.5, .8, 0x1f2937, 0, 'OLYMPIC'); const hawke = shipMesh(g1, 1, 0, 9, 1.0, 0x64748b, Math.PI / 2); const puff = sph(g1, .8, 0xffffff, 1, 2.2, 1.4, {}); for (const x of [-6, 5]) { place(g1, new THREE.ConeGeometry(.25, .5, 5), M(0xf8fafc), x, 3.5 + (x > 0 ? .5 : 0), -3, { rz: 1.57, edges: false }); }
const g2 = mkScene('night', 400, { bg: 0x0d1a33, key: .55, amb: .45, keyColor: 0x9cb7ff });
seaFloor(g2, '#0b2a52', '#2f6aa8'); wallP(g2, TEX.sky('#050a1a', '#1c2f5c'), 80, 18, 0, 8, -16, 0); stars(g2, 120, 50, 5); place(g2, new THREE.SphereGeometry(1.1, 16, 12), M(0xf8fafc, null, 0xf8fafc, 1), -8, 9, -14, { edges: false });
iceberg(g2, 6.2, -2.5, 1.6); const tit = new THREE.Group(); g2.add(tit); tit.position.set(-1.6, 0, -.5); const titanic = liner(tit, 0, 0, 0, .8, 0x111827, 0, 'TITANIC'); lifeboat(g2, -4.2, .2, 3.2, 1.0, .3); lifeboat(g2, 3.4, .2, 3.8, 1.0, -.2);
const g3 = mkScene('mine', 600, { bg: 0xcfe0f0, key: .95, amb: .55 });
seaFloor(g3); wallP(g3, TEX.sky('#4aa3e8', '#e8f4fb'), 80, 18, 0, 8, -16, 0); const brit = liner(g3, 0, 0, -1.0, .8, 0xf8fafc, 0, 'BRITANNIC'); box(brit, 1.6, .9, .05, 0x15803d, -.8, 1.6, 1.2); box(brit, .15, .6, .06, 0xf8fafc, -.8, 1.6, 1.24); box(brit, .6, .15, .06, 0xf8fafc, -.8, 1.6, 1.24);
const mine = seaMine(g3, 3.2, .2, 2.4, 1.0); const boom = place(g3, new THREE.SphereGeometry(1, 16, 12), M(0xfb923c, null, 0xf97316, 1), 3.2, 1.0, 2.2, { edges: false });
const vio = mkc({ shirtColor: '#1d4ed8', accent: '#dbeafe', tag: 'VIOLET', hairColor: 0x4a2c17 }, 'deck', [-.4, 1.5], .3);
const CAST = { vio };
act(vio, 0, 'point_up', 'happy'); act(vio, 1.7, 'cheer', 'happy'); act(vio, 3.4, 'think', 'neutral'); act(vio, 5.2, 'shrug', 'worried'); act(vio, 6.6, 'talk', 'happy'); act(vio, 8.7, 'hold_front', 'smirk');
act(vio, 17.6, 'cheer', 'happy'); act(vio, 19.8, 'wave', 'happy');
ANIM.push(t => { const u = clamp01((t - 10.3) / 1.6); hawke.position.z = 9 - (9 - 2.0) * u * u; hawke.position.y = 0; olym.rotation.z = t > 11.9 ? Math.sin((t - 11.9) * 9) * .03 * Math.max(0, 1 - (t - 11.9) / 1.2) : 0; puff.visible = t > 11.8 && t < 12.6; puff.scale.setScalar(.6 + (t - 11.8) * 2);
  const s = clamp01((t - 13.0) / 1.9); tit.rotation.z = -s * .35; tit.position.y = -s * s * 1.4; tit.position.x = -1.6 + s * 0; mine.position.y = .2 + Math.sin(t * 2.5) * .08; const bu = clamp01((t - 16.1) / .7); boom.visible = t > 16.1 && t < 17.2; boom.scale.setScalar(.1 + bu * 1.0); brit.rotation.z = t > 16.1 ? Math.min(.2, (t - 16.1) * .2) : 0; mine.visible = t < 16.1; });
const SHOTS = [
  shot(0, 3.2, 'deck', 'wide', -.4, { fz: 1.2, fov: 60 }),
  shot(3.2, 6.4, 'deck', 'wide', -.4, { fz: 1.4, roll0: .04 }),
  shot(6.4, 10.2, 'deck', 'med', -.4, { fz: 1.4 }),
  shot(10.2, 12.8, 'sea1', 'custom', 0, { a: [[-2, 4.2, 14], [0, 1.4, 1]], b: [[1.2, 3.6, 12.5], [0, 1.4, 1]], fov: 60, shake: [1.8, 1.0, .05] }),
  shot(12.8, 15.0, 'night', 'custom', 0, { a: [[3, 3.6, 14], [-1.2, 1.4, 0]], b: [[0, 3.0, 13], [-1.2, 1.2, 0]], fov: 60, roll0: .05 }),
  shot(15.0, 17.5, 'mine', 'custom', 0, { a: [[-1, 3.6, 13], [1.5, 1.2, 1]], b: [[1.2, 3.0, 11.5], [2.4, 1.0, 1.5]], fov: 60, shake: [1.2, 1.0, .06] }),
  shot(17.5, 19.8, 'deck', 'low', -.4, { fz: 1.4 }),
  shot(19.8, 21.93, 'deck', 'wide', -.4, { fz: 1.2, fov: 62 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
