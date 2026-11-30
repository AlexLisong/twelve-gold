// The Scorpio cloth in its object form, after the design sheet: a golden scorpion whose back is a mass of layered pointed plates, a red jewel on the head shield,
// two tusks, the great pincers reaching forward and low, and a tail of round beads that arches high over the back to a bulb with a curved sting.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, v3, taper, lathe, ring, feather, swirl, ball, blob, group, mat, THREE } from '../lib/sculpt.js';

const GEM = mat('#c1121f', { metal: 0.2, rough: 0.12, emissive: '#7a0010', ei: 0.9 }), SILVER = mat('#eef0f4', { metal: 1, rough: 0.18 });
/** A flat pointed blade from A to B whose face looks toward `face`. */
function blade(par, m, A, B, W, face = [0, 1, 0], o = {}) {
  const a = v3(A), y = v3(B).clone().sub(a), L = y.length(); y.normalize(); const z = v3(face).clone().addScaledVector(y, -v3(face).dot(y)).normalize(), x = y.clone().cross(z), g = group(par, a.toArray());
  g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); feather(g, m, L, W, [0, 0, 0], [0, 0, 0], { bend: 0.05, cup: 0.35, blunt: 0.4, ...o }); return g;
}

// ---- the body: seven overlapping back plates that narrow to the tail, on a banded belly; the body rises to the front
const X0 = -2.9, X1 = 2.3, cy = (x) => 2.75 + (x - X0) * 0.17, W = (x) => 2.15 * Math.pow(Math.sin(Math.PI * (0.16 + 0.76 * (x - X0) / (X1 - X0))), 0.7), HY = 0.68;
const hoop = (x, k = 1, n = 28) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283; return [x, cy(x) + Math.sin(a) * W(x) * HY * k, Math.cos(a) * W(x) * k]; });
blob(fig, DEEP, [(X0 + X1) / 2, cy(-0.3) - 0.12, 0], [2.75, 1.0, 1.85]);
// the back: five rows of long pointed plates. Each row fans across the back and sweeps up and back over the row behind, like a spiked shell.
for (let r = 0; r < 5; r++) { const x = 1.75 - r * 1.03; for (let k = 0; k < 5; k++) { const a = (k - 2) * 0.56, sy = Math.cos(a), sz = Math.sin(a), A = [x + 0.55, cy(x) + sy * W(x) * HY * 0.88, sz * W(x) * 0.95], L = 2.5 - Math.abs(k - 2) * 0.22 - r * 0.08;
    blade(fig, (k + r) % 2 ? DEEP : GOLD, A, [A[0] - L * 0.84, A[1] + sy * L * 0.42 + 0.2, A[2] + sz * L * 0.8], 0.66, [0.5, sy, sz], { blunt: 0.36 }); } }
for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const x = 1.6 - k * 1.1; blade(fig, PALE, [x, cy(x) + 0.1, s * W(x) * 0.95], [x - 0.9, cy(x) + 0.55, s * (W(x) + 1.7)], 0.4, [0.2, 1, 0], { blunt: 0.36 }); }
// the head shield: eyes, brow ridges, two small jaws
const HX = 2.85, HYc = cy(2.85);
blob(fig, GOLD, [HX, HYc + 0.1, 0], [1.2, 0.95, 1.85], [0, 0, 0.17]); taper(fig, PALE, [[HX - 0.6, HYc + 0.3, -1.75], [HX + 0.5, HYc + 0.2, -1.6], [HX + 1.1, HYc + 0.25, -0.6], [HX + 1.2, HYc + 0.3, 0], [HX + 1.1, HYc + 0.25, 0.6], [HX + 0.5, HYc + 0.2, 1.6], [HX - 0.6, HYc + 0.3, 1.75]], 0.09, { seg: 60, rad: 8 });
taper(fig, PALE, [[HX - 0.9, HYc + 1.0, 0], [HX, HYc + 1.15, 0], [HX + 1.05, HYc + 0.7, 0]], (u) => 0.1 + 0.06 * Math.sin(u * 3.14), { seg: 20, rad: 8 });
for (const s of [-1, 1]) { ball(fig, PALE, 0.2, [HX + 0.6, HYc + 0.9, s * 0.45]); ball(fig, DEEP, 0.13, [HX + 0.75, HYc + 0.45, s * 1.05]); swirl(fig, [HX - 0.1, HYc + 1.02, s * 0.8], [1, 0, 0], [0, -0.4 * s, 1], 0.24, 1.5, s);
  taper(fig, PALE, [[HX + 0.9, HYc - 0.05, s * 0.3], [HX + 1.5, HYc - 0.2, s * 0.42], [HX + 1.85, HYc - 0.55, s * 0.22]], (u) => 0.19 * (1 - u) + 0.015, { seg: 12, rad: 8 }); }

