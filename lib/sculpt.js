// Shared sculpting kit for the twelve gold cloths: one stage, three golds, and the formulas every statue is made of.
// Every model builds into `fig` (origin = top centre of the plinth, +x = the statue's front, +y = up).
import { createViewer, mat, cyl, ball, cone, box, plate, group, THREE } from './viewer.js';
export { mat, cyl, ball, cone, box, plate, group, THREE };

export const V = createViewer({ bg: '#050506', floor: '#0b0b0e', cam: [-13, 10, 23], look: [-0.6, 6.6, 0], exposure: 0.9 });
const gold = (c, rough) => { const m = mat(c, { metal: 1, rough }); m.side = THREE.DoubleSide; m.envMapIntensity = 1.12; return m; };
export const GOLD = gold('#f0ad26', 0.13), DEEP = gold('#d08c16', 0.19), PALE = gold('#f3c450', 0.12);
/** The second tone of a plated figure: a paler, softer gold for secondary plates. Use it on about a quarter of the surface. */
export const SATIN = gold('#f1cb66', 0.3);
/** Jewels and insets: one small point of colour per statue. */
export const jewel = (c, e) => mat(c, { metal: 0.2, rough: 0.1, emissive: e, ei: 0.9 });
export const RUBY = jewel('#c1121f', '#7a0010'), SAPPHIRE = jewel('#1f6fd0', '#0a2f7a'), EMERALD = jewel('#12a060', '#06502c'), SILVER = mat('#eef0f4', { metal: 1, rough: 0.16 }), DARK = mat('#120c05', { metal: 0.5, rough: 0.6 });
export const BASE_H = 1.7, fig = group(V.scene, [0, BASE_H, 0]);
export const v3 = (p) => (p.isVector3 ? p : new THREE.Vector3(...p)), UP = new THREE.Vector3(0, 1, 0), ZA = new THREE.Vector3(0, 0, 1);
export const shadow = (m) => { m.castShadow = m.receiveShadow = true; return m; };

