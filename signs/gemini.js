// The Gemini cloth in its object form, after the Saint Cloth Myth EX statue: a bust with no legs.
// Engraved foot plates, a flared column of three mirror lames under a scroll belt, an angular chest block, a bar of banded upper arms,
// and four raised arms made from the leg armour: a teardrop knee guard, a smooth calf, a box gauntlet with a flared cuff, a clawed hand.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, UP, v3, shadow, taper, lathe, ring, feather, swirl, ball, plate, group, blob, mat, THREE } from '../lib/sculpt.js';

const hang = (par, m, L, W, pos, yaw, tilt = 0.2, o = {}) => { const g = group(par, pos, [0, yaw, 0]); feather(g, m, L, W, [0, 0, 0], [-tilt, 0, Math.PI], o); return g; };
const rise = (par, m, L, W, pos, yaw, tilt = 0.15, o = {}) => { const g = group(par, pos, [0, yaw, 0]); feather(g, m, L, W, [0, 0, 0], [tilt, 0, 0], o); return g; };
const hoop = (par, m, R, r, y, sx = 1, sz = 1) => { const t = shadow(new THREE.Mesh(new THREE.TorusGeometry(R, r, 10, 48), m)); t.rotation.x = Math.PI / 2; t.scale.set(sx, sz, 1); t.position.y = y; par.add(t); return t; };
const SATIN = PALE.clone(); SATIN.color.set('#f1cb66'); SATIN.roughness = 0.34;          // the smooth leg armour is a paler, softer gold on the statue
const GEM = mat('#c1121f', { metal: 0.2, rough: 0.12, emissive: '#7a0010', ei: 0.9 }), SILVER = mat('#eef0f4', { metal: 1, rough: 0.18 }), DARK = mat('#120c05', { metal: 0.5, rough: 0.6 });
/** An angular armour block from A to B: a box whose cross-section goes from half-sizes a (at A) to b (at B). Flat faces, hard edges, gold trims on the long edges. */
function block(par, m, A, B, a, b, trim = PALE) {
  const p0 = v3(A), d = v3(B).clone().sub(p0), len = d.length(), g = new THREE.BoxGeometry(2, len, 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const top = p.getY(i) > 0; p.setXYZ(i, p.getX(i) * (top ? b[0] : a[0]), p.getY(i) + len / 2, p.getZ(i) * (top ? b[1] : a[1])); }
  g.computeVertexNormals(); const gr = group(par, p0.toArray()); gr.quaternion.setFromUnitVectors(UP, d.normalize()); gr.add(shadow(new THREE.Mesh(g, m)));
  if (trim) for (const [qx, qz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) taper(gr, trim, [[qx * a[0], 0, qz * a[1]], [qx * b[0], len, qz * b[1]]], 0.04, { seg: 4, rad: 6 });
  return gr;
}
/** A faceted lathe: flat panels with hard edges, for gauntlets and cuffs. */
function facet(par, m, A, B, prof, seg = 6, squash = [1, 1]) { const mesh = lathe(par, m, A, B, prof, squash, seg); mesh.geometry = mesh.geometry.toNonIndexed(); mesh.geometry.computeVertexNormals(); return mesh; }
/** A clawed gauntlet hand: fingers run along d and curl toward c; w is the spread axis (the thumb side). */
function hand(par, H, d, w, c, k = 1) {
  const h = v3(H), dv = v3(d).clone().normalize(), wv = v3(w).clone().normalize(), cv = v3(c).clone().normalize(), at = (o, a, b, q) => o.clone().addScaledVector(dv, a * k).addScaledVector(cv, b * k).addScaledVector(wv, q * k).toArray();
  blob(par, DEEP, at(h, 0.16, 0, 0), [0.34 * k, 0.36 * k, 0.38 * k]); plate(par, GOLD, [[-0.34, 0], [0.34, 0], [0.3, 0.5], [-0.3, 0.5]].map(([x, y]) => [x * k, y * k]), 0.1 * k, at(h, 0.02, -0.2, 0), null).quaternion.setFromUnitVectors(UP, dv);
  for (let q = 0; q < 4; q++) { const o = (q - 1.5) * 0.17, L = 1 - Math.abs(q - 1.3) * 0.12; taper(par, GOLD, [at(h, 0.3, 0.02, o), at(h, 0.3 + 0.46 * L, 0.1, o * 1.15), at(h, 0.3 + 0.74 * L, 0.38, o * 1.25), at(h, 0.3 + 0.66 * L, 0.7, o * 1.2)], (u) => (0.105 - 0.05 * u) * k, { seg: 10, rad: 6 }); ball(par, PALE, 0.09 * k, at(h, 0.3 + 0.46 * L, 0.06, o * 1.15)); ball(par, PALE, 0.075 * k, at(h, 0.3 + 0.72 * L, 0.34, o * 1.25)); }
  taper(par, PALE, [at(h, 0.1, 0.05, 0.32), at(h, 0.36, 0.22, 0.54), at(h, 0.58, 0.52, 0.46)], (u) => (0.11 - 0.045 * u) * k, { seg: 8, rad: 6 });
}
/** One raised arm, made from the leg armour. E: elbow, W: wrist (statue space). s: side. k: size. */
function limb(E, W, s, k) {
  const e = v3(E), w = v3(W), d = w.clone().sub(e), n = d.clone().normalize(), M = e.clone().addScaledVector(d, 0.5), at = (t, x = 0, z = 0) => e.clone().addScaledVector(d, t).add(new THREE.Vector3(x, 0, z)).toArray();
  // the knee guard: a smooth teardrop that hangs under the elbow, with a raised rim
  const tip = [e.x - 0.05, e.y - 2.35 * k, e.z - s * 0.2 * k];
  lathe(fig, SATIN, tip, at(0.1), [[0, 0.03], [0.12, 0.36 * k], [0.36, 0.76 * k], [0.66, 0.95 * k], [0.88, 0.9 * k], [1, 0.72 * k]], [0.5, 1.08], 40);
  for (const q of [-1, 1]) taper(fig, PALE, [tip, [e.x, e.y - 1.55 * k, e.z + q * 0.62 * k], [e.x, e.y - 0.75 * k, e.z + q * 1.0 * k], [e.x, e.y - 0.05, e.z + q * 0.92 * k]], (u) => 0.03 + 0.035 * u, { seg: 18, rad: 6 });
  swirl(fig, [e.x + 0.47 * k, e.y - 0.75 * k, e.z], [0, 0, 1], [0, 1, 0], 0.3 * k, 1.7, s); ball(fig, PALE, 0.08 * k, [e.x + 0.4 * k, e.y - 1.5 * k, e.z - s * 0.12 * k]);
  
  // the calf: smooth and swelling, with a centre ridge down the front
  lathe(fig, SATIN, at(0.02), M.toArray(), [[0, 0.72 * k], [0.2, 0.82 * k], [0.5, 0.7 * k], [0.85, 0.52 * k], [1, 0.48 * k]], [0.78, 1], 36);
  taper(fig, PALE, [at(0.04, 0.58 * k), at(0.2, 0.66 * k), at(0.36, 0.52 * k), at(0.49, 0.4 * k)], (u) => 0.05 - 0.02 * u, { seg: 14, rad: 6 });
  for (const q of [-1, 1]) { swirl(fig, at(0.2, 0.5 * k, q * 0.5 * k), [0, 0, q], n.toArray(), 0.2 * k, 1.4, q); taper(fig, PALE, [at(0.06, 0.12 * k, q * 0.75 * k), at(0.16, -0.14 * k, q * 0.83 * k), at(0.28, 0.14 * k, q * 0.76 * k), at(0.4, -0.08 * k, q * 0.62 * k), at(0.48, 0.05 * k, q * 0.52 * k)], 0.03, { seg: 24, rad: 6 }); }
  ball(fig, DEEP, 0.46 * k, M.toArray()); ring(fig, PALE, e, w, 0.5, 0.5 * k, 0.05); ring(fig, PALE, e, w, 0.04, 0.74 * k, 0.05);
  // the gauntlet: an angular box that widens to the wrist, inside a flared cuff of two plates
  facet(fig, GOLD, at(0.52), at(1.0), [[0, 0.46 * k], [0.08, 0.56 * k], [0.5, 0.52 * k], [0.56, 0.64 * k], [0.94, 0.72 * k], [1, 0.56 * k]], 6);
  facet(fig, DEEP, at(0.74), at(0.99), [[0, 0.62 * k], [0.15, 0.72 * k], [1, 0.86 * k]], 6, [1, 0.86]); facet(fig, GOLD, at(0.8), at(0.97), [[0, 0.78 * k], [1, 0.96 * k]], 6, [0.8, 0.62]);
  ring(fig, PALE, e, w, 0.565, 0.57 * k, 0.045); ring(fig, PALE, e, w, 0.63, 0.555 * k, 0.03); ring(fig, PALE, e, w, 0.7, 0.55 * k, 0.03); ring(fig, PALE, e, w, 0.79, 0.61 * k, 0.04);
  for (const t of [0.6, 0.665, 0.74]) for (const q of [-1, 1]) ball(fig, PALE, 0.05 * k, at(t, 0.48 * k, q * 0.22 * k)); taper(fig, PALE, [at(0.56, 0.5 * k), at(0.78, 0.5 * k)], 0.03, { seg: 4, rad: 6 }); for (const q of [-1, 1]) swirl(fig, at(0.66, 0.5 * k, q * 0.2 * k), [0, 0, q], n.toArray(), 0.14 * k, 1.3, q);
  feather(fig, GOLD, d.length() * 0.42, 0.26 * k, at(0.56, 0, s * 0.5 * k), [0, 0, 0], { bend: -0.05, blunt: 0.4 }).quaternion.setFromUnitVectors(UP, n.clone().add(new THREE.Vector3(0, 0, s * 0.22)).normalize());
  hand(fig, at(1.03), n.toArray(), [0, 0, -s], [1, 0, 0], k * 1.3);
}
function face(par, yaw, angry) {
  const g = group(par, [0, 0, 0], [0, yaw, 0]), e = angry ? 1 : -1, tilt = angry ? 0.32 : -0.08;
  plate(g, DEEP, [[0, 0.5], [0.28, 0.38], [0.35, -0.12], [0.15, -0.5], [0, -0.63], [-0.15, -0.5], [-0.35, -0.12], [-0.28, 0.38]], 0.06, [0, -0.06, 0.45]);
  blob(g, PALE, [0, -0.06, 0.43], [0.265, 0.47, 0.17]);                                                   // the mask: a curved shell, not a flat plate
  taper(g, PALE, [[0, 0.2, 0.585], [0, 0.05, 0.615], [0, -0.1, 0.685], [0, -0.165, 0.63]], (u) => 0.03 + 0.04 * u, { seg: 10, rad: 8 });
  for (const q of [-1, 1]) { blob(g, DEEP, [q * 0.125, 0.055, 0.58], [0.085, 0.03, 0.02], [0, 0, q * tilt]);
    taper(g, GOLD, [[q * 0.03, 0.15 - e * 0.04, 0.6], [q * 0.14, 0.165, 0.6], [q * 0.25, 0.12 + e * 0.06, 0.55]], (u) => 0.036 - 0.016 * u, { seg: 8, rad: 6 });
    blob(g, PALE, [q * 0.15, -0.12, 0.53], [0.1, 0.1, 0.035]); blob(g, GOLD, [q * 0.035, -0.165, 0.635], [0.035, 0.03, 0.03]); }
  taper(g, DEEP, [[-0.1, -0.3 - e * 0.025, 0.56], [0, -0.3 + e * 0.02, 0.6], [0.1, -0.3 - e * 0.025, 0.56]], 0.022, { seg: 8, rad: 6 });
  taper(g, GOLD, [[-0.07, -0.345, 0.565], [0, -0.35, 0.595], [0.07, -0.345, 0.565]], 0.02, { seg: 6, rad: 6 }); blob(g, PALE, [0, -0.45, 0.505], [0.09, 0.07, 0.045]);
  plate(g, GOLD, [[0, 0.09], [0.05, 0], [0, -0.09], [-0.05, 0]], 0.03, [0, 0.3, 0.57]);
  return g;
}


// ================= the foot: thick six-sided plates with chamfered edges, each with a framed panel of scrollwork =================
function hexPlate(cx, cz, rot, L, W, y, h, m) {
  const mesh = facet(fig, m, [cx, y, cz], [cx, y + h, cz], [[0, 1], [0.62, 1], [1, 0.86]], 6, [L, W]); mesh.rotation.y = rot;
  const cap = facet(fig, m, [cx, y + h - 0.01, cz], [cx, y + h, cz], [[0, 0.86], [1, 0.001]], 6, [L, W]); cap.rotation.y = rot;
  const g = group(fig, [cx, y + h + 0.03, cz], [0, rot, 0]), hex = (k) => Array.from({ length: 6 }, (_, i) => [Math.cos(i * 1.0472) * L * k, 0, -Math.sin(i * 1.0472) * W * k]);
  taper(g, PALE, hex(0.76), 0.045, { seg: 60, rad: 6, closed: true }); taper(g, PALE, hex(0.36), 0.03, { seg: 48, rad: 6, closed: true }); for (const q of hex(0.76)) ball(g, PALE, 0.075, q);
  for (const q of [-1, 1]) { swirl(g, [q * L * 0.5, 0, 0], [1, 0, 0], [0, 0, 1], Math.min(L, W) * 0.2, 1.7, q); for (const r of [-1, 1]) { swirl(g, [q * L * 0.2, 0, r * W * 0.44], [1, 0, 0], [0, 0, 1], W * 0.15, 1.5, q * r); taper(g, PALE, [[q * L * 0.5, 0, r * W * 0.16], [q * L * 0.36, 0.01, r * W * 0.3], [q * L * 0.26, 0, r * W * 0.38]], 0.03, { seg: 8, rad: 6 }); } }
  blob(g, PALE, [0, 0.02, 0], [L * 0.14, 0.07, W * 0.14]);
}
hexPlate(2.2, 0, 0, 1.55, 1.2, 0, 0.42, GOLD); hexPlate(-2.1, 0, 0, 1.4, 1.15, 0, 0.42, GOLD);
for (const s of [-1, 1]) { hexPlate(0, s * 2.55, Math.PI / 2, 1.6, 1.2, 0, 0.42, GOLD); hexPlate(1.75, s * 1.8, -s * 0.8, 1.0, 0.72, 0, 0.3, DEEP); hexPlate(-1.7, s * 1.8, s * 0.8, 1.0, 0.72, 0, 0.3, DEEP); }
lathe(fig, DEEP, [0, 0, 0], [0, 0.62, 0], [[0, 1.7], [0.5, 1.72], [1, 1.5]], [1, 1], 48); hoop(fig, PALE, 1.72, 0.06, 0.48);

// ================= the column: three stepped mirror tiers, plain and clean, with long pale plates at the sides and back =================
const TIER = [[2.0, 1.34], [1.25, 1.52], [0.5, 1.7]];
for (const [y, r] of TIER) { lathe(fig, GOLD, [0, y, 0], [0, y + 0.86, 0], [[0, r + 0.03], [0.05, r + 0.09], [0.14, r + 0.1], [0.5, r + 0.05], [0.94, r], [1, r - 0.08]], [1, 1], 72); hoop(fig, PALE, r + 0.1, 0.028, y + 0.1); }
for (const s of [-1, 1]) for (const [a, L] of [[1.35, 2.5], [2.25, 2.4]]) { const c = Math.cos(s * a), z = Math.sin(s * a), yaw = Math.PI / 2 - s * a; hang(fig, GOLD, L, 0.8, [c * 1.42, 2.84, z * 1.42], yaw, -0.2, { blunt: 0.86, cup: 0.22, bend: 0, ridge: false }); hang(fig, SATIN, L * 0.8, 0.52, [c * 1.5, 2.8, z * 1.5], yaw, -0.2, { blunt: 0.86, cup: 0.22, bend: 0, depth: 0.03 }); }
hang(fig, DEEP, 2.4, 0.8, [-1.42, 2.84, 0], -Math.PI / 2, -0.2, { blunt: 0.86, cup: 0.22, bend: 0 });
// the belt: a tall band of large scrolls between two rims, a six-sided buckle, a short tower at each corner
lathe(fig, DEEP, [0, 2.8, 0], [0, 3.5, 0], [[0, 1.36], [0.1, 1.44], [0.9, 1.4], [1, 1.24]], [1, 1], 72); hoop(fig, PALE, 1.45, 0.07, 2.88); hoop(fig, PALE, 1.41, 0.07, 3.44);
for (let k = 0; k < 8; k++) { const a = (k + 0.5) / 8 * 6.283, c = Math.cos(a), z = Math.sin(a), q = k % 2 ? 1 : -1; swirl(fig, [c * 1.47, 3.16, z * 1.47], [-z, 0, c], [0, 1, 0], 0.2, 1.8, q); taper(fig, PALE, [[Math.cos(a + 0.2 * q) * 1.47, 3.0, Math.sin(a + 0.2 * q) * 1.47], [Math.cos(a + 0.33 * q) * 1.48, 3.16, Math.sin(a + 0.33 * q) * 1.48], [Math.cos(a + 0.27 * q) * 1.47, 3.33, Math.sin(a + 0.27 * q) * 1.47]], 0.035, { seg: 8, rad: 6 }); }
for (const a of [0.785, 2.356, 3.927, 5.498]) { const c = Math.cos(a) * 1.46, z = Math.sin(a) * 1.46; facet(fig, GOLD, [c, 2.8, z], [c, 3.74, z], [[0, 0.24], [0.8, 0.22], [0.86, 0.27], [0.94, 0.27], [1, 0.02]], 4).rotation.y = -a + 0.785; }
facet(fig, PALE, [1.42, 3.16, 0], [1.6, 3.16, 0], [[0, 0.3], [0.6, 0.3], [1, 0.2]], 6); ball(fig, GOLD, 0.11, [1.63, 3.16, 0]);
// the abdomen: a short plain tube with a stepped seam
lathe(fig, GOLD, [0, 3.45, 0], [0, 5.25, 0], [[0, 1.1], [0.25, 0.94], [0.7, 0.92], [1, 1.0]], [0.92, 1.04], 48);
for (const P of [[[0.98, 3.56, 0], [0.88, 3.95, 0]], [[0.88, 3.95, 0], [0.86, 3.95, 0.26]], [[0.86, 3.95, 0.26], [0.85, 4.3, 0.26]]]) taper(fig, DEEP, P, 0.024, { seg: 3, rad: 6, caps: false });

// ================= the bar of folded upper arms across the front: thick, three overlapping lames each side, a knuckle at the centre =================
for (const s of [-1, 1]) { const A = [1.05, 4.84, s * 0.12], B = [0.95, 4.74, s * 2.6]; lathe(fig, GOLD, A, B, [[0, 0.58], [0.3, 0.55], [0.305, 0.66], [0.62, 0.6], [0.625, 0.72], [0.95, 0.64], [1, 0.46]], [1, 1], 40); for (const [t, R] of [[0.31, 0.665], [0.63, 0.725]]) ring(fig, PALE, A, B, t, R, 0.028); ball(fig, DEEP, 0.5, [0.9, 4.72, s * 2.78]); }
blob(fig, GOLD, [1.1, 4.84, 0], [0.56, 0.66, 0.4]); facet(fig, PALE, [1.6, 4.84, 0], [1.72, 4.84, 0], [[0, 0.22], [1, 0.14]], 6);

// ================= the chest: a clean mirror bell with a rolled lip, under a pale collar band of scrolls with a stepped notch =================
const BELL = [[0, 1.5], [0.04, 1.64], [0.1, 1.6], [0.3, 1.54], [0.6, 1.38], [0.85, 1.17], [1, 1.04]], BY = 5.2, BH = 1.8;
lathe(fig, GOLD, [0, BY, 0], [0, BY + BH, 0], BELL, [0.9, 1.06], 80); hoop(fig, PALE, 1.64, 0.035, BY + 0.07, 0.9, 1.06);
const CY = BY + BH - 0.06;
lathe(fig, SATIN, [0, CY, 0], [0, CY + 0.42, 0], [[0, 1.02], [0.12, 1.14], [0.88, 1.12], [1, 1.0]], [0.9, 1.06], 72); hoop(fig, PALE, 1.14, 0.045, CY + 0.06, 0.9, 1.06); hoop(fig, PALE, 1.12, 0.045, CY + 0.37, 0.9, 1.06); lathe(fig, DEEP, [0, CY + 0.4, 0], [0, CY + 0.47, 0], [[0, 1.0], [1, 0.02]], [0.9, 1.06], 48);
for (const q of [-1, 1]) { for (const a of [0.52, 1.2, 1.9, 2.6]) { const c = Math.cos(q * a), z = Math.sin(q * a); swirl(fig, [c * 1.15 * 0.9, CY + 0.215, z * 1.15 * 1.06], [-z, 0, c], [0, 1, 0], 0.14, 1.8, q); }
  facet(fig, GOLD, [0.5, CY + 0.44, q * 0.62], [0.5, CY + 0.7, q * 0.62], [[0, 0.4], [0.8, 0.36], [1, 0.3]], 4).rotation.y = 0.785; }
block(fig, DEEP, [1.02, CY - 0.02, 0], [1.02, CY + 0.42, 0], [0.07, 0.17], [0.07, 0.17], null); block(fig, DEEP, [1.02, CY - 0.04, 0], [1.02, CY + 0.1, 0], [0.07, 0.36], [0.07, 0.36], null);

// ================= four raised arms: the front pair wide, the back pair closer to the helm =================
for (const s of [-1, 1]) {
  limb([0.9, 4.7, s * 3.15], [1.05, 9.5, s * 4.75], s, 1);
  lathe(fig, GOLD, [-0.7, 5.3, s * 0.8], [-1.2, 5.05, s * 1.9], [[0, 0.5], [0.5, 0.46], [1, 0.42]]); limb([-1.2, 5.0, s * 2.1], [-1.3, 9.0, s * 2.95], s, 0.8);
}

// ================= the helm: angular, with a dark open face between two cheek guards, a wide brow of two scroll panels, a red jewel, and two thick crest plates =================
const head = group(fig, [-0.35, 8.05, 0]);
block(head, GOLD, [0, -1.15, 0], [0, 0.35, 0], [0.82, 0.68], [0.98, 0.96]); blob(head, GOLD, [0, 0.32, 0], [0.98, 0.62, 0.96]);
plate(head, DARK, [[-0.4, 0.12], [0.4, 0.12], [0.34, -0.55], [0.13, -1.0], [-0.13, -1.0], [-0.34, -0.55]], 0.05, [0.95, -0.02, 0], [0.107, Math.PI / 2, 0, 'YXZ']);
for (const s of [-1, 1]) {
  // cheek guard: an angular plate that runs down past the jaw, with a raised edge
  const ck = [[0.3, 0.2], [0.74, 0.24], [0.8, -0.45], [0.52, -1.42], [0.2, -0.88]].map(([z, y]) => [s * z, y]); plate(head, GOLD, ck.map(([z, y]) => [-z, y]), 0.14, [1.02, 0, 0], [0.107, Math.PI / 2, 0, 'YXZ']);
  taper(head, PALE, ck.map(([z, y]) => [1.1 + y * 0.107, y, z]), 0.04, { seg: 40, rad: 6, closed: true }); ball(head, PALE, 0.06, [1.12, -0.5, s * 0.6]);
  // brow: a wide angular wing with a pale inset panel of scrollwork
  const bw = [[0.14, 0.12], [1.28, 0.36], [1.4, 0.9], [0.8, 0.74], [0.14, 0.6]].map(([z, y]) => [s * z, y]), bi = [[0.3, 0.26], [1.14, 0.44], [1.2, 0.74], [0.8, 0.62], [0.3, 0.5]].map(([z, y]) => [s * z, y]);
  plate(head, GOLD, bw.map(([z, y]) => [-z, y]), 0.2, [1.02, 0, 0], [0, Math.PI / 2, 0]); plate(head, SATIN, bi.map(([z, y]) => [-z, y]), 0.06, [1.14, 0, 0], [0, Math.PI / 2, 0]);
  taper(head, PALE, bw.map(([z, y]) => [1.14, y, z]), 0.04, { seg: 40, rad: 6, closed: true }); swirl(head, [1.19, 0.5, s * 0.56], [0, 0, 1], [0, 1, 0], 0.12, 1.8, s); swirl(head, [1.19, 0.6, s * 0.94], [0, 0, 1], [0, 1, 0], 0.1, 1.5, -s);
  // crest: a thick flat-topped plate that leans out, with an inset panel on its face
  block(head, GOLD, [0.2, 0.72, s * 0.58], [0.1, 1.95, s * 1.02], [0.36, 0.4], [0.44, 0.54]); block(head, DEEP, [0.58, 0.9, s * 0.62], [0.56, 1.78, s * 0.96], [0.02, 0.26], [0.02, 0.38], null); block(head, DEEP, [0.18, 0.9, s * 0.2], [0.1, 1.7, s * 0.5], [0.28, 0.02], [0.34, 0.02], null);
  // the mask on this side
  const f = face(head, s > 0 ? 0 : Math.PI, s < 0); f.scale.setScalar(1.45); f.position.set(-0.05, -0.32, s * 0.2);
}
facet(head, PALE, [1.1, 0.4, 0], [1.26, 0.4, 0], [[0, 0.32], [0.5, 0.32], [1, 0.24]], 6, [1, 0.78]);
const gem = blob(head, GEM, [1.27, 0.4, 0], [0.06, 0.21, 0.15]); blob(head, SILVER, [1.32, 0.4, 0], [0.03, 0.12, 0.06]);
ball(head, PALE, 0.13, [1.14, 0.84, 0]); for (const k of [-1, 1]) rise(head, PALE, 0.4, 0.1, [1.1, 0.86, k * 0.12], Math.PI / 2 + k * 0.7, -0.1, { bend: -0.3, blunt: 0.5 });
taper(head, PALE, [[0.55, 0.92, 0], [0, 0.95, 0], [-0.7, 0.72, 0], [-1.0, 0.1, 0], [-0.9, -0.8, 0]], (u) => 0.09 - 0.03 * u, { seg: 30, rad: 8 });
for (let k = 0; k < 3; k++) { const y = -0.45 - k * 0.3, R = 0.98 + k * 0.07; taper(head, k % 2 ? GOLD : PALE, [2.2, 2.65, 3.1416, 3.63, 4.08].map((a) => [Math.cos(a) * R, y, Math.sin(a) * R * 0.98]), 0.07, { seg: 20, rad: 6 }); }

export const meta = {
  en: 'GEMINI', zh: '双子座黄金圣衣', jp: '双子座の黄金聖衣 · ジェミニ', C: [0, 7.6, 0], R: 32, base: [0.05, 8.4, 8.6],
  glyph: [[[-0.5, 0.58], [0, 0.42], [0.5, 0.58]], [[-0.5, -0.58], [0, -0.42], [0.5, -0.58]], [[-0.22, 0.45], [-0.22, -0.45]], [[0.22, 0.45], [0.22, -0.45]]],
  focus: [
    { T: [0.5, 8.3, 0], a: 100, r: 8.5 }, { T: [1.0, 10.0, -4.8], a: 128, r: 7.5, h: 0.4 }, { T: [0.7, 6.0, 0], a: 82, r: 10 },
    { T: [0.5, 7.4, 0], a: 76, r: 9.5, h: 2.4 }, { T: [1.2, 2.2, 0], a: 106, r: 9.5, h: 0.8 }, { T: [0.8, 4.2, 3.3], a: 52, r: 9 }, { T: [2.2, 0.4, 0.6], a: 66, r: 7.5, h: 2.6 },
    { T: [1.0, 7.4, 4.0], a: 70, r: 9 }, { T: [0, 8.6, 0], a: 96, r: 15, h: 0.5 }, { T: [0.8, 4.8, -1.4], a: 118, r: 8, h: 0.5 },
  ],
  animate: (t, { pulse }) => { GEM.emissiveIntensity = 0.7 + 1.6 * pulse + 0.2 * Math.sin(t * 2); gem.scale.set(0.06, 0.21 * (1 + 0.1 * pulse), 0.15 * (1 + 0.1 * pulse)); },
};
