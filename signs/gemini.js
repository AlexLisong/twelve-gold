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
/** An armoured hand with jointed fingers. d: along the forearm, w: across the palm (thumb side), c: the palm normal. pose: 'open' | 'grace' | 'point' | 'fist'. */
const POSE = { open: { curl: [[0.1, 0.2, 0.2], [0.05, 0.15, 0.2], [0.12, 0.25, 0.25], [0.25, 0.35, 0.3]], fan: 0.2, thumb: [0.2, 0.3] }, grace: { curl: [[0.0, 0.1, 0.1], [0.1, 0.25, 0.25], [0.55, 0.7, 0.5], [0.75, 0.8, 0.6]], fan: 0.16, thumb: [0.5, 0.5] },
  point: { curl: [[0.0, 0.03, 0.03], [1.25, 1.5, 0.9], [1.3, 1.5, 0.9], [1.35, 1.5, 0.9]], fan: 0.04, thumb: [0.9, 0.9] }, fist: { curl: [[1.25, 1.5, 0.9], [1.3, 1.5, 0.9], [1.3, 1.5, 0.9], [1.35, 1.5, 0.9]], fan: 0.02, thumb: [1.0, 0.9] } };
function hand(par, H, d, w, c, k = 1, pose = 'open') {
  const P = POSE[pose], h = v3(H), dv = v3(d).clone().normalize(), cv = v3(c).clone().addScaledVector(dv, -v3(c).dot(dv)).normalize(), wv = v3(w).clone().addScaledVector(dv, -v3(w).dot(dv)).addScaledVector(cv, -v3(w).dot(cv)).normalize(), V = (o, a, b, q) => o.clone().addScaledVector(dv, a * k).addScaledVector(cv, b * k).addScaledVector(wv, q * k);
  // wrist, palm and the plate on the back of the hand
  blob(par, DEEP, V(h, 0.05, 0, 0).toArray(), [0.3 * k, 0.3 * k, 0.3 * k]); ring(par, PALE, V(h, -0.12, 0, 0), V(h, 0.02, 0, 0), 0.5, 0.31 * k, 0.045 * k);
  const palm = group(par, V(h, 0.12, 0, 0).toArray()); palm.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(wv, dv, wv.clone().cross(dv)));
  const pb = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.74 * k, 0.56 * k, 0.24 * k), GOLD)); pb.position.y = 0.28 * k; palm.add(pb); const sgn = wv.clone().cross(dv).dot(cv) > 0 ? -1 : 1;
  plate(palm, PALE, [[-0.3, 0.06], [0.3, 0.06], [0.36, 0.5], [0, 0.62], [-0.36, 0.5]].map(([x, y]) => [x * k, y * k]), 0.07 * k, [0, 0, sgn * 0.15 * k]); ball(palm, GOLD, 0.07 * k, [0, 0.34 * k, sgn * 0.2 * k]);
  // four fingers, three phalanges each, a ball at every joint
  const LEN = [[0.42, 0.3, 0.23], [0.47, 0.33, 0.25], [0.43, 0.3, 0.23], [0.34, 0.24, 0.19]];
  for (let f = 0; f < 4; f++) { const off = (1.5 - f) * 0.185, phi = (1.5 - f) * P.fan, dir0 = dv.clone().multiplyScalar(Math.cos(phi)).addScaledVector(wv, Math.sin(phi)); let pos = V(h, 0.68, 0, off), ang = 0;
    ball(par, PALE, 0.088 * k, pos.toArray());
    for (let j = 0; j < 3; j++) { ang += P.curl[f][j]; const dir = dir0.clone().multiplyScalar(Math.cos(ang)).addScaledVector(cv, Math.sin(ang)), nx = pos.clone().addScaledVector(dir, LEN[f][j] * k), r0 = (0.086 - j * 0.012) * k;
      taper(par, j === 1 ? DEEP : GOLD, [pos.toArray(), nx.toArray()], (u) => r0 * (1 - 0.14 * u), { seg: 3, rad: 8, caps: false }); if (j < 2) ball(par, PALE, r0 * 0.9, nx.toArray()); else taper(par, PALE, [nx.toArray(), nx.clone().addScaledVector(dir, 0.1 * k).toArray()], (u) => r0 * 0.86 * (1 - 0.75 * u), { seg: 3, rad: 8, caps: false }); pos = nx; } }
  // the thumb
  { let pos = V(h, 0.24, 0.04, 0.36), ang = 0; const t0 = wv.clone().multiplyScalar(0.72).addScaledVector(dv, 0.62).normalize(); ball(par, PALE, 0.11 * k, pos.toArray());
    for (let j = 0; j < 2; j++) { ang += P.thumb[j]; const dir = t0.clone().multiplyScalar(Math.cos(ang)).addScaledVector(cv, Math.sin(ang) * 0.8).addScaledVector(wv, -Math.sin(ang) * 0.5).normalize(), nx = pos.clone().addScaledVector(dir, (j ? 0.24 : 0.3) * k); taper(par, GOLD, [pos.toArray(), nx.toArray()], (u) => (0.11 - j * 0.02) * k * (1 - 0.2 * u), { seg: 3, rad: 8, caps: false }); ball(par, PALE, (0.09 - j * 0.02) * k, nx.toArray()); pos = nx; } }
}
/** One raised arm, made from the leg armour. E: elbow, W: wrist (statue space). s: side. k: size. */
function limb(E, W, s, k, pose) {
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
  hand(fig, at(1.04), n.toArray(), [0, 0, -s], [1, 0, 0], k * 1.3, pose);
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


// ================= the foot: thick six-sided plates with chamfered edges, the side ones long and pointed, each with a framed panel of scrollwork =================
function hexPlate(cx, cz, rot, L, W, y, h, m) {
  const mesh = facet(fig, m, [cx, y, cz], [cx, y + h, cz], [[0, 1], [0.62, 1], [1, 0.86]], 6, [L, W]); mesh.rotation.y = rot;
  const cap = facet(fig, m, [cx, y + h - 0.01, cz], [cx, y + h, cz], [[0, 0.86], [1, 0.001]], 6, [L, W]); cap.rotation.y = rot;
  const g = group(fig, [cx, y + h + 0.03, cz], [0, rot, 0]), hex = (k) => Array.from({ length: 6 }, (_, i) => [Math.cos(i * 1.0472) * L * k, 0, -Math.sin(i * 1.0472) * W * k]);
  taper(g, PALE, hex(0.76), 0.045, { seg: 60, rad: 6, closed: true }); taper(g, PALE, hex(0.36), 0.03, { seg: 48, rad: 6, closed: true }); for (const q of hex(0.76)) ball(g, PALE, 0.075, q);
  for (const q of [-1, 1]) { swirl(g, [q * L * 0.5, 0, 0], [1, 0, 0], [0, 0, 1], Math.min(L, W) * 0.2, 1.7, q); for (const r of [-1, 1]) { swirl(g, [q * L * 0.2, 0, r * W * 0.44], [1, 0, 0], [0, 0, 1], W * 0.15, 1.5, q * r); taper(g, PALE, [[q * L * 0.5, 0, r * W * 0.16], [q * L * 0.36, 0.01, r * W * 0.3], [q * L * 0.26, 0, r * W * 0.38]], 0.03, { seg: 8, rad: 6 }); } }
  blob(g, PALE, [0, 0.02, 0], [L * 0.14, 0.07, W * 0.14]);
}
hexPlate(2.35, 0, 0, 1.6, 1.15, 0, 0.4, GOLD); hexPlate(-2.2, 0, 0, 1.4, 1.1, 0, 0.4, GOLD);
for (const s of [-1, 1]) { hexPlate(0, s * 3.5, Math.PI / 2, 2.0, 1.0, 0, 0.4, GOLD); hexPlate(1.9, s * 1.95, -s * 0.8, 1.05, 0.72, 0, 0.28, DEEP); hexPlate(-1.85, s * 1.95, s * 0.8, 1.05, 0.72, 0, 0.28, DEEP); }
block(fig, DEEP, [0, 0, 0], [0, 0.5, 0], [1.9, 2.4], [1.8, 2.3], null);

// ================= the skirt: a four-sided stepped pyramid. Three flat mirror tiers under a belt panel with two great scrolls; pale panels flare out at each side =================
const tier = (y0, y1, a, b, m = GOLD) => { block(fig, m, [0, y0, 0], [0, y1, 0], a, b); taper(fig, PALE, [[a[0], y0, a[1]], [a[0], y0, -a[1]], [-a[0], y0, -a[1]], [-a[0], y0, a[1]]].map(([x, y, z]) => [x * 1.01, y + 0.03, z * 1.01]), 0.045, { seg: 40, rad: 6, closed: true }); };
tier(0.46, 1.34, [1.74, 2.25], [1.6, 2.07]); tier(1.28, 2.14, [1.5, 1.93], [1.38, 1.77]); tier(2.08, 2.92, [1.28, 1.66], [1.18, 1.52]); tier(2.86, 3.62, [1.1, 1.43], [1.0, 1.29], DEEP);
for (const q of [-1, 1]) { swirl(fig, [1.09, 3.26, q * 0.6], [0, 0, 1], [-0.13, 1, 0], 0.32, 1.9, q); taper(fig, PALE, [[1.12, 3.0, q * 0.12], [1.1, 3.14, q * 0.26], [1.07, 3.4, q * 0.14], [1.05, 3.52, q * 0.3]], 0.04, { seg: 12, rad: 6 }); ball(fig, PALE, 0.07, [1.1, 3.06, q * 0.95]); ball(fig, PALE, 0.07, [1.03, 3.5, q * 0.9]); }
plate(fig, PALE, [[0, -0.2], [0.14, 0], [0, 0.2], [-0.14, 0]], 0.06, [1.1, 3.0, 0], [-0.13, Math.PI / 2, 0, 'YXZ']);
for (const s of [-1, 1]) { block(fig, SATIN, [0, 3.4, s * 1.45], [0, 0.46, s * 2.85], [0.72, 0.16], [1.12, 0.26]); block(fig, GOLD, [0.02, 2.7, s * 1.98], [0.02, 0.46, s * 3.4], [0.5, 0.12], [0.88, 0.22]); swirl(fig, [0, 1.25, s * 3.1], [1, 0, 0], [0, 0.9, -s * 0.44], 0.24, 1.7, s); }
block(fig, DEEP, [-1.1, 3.4, 0], [-2.2, 0.46, 0], [0.06, 0.8], [0.06, 1.2]);
// the waist: narrow, with three ribs and a diamond at the front
lathe(fig, GOLD, [0, 3.55, 0], [0, 4.85, 0], [[0, 0.98], [0.3, 0.8], [0.7, 0.8], [1, 1.0]], [0.92, 1.04], 48); for (const y of [3.92, 4.17, 4.42]) hoop(fig, PALE, 0.83, 0.045, y, 0.93, 1.05);
plate(fig, DEEP, [[0, -0.34], [0.2, 0], [0, 0.34], [-0.2, 0]], 0.08, [0.78, 4.17, 0], [0, Math.PI / 2, 0]);

// ================= the folded arms across the front: three overlapping lames each side, and a great six-sided boss at the centre =================
for (const s of [-1, 1]) { const A = [1.05, 4.9, s * 0.12], B = [0.95, 4.78, s * 2.6]; lathe(fig, GOLD, A, B, [[0, 0.58], [0.3, 0.56], [0.305, 0.67], [0.62, 0.61], [0.625, 0.73], [0.95, 0.65], [1, 0.46]], [1, 1], 40); for (const [t, R] of [[0.31, 0.675], [0.63, 0.735]]) ring(fig, PALE, A, B, t, R, 0.028); ball(fig, DEEP, 0.5, [0.9, 4.74, s * 2.78]); }
facet(fig, SATIN, [1.3, 4.9, 0], [1.78, 4.9, 0], [[0, 0.74], [0.7, 0.74], [1, 0.6]], 6); facet(fig, SATIN, [1.77, 4.9, 0], [1.79, 4.9, 0], [[0, 0.6], [1, 0.001]], 6); facet(fig, PALE, [1.78, 4.9, 0], [1.86, 4.9, 0], [[0, 0.36], [1, 0.3]], 6); ball(fig, GOLD, 0.14, [1.86, 4.9, 0]);

// ================= the chest: a clean mirror bell with a rolled lip; on it a wide collar dish =================
const BELL = [[0, 1.5], [0.04, 1.64], [0.1, 1.6], [0.3, 1.56], [0.6, 1.42], [0.85, 1.2], [1, 1.0]], BY = 5.2, BH = 1.85;
lathe(fig, GOLD, [0, BY, 0], [0, BY + BH, 0], BELL, [0.9, 1.06], 80); hoop(fig, PALE, 1.64, 0.035, BY + 0.07, 0.9, 1.06);
for (const q of [-1, 1]) taper(fig, PALE, [[1.34, 5.95, q * 0.2], [1.2, 6.3, q * 0.6], [0.86, 6.62, q * 0.95], [0.4, 6.86, q * 1.02]], (u) => 0.03 + 0.025 * Math.sin(Math.PI * u), { seg: 20, rad: 6 });
lathe(fig, GOLD, [0, 6.95, 0], [0, 7.32, 0], [[0, 1.0], [0.4, 1.36], [0.8, 1.5], [1, 1.42]], [0.95, 1.05], 72); hoop(fig, PALE, 1.5, 0.055, 7.25, 0.95, 1.05); lathe(fig, DEEP, [0, 7.3, 0], [0, 7.36, 0], [[0, 1.42], [1, 0.5]], [0.95, 1.05], 48);
for (let k = 0; k < 12; k++) { const a = (k / 12) * 6.283; ball(fig, PALE, 0.06, [Math.cos(a) * 1.3 * 0.95, 7.13, Math.sin(a) * 1.3 * 1.05]); }
lathe(fig, DEEP, [0, 7.3, 0], [0, 7.62, 0], [[0, 0.62], [0.5, 0.5], [1, 0.52]]); hoop(fig, PALE, 0.56, 0.05, 7.4);

// ================= four raised arms: the front pair wide, the back pair closer to the helm =================
for (const s of [-1, 1]) {
  limb([0.9, 4.74, s * 3.15], [1.05, 9.3, s * 4.7], s, 1, s > 0 ? 'fist' : 'open');
  lathe(fig, GOLD, [-0.7, 5.5, s * 0.8], [-1.2, 5.1, s * 1.9], [[0, 0.5], [0.5, 0.46], [1, 0.42]]); limb([-1.2, 5.0, s * 2.1], [-1.3, 9.0, s * 2.95], s, 0.8, s > 0 ? 'point' : 'grace');
}

// ================= the head: two faces back to back, one looking each way, under one tall fluted crown that flares to a flat top; the red jewel at the front =================
const head = group(fig, [0, 8.3, 0]); head.scale.setScalar(1.2);
blob(head, GOLD, [0, 0, 0], [0.74, 0.82, 0.56]);
for (const s of [-1, 1]) { const f = face(head, s > 0 ? 0 : Math.PI, s < 0); f.scale.set(1.5, 1.5, 2.7); f.position.set(0, -0.02, s * -0.62);
  taper(head, PALE, [[0.5, 0.42, s * 0.5], [0.66, 0, s * 0.56], [0.52, -0.5, s * 0.5], [0.2, -0.86, s * 0.42]], 0.045, { seg: 16, rad: 6 }); taper(head, PALE, [[-0.5, 0.42, s * 0.5], [-0.66, 0, s * 0.56], [-0.52, -0.5, s * 0.5], [-0.2, -0.86, s * 0.42]], 0.045, { seg: 16, rad: 6 }); }
taper(head, DEEP, [[0.73, 0.4, 0], [0.76, 0, 0], [0.66, -0.5, 0], [0.4, -0.78, 0]], 0.03, { seg: 10, rad: 6, caps: false }); taper(head, DEEP, [[-0.73, 0.4, 0], [-0.76, 0, 0], [-0.66, -0.5, 0]], 0.03, { seg: 10, rad: 6, caps: false });
// the headband and the crown: twelve flat flutes with a raised rib on each edge
lathe(head, PALE, [0, 0.36, 0], [0, 0.66, 0], [[0, 0.84], [0.25, 0.94], [0.75, 0.94], [1, 0.86]], [1, 1], 48); hoop(head, GOLD, 0.95, 0.04, 0.51);
const CR = [[0, 0.88], [0.3, 1.0], [0.65, 1.3], [1, 1.78]], cr = (t) => { for (let i = 1; i < CR.length; i++) if (t <= CR[i][0]) return CR[i - 1][1] + ((CR[i][1] - CR[i - 1][1]) * (t - CR[i - 1][0])) / (CR[i][0] - CR[i - 1][0]); return 1.78; };
facet(head, GOLD, [0, 0.62, 0], [0, 1.72, 0], CR, 12); lathe(head, DARK, [0, 1.15, 0], [0, 1.71, 0], [[0, 0.02], [0.02, 1.05], [1, 1.7]], [1, 1], 24);
for (let i = 0; i < 12; i++) { const a = i * 0.5236, sa = Math.sin(a), ca = Math.cos(a); taper(head, PALE, [0, 0.3, 0.6, 1].map((t) => [sa * (cr(t) + 0.01), 0.62 + 1.1 * t, ca * (cr(t) + 0.01)]), 0.04, { seg: 10, rad: 6 });
  const b = a + 0.2618, sb = Math.sin(b), cb = Math.cos(b), R = (t) => cr(t) * 0.966 + 0.012; taper(head, DEEP, [0.3, 0.6, 0.88].map((t) => [sb * R(t), 0.62 + 1.1 * t, cb * R(t)]), (u) => 0.035 + 0.05 * u, { seg: 6, rad: 6 }); ball(head, PALE, 0.05, [sb * R(0.14), 0.62 + 1.1 * 0.14, cb * R(0.14)]); }
{ const rim = shadow(new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.06, 8, 12), PALE)); rim.rotation.x = Math.PI / 2; rim.position.y = 1.72; head.add(rim); }
// the jewel: a red shield with a silver emblem on a six-sided mount
facet(head, PALE, [0.84, 0.74, 0], [1.06, 0.8, 0], [[0, 0.42], [0.6, 0.42], [1, 0.32]], 6); facet(head, PALE, [1.05, 0.8, 0], [1.07, 0.8, 0], [[0, 0.32], [1, 0.001]], 6);
const gem = plate(head, GEM, [[-0.2, 0.2], [0.2, 0.2], [0.22, -0.02], [0, -0.26], [-0.22, -0.02]], 0.07, [1.1, 0.81, 0], [-0.26, Math.PI / 2, 0, 'YXZ']); plate(head, SILVER, [[-0.08, 0.1], [0.08, 0.1], [0.09, -0.02], [0, -0.13], [-0.09, -0.02]], 0.05, [1.15, 0.83, 0], [-0.26, Math.PI / 2, 0, 'YXZ']);