/** A tube along a curve whose radius follows r(u): horns, tails, bow limbs, claws, trims. r is a number or a function of u in 0..1. */
export function taper(parent, m, pts, r, { seg = 48, rad = 12, caps = true, closed = false } = {}) {
  const curve = new THREE.CatmullRomCurve3(pts.map(v3), closed), g = new THREE.TubeGeometry(curve, seg, 1, rad, closed), pos = g.attributes.position, p = new THREE.Vector3(), c = new THREE.Vector3(), rf = typeof r === 'function' ? r : () => r;
  for (let i = 0; i <= seg; i++) { curve.getPointAt(i / seg, c); const k = rf(i / seg); for (let j = 0; j <= rad; j++) { const n = i * (rad + 1) + j; p.fromBufferAttribute(pos, n).sub(c).multiplyScalar(k).add(c); pos.setXYZ(n, p.x, p.y, p.z); } }
  g.computeVertexNormals(); const mesh = shadow(new THREE.Mesh(g, m)); parent.add(mesh);
  if (caps && !closed) { if (rf(0) > 0.04) ball(parent, m, rf(0), curve.getPointAt(0).toArray()); if (rf(1) > 0.04) ball(parent, m, rf(1), curve.getPointAt(1).toArray()); }
  return mesh;
}
/** Lathe-turned armour between two points. prof: [[t 0..1 along the limb, radius], ...]. squash flattens it sideways. */
export function lathe(parent, m, A, B, prof, squash = [1, 1], seg = 28) {
  const a = v3(A), d = v3(B).clone().sub(a), len = d.length(), g = new THREE.LatheGeometry(prof.map(([t, r]) => new THREE.Vector2(Math.max(0.001, r), t * len)), seg);
  const mesh = shadow(new THREE.Mesh(g, m)); mesh.position.copy(a); mesh.quaternion.setFromUnitVectors(UP, d.normalize()); mesh.scale.set(squash[0], 1, squash[1]); parent.add(mesh); return mesh;
}
/** A raised band round a limb at fraction t between A and B: engraved trim. */
export function ring(parent, m, A, B, t, R, r = 0.05) { const a = v3(A), b = v3(B), d = b.clone().sub(a), mesh = shadow(new THREE.Mesh(new THREE.TorusGeometry(R, r, 8, 32), m)); mesh.position.copy(a).addScaledVector(d, t); mesh.quaternion.setFromUnitVectors(ZA, d.normalize()); parent.add(mesh); return mesh; }
/** A feather or blade: pointed, bent along its length, cupped across it, with a raised centre ridge. Lies along +y, faces +z. */
export function feather(parent, m, L, W, pos, rot, { bend = 0.1, cup = 0.25, ridge = true, depth = 0.045, blunt = 0.55 } = {}) {
  const half = (t) => W * Math.pow(Math.sin(Math.PI * Math.pow(t, blunt)), 0.75), N = 18, R = [], Lf = [];
  for (let i = 0; i <= N; i++) { const t = i / N; R.push(new THREE.Vector2(half(t) + 0.004, t * L)); Lf.push(new THREE.Vector2(-half(t) - 0.004, t * L)); }
  const g = new THREE.ExtrudeGeometry(new THREE.Shape([...R, ...Lf.reverse()]), { depth, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.018, bevelSegments: 2, steps: 1 }), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), t = p.getY(i) / L; p.setZ(i, p.getZ(i) + bend * L * t * t - cup * (x * x) / Math.max(W, 0.01)); }
  g.computeVertexNormals(); const mesh = shadow(new THREE.Mesh(g, m)), gr = new THREE.Group(); gr.add(mesh);
  if (ridge) taper(gr, m === PALE ? GOLD : PALE, [0.02, 0.3, 0.6, 0.94].map((t) => [0, t * L, bend * L * t * t + depth + 0.02]), (u) => W * 0.11 * (1 - u * 0.85), { seg: 10, rad: 6, caps: false });
  gr.position.set(...pos); gr.rotation.set(...rot); parent.add(gr); return gr;
}
/** Part of a sphere shell (opens downward, faces +z) with a trim tube along its lower edge: pauldrons, knee cops, carapace plates. */
export function shell(parent, m, R, pos, rot, { phi = Math.PI, theta = 1.5, scale = [1, 1, 1], trim = PALE } = {}) {
  const g = group(parent, pos, rot), s = shadow(new THREE.Mesh(new THREE.SphereGeometry(R, 28, 16, -phi / 2, phi, 0, theta), m)); g.add(s); g.scale.set(...scale);
  if (trim) { const rr = R * Math.sin(theta), y = R * Math.cos(theta), pts = []; for (let i = 0; i <= 14; i++) { const a = -phi / 2 + (phi * i) / 14; pts.push([Math.sin(a) * rr, y, Math.cos(a) * rr]); } taper(g, trim, pts, 0.05, { seg: 28, rad: 6 }); }
  return g;
}
/** An engraved swirl: a raised spiral in the plane spanned by unit vectors u and v at point c. */
export const swirl = (parent, c, u, v, size, turns = 1.6, flip = 1) => { const pts = []; for (let i = 0; i <= 26; i++) { const a = (i / 26) * turns * 6.283, r = size * (0.12 + 0.88 * (i / 26)); pts.push([0, 1, 2].map((k) => c[k] + u[k] * Math.cos(a) * r * flip + v[k] * Math.sin(a) * r)); } return taper(parent, PALE, pts, (t) => 0.028 + 0.02 * t, { seg: 52, rad: 6 }); };
/** A squashed, turned sphere: muscle masses, bellies, skulls. */
export const blob = (parent, m, pos, scale, rot) => { const b = ball(parent, m, 1, pos, scale); if (rot) b.rotation.set(...rot); return b; };
