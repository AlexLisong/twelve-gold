// The Gemini cloth in its object form, after the Saint Cloth Myth EX statue: a bust with no legs.
// Flat engraved foot plates, a column of waist armour, a broad cuirass, a helm with a face on each side, and four arms raised like a candelabra.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, UP, v3, shadow, taper, lathe, ring, feather, shell, swirl, ball, plate, group, blob, mat, THREE } from '../lib/sculpt.js';

// ---- small armour kit (yaw: 0 faces +z, PI/2 faces +x)
const hang = (par, m, L, W, pos, yaw, tilt = 0.2, o = {}) => { const g = group(par, pos, [0, yaw, 0]); feather(g, m, L, W, [0, 0, 0], [-tilt, 0, Math.PI], o); return g; };
const rise = (par, m, L, W, pos, yaw, tilt = 0.15, o = {}) => { const g = group(par, pos, [0, yaw, 0]); feather(g, m, L, W, [0, 0, 0], [tilt, 0, 0], o); return g; };
const cop = (par, m, R, pos, yaw, pitch, o) => { const g = shell(par, m, R, pos, [0, 0, 0], o); g.rotation.set(pitch, yaw, 0, 'YXZ'); return g; };
const seg = (par, A, B, prof, rings = [], sq = [1, 1], m = GOLD) => { lathe(par, m, A, B, prof, sq); for (const [t, R] of rings) ring(par, PALE, A, B, t, R, 0.045); };
const hoop = (par, m, R, r, y, sx, sz) => { const t = shadow(new THREE.Mesh(new THREE.TorusGeometry(R, r, 10, 48), m)); t.rotation.x = Math.PI / 2; t.scale.set(sx, sz, 1); t.position.y = y; par.add(t); return t; };
const GEM = mat('#c1121f', { metal: 0.2, rough: 0.12, emissive: '#7a0010', ei: 0.9 });
/** A clawed gauntlet hand: fingers run along d and curl toward c; w is the spread axis (the thumb side). */
function hand(par, H, d, w, c) {
  const h = v3(H), dv = v3(d).clone().normalize(), wv = v3(w).clone().normalize(), cv = v3(c).clone().normalize(), at = (o, a, b, k) => o.clone().addScaledVector(dv, a).addScaledVector(cv, b).addScaledVector(wv, k).toArray();
  blob(par, DEEP, h.clone().addScaledVector(dv, 0.12).toArray(), [0.3, 0.3, 0.3]); ring(par, PALE, h.clone().addScaledVector(dv, -0.3).toArray(), h.toArray(), 0.6, 0.33, 0.05);
  for (let k = 0; k < 4; k++) { const o = (k - 1.5) * 0.16, L = 1 - Math.abs(k - 1.3) * 0.12; taper(par, GOLD, [at(h, 0.22, 0.02, o), at(h, 0.22 + 0.42 * L, 0.1, o * 1.15), at(h, 0.22 + 0.68 * L, 0.36, o * 1.25), at(h, 0.22 + 0.6 * L, 0.66, o * 1.2)], (u) => 0.095 - 0.045 * u, { seg: 10, rad: 6 }); ball(par, PALE, 0.085, at(h, 0.22 + 0.42 * L, 0.06, o * 1.15)); }
  taper(par, PALE, [at(h, 0.05, 0.05, 0.3), at(h, 0.3, 0.2, 0.5), at(h, 0.5, 0.48, 0.42)], (u) => 0.1 - 0.04 * u, { seg: 8, rad: 6 });
}
/** One arm from shoulder S (statue space): a thick upper arm out to the elbow, a banded gauntlet up to a clawed hand, and the pauldron that hangs at the elbow. */
function arm(S, E, H, s, big) {
  const g = group(fig, S), e = v3(E).clone().sub(v3(S)), h = v3(H).clone().sub(v3(S)), d = h.clone().sub(e).normalize(), k = big ? 1 : 0.86;
  seg(g, [0, 0, 0], e, [[0, 0.5 * k], [0.3, 0.62 * k], [0.75, 0.54 * k], [1, 0.46 * k]], [[0.3, 0.63 * k], [0.78, 0.54 * k]]); ball(g, DEEP, 0.46 * k, e);
  seg(g, e, h, [[0, 0.44 * k], [0.08, 0.72 * k], [0.16, 0.62 * k], [0.45, 0.56 * k], [0.8, 0.42 * k], [0.9, 0.48 * k], [1, 0.36 * k]], [[0.08, 0.735 * k], [0.3, 0.6 * k], [0.55, 0.535 * k], [0.9, 0.5 * k]]);
  const side = new THREE.Vector3(0, 0, s), mid = e.clone().lerp(h, 0.4); feather(g, PALE, h.clone().sub(e).length() * 0.62, 0.22 * k, e.clone().addScaledVector(side, 0.6 * k).toArray(), [0, 0, 0], { bend: 0.03, blunt: 0.4 }).quaternion.setFromUnitVectors(UP, d);
  swirl(g, mid.clone().add(new THREE.Vector3(0.56 * k, 0, 0)).toArray(), [0, 0, 1], d.toArray(), 0.24 * k, 1.5, s);
  // the pauldron hangs under the elbow: a cap, then three overlapping leaves
  cop(g, GOLD, 0.92 * k, [e.x, e.y + 0.2, e.z + s * 0.05], s > 0 ? 0 : Math.PI, 0.55, { phi: 3.4, theta: 1.2, scale: [1.15, 0.9, 1] });
  hang(g, GOLD, 2.7 * k, 0.9 * k, [e.x, e.y + 0.25, e.z + s * 0.62 * k], s > 0 ? 0 : Math.PI, 0.1, { blunt: 0.72, cup: 0.5 }); hang(g, DEEP, 1.8 * k, 0.8 * k, [e.x, e.y + 0.4, e.z + s * 0.76 * k], s > 0 ? 0 : Math.PI, 0.2, { blunt: 0.72, cup: 0.5 });
  hang(g, PALE, 1.9 * k, 0.6 * k, [e.x + 0.6 * k, e.y + 0.2, e.z + s * 0.1], Math.PI / 2, 0.12, { blunt: 0.7, cup: 0.45 }); hang(g, DEEP, 1.9 * k, 0.6 * k, [e.x - 0.6 * k, e.y + 0.2, e.z + s * 0.1], -Math.PI / 2, 0.12, { blunt: 0.7, cup: 0.45 });
  hand(g, h, d.toArray(), [0, 0, -s], [1, 0, 0]);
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

// ================= the foot: a low dais and six flat engraved plates =================
const flat = (m, pts, y, depth = 0.16) => { plate(fig, m, pts.map(([x, z]) => [x, -z]), depth, [0, y + depth / 2, 0], [-Math.PI / 2, 0, 0], 0.04); taper(fig, PALE, pts.map(([x, z]) => [x, y + depth + 0.03, z]), 0.055, { seg: pts.length * 8, rad: 6, closed: true });
  const cx = pts.reduce((a, q) => a + q[0], 0) / pts.length, cz = pts.reduce((a, q) => a + q[1], 0) / pts.length; swirl(fig, [cx, y + depth + 0.06, cz], [1, 0, 0], [0, 0, 1], 0.36, 1.7, cz >= 0 ? 1 : -1); for (const [x, z] of pts) ball(fig, PALE, 0.09, [x * 0.86 + cx * 0.14, y + depth + 0.05, z * 0.86 + cz * 0.14]); };
lathe(fig, DEEP, [0, 0, 0], [0, 0.34, 0], [[0, 2.25], [0.6, 2.3], [1, 2.05]], [1, 1.1], 8);
flat(GOLD, [[1.3, -0.95], [2.7, -0.62], [3.35, 0], [2.7, 0.62], [1.3, 0.95]], 0.02); flat(GOLD, [[-1.3, -1.0], [-2.6, -0.7], [-3.0, 0], [-2.6, 0.7], [-1.3, 1.0]], 0.02);
for (const s of [-1, 1]) { flat(GOLD, [[0.95, s * 1.15], [2.35, s * 1.2], [2.75, s * 2.25], [1.9, s * 3.05], [0.6, s * 2.45]], 0.06); flat(DEEP, [[-0.55, s * 1.7], [0.5, s * 2.7], [0.25, s * 3.75], [-1.2, s * 3.85], [-1.6, s * 2.5]], 0.02); flat(GOLD, [[-1.0, s * 1.2], [-1.7, s * 2.3], [-2.9, s * 2.5], [-2.9, s * 1.3], [-2.0, s * 0.9]], 0.06); }

// ================= the column: three drums of waist armour, a front panel, tassets down each side =================
const ZS = 1.12, drum = [[0.34, 1.62], [1.5, 1.54], [2.66, 1.46]];
for (const [y, r] of drum) { lathe(fig, GOLD, [0, y, 0], [0, y + 1.16, 0], [[0, r * 0.97], [0.08, r], [0.5, r * 1.02], [0.92, r], [1, r * 0.96]], [1, ZS], 48); hoop(fig, PALE, r + 0.02, 0.07, y + 0.05, 1, ZS); hoop(fig, PALE, r + 0.02, 0.05, y + 1.1, 1, ZS);
  for (const q of [-1, 1]) { const a = q * 0.42; taper(fig, PALE, [[Math.cos(a) * (r + 0.04), y + 0.08, Math.sin(a) * (r + 0.04) * ZS], [Math.cos(a) * (r * 1.02 + 0.04), y + 0.58, Math.sin(a) * (r * 1.02 + 0.04) * ZS], [Math.cos(a) * (r + 0.04), y + 1.08, Math.sin(a) * (r + 0.04) * ZS]], 0.05, { seg: 8, rad: 6 }); ball(fig, PALE, 0.08, [Math.cos(a * 0.55) * (r * 1.02 + 0.03), y + 0.58, Math.sin(a * 0.55) * (r * 1.02 + 0.03) * ZS]); } }
swirl(fig, [1.66, 2.1, 0], [0, 0, 1], [0, 1, 0], 0.3, 1.6, 1); swirl(fig, [1.72, 0.92, 0], [0, 0, 1], [0, 1, 0], 0.26, 1.4, -1); plate(fig, DEEP, [[0, -0.42], [0.24, 0], [0, 0.42], [-0.24, 0]], 0.08, [1.52, 3.24, 0], [0, Math.PI / 2, 0]); ball(fig, PALE, 0.1, [1.6, 3.24, 0]);
for (const a of [0.95, 1.5, 2.05, 2.6, 3.1416]) for (const s of a > 3.1 ? [1] : [-1, 1]) { const R = 1.5, long = Math.abs(a - 1.5) < 0.3; hang(fig, long ? GOLD : DEEP, long ? 3.3 : 2.7, 0.62, [Math.cos(a) * (R + 0.06), 3.86, s * Math.sin(a) * (R + 0.06) * ZS], Math.PI / 2 - s * a, 0.07, { blunt: 0.34, cup: 0.4, bend: -0.02 }); }
// the belt
lathe(fig, DEEP, [0, 3.82, 0], [0, 4.5, 0], [[0, 1.5], [0.25, 1.52], [0.6, 1.25], [1, 1.12]], [1, ZS], 48); hoop(fig, PALE, 1.53, 0.09, 3.98, 1, ZS); hoop(fig, PALE, 1.16, 0.06, 4.46, 1, ZS);
blob(fig, PALE, [1.5, 4.0, 0], [0.16, 0.3, 0.36]); ball(fig, GEM, 0.13, [1.63, 4.0, 0]);

// ================= the cuirass =================
const T = group(fig, [0, 2.95, 0]); T.scale.set(1.22, 1.05, 1.46);
lathe(T, GOLD, [0, 1.0, 0], [0, 1.75, 0], [[0, 0.78], [0.5, 0.7], [1, 0.72]], [0.92, 1.05]); for (let k = 0; k < 2; k++) hoop(T, k ? GOLD : PALE, 0.74, 0.06, 1.2 + k * 0.3, 0.94, 1.07);
lathe(T, GOLD, [0, 1.6, 0], [0, 3.3, 0], [[0, 0.66], [0.22, 0.9], [0.6, 1.08], [0.85, 0.9], [1, 0.44]], [0.96, 1.2]);
for (const s of [-1, 1]) { ball(T, GOLD, 0.58, [0.54, 2.66, s * 0.54], [0.72, 0.84, 1.0]); taper(T, PALE, [[0.94, 2.12, s * 0.04], [0.88, 2.2, s * 0.58], [0.5, 2.34, s * 1.08]], 0.05, { seg: 12, rad: 6 }); swirl(T, [0.94, 2.7, s * 0.52], [0, 0, 1], [0, 1, 0], 0.22, 1.5, s);
  taper(T, PALE, [[-0.86, 3.0, s * 0.5], [-1.02, 2.3, s * 0.62], [-0.8, 1.5, s * 0.4]], 0.05, { seg: 12, rad: 6 }); }
taper(T, PALE, [[0.5, 3.12, -0.95], [0.86, 3.02, -0.45], [0.94, 2.98, 0], [0.86, 3.02, 0.45], [0.5, 3.12, 0.95]], (u) => 0.07 + 0.05 * Math.sin(Math.PI * u), { seg: 24, rad: 8 });
plate(T, DEEP, [[0, -0.5], [0.24, -0.05], [0.16, 0.3], [-0.16, 0.3], [-0.24, -0.05]], 0.08, [1.0, 2.62, 0], [0, Math.PI / 2, 0]); ball(T, PALE, 0.1, [1.09, 2.72, 0]);
taper(T, PALE, [[-0.8, 1.1, 0], [-1.02, 1.8, 0], [-1.0, 2.6, 0], [-0.55, 3.3, 0]], (u) => 0.07 + 0.04 * Math.sin(u * 12.6) ** 2, { seg: 30, rad: 8 }); hang(T, DEEP, 2.2, 0.75, [-1.0, 2.9, 0], -Math.PI / 2, 0.06, { blunt: 0.35, cup: 0.3 });
lathe(T, DEEP, [0, 3.2, 0], [0, 3.8, 0], [[0, 0.6], [0.4, 0.5], [1, 0.46]], [1, 0.82]); lathe(T, GOLD, [0, 3.18, 0], [0, 3.74, 0], [[0, 0.52], [0.45, 0.62], [1, 0.8]], [0.9, 0.7]); hoop(T, PALE, 0.8, 0.05, 3.74, 0.9, 0.7);
for (const s of [-1, 1]) for (let k = 0; k < 2; k++) cop(T, k ? DEEP : GOLD, 0.6 + k * 0.1, [0, 3.0 - k * 0.14, s * (1.2 + k * 0.1)], s > 0 ? 0 : Math.PI, 0.7 + k * 0.2, { phi: 3.0, theta: 1.05 + k * 0.08, scale: [1.12, 0.8, 0.8] });

// ================= four arms, all raised: the front pair wide, the back pair closer to the helm =================
for (const s of [-1, 1]) {
  arm([0.35, 5.75, s * 1.75], [0.6, 5.35, s * 3.75], [1.0, 9.6, s * 5.0], s, true);
  arm([-0.55, 5.95, s * 1.5], [-1.0, 6.1, s * 2.75], [-1.05, 9.9, s * 2.95], s, false);
}

// ================= the helm: a low winged crown, a red jewel on the brow, a face on each side =================
const head = group(fig, [0, 7.52, 0]); head.scale.setScalar(1.62);
blob(head, GOLD, [0, 0, 0], [0.5, 0.56, 0.5]); face(head, Math.PI / 2 - 1.05, false); face(head, Math.PI / 2 + 1.05, true);
{ const arch = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.13, 10, 40), DEEP)); arch.scale.set(1, 1.06, 1.6); head.add(arch);
  for (const z of [-0.27, 0.27]) { const r = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.04, 8, 40), PALE)); r.scale.set(1, 1.06, 1); r.position.z = z; head.add(r); } }