export const meta = {
  en: 'GEMINI', zh: '双子座黄金圣衣', jp: '双子座の黄金聖衣 · ジェミニ', C: [0, 7.7, 0], R: 34, base: [0.05, 8.6, 12.4],
  glyph: [[[-0.5, 0.58], [0, 0.42], [0.5, 0.58]], [[-0.5, -0.58], [0, -0.42], [0.5, -0.58]], [[-0.22, 0.45], [-0.22, -0.45]], [[0.22, 0.45], [0.22, -0.45]]],
  focus: [
    { T: [0.3, 9.1, 0], a: 98, r: 9.5 }, { T: [1.3, 11.0, -5.2], a: 104, r: 6, h: 0.2 }, { T: [0.8, 5.6, 0], a: 84, r: 10 },
    { T: [0.2, 8.6, 0], a: 150, r: 7.5, h: 0.3 }, { T: [1.2, 2.2, 0], a: 106, r: 9.5, h: 0.8 }, { T: [1.3, 11.0, 5.2], a: 76, r: 6, h: 0.2 }, { T: [2.3, 0.4, 0.6], a: 66, r: 7.5, h: 2.6 },
    { T: [0.2, 8.6, 0], a: 30, r: 7.5, h: 0.3 }, { T: [0, 8.9, 0], a: 96, r: 15, h: 0.5 }, { T: [-1.3, 10.3, 3.2], a: 84, r: 5.5, h: 0.2 }, { T: [1.3, 4.9, 0], a: 96, r: 8, h: 0.6 },
  ],
  animate: (t, { pulse }) => { GEM.emissiveIntensity = 0.7 + 1.6 * pulse + 0.2 * Math.sin(t * 2); gem.scale.setScalar(1 + 0.08 * pulse); },
};
