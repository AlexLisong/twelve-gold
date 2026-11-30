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
  lathe(fig, SATIN, tip, at(0.1), [[0, 0.03], [0.14, 0.34 * k], [0.4, 0.7 * k], [0.7, 0.86 * k], [0.9, 0.82 * k], [1, 0.7 * k]], [0.7, 1], 36);
  taper(fig, PALE, [tip, [e.x + 0.42 * k, e.y - 1.5 * k, e.z - s * 0.12 * k], [e.x + 0.6 * k, e.y - 0.6 * k, e.z], [e.x + 0.56 * k, e.y + 0.1, e.z]], (u) => 0.03 + 0.03 * u, { seg: 16, rad: 6 });
  // the calf: smooth and swelling, with a centre ridge down the front
  lathe(fig, SATIN, at(0.02), M.toArray(), [[0, 0.72 * k], [0.2, 0.82 * k], [0.5, 0.7 * k], [0.85, 0.52 * k], [1, 0.48 * k]], [0.78, 1], 36);
  taper(fig, PALE, [at(0.04, 0.58 * k), at(0.2, 0.66 * k), at(0.36, 0.52 * k), at(0.49, 0.4 * k)], (u) => 0.05 - 0.02 * u, { seg: 14, rad: 6 });
  for (const q of [-1, 1]) swirl(fig, at(0.2, 0.5 * k, q * 0.5 * k), [0, 0, q], n.toArray(), 0.2 * k, 1.4, q);
  ball(fig, DEEP, 0.46 * k, M.toArray()); ring(fig, PALE, e, w, 0.5, 0.5 * k, 0.05); ring(fig, PALE, e, w, 0.04, 0.74 * k, 0.05);
  // the gauntlet: an angular box that widens to the wrist, inside a flared cuff of two plates
  facet(fig, GOLD, at(0.52), at(1.0), [[0, 0.46 * k], [0.08, 0.56 * k], [0.5, 0.52 * k], [0.56, 0.64 * k], [0.94, 0.72 * k], [1, 0.56 * k]], 6);
  facet(fig, DEEP, at(0.74), at(0.99), [[0, 0.62 * k], [0.15, 0.72 * k], [1, 0.86 * k]], 6, [1, 0.86]); facet(fig, GOLD, at(0.8), at(0.97), [[0, 0.78 * k], [1, 0.96 * k]], 6, [0.8, 0.62]);
  ring(fig, PALE, e, w, 0.565, 0.57 * k, 0.045); ring(fig, PALE, e, w, 0.79, 0.61 * k, 0.04); for (const q of [-1, 1]) swirl(fig, at(0.66, 0.5 * k, q * 0.2 * k), [0, 0, q], n.toArray(), 0.14 * k, 1.3, q);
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


// ================= the foot: a low dais and thick engraved plates with pointed ends =================
const flat = (m, pts, y, depth = 0.26) => { plate(fig, m, pts.map(([x, z]) => [x, -z]), depth, [0, y + depth / 2, 0], [-Math.PI / 2, 0, 0], 0.07); const cx = pts.reduce((a, q) => a + q[0], 0) / pts.length, cz = pts.reduce((a, q) => a + q[1], 0) / pts.length, top = y + depth + 0.07;
  taper(fig, PALE, pts.map(([x, z]) => [x * 0.86 + cx * 0.14, top, z * 0.86 + cz * 0.14]), 0.04, { seg: pts.length * 8, rad: 6, closed: true });
  for (const q of [-1, 1]) { const long = Math.abs(cz) > 1.5 ? [0, 0, 1] : [1, 0, 0], wide = Math.abs(cz) > 1.5 ? [1, 0, 0] : [0, 0, 1]; swirl(fig, [cx + long[0] * q * 0.42, top, cz + long[2] * q * 0.42], long, wide, 0.26, 1.6, q); } ball(fig, PALE, 0.1, [cx, top + 0.03, cz]); };
