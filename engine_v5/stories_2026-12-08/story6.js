
const BADGES = [
  { t0: .1, t1: 1.9, text: 'THE SUN VANISHES', color: '#ffd23f' },
  { t0: 2.8, t1: 4.2, text: 'FOR 8 MINUTES', sub: 'nothing changes', color: '#5ab8ff' },
  { t0: 4.4, t1: 6.1, text: 'BUT WHY?', color: '#ff5a4f' },
  { t0: 6.3, t1: 9.3, text: 'LIGHT: 8 MIN 20 S', sub: 'to reach Earth', color: '#facc15' },
  { t0: 9.5, t1: 11.6, text: 'GRAVITY: SAME SPEED', sub: 'says physics', color: '#c4b5fd' },
  { t0: 11.8, t1: 14.9, text: 'STILL ORBITING', sub: 'an empty spot', color: '#7CFC8A' }
];
const sp = mkScene('space', 0, { bg: 0x02030a, key: .7, amb: .45, fogNear: 60, fogFar: 200 });
stars(sp, 320, 90, -25); const sun = sphM(sp, 1.9, M(0xf0a000, null, 0xf59e0b, .8), 0, 5.2, 0); const corona = sphM(sp, 2.1, M(0xf0a000, null, 0xf59e0b, .8), 0, 5.2, 0); corona.visible = false;
const earth = earthMesh(sp, 0, -3.5, 0, .9); const moon = sph(sp, .26, 0xd1d5db, 0, -3.5, 0, {});
const photon = sphM(sp, .32, M(0xffffff, null, 0xfef9c3, 1), 0, 5.2, 0); const gring = new THREE.Mesh(new THREE.TorusGeometry(1, .06, 8, 64), new THREE.MeshBasicMaterial({ color: 0xa78bfa })); gring.position.set(0, 5.2, 0); sp.add(gring);
const orbit = new THREE.Mesh(new THREE.TorusGeometry(8.7, .03, 6, 120), new THREE.MeshBasicMaterial({ color: 0x475569, transparent: true, opacity: .6 })); orbit.position.set(0, 5.2, 0); sp.add(orbit);
sign(sp, 'SUN', '#7c2d12', '#fef3c7', -3.2, 6.8, 0, 1.6, .6); sign(sp, 'EARTH', '#1e3a8a', '#e0f2fe', 3.0, -5.2, 0, 2.0, .6);
const clk = liveLabel(sp, 0, 1.3, 0, 3.6, .9, '#0b1020', '#facc15');
const pk = mkScene('park', 200, { bg: 0xbfe3ff, key: 1.05, amb: .62, fogNear: 30, fogFar: 90 });
floorP(pk, T.grass([12, 12]), 60, 60); skyDome(pk, '#2563eb', '#dbeafe', -30); const psun = sphM(pk, 2.2, M(0xf0a000, null, 0xf59e0b, .8), .5, 10, -24);
tree(pk, -6, -5, 1.6); tree(pk, 6, -6, 1.4); tree(pk, -9, -8, 1.8); tree(pk, 9.5, -9, 1.6); box(pk, 2.4, .05, 1.8, T.checker('#dc2626', '#fef2f2', [4, 3]), 0, .03, -.8); box(pk, .6, .5, .5, 0x92400e, 1.3, .3, -1.1); for (let i = 0; i < 4; i++) sph(pk, .15, [0xef4444, 0xf59e0b, 0x22c55e, 0xef4444][i], .8 + i * .25, .6, -1.1, {});
bench(pk, 4.6, -2.8); cyl(pk, .06, .06, 2.6, 0x6b7280, -4.2, 1.3, -1.6); box(pk, 1.6, .6, .06, TEX.label('PARK', '#14532d', '#fef3c7'), -4.2, 2.5, -1.6, {}); for (let i = 0; i < 8; i++) box(pk, .06, .4, .06, [0xf472b6, 0xfacc15, 0xffffff][i % 3], -6 + i * .5, .2, 1.2 + (i % 3) * .4);
const clk2 = liveLabel(pk, 0, 4.4, -2.5, 3.4, .85, '#0b1020', '#facc15');
const mia = mkc({ shirtColor: '#ec4899', accent: '#fdf2f8', tag: 'MIA', hatType: 'beanie', hatColor: 0xfacc15 }, 'park', [-1.05, 1.4], .25);
const leo = mkc({ shirtColor: '#14b8a6', accent: '#f0fdfa', tag: 'LEO', hairColor: 0x3f2a14, glasses: true }, 'park', [1.05, 1.7], -.25);
const CAST = { mia, leo };
act(mia, 0, 'idle', 'happy'); act(mia, 1.4, 'talk', 'happy'); act(mia, 3.0, 'shrug', 'smirk'); act(mia, 11.9, 'point_up', 'happy'); act(mia, 13.4, 'cheer', 'happy');
act(leo, 0, 'idle', 'happy'); act(leo, 2.0, 'wave', 'happy'); act(leo, 4.0, 'think', 'neutral'); act(leo, 11.9, 'talk', 'happy'); act(leo, 13.4, 'cheer', 'happy');
const lt = t => { const s = Math.max(0, Math.min(500, Math.round((t - 1.0) / 13.5 * 500))); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const epos = t => { const p = .028 * t; return [8.7 * Math.sin(p), 5.2 - 8.7 * Math.cos(p)]; };
ANIM.push(t => {
  const vs = clamp01((t - .9) / .35); sun.visible = t < 1.25; sun.scale.setScalar(1 + vs * .6); corona.scale.setScalar(1 + vs * 1.2);
  const [ex, ey] = epos(t); earth.position.set(ex, ey, 0); earth.rotation.y = t * .8; moon.position.set(ex + Math.cos(t * 2) * 1.5, ey + Math.sin(t * 2) * .5, Math.sin(t * 2) * 1.1);
  const [ax, ay] = epos(9.3); const pu = clamp01((t - 6.2) / 3.1); photon.visible = t > 6.2 && t < 9.4; photon.position.set(ax * pu, 5.2 + (ay - 5.2) * pu, .3);
  const gu = clamp01((t - 9.5) / 1.9); gring.visible = t > 9.5 && t < 11.5; const gr0 = Math.max(.01, 8.7 * gu); gring.scale.set(gr0, gr0, 1);
  clk.set('TIME: ' + lt(t)); clk2.set('SUN GONE: ' + lt(t)); psun.visible = t < 14.7; sun.position.y = 5.2; for (const g of [sun, corona]) g.rotation.z = t;
});
function updateWorld(t, sh) { for (const f of ANIM) f(t); if (sh.sc === 'park' && t > 14.6) { ambient.intensity = .2; keyLight.intensity = .2; } }
const SHOTS = [
  shot(0, 1.3, 'space', 'custom', 0, { a: [[-1.2, 1.5, 15], [0, 1.2, 0]], b: [[.4, 1.5, 13.5], [0, 1.2, 0]], fov: 58, shake: [.85, .4, .06] }),
  shot(1.3, 4.3, 'park', 'custom', 0, { a: [[-.4, 2.0, 7.0], [0, 1.9, 0]], b: [[.4, 2.2, 6.0], [0, 2.4, 0]], fov: 60 }),
  shot(4.3, 6.2, 'space', 'custom', 0, { a: [[1.4, 1.0, 14], [0, 1.0, 0]], b: [[-.6, 1.0, 12.5], [0, 2.4, 0]], fov: 60, roll0: .05 }),
  shot(6.2, 9.4, 'space', 'custom', 0, { a: [[-1.2, 2.8, 14], [0, 1.2, 0]], b: [[1.0, 0, 13], [.5, -.5, 0]], fov: 58 }),
  shot(9.4, 11.7, 'space', 'custom', 0, { a: [[0, 1.0, 16], [0, 1.0, 0]], b: [[0, 1.0, 13.5], [0, 1.0, 0]], fov: 60, roll0: -.04 }),
  shot(11.7, 15.24, 'park', 'custom', 0, { a: [[1.4, 2.0, 7.4], [0, 2.0, 0]], b: [[-.2, 2.4, 6.2], [0, 2.8, 0]], fov: 60 })
];