blob(fig, GEM, [HX + 0.55, HYc + 1.02, 0], [0.46, 0.16, 0.3], [0, 0, -0.1]); blob(fig, PALE, [HX + 0.55, HYc + 0.97, 0], [0.6, 0.1, 0.42], [0, 0, -0.1]);
for (const s of [-1, 1]) { taper(fig, PALE, [[HX + 0.1, HYc + 0.3, s * 1.6], [HX + 0.8, HYc + 0.8, s * 2.35], [HX + 1.25, HYc + 1.8, s * 2.4], [HX + 1.15, HYc + 2.8, s * 2.0]], (u) => 0.27 * Math.pow(1 - u, 0.75) + 0.015, { seg: 26, rad: 12 }); blade(fig, GOLD, [HX - 0.2, HYc + 0.6, s * 1.2], [HX - 0.7, HYc + 2.0, s * 2.2], 0.5, [1, 0.3, 0], { blunt: 0.36 }); }

for (const s of [-1, 1]) { blob(fig, GOLD, [HX + 0.35, HYc + 0.15, s * 1.55], [0.95, 0.62, 0.6], [0, s * 0.35, 0.17]); swirl(fig, [HX + 0.45, HYc + 0.72, s * 1.6], [1, 0, 0], [0, -0.3 * s, 1], 0.3, 1.8, s); swirl(fig, [HX + 1.1, HYc + 0.3, s * 1.2], [0, 0, 1], [-0.3, 1, 0], 0.22, 1.6, s); }
{ const sw = (c, u, v, size, flip) => { const pts = []; for (let i = 0; i <= 22; i++) { const a = (i / 22) * 1.5 * 6.283, r = size * (0.12 + 0.88 * (i / 22)); pts.push([0, 1, 2].map((q) => c[q] + u[q] * Math.cos(a) * r * flip + v[q] * Math.sin(a) * r)); } taper(fig, SILVER, pts, 0.035, { seg: 44, rad: 6 }); };
  for (const s of [-1, 1]) { sw([HX - 0.1, HYc + 1.1, s * 0.5], [1, 0, 0], [0, -0.2 * s, 1], 0.22, s); sw([-0.9, cy(-0.9) + 2.0, s * 0.35], [1, 0, 0], [0, 0, 1], 0.2, -s); } }