lathe(fig, DEEP, [0, 0, 0], [0, 0.36, 0], [[0, 2.2], [0.6, 2.25], [1, 2.0]], [1, 1], 6);
flat(GOLD, [[1.0, -1.0], [2.3, -1.0], [3.1, 0], [2.3, 1.0], [1.0, 1.0]], 0.02); flat(GOLD, [[-1.0, -0.95], [-2.2, -0.9], [-2.7, 0], [-2.2, 0.9], [-1.0, 0.95]], 0.02);
for (const s of [-1, 1]) { flat(GOLD, [[-0.9, s * 1.35], [0.9, s * 1.35], [1.3, s * 2.4], [0.6, s * 3.45], [-0.6, s * 3.45], [-1.3, s * 2.4]], 0.02); flat(DEEP, [[1.05, s * 1.25], [2.2, s * 1.25], [2.5, s * 2.0], [1.6, s * 2.6], [1.3, s * 2.2]], 0.08, 0.2); flat(DEEP, [[-1.05, s * 1.25], [-2.1, s * 1.2], [-2.4, s * 2.0], [-1.6, s * 2.5], [-1.3, s * 2.2]], 0.08, 0.2); }

// ================= the column: three plain mirror lames that flare downward, long side plates, a belt of scrolls =================
const rc = (y) => 1.82 - (y - 0.36) * 0.15;
for (let k = 0; k < 3; k++) { const y0 = 0.36 + k * 0.8, y1 = y0 + 0.88; lathe(fig, GOLD, [0, y0, 0], [0, y1, 0], [[0, rc(y0) + 0.07], [0.06, rc(y0) + 0.09], [0.9, rc(y1) + 0.02], [1, rc(y1) - 0.05]], [1, 1], 56); hoop(fig, PALE, rc(y0) + 0.09, 0.03, y0 + 0.04); }
for (const s of [-1, 1]) for (const [a, m, L] of [[1.2, GOLD, 2.95], [1.95, GOLD, 2.8], [2.7, DEEP, 2.6]]) { const R = 1.54, pos = [Math.cos(a) * R, 3.0, s * Math.sin(a) * R], yaw = Math.PI / 2 - s * a;
  hang(fig, m, L, 0.68, pos, yaw, -0.085, { blunt: 0.8, cup: 0.3, bend: 0, ridge: false }); hang(fig, SATIN, L * 0.78, 0.42, [pos[0] * 1.07, 2.95, pos[2] * 1.07], yaw, -0.085, { blunt: 0.8, cup: 0.3, bend: 0, depth: 0.03 }); }
lathe(fig, DEEP, [0, 2.72, 0], [0, 3.36, 0], [[0, 1.42], [0.15, 1.49], [0.5, 1.52], [0.85, 1.44], [1, 1.2]], [1, 1], 56); hoop(fig, PALE, 1.5, 0.06, 2.8); hoop(fig, PALE, 1.45, 0.06, 3.3);
for (let k = 0; k < 12; k++) { const a = (k + 0.5) / 12 * 6.283, c = Math.cos(a), z = Math.sin(a); swirl(fig, [c * 1.54, 3.05, z * 1.54], [-z, 0, c], [0, 1, 0], 0.2, 1.5, k % 2 ? 1 : -1); if (k % 2) taper(fig, PALE, [[c * 1.38, 3.3, z * 1.38], [c * 1.4, 3.5, z * 1.4], [c * 1.34, 3.72, z * 1.34]], (u) => 0.09 * (1 - u) + 0.012, { seg: 6, rad: 6 }); }
// the abdomen: a plain tube with two seams
lathe(fig, GOLD, [0, 3.3, 0], [0, 5.0, 0], [[0, 1.05], [0.35, 0.9], [0.7, 0.9], [1, 1.0]], [0.92, 1.04], 40); for (const y of [3.85, 4.4]) hoop(fig, DEEP, 0.92, 0.025, y, 0.93, 1.05);
taper(fig, DEEP, [[0.9, 3.5, 0], [0.84, 4.1, 0], [0.88, 4.7, 0]], 0.022, { seg: 6, rad: 6, caps: false });

