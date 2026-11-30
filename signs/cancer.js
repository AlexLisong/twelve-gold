// The Cancer cloth in its object form, after the design sheet: a low, wide crab. A broad shell of layered plates, a fan of long flat blade legs on each side,
// two long wing spikes over the shoulders, a small pointed mask with a red jewel and two tall horns at the front, and two great curved claws low at the front centre.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, SATIN, RUBY, DARK, UP, v3, shadow, taper, lathe, ring, feather, swirl, plate, group, THREE } from '../lib/sculpt.js';

/** An armoured joint: a short barrel with a rim at each end, in place of a bare ball. */
function knuckle(par, P, r, dir) { const a = v3(P), d = v3(dir).clone().normalize(), A = a.clone().addScaledVector(d, -r * 0.72).toArray(), B = a.clone().addScaledVector(d, r * 0.72).toArray(); lathe(par, DEEP, A, B, [[0, r * 0.6], [0.16, r], [0.84, r], [1, r * 0.6]]); ring(par, PALE, A, B, 0.16, r * 1.01, 0.04); ring(par, PALE, A, B, 0.84, r * 1.01, 0.04); }
/** A flat pointed blade from A to B whose face looks toward `face` (default: the statue's front). */
function blade(par, m, A, B, W, face = [1, 0, 0], o = {}) {
  const a = v3(A), y = v3(B).clone().sub(a), L = y.length(); y.normalize(); const z = v3(face).clone().addScaledVector(y, -v3(face).dot(y)).normalize(), x = y.clone().cross(z), g = group(par, a.toArray());
  g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); feather(g, m, L, W, [0, 0, 0], [0, 0, 0], { bend: 0.03, cup: 0.3, blunt: 0.4, ...o }); return g;
}
/** An angular armour block from A to B: a box whose cross-section goes from half-sizes a to b. */
function block(par, m, A, B, a, b) {
  const p0 = v3(A), d = v3(B).clone().sub(p0), len = d.length(), g = new THREE.BoxGeometry(2, len, 2), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const top = p.getY(i) > 0; p.setXYZ(i, p.getX(i) * (top ? b[0] : a[0]), p.getY(i) + len / 2, p.getZ(i) * (top ? b[1] : a[1])); }
  g.computeVertexNormals(); const gr = group(par, p0.toArray()); gr.quaternion.setFromUnitVectors(UP, d.normalize()); gr.add(shadow(new THREE.Mesh(g, m)));
  for (const [qx, qz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) taper(gr, PALE, [[qx * a[0], 0, qz * a[1]], [qx * b[0], len, qz * b[1]]], 0.04, { seg: 4, rad: 6 });
  return gr;
}

// The whole crab leans: the back is up and the front is down, so the top of the shell shows to the camera.
const TILT = 0.3, HY = 3.65, crab = group(fig, [0, HY, 0], [0, 0, -TILT]), ground = (x) => (-HY + 0.04 + Math.sin(TILT) * x) / Math.cos(TILT);   // local y of the plinth top under local x

// ================= the shell, as on the statue: a pale crescent of ribbed lames across the front, and behind it a mass of angular blocks with fins =================
lathe(crab, DEEP, [0, -0.8, 0], [0, 0.3, 0], [[0, 1.2], [0.4, 2.5], [0.75, 2.75], [1, 2.3]], [0.62, 1], 56);
{ const rim = shadow(new THREE.Mesh(new THREE.TorusGeometry(2.76, 0.08, 10, 72), PALE)); rim.rotation.x = Math.PI / 2; rim.scale.set(0.62, 1, 1); rim.position.y = 0.05; crab.add(rim); }
// five ribbed lames in a row: each one a short barrel with a rim at each end and two ribs
for (let k = -2; k <= 2; k++) { const a = Math.abs(k), q = Math.sign(k), c = [1.2 - a * 0.3, 0.4 - a * 0.07, k * 1.08], t = v3([-0.3 * q, -0.07 * q, 1.08]).normalize().multiplyScalar(0.58), A = [c[0] - t.x, c[1] - t.y, c[2] - t.z], B = [c[0] + t.x, c[1] + t.y, c[2] + t.z], R = 0.52 - a * 0.035;
  lathe(crab, SATIN, A, B, [[0, R * 0.8], [0.07, R], [0.5, R * 1.04], [0.93, R], [1, R * 0.8]], [1.3, 0.86], 40); for (const u of [0.07, 0.36, 0.64, 0.93]) ring(crab, PALE, A, B, u, R * 1.02, 0.03).scale.set(1.3, 0.86, 1); }
