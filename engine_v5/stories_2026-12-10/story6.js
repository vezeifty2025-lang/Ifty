const BADGES = [
  { t0: .1, t1: 4.3, text: 'WINDOW SHADES UP', sub: 'takeoff and landing', color: '#5ab8ff' },
  { t0: 4.4, t1: 5.9, text: 'JUST A RULE?', color: '#ffd23f' },
  { t0: 6.0, t1: 6.7, text: 'SO WHY?', color: '#ff5a4f' },
  { t0: 6.8, t1: 9.5, text: 'RISKIEST MOMENTS', color: '#ff7a8a' },
  { t0: 9.6, t1: 13.0, text: 'EYES ADJUST TO LIGHT', color: '#7CFC8A' },
  { t0: 13.1, t1: 16.4, text: 'CREW SPOTS FIRE / SMOKE', color: '#fb923c' },
  { t0: 16.5, t1: 19.7, text: 'AIRLINE PRACTICE', sub: 'not an FAA rule', color: '#ffd23f' }
];
function cabin(id, ox, view) { const g = mkScene(id, ox, { bg: 0xe2e8f0, key: 1.0, amb: .7, fogNear: 30, fogFar: 80 }); cabinShell(g, 30); cabinSeats(g, -1.5, 9);
  const sky = view === 'fire' ? TEX.sky('#7c2d12', '#fb923c') : TEX.sky('#38bdf8', '#e0f2fe'); box(g, .08, 1.5, 1.2, sky, -3.82, 2.2, 1.2, { edges: false }); box(g, .12, 1.7, 1.4, 0xcbd5e1, -3.84, 2.2, 1.2);
  if (view === 'fire') { for (let i = 0; i < 4; i++) sph(g, .28 + i * .05, 0x6b7280, -3.7, 2.3 + i * .12, .9 + i * .25, {}); glow(g, .08, .5, .5, 0xf97316, -3.7, 1.8, 1.2, 0xf97316, 1.2); }
  sign(g, 'SEAT BELT', '#0f172a', '#4ade80', 0, 3.6, -1.0, 1.4, .3); return g; }
const c1 = cabin('cab', 0, 'sky'); const shade1 = box(c1, .1, 1.5, 1.2, 0xe5e7eb, -3.72, 2.2, 1.2);
const kim1 = mkc({ shirtColor: '#1d4ed8', accent: '#eff6ff', tag: 'KIM', hairColor: 0x7c2d12 }, 'cab', [-1.3, 1.8], -.5);
const rw = mkScene('rw', 200, { bg: 0xbfe3ff, key: 1.05, amb: .62, fogNear: 30, fogFar: 80 }); runway(rw, 60, 40); skyDome(rw, '#3b82f6', '#e0f2fe', -30); mountain(rw, -10, -14, 6, 6, 0x64748b);
const jet = airplane(rw, -1.2, 1.2, 0, 1.0, 0); sign(rw, 'TAKEOFF', '#14532d', '#f0fdf4', -2.4, 3.0, 1.0, 1.8, .45); sign(rw, 'LANDING', '#7f1d1d', '#fef2f2', 2.2, 3.0, 1.0, 1.8, .45); shaft(rw, 0, 6, -3, .4);
const c2 = cabin('cab2', 400, 'fire'); const kim2 = mkc({ shirtColor: '#1d4ed8', accent: '#eff6ff', tag: 'KIM', hairColor: 0x7c2d12 }, 'cab2', [-1.3, 1.8], -.5);
const lb = labRoom('lab', 600, 'CABIN LAB', ['EYES ADJUST', '#4ade80'], ['FAA?', '#f87171']); sign(lb, 'AIRLINE PRACTICE', '#14532d', '#f0fdf4', .2, 1.8, 1.4, 3.0, .6); sign(lb, 'NOT AN FAA RULE', '#7f1d1d', '#fef2f2', .2, 1.1, 1.4, 3.0, .5);
const kim3 = mkc({ shirtColor: '#1d4ed8', accent: '#eff6ff', tag: 'KIM', hairColor: 0x7c2d12 }, 'lab', [-1.6, 2.8], .3);
const CAST = { kim1, kim2, kim3 };
act(kim1, 0, 'talk', 'happy'); act(kim1, 2.2, 'point', 'happy'); act(kim1, 4.4, 'shrug', 'smirk'); act(kim1, 6.0, 'think', 'worried');
act(kim2, 0, 'idle', 'neutral'); act(kim2, 9.7, 'point', 'happy'); act(kim2, 13.2, 'point_up', 'shocked');
act(kim3, 0, 'idle', 'neutral'); act(kim3, 16.6, 'point', 'happy'); act(kim3, 18.2, 'shrug', 'happy');
ANIM.push(t => { shade1.position.y = 2.2 + ez((t - 2.0) / .8) * 1.3; jet.position.x = -1.2 + (t > 6.8 ? Math.min(1, (t - 6.8) / 2.7) * .8 : 0); jet.position.y = 1.2 + (t > 8.0 ? Math.min(1, (t - 8.0) / 1.5) * .6 : 0); jet.rotation.z = t > 8 ? .12 : 0; });
const SHOTS = [
  sh(0, 4.4, 'cab', [[1.2, 2.4, 7.8], [-2.2, 1.9, 1.2]], [[.6, 2.4, 7.0], [-2.2, 1.9, 1.2]], 66, { shake: [2.6, .3, .03] }),
  sh(4.4, 6.8, 'cab', [[.4, 2.2, 6.8], [-2.4, 1.8, 1.4]], [[.0, 2.2, 6.2], [-2.4, 1.8, 1.4]], 64, { roll0: .05 }),
  sh(6.8, 9.6, 'rw', [[.0, 2.4, 10.0], [-.4, 1.8, 0]], [[.2, 2.4, 9.0], [-.2, 1.9, 0]], 68),
  sh(9.6, 13.1, 'cab2', [[1.0, 2.4, 7.4], [-2.2, 1.9, 1.2]], [[.6, 2.4, 6.6], [-2.4, 1.9, 1.2]], 66, { roll0: -.04 }),
  sh(13.1, 16.5, 'cab2', [[-.6, 2.3, 6.8], [-2.1, 2.0, 1.3]], [[-.8, 2.3, 6.2], [-2.2, 2.0, 1.3]], 68),
  sh(16.5, 19.9, 'lab', [[.0, 2.6, 9.0], [-.2, 1.6, 1.6]], [[.2, 2.4, 8.2], [-.1, 1.6, 1.6]], 68)
];
function updateWorld(t, sh) { for (const f of ANIM) f(t); }