// ================= the bar of banded upper arms across the front =================
for (const s of [-1, 1]) { const A = [0.95, 4.82, s * 0.2], B = [0.92, 4.74, s * 2.55]; lathe(fig, GOLD, A, B, [[0, 0.5], [0.3, 0.46], [0.32, 0.56], [0.62, 0.5], [0.64, 0.6], [0.96, 0.54], [1, 0.4]], [1, 1], 32); for (const [t, R] of [[0.32, 0.57], [0.64, 0.61], [0.97, 0.55]]) ring(fig, PALE, A, B, t, R, 0.04); ball(fig, DEEP, 0.48, [0.9, 4.72, s * 2.75]); }
block(fig, DEEP, [0.95, 4.4, 0], [0.95, 5.2, 0], [0.5, 0.36], [0.56, 0.3]); ball(fig, PALE, 0.11, [1.52, 4.8, 0]);

// ================= the chest block: angular, wider at the bottom, with a flat notched top and a scroll collar =================
block(fig, GOLD, [0, 4.95, 0], [0, 6.9, 0], [1.25, 1.55], [0.86, 1.02]);
for (const q of [-1, 1]) { taper(fig, PALE, [[1.21, 5.0, q * 1.42], [1.21, 5.0, 0]], 0.04, { seg: 4, rad: 6 }); block(fig, GOLD, [0.5, 6.9, q * 0.62], [0.5, 7.14, q * 0.62], [0.36, 0.34], [0.33, 0.31]); block(fig, DEEP, [-0.45, 6.9, q * 0.5], [-0.45, 7.1, q * 0.5], [0.4, 0.46], [0.38, 0.44]);
  swirl(fig, [0.42, 7.2, q * 0.6], [1, 0, 0], [0, 0, 1], 0.24, 1.7, q); }
taper(fig, DEEP, [[1.2, 5.0, 0], [1.03, 5.95, 0], [0.87, 6.88, 0]], 0.022, { seg: 6, rad: 6, caps: false }); block(fig, PALE, [0.84, 6.86, 0], [0.84, 7.08, 0], [0.1, 0.98], [0.08, 0.94], null);
taper(fig, PALE, [[0.86, 6.95, -0.98], [0.9, 6.9, 0], [0.86, 6.95, 0.98]], 0.05, { seg: 6, rad: 6 });
hang(fig, DEEP, 2.4, 0.8, [-1.05, 6.6, 0], -Math.PI / 2, 0.12, { blunt: 0.4, cup: 0.3 });

// ================= four raised arms: the front pair wide, the back pair closer to the helm =================
for (const s of [-1, 1]) {
  limb([0.9, 4.7, s * 3.15], [1.05, 9.5, s * 4.75], s, 1);
  lathe(fig, GOLD, [-0.7, 5.3, s * 0.8], [-1.2, 5.05, s * 1.9], [[0, 0.5], [0.5, 0.46], [1, 0.42]]); limb([-1.2, 5.0, s * 2.1], [-1.3, 9.0, s * 2.95], s, 0.8);
}

// ================= the helm: an open dark face, a red shield jewel with a silver centre, scroll brow plates, tall flat crest plates, a mask on each side =================
const head = group(fig, [-0.3, 7.62, 0]);
blob(head, GOLD, [0, 0, 0], [1.05, 1.12, 1.08]);
plate(head, DARK, [[-0.42, 0.2], [0.42, 0.2], [0.46, -0.4], [0, -0.9], [-0.46, -0.4]], 0.06, [1.0, -0.12, 0], [0, Math.PI / 2, 0]);
taper(head, PALE, [[0.95, -0.42, -0.6], [1.08, -0.68, -0.3], [1.1, -1.08, 0], [1.08, -0.68, 0.3], [0.95, -0.42, 0.6]], 0.06, { seg: 20, rad: 6 });
for (const s of [-1, 1]) { plate(head, GOLD, [[0, 0.42], [0.46, 0.34], [0.5, -0.5], [0.18, -1.0], [0, -0.62]], 0.1, [0.9, -0.08, s * 0.6], [0, Math.PI / 2 - s * 0.52, 0]).scale.x = -s;
  block(head, PALE, [0.98, 0.3, s * 0.2], [0.72, 0.42, s * 1.0], [0.1, 0.24], [0.12, 0.3], null); swirl(head, [1.02, 0.56, s * 0.52], [0, 0, 1], [0, 1, 0], 0.2, 1.6, s);
  // crest: two tall flat plates on each side that lean out, one in front of the other
  block(head, GOLD, [0.25, 0.8, s * 0.46], [0.2, 1.7, s * 0.82], [0.1, 0.38], [0.1, 0.5]); block(head, DEEP, [-0.45, 0.75, s * 0.52], [-0.6, 1.85, s * 0.95], [0.1, 0.4], [0.1, 0.52]); block(head, GOLD, [-0.1, 0.8, s * 0.88], [-0.2, 1.45, s * 1.22], [0.42, 0.08], [0.5, 0.08]); }