for (const s of [-1, 1]) taper(crab, SATIN, [[0.6, 0.3, s * 2.5], [0.45, 0.42, s * 3.2], [0.2, 0.62, s * 4.1]], (u) => 0.44 * Math.pow(1 - u, 0.8) + 0.02, { seg: 16, rad: 12 });
// the angular blocks behind the crescent: a centre block with a roof, two shoulder blocks that lean out, a rear block; pointed fins rise from them
block(crab, GOLD, [-0.35, 0.15, 0], [-0.45, 1.05, 0], [0.95, 1.2], [0.55, 0.8]); block(crab, DEEP, [-0.45, 1.05, 0], [-0.6, 1.4, 0], [0.5, 0.72], [0.16, 0.3]);
block(crab, DEEP, [-1.65, 0.05, 0], [-1.85, 0.8, 0], [0.55, 1.6], [0.34, 1.15]);
for (const s of [-1, 1]) { block(crab, GOLD, [-0.55, 0.12, s * 1.95], [-0.8, 1.0, s * 2.35], [0.9, 0.72], [0.52, 0.42]); block(crab, SATIN, [-0.1, 0.5, s * 2.75], [-0.3, 0.95, s * 3.3], [0.6, 0.4], [0.3, 0.2]);
  blade(crab, GOLD, [-0.9, 0.85, s * 2.2], [-2.5, 1.9, s * 3.3], 0.62, [0, 1, 0], { blunt: 0.4 }); blade(crab, DEEP, [-1.5, 0.6, s * 1.4], [-2.9, 1.3, s * 2.0], 0.5, [0, 1, 0], { blunt: 0.4 }); blade(crab, SATIN, [-1.9, 0.6, s * 0.5], [-3.1, 1.1, s * 0.8], 0.42, [0, 1, 0], { blunt: 0.4 });
  swirl(crab, [-0.42, 0.62, s * 1.22], [1, 0, 0], [0, 0.9, s * 0.44], 0.24, 1.7, s); }

// ================= the mask at the front centre: a pointed shield with a red jewel, a dark recess below it, two tall thin horns =================
const mask = group(crab, [1.85, -0.15, 0]);
plate(mask, DARK, [[-1.0, 0.1], [1.0, 0.1], [0.6, -0.75], [-0.6, -0.75]], 0.06, [0.0, -0.1, 0], [0, Math.PI / 2, 0]);
plate(mask, GOLD, [[0, 0.75], [0.52, 0.42], [0.58, -0.1], [0, -0.72], [-0.58, -0.1], [-0.52, 0.42]], 0.2, [0.16, 0.12, 0], [-0.15, Math.PI / 2, 0, 'YXZ']);
taper(mask, PALE, [[0, 0.75], [0.52, 0.42], [0.58, -0.1], [0, -0.72], [-0.58, -0.1], [-0.52, 0.42]].map(([z, y]) => [0.3 - (y - 0.12) * 0.15, y + 0.12, z]), 0.05, { seg: 48, rad: 6, closed: true });
plate(mask, SATIN, [[0, 0.3], [0.26, 0.15], [0.26, -0.15], [0, -0.42], [-0.26, -0.15], [-0.26, 0.15]].map(([z, y]) => [z * 0.92, y * 0.92]), 0.08, [0.3, 0.14, 0], [-0.15, Math.PI / 2, 0, 'YXZ']);
const gem = plate(mask, RUBY, [[0, 0.3], [0.26, 0.15], [0.26, -0.15], [0, -0.42], [-0.26, -0.15], [-0.26, 0.15]].map(([z, y]) => [z * 0.56, y * 0.56]), 0.08, [0.36, 0.15, 0], [-0.15, Math.PI / 2, 0, 'YXZ']);
for (const s of [-1, 1]) { taper(mask, PALE, [[0.1, 0.5, s * 0.45], [0.05, 1.3, s * 0.62], [-0.1, 2.3, s * 0.72], [-0.3, 3.2, s * 0.66]], (u) => 0.1 * Math.pow(1 - u, 0.8) + 0.012, { seg: 24, rad: 8 });
  blade(mask, GOLD, [0.0, 0.1, s * 0.55], [-0.2, 0.55, s * 1.75], 0.3, [1, 0, 0], { blunt: 0.4 }); blade(mask, DEEP, [0.05, -0.25, s * 0.5], [0.0, -0.5, s * 1.5], 0.24, [1, 0, 0], { blunt: 0.4 }); }

