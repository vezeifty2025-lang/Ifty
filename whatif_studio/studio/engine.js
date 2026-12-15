// One-Twist style 3D toy engine v2 (Three.js) — soft clay look, AO, bloom, DOF
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const W = 1920, H = 1080;
export const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.82;
renderer.outputColorSpace = THREE.SRGBColorSpace;

export const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.5;
export const cam = new THREE.PerspectiveCamera(35, W / H, 0.05, 120);

// ---------- post ----------
export const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, cam));
const gtao = new GTAOPass(scene, cam, W, H);
gtao.updateGtaoMaterial({ radius: 0.45, distanceExponent: 1.4, thickness: 1.2, scale: 1.1, samples: 8 });
gtao.blendIntensity = 0.9; composer.addPass(gtao);
export const bokeh = new BokehPass(scene, cam, { focus: 4, aperture: 0.0025, maxblur: 0.008 });
composer.addPass(bokeh);
export const bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), 0.35, 0.3, 0.96);
composer.addPass(bloom);
composer.addPass(new OutputPass());
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, vig: { value: 0.38 }, warm: { value: 0.0 } },
  vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform sampler2D tDiffuse;uniform float vig,warm;varying vec2 vUv;
  void main(){vec4 c=texture2D(tDiffuse,vUv);vec2 d=vUv-.5;float v=1.-dot(d,d)*vig*2.2;
  c.rgb*=v;c.r+=warm;c.b-=warm*.6;c.rgb=mix(vec3(dot(c.rgb,vec3(.299,.587,.114))),c.rgb,1.42);c.rgb=(c.rgb-.5)*1.08+.5;gl_FragColor=c;}`
});
composer.addPass(grade);

// ---------- materials ----------
const matCache = {};
export function clay(color, rough = 0.62, extra = {}) {
  const k = color + rough + JSON.stringify(extra);
  if (!matCache[k]) matCache[k] = new THREE.MeshPhysicalMaterial({ color, roughness: Math.max(0.12, rough * 0.55), metalness: 0, clearcoat: 0.55, clearcoatRoughness: 0.12, sheen: 0.3, sheenRoughness: 0.6, sheenColor: new THREE.Color('#ffd6ff'), ...extra });
  return matCache[k];
}
export const glow = (c, i = 3) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: i });
export function mesh(geo, mat, pos = [0, 0, 0], parent = scene, scl, rot) {
  const o = new THREE.Mesh(geo, mat); o.position.set(...pos);
  if (scl) o.scale.set(...scl); if (rot) o.rotation.set(...rot);
  o.castShadow = o.receiveShadow = true; parent.add(o); return o;
}
export const rbox = (w, h, d, r = 0.05) => new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2, h / 2, d / 2));
export const sph = (r, ws = 40, hs = 30) => new THREE.SphereGeometry(r, ws, hs);
export const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 10, 24);
export const cyl = (a, b, h, s = 28) => new THREE.CylinderGeometry(a, b, h, s);

// ---------- characters ----------
function tube(points, r, mat, parent) {
  const c = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  return mesh(new THREE.TubeGeometry(c, 24, r, 10), mat, [0, 0, 0], parent);
}
function arm(parent, side, top, skin) {
  const sh = new THREE.Group(); sh.position.set(0.40 * side, 1.62, 0); parent.add(sh);
  mesh(cap(0.105, 0.30), clay(top, 0.85), [0, -0.2, 0], sh);
  const el = new THREE.Group(); el.position.set(0, -0.42, 0); sh.add(el);
  mesh(cap(0.1, 0.26), clay(top, 0.85), [0, -0.16, 0], el);
  mesh(cyl(0.115, 0.125, 0.07), clay(top, 0.9), [0, -0.33, 0], el);
  const hand = new THREE.Group(); hand.position.set(0, -0.44, 0); el.add(hand);
  mesh(sph(0.1), clay(skin, 0.5), [0, 0, 0], hand, [1, 1.1, 0.85]);
  mesh(sph(0.045), clay(skin, 0.5), [-0.07 * side, 0.03, 0.05], hand);
  return { sh, el, hand };
}
export function makeChar(o = {}) {
  const c = Object.assign({ skin: '#f3efe9', top: '#f0782b', pants: '#e6e8ef', shoe: '#f7f7f7', headR: 0.62, hair: null, hairCol: '#2a2230', glasses: false, stache: false, hood: true, eyeCol: '#2b1d18', browCol: '#3b2a24', beard: false, tee: false, bald: false }, o);
  const root = new THREE.Group(); scene.add(root);
  const hips = new THREE.Group(); hips.position.y = 0.92; root.add(hips);
  const body = new THREE.Group(); hips.add(body); body.position.y = -0.92;
  // torso (lathe)
  const prof = [[0, 0.88], [0.33, 0.9], [0.4, 1.0], [0.41, 1.3], [0.39, 1.55], [0.32, 1.7], [0.16, 1.78], [0, 1.79]].map(p => new THREE.Vector2(p[0], p[1]));
  const torso = mesh(new THREE.LatheGeometry(prof, 40), clay(c.top, 0.88), [0, 0, 0], body, [1, 1, 0.78]);
  if (c.hood) {
    mesh(new THREE.TorusGeometry(0.22, 0.085, 14, 40), clay(c.top, 0.9), [0, 1.74, -0.06], body, [1, 1, 1], [Math.PI / 2.3, 0, 0]);
    mesh(sph(0.27), clay(c.top, 0.9), [0, 1.78, -0.22], body, [1, 0.8, 0.6]);
    for (const s of [-1, 1]) { tube([[0.07 * s, 1.72, 0.27], [0.08 * s, 1.55, 0.31], [0.085 * s, 1.42, 0.31]], 0.012, clay('#ffffff', 0.6), body); mesh(cyl(0.018, 0.018, 0.05, 10), clay('#dddddd', 0.4), [0.085 * s, 1.39, 0.31], body); }
    mesh(rbox(0.46, 0.2, 0.06, 0.03), clay(c.top, 0.9), [0, 1.08, 0.3], body);
  }
  if (c.tee) { mesh(rbox(0.16, 0.16, 0.02, 0.01), glow('#c9f03a', 0.4), [0, 1.42, 0.315], body); }
  // legs
  const legs = [];
  for (const s of [-1, 1]) {
    const hip = new THREE.Group(); hip.position.set(0.15 * s, 0.92, 0); root.add(hip);
    mesh(cap(0.12, 0.34), clay(c.pants, 0.85), [0, -0.22, 0], hip);
    const knee = new THREE.Group(); knee.position.set(0, -0.44, 0); hip.add(knee);
    mesh(cap(0.115, 0.26), clay(c.pants, 0.85), [0, -0.17, 0], knee);
    const foot = new THREE.Group(); foot.position.set(0, -0.38, 0.0); knee.add(foot);
    mesh(sph(0.14), clay(c.shoe, 0.5), [0, 0.02, 0.06], foot, [0.85, 0.62, 1.35]);
    mesh(rbox(0.22, 0.05, 0.36, 0.02), clay('#b9bcc8', 0.7), [0, -0.05, 0.06], foot);
    legs.push({ hip, knee, foot });
  }
  const armsL = arm(body, -1, c.top, c.skin), armsR = arm(body, 1, c.top, c.skin);
  mesh(cyl(0.065, 0.07, 0.22), clay(c.skin, 0.55), [0, 1.86, 0], body);
  // head
  const head = new THREE.Group(); head.position.set(0, 2.42, 0); body.add(head);
  const R = c.headR;
  mesh(sph(R, 64, 48), clay(c.skin, 0.5, { clearcoat: 0.08 }), [0, 0, 0], head, [1, 0.97, 0.96]);
  const eyeMat = new THREE.MeshPhysicalMaterial({ color: c.eyeCol, roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.05 });
  const eyes = [], lids = [], brows = [];
  for (const s of [-1, 1]) {
    const eg = new THREE.Group(); eg.position.set(0.22 * s, 0.02, R * 0.92); head.add(eg);
    eg.rotation.y = s * 0.36;
    const e = mesh(sph(0.125, 32, 24), eyeMat, [0, 0, 0], eg, [0.8, 1.15, 0.45]);
    mesh(sph(0.036, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffffff' }), [0.03, 0.055, 0.05], eg);
    eyes.push(eg);
    const bg = new THREE.Group(); bg.position.set(0.22 * s, 0.21, R * 0.92); head.add(bg);
    bg.rotation.y = s * 0.36;
    tube([[-0.09, -0.01, 0], [0, 0.015, 0.012], [0.09, -0.01, 0]], 0.022, clay(c.browCol, 0.7), bg);
    brows.push(bg);
  }
  // mouth: smile arc + open ellipse
  const mouth = new THREE.Group(); mouth.position.set(0, -0.2, R * 0.93); head.add(mouth);
  mouth.rotation.x = 0.3;
  const smile = tube([[-0.07, 0.02, 0], [0, -0.03, 0.008], [0.07, 0.02, 0]], 0.014, clay('#5b2b24', 0.6), mouth);
  const open = mesh(sph(0.07, 24, 18), clay('#5a1f22', 0.7), [0, -0.01, -0.01], mouth, [1, 0.1, 0.35]);
  const tongue = mesh(sph(0.04, 16, 12), clay('#d8676a', 0.7), [0, -0.035, 0.0], mouth, [1, 0.5, 0.4]);
  // hair / extras
  if (c.hair === 'spiky') {
    mesh(new THREE.SphereGeometry(R * 1.035, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.36), clay(c.hairCol, 0.75), [0, 0.02, -0.02], head);
    for (let i = 0; i < 7; i++) mesh(new THREE.ConeGeometry(0.11, 0.26, 16), clay(c.hairCol, 0.75), [-0.33 + i * 0.11, R * 0.93 - Math.abs(i - 3) * 0.03, 0.08], head, [1, 1, 1], [0.35, 0, (i - 3) * 0.14]);
  }
  if (c.hair === 'bun') {
    mesh(new THREE.SphereGeometry(R * 1.04, 48, 32, 0, Math.PI * 2, 0, Math.PI * 0.42), clay(c.hairCol, 0.7), [0, 0.03, -0.03], head);
    mesh(sph(0.22), clay(c.hairCol, 0.7), [0.05, R + 0.12, -0.08], head);
    mesh(sph(R * 1.0, 40, 30), clay(c.hairCol, 0.7), [0, -0.05, -0.12], head, [1.02, 0.9, 0.9]);
    tube([[-0.3, 0.45, 0.4], [-0.1, 0.32, 0.55], [0.12, 0.44, 0.48]], 0.05, clay(c.hairCol, 0.7), head);
  }
  if (c.bald) for (const s of [-1, 1]) mesh(sph(0.2), clay('#d9d4ce', 0.9), [s * (R - 0.02), 0.08, -0.05], head, [0.55, 0.85, 1]);
  if (c.glasses) {
    const gm = clay('#4a2e22', 0.4);
    for (const s of [-1, 1]) { const r = mesh(new THREE.TorusGeometry(0.15, 0.014, 10, 40), gm, [0.21 * s, 0.03, R * 0.98], head, [1, 0.75, 1]); }
    mesh(cyl(0.01, 0.01, 0.12, 8), gm, [0, 0.06, R * 0.99], head, [1, 1, 1], [0, 0, Math.PI / 2]);
  }
  if (c.stache) { mesh(cap(0.055, 0.2), clay(c.stacheCol || '#cfc9c2', 0.9), [0, -0.13, R * 0.95], head, [1, 1, 0.7], [0, 0, Math.PI / 2]); }
  // ears
  for (const s of [-1, 1]) mesh(sph(0.09), clay(c.skin, 0.5), [s * R * 0.98, 0.0, 0], head, [0.45, 0.9, 0.7]);
  const ch = { root, hips, body, head, eyes, brows, mouth, smile, open, tongue, legs, armL: armsL, armR: armsR, cfg: c, talk: 0, mood: 'neutral' };
  return ch;
}

// mood: [browL rotZ, browR rotZ, browY, lid(0 open .. 1 closed), smile curvature sign]
const MOODS = {
  neutral: [0, 0, 0, 0.1, 1], happy: [0.1, -0.1, 0.03, 0.15, 1.3], smug: [-0.15, 0.25, -0.02, 0.45, 0.8],
  angry: [-0.45, 0.45, -0.05, 0.35, -1], shocked: [0.15, -0.15, 0.08, 0, -0.2], sad: [0.35, -0.35, 0.02, 0.3, -1],
  nervous: [0.3, -0.3, 0.04, 0.12, -0.4], panic: [0.4, -0.4, 0.09, 0, -1], love: [0.2, -0.2, 0.05, 0.35, 1.4]
};
export function pose(ch, t, { mood = 'neutral', talk = 0, blinkPh = 0, look = [0, 0] } = {}) {
  const m = MOODS[mood];
  ch.brows[0].rotation.z = m[0]; ch.brows[1].rotation.z = m[1];
  ch.brows[0].position.y = ch.brows[1].position.y = 0.21 + m[2];
  const bl = ((t + blinkPh) % 3.3) < 0.13 ? 1 : 0;
  const lid = Math.max(m[3], bl);
  const big = mood === 'shocked' || mood === 'panic' ? 1.12 : 1; ch.eyes.forEach(e => { e.scale.set(big, big * Math.max(0.08, 1 - lid * 0.75), 1); });
  ch.head.rotation.y += look[0]; ch.head.rotation.x += look[1];
  const curv = m[4];
  ch.smile.scale.set(1, curv, 1); ch.smile.visible = talk < 0.15;
  ch.open.visible = ch.tongue.visible = talk >= 0.15 || mood === 'shocked' || mood === 'panic';
  const op = Math.max(talk, mood === 'shocked' ? 0.6 : mood === 'panic' ? 0.8 : 0);
  ch.open.scale.set(1 - op * 0.15, 0.15 + op * 0.85, 0.35);
  ch.tongue.visible = op > 0.4;
}
export function resetRig(ch) {
  ch.head.rotation.set(0, 0, 0); ch.body.rotation.set(0, 0, 0); ch.hips.position.y = 0.92; ch.body.position.y = -0.92;
  for (const a of [ch.armL, ch.armR]) { a.sh.rotation.set(0, 0, 0); a.el.rotation.set(0, 0, 0); }
  for (const l of ch.legs) { l.hip.position.y = 0.92; l.hip.rotation.set(0, 0, 0); l.knee.rotation.set(0, 0, 0); l.foot.rotation.set(0, 0, 0); }
  ch.armL.sh.rotation.z = -0.12; ch.armR.sh.rotation.z = 0.12;
}
export function idle(ch, t, ph = 0) {
  ch.body.rotation.z = Math.sin(t * 1.4 + ph) * 0.015; ch.head.rotation.z += Math.sin(t * 1.1 + ph) * 0.025;
  ch.body.position.y = -0.92 + Math.sin(t * 2.2 + ph) * 0.008;
  ch.armL.el.rotation.x = -0.1 - Math.sin(t * 1.4 + ph) * 0.03; ch.armR.el.rotation.x = -0.1 - Math.sin(t * 1.4 + ph + 1) * 0.03;
}
export function walk(ch, t, sp = 7) {
  const s = Math.sin(t * sp);
  ch.legs[0].hip.rotation.x = s * 0.45; ch.legs[1].hip.rotation.x = -s * 0.45;
  ch.legs[0].knee.rotation.x = Math.max(0, -s) * 0.6; ch.legs[1].knee.rotation.x = Math.max(0, s) * 0.6;
  ch.armL.sh.rotation.x = -s * 0.4; ch.armR.sh.rotation.x = s * 0.4; ch.armL.el.rotation.x = ch.armR.el.rotation.x = -0.35;
  ch.body.position.y = -0.92 + Math.abs(Math.cos(t * sp)) * 0.045; ch.body.rotation.z = s * 0.03;
}
export function sit(ch) {
  ch.hips.position.y = 0.62; ch.body.position.y = -0.92;
  for (const l of ch.legs) { l.hip.position.y = 0.62; l.hip.rotation.x = -1.5; l.knee.rotation.x = 1.5; }
}
export const ease = t => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
export const lerp = (a, b, t) => a + (b - a) * t;
export const seg = (t, a, b) => ease((t - a) / (b - a));
export function shot(pos, look, focusDist, ap = 0.0025) {
  cam.position.set(...pos); cam.lookAt(...look);
  bokeh.uniforms.focus.value = focusDist ?? cam.position.distanceTo(new THREE.Vector3(...look));
  bokeh.uniforms.aperture.value = ap;
}
export { THREE };