plate(head, PALE, [[0, 0.5], [0.24, 0.36], [0.3, -0.1], [0.14, -0.42], [0, -0.3], [-0.14, -0.42], [-0.3, -0.1], [-0.24, 0.36]], 0.07, [0.6, 0.02, 0], [0, Math.PI / 2, 0]);
for (const q of [-1, 1]) blob(head, DEEP, [0.655, 0.02, q * 0.11], [0.02, 0.035, 0.075], [q * 0.3, 0, 0]);
plate(head, DEEP, [[0, -0.24], [0.15, 0], [0, 0.24], [-0.15, 0]], 0.06, [0.68, 0.36, 0], [0, Math.PI / 2, 0]); const gem = ball(head, GEM, 0.1, [0.74, 0.36, 0]);
for (const s of [-1, 1]) { for (let k = 0; k < 3; k++) rise(head, k === 1 ? GOLD : PALE, 0.95 - k * 0.2, 0.2, [0.42 - k * 0.3, 0.42, s * (0.2 + k * 0.12)], s > 0 ? 0.25 : Math.PI - 0.25, 0.5 + k * 0.16, { bend: 0.22, blunt: 0.42 });
  taper(head, GOLD, [[0.3, 0.3, s * 0.4], [0.2, 0.62, s * 0.78], [-0.05, 0.95, s * 0.95], [-0.4, 1.1, s * 0.86]], (u) => 0.13 * Math.pow(1 - u, 0.75) + 0.012, { seg: 20, rad: 10 }); }
