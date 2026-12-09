const BADGES = [
  { t0: .1, t1: 5.2, text: 'KETCHUP WON\'T POUR', sub: 'then it floods', color: '#ff7a8a' },
  { t0: 5.3, t1: 5.7, text: 'BUT WHY?', color: '#ff5a4f' },
  { t0: 5.8, t1: 11.5, text: 'SHAKE IT = RUNNIER', sub: 'rest = thick again', color: '#ffd23f' },
  { t0: 11.6, t1: 14.1, text: 'SHEAR THINNING', color: '#5ab8ff' },
  { t0: 14.2, t1: 17.5, text: 'SHAKE CLOSED, THEN TAP', color: '#7CFC8A' },
  { t0: 17.6, t1: 20.5, text: 'TOO HARD = FLOOD', color: '#fb923c' }
];
function kitchen(id, ox) { const g = mkScene(id, ox, { bg: 0xfde8c8, key: 1.05, amb: .62, fogNear: 25, fogFar: 70 });
  room(g, TEX.wood('#c68a4e', '#a9703a', [5, 5]), TEX.wall('#fcd9a8', [4, 2]));
  box(g, 7.0, 1.0, 1.4, 0x92400e, 0, .5, -2.6); box(g, 7.0, .1, 1.5, 0xe7e5e4, 0, 1.05, -2.6); windowSky(g, -2.8, 3.4, -3.5, 2.2, 1.6, '#60a5fa', '#e0f2fe'); poster(g, ['DINER', 'FRIES'], '#fef3c7', '#9a3412', 3.0, 3.3, -3.5, 1.3, 1.7, 0); shelf(g, 0, 2.5, -3.4, 5, 2.0); plant(g, 4.6, -1.6, 1.2); shaft(g, 2, 5.4, -2, .4);
  box(g, 3.2, .7, 1.8, T.stripes('#ef4444', '#fef2f2', [4, 1]), .2, .35, 1.2); cyl(g, .6, .6, .06, 0xffffff, .0, .76, 1.2); for (let i = 0; i < 6; i++) box(g, .08, .5, .08, 0xfacc15, -.2 + i * .1, 1.0, 1.1, { rz: .3 - i * .1 }); return g; }
const k1 = kitchen('kit1', 0); const bt1 = bottleMesh(k1, 1.2, 1.2, 1.0, 1.3, 0xdc2626, 'KETCHUP');
const tom1 = mkc({ shirtColor: '#22c55e', accent: '#f0fdf4', tag: 'TOM', hairColor: 0x7c2d12 }, 'kit1', [-1.6, 2.6], .3);
const lb = labRoom('lab', 200, 'THICK LAB', ['RESTING: THICK', '#f87171'], ['SHAKEN: RUNNY', '#4ade80']);
box(lb, 1.2, .9, 1.2, 0x64748b, -.2, .45, 1.2); cyl(lb, .45, .4, .8, 0xe0f2fe, -.2, 1.3, 1.2, { edges: false }); const blobA = sph(lb, .38, 0xdc2626, -.2, 1.35, 1.2);
box(lb, 1.2, .9, 1.2, 0x64748b, 1.8, .45, 1.2); cyl(lb, .45, .4, .8, 0xe0f2fe, 1.8, 1.3, 1.2, { edges: false }); const blobB = sph(lb, .38, 0xdc2626, 1.8, 1.35, 1.2);
sign(lb, 'AT REST', '#7f1d1d', '#fef2f2', -.2, 2.4, 1.2, 1.4, .4); sign(lb, 'SHAKEN', '#14532d', '#f0fdf4', 1.8, 2.4, 1.2, 1.4, .4);
const tom2 = mkc({ shirtColor: '#22c55e', accent: '#f0fdf4', tag: 'TOM', hairColor: 0x7c2d12 }, 'lab', [-1.9, 2.8], .3);
const k2 = kitchen('kit2', 400); const bt2 = bottleMesh(k2, 1.0, 1.4, 1.0, 1.3, 0xdc2626, 'KETCHUP'); const flood = sph(k2, .5, 0xdc2626, 0, .9, 1.2); flood.scale.set(.1, .05, .1);
const tom3 = mkc({ shirtColor: '#22c55e', accent: '#f0fdf4', tag: 'TOM', hairColor: 0x7c2d12 }, 'kit2', [-1.6, 2.6], .3);
const CAST = { tom1, tom2, tom3 };
act(tom1, 0, 'shrug', 'angry'); act(tom1, 2.8, 'facepalm', 'worried'); act(tom1, 5.3, 'think', 'worried');
act(tom2, 0, 'idle', 'neutral'); act(tom2, 5.9, 'point', 'happy'); act(tom2, 9.5, 'talk', 'happy'); act(tom2, 11.6, 'point_up', 'smirk');
act(tom3, 0, 'idle', 'neutral'); act(tom3, 14.3, 'point', 'happy'); act(tom3, 17.6, 'panic', 'shocked');
ANIM.push(t => {
  bt1.rotation.z = t < 3 ? Math.PI - .2 : Math.PI - .2 + Math.sin(t * 6) * .08; bt1.position.y = t < 3 ? 2.2 : 2.2 + Math.sin(t * 6) * .05;
  const sh = t > 6.5 && t < 11.5 ? Math.sin(t * 14) * .08 : 0; blobB.position.x = 1.8 + sh; blobB.scale.set(1 + (t > 6.5 ? .25 : 0) + sh, 1 - (t > 6.5 ? .2 : 0), 1);
  bt2.rotation.z = t < 14.3 ? 0 : (t < 17.6 ? Math.sin(t * 9) * .15 : Math.PI - .3); bt2.position.y = t < 17.6 ? 1.4 : 2.1; const f = ez((t - 17.7) / 1.4); flood.scale.set(.1 + f * 2.2, .05 + f * .5, .1 + f * 1.4);
});
const SHOTS = [
  sh(0, 3.0, 'kit1', [[-.2, 2.8, 9.4], [-.1, 1.9, 1.4]], [[.1, 2.8, 8.6], [-.1, 1.9, 1.4]], 68, { shake: [2.6, .3, .03] }),
  sh(3.0, 5.8, 'kit1', [[.5, 2.6, 8.2], [.0, 1.7, 1.6]], [[.0, 2.4, 7.4], [-.2, 1.7, 1.6]], 68, { roll0: .05 }),
  sh(5.8, 9.5, 'lab', [[.0, 2.8, 9.2], [-.1, 1.5, 1.6]], [[.3, 2.6, 8.4], [.1, 1.5, 1.6]], 68),
  sh(9.5, 14.2, 'lab', [[.9, 2.4, 7.0], [.8, 1.5, 1.2]], [[1.0, 2.2, 6.2], [.9, 1.5, 1.2]], 62, { roll0: -.05 }),
  sh(14.2, 17.6, 'kit2', [[-.2, 2.8, 9.4], [-.2, 1.8, 1.4]], [[.1, 2.8, 8.6], [-.1, 1.8, 1.4]], 68),
  sh(17.6, 20.7, 'kit2', [[-.3, 2.6, 8.8], [-.5, 1.5, 1.2]], [[-.5, 2.4, 8.0], [-.5, 1.5, 1.2]], 68, { roll0: .05 })
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