// ---- eight legs, as on the statue: flat armour blades. A short thigh plate out to the knee, a long flat shin plate with a centre ridge, a pointed toe plate.
function leg(H, K, A, F, s, k) {
  const out = [0.25, 0.3, s], m = k % 2 ? DEEP : GOLD;
  ball(fig, DEEP, 0.3, H); blade(fig, m, H, [K[0], K[1] + 0.15, K[2]], 0.52, [0.2, 1, 0], { blunt: 0.7, bend: 0.02 }); ball(fig, DEEP, 0.26, K);
  blade(fig, GOLD, [K[0], K[1] + 0.25, K[2] - s * 0.1], [A[0], A[1] - 0.25, A[2]], 0.62, out, { blunt: 0.78, bend: 0.03, cup: 0.5, depth: 0.09 });
  blade(fig, PALE, [K[0], K[1] + 0.1, K[2] + s * 0.06], [(K[0] + A[0]) / 2, (K[1] + A[1]) / 2 + 0.3, (K[2] + A[2]) / 2 + s * 0.12], 0.4, out, { blunt: 0.6, ridge: false });
  blade(fig, m, [A[0], A[1] + 0.35, A[2] - s * 0.05], F, 0.5, out, { blunt: 0.3, bend: 0.04, cup: 0.5, depth: 0.08 }); swirl(fig, [K[0] + (A[0] - K[0]) * 0.25, K[1] + (A[1] - K[1]) * 0.25, K[2] + (A[2] - K[2]) * 0.25 + s * 0.12], [1, 0, 0], [0, 1, 0], 0.15, 1.4, s);
}
for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
  const x = 1.9 - k * 1.05, H = [x, cy(x) - 0.25, s * W(x) * 0.85], f = (k - 1.3) * -0.34, dx = Math.sin(f), dz = s * Math.cos(f);
  leg(H, [H[0] + dx * 1.1, H[1] + 0.75 + (k % 2) * 0.2, H[2] + dz * 1.45], [H[0] + dx * 2.2, 1.35, H[2] + dz * 2.75], [H[0] + dx * 2.6, 0.02, H[2] + dz * 3.2], s, k);
}

// ---- the pincers: two banded arm segments and a long claw with a hinged finger
const claws = [-1, 1].map((s) => {
  const S = [2.9, HYc - 0.1, s * 1.5], E = [4.4, HYc - 0.7, s * 3.5], Wr = [5.5, 2.0, s * 3.1];
  ball(fig, DEEP, 0.5, S); lathe(fig, GOLD, S, E, [[0, 0.36], [0.2, 0.54], [0.6, 0.5], [1, 0.38]]); ring(fig, PALE, S, E, 0.2, 0.55, 0.05); ring(fig, PALE, S, E, 0.85, 0.44, 0.05);
  ball(fig, DEEP, 0.47, E); taper(fig, PALE, [E, [E[0] - 0.2, E[1] + 0.1, E[2] + s * 0.55], [E[0] - 0.5, E[1] + 0.3, E[2] + s * 1.05]], (u) => 0.22 * (1 - u) + 0.012, { seg: 10, rad: 8 });
  lathe(fig, GOLD, E, Wr, [[0, 0.4], [0.15, 0.56], [0.6, 0.48], [1, 0.38]]); ring(fig, PALE, E, Wr, 0.15, 0.57, 0.05); ring(fig, PALE, E, Wr, 0.6, 0.49, 0.045); ball(fig, DEEP, 0.44, Wr);
  const c = group(fig, Wr); c.rotation.set(0, s * 0.5, -1.3, 'YXZ'); c.rotateY(s * 1.25); c.scale.setScalar(0.86);   // the claw lies forward and up; the opening shows from the front quarter
  lathe(c, GOLD, [0, 0, 0], [0, 2.0, 0], [[0, 0.38], [0.2, 0.86], [0.55, 1.0], [0.85, 0.8], [1, 0.52]], [1, 0.6]); ring(c, PALE, [0, 0, 0], [0, 2.0, 0], 0.12, 0.66, 0.06).scale.set(1, 0.6, 1);
  for (const q of [-1, 1]) { swirl(c, [0, 1.15, q * 0.61], [1, 0, 0], [0, 1, 0], 0.33, 1.7, q); ball(c, PALE, 0.1, [0, 1.15, q * 0.64]); }
  for (let k = 0; k < 4; k++) taper(c, PALE, [[0.85 - k * 0.04, 0.6 + k * 0.4, 0], [1.2, 0.85 + k * 0.4, 0]], (u) => 0.11 * (1 - u) + 0.01, { seg: 6, rad: 8 });
  taper(c, GOLD, [[0.4, 1.65, 0], [0.82, 2.7, 0], [0.72, 3.7, 0], [0.22, 4.4, 0]], (u) => 0.44 * Math.pow(1 - u, 0.7) + 0.02, { seg: 30, rad: 12 });
  for (let k = 0; k < 4; k++) ball(c, PALE, 0.11, [0.44 - k * 0.02, 2.55 + k * 0.4, 0], [1.4, 1, 1]);
  const f = group(c, [-0.4, 1.75, 0]); ball(f, DEEP, 0.33, [0, 0, 0]);
  taper(f, GOLD, [[0, 0, 0], [-0.45, 0.9, 0], [-0.4, 1.85, 0], [0.05, 2.5, 0]], (u) => 0.36 * Math.pow(1 - u, 0.7) + 0.02, { seg: 30, rad: 12 });
  for (let k = 0; k < 3; k++) ball(f, PALE, 0.1, [-0.1 + k * 0.02, 0.9 + k * 0.4, 0], [1.4, 1, 1]);
  return { f };
});