taper(head, PALE, [[0.56, 0.5, 0], [0.4, 0.86, 0], [0, 1.0, 0], [-0.45, 0.82, 0]], (u) => 0.1 * Math.sin(Math.PI * Math.min(1, u + 0.12)) + 0.02, { seg: 20, rad: 8 });

export const meta = {
  en: 'GEMINI', zh: '双子座黄金圣衣', jp: '双子座の黄金聖衣 · ジェミニ', C: [0, 7.5, 0], R: 34, base: [0.1, 8.4, 9.6],
  glyph: [[[-0.5, 0.58], [0, 0.42], [0.5, 0.58]], [[-0.5, -0.58], [0, -0.42], [0.5, -0.58]], [[-0.22, 0.45], [-0.22, -0.45]], [[0.22, 0.45], [0.22, -0.45]]],
  focus: [
    { T: [0.4, 7.6, 0], a: 100, r: 8 }, { T: [0.9, 9.9, -5.0], a: 128, r: 7, h: 0.4 }, { T: [0.6, 5.5, 0], a: 84, r: 10 },
    { T: [0.3, 7.55, -0.5], a: 143, r: 6.2 }, { T: [1.2, 2.2, 0], a: 104, r: 10, h: 0.8 }, { T: [0.5, 5.0, 4.0], a: 52, r: 9 }, { T: [2.0, 0.3, 1.2], a: 62, r: 8, h: 2.2 }, { T: [0.3, 7.55, 0.5], a: 37, r: 6.2 }, { T: [0, 9.0, 0], a: 96, r: 14, h: 0.5 },
  ],
  animate: (t, { pulse }) => { GEM.emissiveIntensity = 0.7 + 1.6 * pulse + 0.2 * Math.sin(t * 2); gem.scale.setScalar(1 + 0.15 * pulse); },
};