// ================= each side: two long wing spikes over the shoulder, and four thick armoured legs that splay out and down =================
const legs = [];
for (const s of [-1, 1]) {
  blade(crab, GOLD, [0.3, 0.55, s * 2.0], [0.3, 1.9, s * 5.7], 0.56, [1, 0, 0], { blunt: 0.3, bend: 0.01 }); blade(crab, DEEP, [-0.5, 0.7, s * 2.0], [-0.8, 2.2, s * 5.0], 0.48, [1, 0, 0], { blunt: 0.3, bend: 0.01 });
  for (let k = 0; k < 4; k++) { const u = k / 3, x0 = 1.05 - u * 2.5, sp = (u - 0.42) * 1.5, H = [x0, -0.25, s * 2.55], K = [x0 + sp * 1.2, 0.6 + u * 0.3, s * (3.95 + u * 0.4)], tx = x0 + sp * 2.7, F = [tx, ground(tx), s * (5.55 + u * 0.35)], M = [K[0] + (F[0] - K[0]) * 0.68, K[1] + (F[1] - K[1]) * 0.68, K[2] + (F[2] - K[2]) * 0.68], g = group(crab), m = k % 2 ? DEEP : GOLD;
    knuckle(g, H, 0.42, [K[0] - H[0], K[1] - H[1], K[2] - H[2]]); lathe(g, m, H, K, [[0, 0.38], [0.25, 0.56], [0.75, 0.52], [1, 0.4]], [1, 0.74]); knuckle(g, K, 0.42, [F[0] - K[0], F[1] - K[1], F[2] - K[2]]);
    taper(g, SATIN, [[K[0], K[1] + 0.25, K[2]], [K[0] - 0.15, K[1] + 0.85, K[2] + s * 0.35], [K[0] - 0.4, K[1] + 1.35, K[2] + s * 0.95]], (q) => 0.22 * (1 - q) + 0.015, { seg: 12, rad: 8 });
    lathe(g, GOLD, K, M, [[0, 0.42], [0.2, 0.64], [0.65, 0.54], [1, 0.36]], [1, 0.66]); blade(g, SATIN, [K[0] + 0.3, K[1] - 0.2, K[2] + s * 0.25], [M[0] + 0.25, M[1] + 0.2, M[2] + s * 0.2], 0.4, [1, 0.2, s * 0.4], { blunt: 0.5 });
    blade(g, m, [K[0], K[1] - 0.5, K[2] + s * 0.5], [M[0], M[1] + 0.7, M[2] + s * 1.0], 0.34, [1, 0, 0], { blunt: 0.35, ridge: false });
    lathe(g, DEEP, M, F, [[0, 0.34], [0.15, 0.42], [0.5, 0.3], [1, 0.02]], [1, 0.66]); taper(g, PALE, [M, [(M[0] + F[0]) / 2 + 0.2, (M[1] + F[1]) / 2, (M[2] + F[2]) / 2 + s * 0.08], F], (q) => 0.07 * (1 - q) + 0.012, { seg: 8, rad: 6 }); legs.push(g); }
}