// ---- the tail: a chain of round beads that arches high over the back, a bulb, and the curved sting
const TC = new THREE.CatmullRomCurve3([[-2.6, 3.0, 0], [-4.0, 4.0, 0], [-4.9, 6.2, 0], [-4.5, 8.8, 0], [-3.0, 10.6, 0], [-1.0, 11.0, 0], [0.5, 10.2, 0], [0.9, 9.2, 0]].map(v3)), NB = 26;
for (let k = 0; k < NB; k++) { const u = k / (NB - 1), q = TC.getPointAt(u * 0.95), R = 0.5 - u * 0.2; ball(fig, k % 2 ? DEEP : GOLD, R, q.toArray(), [1, 1, 0.96]); if (k % 2 === 0) for (const s of [-1, 1]) ball(fig, PALE, 0.05, [q.x, q.y, s * R * 0.96]); }
const tel = group(fig, TC.getPointAt(1).toArray());
ball(tel, GOLD, 0.58, [0.05, -0.2, 0], [1, 1.1, 0.9]); for (const s of [-1, 1]) swirl(tel, [0.05, -0.2, s * 0.53], [1, 0, 0], [0, 1, 0], 0.2, 1.6, s);
taper(tel, PALE, [[0.2, -0.7, 0], [0.5, -1.3, 0], [0.3, -2.0, 0], [-0.3, -2.3, 0], [-0.75, -2.0, 0]], (u) => 0.3 * Math.pow(1 - u, 0.7) + 0.012, { seg: 36, rad: 12 });

export const meta = {
  en: 'SCORPIO', zh: '天蝎座黄金圣衣', jp: '蠍座の黄金聖衣 · スコーピオン', C: [1.2, 7.4, 0], R: 42, base: [1.3, 15, 12.4],
  glyph: [[[-0.6, 0.32], [-0.5, 0.45], [-0.4, 0.3], [-0.4, -0.4]], [[-0.4, 0.3], [-0.26, 0.45], [-0.12, 0.3], [-0.12, -0.4]], [[-0.12, 0.3], [0.02, 0.45], [0.16, 0.3], [0.16, -0.28], [0.3, -0.45], [0.58, -0.3]], [[0.4, -0.2], [0.6, -0.3], [0.5, -0.52]]],
  focus: [
    { T: [3.3, 4.6, 0], a: 100, r: 9, h: 1.8 }, { T: [0.7, 8.6, 0], a: 24, r: 9, h: 0.5 }, { T: [7.2, 2.4, -2.4], a: 124, r: 9.5, h: 1.6 },
    { T: [0, 5.2, 0], a: 150, r: 11.5, h: 4.5 }, { T: [-4.4, 7.4, 0], a: -18, r: 11.5, h: 1 }, { T: [7.2, 2.4, 2.4], a: 56, r: 9.5, h: 1.6 }, { T: [0.2, 2.6, -3.9], a: 178, r: 12, h: 1.4 }, { T: [3.4, 5.6, 0], a: 70, r: 10, h: 0.8 },
  ],
  animate: (t, { pulse }) => { claws.forEach(({ f }, i) => { f.rotation.z = 0.12 + 0.1 * Math.sin(t * 1.3 + i * 2) + 0.3 * pulse; }); tel.rotation.z = 0.05 * Math.sin(t * 1.5) - 0.16 * pulse; GEM.emissiveIntensity = 0.7 + 1.6 * pulse; },
};
