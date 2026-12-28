// Starter project: copy this folder, rename it, then write one function per shot. t is global time in seconds.
const E = '../../engine/', { W, H, Camera, clamp, lerp, ramp, kf, kick, noise } = require(E + 'core');
const { place, blend, blink, walkFront, walkSide, xform, toScreen } = require(E + 'character'), S = require(E + 'sets'), F = require(E + 'fx');
const DUR = 4, T = { a: 0, b: 2 };                                   // shot starts: take these from timings.json
const hand = (t, k = 1) => ({ sx: noise(t * .9, 1) * 5 * k, sy: noise(t * .8, 2) * 4 * k, roll: noise(t * .5, 3) * .004 * k });
function walk(c, t) {
  const cm = new Camera({ x: -.1, y: lerp(.45, .85, ramp(t, 0, 2)), z: .1, pitch: lerp(.16, .06, ramp(t, 0, 2)), f: 1, ...hand(t) }); S.corridor(c, cm);
  place(c, cm, 'meera', { x: -1.4, z: 3.7 }, { exp: 'sly', yaw: .8, bodyYaw: .5, blink: blink(t, [.8]) }, { sun: .3 });
  const w = walkFront(t * 1.95); place(c, cm, 'hero', { x: .1, z: 3.2 - .7 * t }, { exp: 'neutral', ...w, pack: 1, headY: -w.bob * .35, blink: blink(t, [1.1]) }, { sun: .9 }); F.motes(c, t);
}
function react(c, t) {
  const u = t - T.b, cm = new Camera({ x: -.05, y: 1, z: 2 - lerp(1.5, 1.25, ramp(u, 0, 2)), yaw: .1, pitch: .035, f: 1.38, ...hand(t, .8) }); S.corridor(c, cm, { blur: 9 });
  place(c, cm, 'hero', { x: .1, z: 2 }, { exp: blend('neutral', 'smile', ramp(u, .4, .8)), pack: 1, yaw: lerp(-.3, .1, ramp(u, .2, .7)), blush: ramp(u, .5, .9), blink: blink(u, [.3, 1.6]) }, { sun: .5 }); F.motes(c, t);
}
const SHOTS = [[T.a, walk], [T.b, react]];
function draw(cv, c, f) { const t = f / 30; let s = SHOTS[0]; for (const q of SHOTS) if (t >= q[0] - 1e-6) s = q; c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.filter = 'none'; c.clearRect(0, 0, W, H); s[1](c, t); F.grade(cv, c, f, s[2]); }
module.exports = { DUR, T, SHOTS, draw };