// ================= the claws: a banded arm round to the front, an angular hand, two great curved talons that almost meet at the centre =================
const claws = [-1, 1].map((s) => {
  const S = [1.3, -0.3, s * 2.4], E = [2.9, -0.75, s * 2.9], Wp = [3.55, -1.2, s * 1.55];
  knuckle(crab, S, 0.42, [E[0] - S[0], E[1] - S[1], E[2] - S[2]]); lathe(crab, GOLD, S, E, [[0, 0.36], [0.2, 0.5], [0.7, 0.44], [1, 0.36]], [1, 0.8]); knuckle(crab, E, 0.42, [Wp[0] - E[0], Wp[1] - E[1], Wp[2] - E[2]]);
  blade(crab, SATIN, [E[0], E[1] + 0.2, E[2]], [E[0] - 0.4, E[1] + 0.9, E[2] + s * 1.3], 0.3, [1, 0, 0], { blunt: 0.35 });
  const g = group(crab, E); block(g, GOLD, [0, 0, 0], [Wp[0] - E[0], Wp[1] - E[1], Wp[2] - E[2]], [0.42, 0.5], [0.62, 0.78]);
  const h = [Wp[0] - E[0], Wp[1] - E[1], Wp[2] - E[2]]; swirl(g, [h[0] * 0.55 + 0.5, h[1] * 0.55 + 0.1, h[2] * 0.55], [0, 0, 1], [0, 1, 0], 0.26, 1.6, s);
  const t = group(g, h);   // the talons hinge at the hand
  taper(t, SATIN, [[0, 0.25, 0], [0.45, 0.0, -s * 0.9], [0.5, -0.75, -s * 1.7], [0.2, -1.55, -s * 2.1]], (u) => 0.4 * Math.pow(1 - u, 0.7) + 0.02, { seg: 36, rad: 14 });
  taper(t, SATIN, [[0, -0.3, 0], [0.3, -0.75, -s * 0.6], [0.25, -1.3, -s * 1.15], [0.0, -1.75, -s * 1.3]], (u) => 0.3 * Math.pow(1 - u, 0.7) + 0.02, { seg: 30, rad: 12 });
  blade(g, SATIN, [h[0] * 0.2, h[1] * 0.2 + 0.45, h[2] * 0.2], [h[0] * 0.2 - 0.5, h[1] * 0.2 + 1.3, h[2] * 0.2 + s * 0.9], 0.36, [1, 0, 0], { blunt: 0.35 }); blade(g, GOLD, [h[0] * 0.6, h[1] * 0.6 + 0.55, h[2] * 0.6], [h[0] * 0.6 - 0.3, h[1] * 0.6 + 1.25, h[2] * 0.6 + s * 0.8], 0.3, [1, 0, 0], { blunt: 0.35 });
  return t;
});

export const meta = {
  en: 'CANCER', zh: '巨蟹座黄金圣衣', jp: '蟹座の黄金聖衣 · キャンサー', C: [0.4, 4.6, 0], R: 38, base: [0.5, 9.6, 12.8],
  glyph: [[[-0.58, 0.28], [-0.2, 0.5], [0.3, 0.42], [0.58, 0.2]], [[0.58, -0.28], [0.2, -0.5], [-0.3, -0.42], [-0.58, -0.2]], [[-0.5, 0.2], [-0.32, 0.34], [-0.14, 0.2], [-0.32, 0.06], [-0.5, 0.2]], [[0.5, -0.2], [0.32, -0.34], [0.14, -0.2], [0.32, -0.06], [0.5, -0.2]]],
  focus: [
    { T: [1.9, 3.9, 0], a: 96, r: 8.5, h: 1.2 }, { T: [3.4, 1.9, 0], a: 104, r: 9, h: 1.0 }, { T: [0.3, 4.6, 0], a: 78, r: 11, h: 6 },
    { T: [0.6, 3.6, -4.6], a: 132, r: 9.5, h: 1.5 }, { T: [0.4, 6.4, 4.2], a: 62, r: 10, h: 1.2 }, { T: [1.2, 4.6, 1.2], a: 80, r: 7, h: 2.2 }, { T: [-1.6, 5.6, 0], a: -70, r: 12, h: 3 }, { T: [3.0, 2.6, 2.2], a: 58, r: 8.5, h: 1.2 },
  ],
  animate: (t, { pulse }) => { claws.forEach((c, i) => { c.rotation.y = (i ? -1 : 1) * (0.06 * Math.sin(t * 1.3 + i) + 0.2 * pulse); }); legs.forEach((g, i) => { g.rotation.x = 0.012 * Math.sin(t * 1.7 + i); }); RUBY.emissiveIntensity = 0.7 + 1.6 * pulse; gem.scale.setScalar(1 + 0.08 * pulse); },
};