plate(head, DEEP, [[0, -0.5], [0.3, -0.2], [0.3, 0.14], [-0.3, 0.14], [-0.3, -0.2]], 0.1, [1.06, -1.0, 0], [0.25, Math.PI / 2, 0, 'YXZ']);
plate(head, PALE, [[-0.24, 0.26], [0.24, 0.26], [0.24, -0.06], [0, -0.34], [-0.24, -0.06]], 0.08, [1.1, 0.5, 0], [0, Math.PI / 2, 0]);
const gem = plate(head, GEM, [[-0.17, 0.2], [0.17, 0.2], [0.17, -0.04], [0, -0.25], [-0.17, -0.04]], 0.08, [1.16, 0.5, 0], [0, Math.PI / 2, 0]); plate(head, SILVER, [[-0.07, 0.12], [0.07, 0.12], [0.07, -0.02], [0, -0.13], [-0.07, -0.02]], 0.06, [1.22, 0.5, 0], [0, Math.PI / 2, 0]);
for (let k = -1; k <= 1; k++) rise(head, k ? GOLD : PALE, 0.62 - Math.abs(k) * 0.16, 0.12, [1.06, 0.78, k * 0.14], Math.PI / 2 + k * 0.5, -0.2, { bend: -0.25, blunt: 0.5 });
{ const l = face(head, 0, false), r = face(head, Math.PI, true); l.scale.setScalar(1.62); r.scale.setScalar(1.62); l.position.set(0, -0.1, 0.22); r.position.set(0, -0.1, -0.22); }

export const meta = {
  en: 'GEMINI', zh: '双子座黄金圣衣', jp: '双子座の黄金聖衣 · ジェミニ', C: [0, 7.6, 0], R: 32, base: [0.1, 7.6, 8.6],
  glyph: [[[-0.5, 0.58], [0, 0.42], [0.5, 0.58]], [[-0.5, -0.58], [0, -0.42], [0.5, -0.58]], [[-0.22, 0.45], [-0.22, -0.45]], [[0.22, 0.45], [0.22, -0.45]]],
  focus: [
    { T: [0.4, 7.9, 0], a: 100, r: 8.5 }, { T: [1.0, 10.0, -4.8], a: 128, r: 7.5, h: 0.4 }, { T: [0.7, 5.7, 0], a: 82, r: 10 },
    { T: [0.5, 7.2, 0], a: 76, r: 9.5, h: 2.6 }, { T: [1.2, 1.9, 0], a: 106, r: 9.5, h: 0.8 }, { T: [0.8, 4.2, 3.3], a: 52, r: 9 }, { T: [2.0, 0.3, 1.2], a: 62, r: 8, h: 2.2 },
    { T: [1.0, 7.4, 4.0], a: 70, r: 9 }, { T: [0, 8.6, 0], a: 96, r: 15, h: 0.5 }, { T: [0.8, 4.8, -1.4], a: 118, r: 8, h: 0.5 },
  ],
  animate: (t, { pulse }) => { GEM.emissiveIntensity = 0.7 + 1.6 * pulse + 0.2 * Math.sin(t * 2); gem.scale.setScalar(1 + 0.1 * pulse); },
};
