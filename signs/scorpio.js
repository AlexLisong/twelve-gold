// The Scorpio cloth in its object form: a golden scorpion, pincers raised, the long segmented tail arched over its back with the sting pointing forward.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, taper, lathe, ring, feather, swirl, ball, blob, group } from '../lib/sculpt.js';

// ---- the body: seven overlapping back plates that narrow to the tail, on a banded belly; the body rises to the front
const X0 = -2.9, X1 = 2.3, cy = (x) => 2.75 + (x - X0) * 0.17, W = (x) => 2.15 * Math.pow(Math.sin(Math.PI * (0.16 + 0.76 * (x - X0) / (X1 - X0))), 0.7), HY = 0.68;
const hoop = (x, k = 1, n = 28) => Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283; return [x, cy(x) + Math.sin(a) * W(x) * HY * k, Math.cos(a) * W(x) * k]; });
blob(fig, DEEP, [(X0 + X1) / 2, cy(-0.3) - 0.12, 0], [2.75, 1.05, 1.9]);
for (let k = 0; k < 7; k++) { const xa = X0 + (k * (X1 - X0)) / 7, xb = xa + (X1 - X0) / 7, xm = (xa + xb) / 2;
  blob(fig, k % 2 ? DEEP : GOLD, [xm, cy(xm) + 0.12, 0], [0.62, W(xm) * HY * 1.05, W(xm) * 1.06], [0, 0, 0.17]);
  taper(fig, PALE, hoop(xb - 0.04, 1.03).slice(0, 15), 0.07, { seg: 40, rad: 8 });
  for (const s of [-1, 1]) { swirl(fig, [xm, cy(xm) + W(xm) * HY * 0.98 + 0.12, s * W(xm) * 0.42], [1, 0, 0], [0, -0.35 * s, 1], 0.19, 1.4, s); taper(fig, PALE, [[xm, cy(xm) + 0.05, s * W(xm) * 1.02], [xm - 0.2, cy(xm) - 0.1, s * (W(xm) + 0.55)]], (u) => 0.15 * (1 - u) + 0.012, { seg: 6, rad: 8 }); }
  taper(fig, PALE, [[xm + 0.2, cy(xm) + W(xm) * HY + 0.1, 0], [xm - 0.1, cy(xm) + W(xm) * HY + 0.5, 0], [xm - 0.5, cy(xm) + W(xm) * HY + 0.75, 0]], (u) => 0.14 * (1 - u) + 0.012, { seg: 8, rad: 8 }); }
// the head shield: eyes, brow ridges, two small jaws
const HX = 2.85, HYc = cy(2.85);
blob(fig, GOLD, [HX, HYc + 0.1, 0], [1.2, 0.95, 1.85], [0, 0, 0.17]); taper(fig, PALE, [[HX - 0.6, HYc + 0.3, -1.75], [HX + 0.5, HYc + 0.2, -1.6], [HX + 1.1, HYc + 0.25, -0.6], [HX + 1.2, HYc + 0.3, 0], [HX + 1.1, HYc + 0.25, 0.6], [HX + 0.5, HYc + 0.2, 1.6], [HX - 0.6, HYc + 0.3, 1.75]], 0.09, { seg: 60, rad: 8 });
taper(fig, PALE, [[HX - 0.9, HYc + 1.0, 0], [HX, HYc + 1.15, 0], [HX + 1.05, HYc + 0.7, 0]], (u) => 0.1 + 0.06 * Math.sin(u * 3.14), { seg: 20, rad: 8 });
for (const s of [-1, 1]) { ball(fig, PALE, 0.2, [HX + 0.6, HYc + 0.9, s * 0.45]); ball(fig, DEEP, 0.13, [HX + 0.75, HYc + 0.45, s * 1.05]); swirl(fig, [HX - 0.1, HYc + 1.02, s * 0.8], [1, 0, 0], [0, -0.4 * s, 1], 0.24, 1.5, s);
  taper(fig, PALE, [[HX + 0.9, HYc - 0.05, s * 0.3], [HX + 1.5, HYc - 0.2, s * 0.42], [HX + 1.85, HYc - 0.55, s * 0.22]], (u) => 0.19 * (1 - u) + 0.015, { seg: 12, rad: 8 }); }

// ---- eight legs: thigh up to a spiked knee, banded shin down, pointed claw
function leg(H, K, A, F, s) {
  ball(fig, DEEP, 0.36, H); lathe(fig, GOLD, H, K, [[0, 0.26], [0.15, 0.38], [0.55, 0.33], [0.9, 0.24], [1, 0.25]], [1, 0.8]); ring(fig, PALE, H, K, 0.12, 0.38, 0.04); ring(fig, PALE, H, K, 0.9, 0.26, 0.04);
  ball(fig, DEEP, 0.3, K); taper(fig, PALE, [K, [K[0], K[1] + 0.3, K[2] + s * 0.2], [K[0] - 0.15, K[1] + 0.55, K[2] + s * 0.5]], (u) => 0.16 * (1 - u) + 0.012, { seg: 10, rad: 8 });
  lathe(fig, GOLD, K, A, [[0, 0.25], [0.12, 0.34], [0.5, 0.28], [0.88, 0.19], [1, 0.2]], [1, 0.8]); ring(fig, PALE, K, A, 0.14, 0.34, 0.04); ring(fig, PALE, K, A, 0.5, 0.29, 0.035); ring(fig, PALE, K, A, 0.88, 0.21, 0.035);
  ball(fig, DEEP, 0.22, A); taper(fig, PALE, [A, [(A[0] + F[0]) / 2, (A[1] + F[1]) / 2, (A[2] + F[2]) / 2 + s * 0.25], F], (u) => 0.21 * Math.pow(1 - u, 0.8) + 0.015, { seg: 16, rad: 10 });
}
for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
  const x = 1.9 - k * 1.05, H = [x, cy(x) - 0.25, s * W(x) * 0.85], f = (k - 1.3) * -0.4, dx = Math.sin(f), dz = s * Math.cos(f);
  leg(H, [H[0] + dx * 1.5, H[1] + 1.0 + (k % 2) * 0.3, H[2] + dz * 1.7], [H[0] + dx * 2.7, 1.5, H[2] + dz * 2.7], [H[0] + dx * 2.6, 0.02, H[2] + dz * 2.6], s);
}

// ---- the pincers: two banded arm segments and a long claw with a hinged finger
const claws = [-1, 1].map((s) => {
  const S = [2.9, HYc - 0.1, s * 1.5], E = [3.7, HYc + 0.5, s * 3.5], Wr = [4.5, HYc + 2.0, s * 3.0];
  ball(fig, DEEP, 0.5, S); lathe(fig, GOLD, S, E, [[0, 0.36], [0.2, 0.54], [0.6, 0.5], [1, 0.38]]); ring(fig, PALE, S, E, 0.2, 0.55, 0.05); ring(fig, PALE, S, E, 0.85, 0.44, 0.05);
  ball(fig, DEEP, 0.47, E); taper(fig, PALE, [E, [E[0] - 0.2, E[1] + 0.1, E[2] + s * 0.55], [E[0] - 0.5, E[1] + 0.3, E[2] + s * 1.05]], (u) => 0.22 * (1 - u) + 0.012, { seg: 10, rad: 8 });
  lathe(fig, GOLD, E, Wr, [[0, 0.4], [0.15, 0.56], [0.6, 0.48], [1, 0.38]]); ring(fig, PALE, E, Wr, 0.15, 0.57, 0.05); ring(fig, PALE, E, Wr, 0.6, 0.49, 0.045); ball(fig, DEEP, 0.44, Wr);
  const c = group(fig, Wr); c.rotation.set(0, s * -0.25, -0.6, 'YXZ'); c.rotateY(s * 1.1);   // the claw lies forward and up; the opening shows from the front quarter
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

// ---- the tail: five swelling segments that climb and curl forward, each with rings, side keels and a dorsal spine, then the sting
const TP = [[-2.75, 2.85, 0], [-3.9, 3.5, 0], [-4.55, 5.1, 0], [-4.35, 7.0, 0], [-3.3, 8.6, 0], [-1.6, 9.5, 0]];
for (let k = 0; k < 5; k++) { const A = TP[k], B = TP[k + 1], R = 0.74 - k * 0.055, m = k % 2 ? DEEP : GOLD, d = [B[0] - A[0], B[1] - A[1]], L = Math.hypot(...d);
  lathe(fig, m, A, B, [[0, R * 0.6], [0.12, R * 0.88], [0.5, R], [0.82, R * 0.86], [1, R * 0.55]], [1, 0.92]); ring(fig, PALE, A, B, 0.12, R * 0.9, 0.055); ring(fig, PALE, A, B, 0.84, R * 0.86, 0.055); ball(fig, DEEP, R * 0.56, B);
  const mid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  const o = k < 3 ? [-0.75, 0.66] : k === 3 ? [-0.6, 0.8] : [-0.2, 0.98];   // outward side of the curl
  taper(fig, PALE, [[mid[0] + o[0] * R * 0.9, mid[1] + o[1] * R * 0.9, 0], [mid[0] + o[0] * (R + 0.45), mid[1] + o[1] * (R + 0.45), 0], [mid[0] + o[0] * (R + 0.8) + d[0] / L * 0.3, mid[1] + o[1] * (R + 0.8) + d[1] / L * 0.3, 0]], (u) => 0.17 * (1 - u) + 0.012, { seg: 8, rad: 8 });
  for (const s of [-1, 1]) { swirl(fig, [mid[0], mid[1], s * (R * 0.92 + 0.02)], [d[0] / L, d[1] / L, 0], [-d[1] / L, d[0] / L, 0], R * 0.36, 1.4, s); taper(fig, PALE, [0.15, 0.5, 0.85].map((t) => [A[0] + d[0] * t + o[0] * R * 0.55, A[1] + d[1] * t + o[1] * R * 0.55, s * R * (0.72 + 0.12 * Math.sin(t * 3.14))]), 0.045, { seg: 12, rad: 6 }); }
}
const tel = group(fig, TP[5]);
lathe(tel, GOLD, [0, 0, 0], [1.75, -0.35, 0], [[0, 0.3], [0.2, 0.6], [0.5, 0.74], [0.8, 0.55], [1, 0.26]]); ring(tel, PALE, [0, 0, 0], [1.75, -0.35, 0], 0.2, 0.62, 0.05); ring(tel, PALE, [0, 0, 0], [1.75, -0.35, 0], 0.8, 0.56, 0.05);
for (const s of [-1, 1]) swirl(tel, [0.9, -0.15, s * 0.74], [1, 0, 0], [0, 1, 0], 0.26, 1.5, s);
taper(tel, PALE, [[1.65, -0.33, 0], [2.5, -0.55, 0], [3.1, -1.2, 0], [3.2, -2.1, 0], [2.95, -2.75, 0]], (u) => 0.3 * Math.pow(1 - u, 0.75) + 0.012, { seg: 36, rad: 12 });
for (let k = 0; k < 3; k++) feather(tel, k % 2 ? PALE : GOLD, 0.9 - k * 0.12, 0.16, [0.4 + k * 0.45, 0.6 - k * 0.05, 0], [0, Math.PI / 2, 0.5], { bend: 0.15, blunt: 0.4 });

export const meta = {
  en: 'SCORPIO', zh: '天蝎座黄金圣衣', jp: '蠍座の黄金聖衣 · スコーピオン', C: [0.6, 7.2, 0], R: 40, base: [0.7, 13, 12],
  glyph: [[[-0.6, 0.32], [-0.5, 0.45], [-0.4, 0.3], [-0.4, -0.4]], [[-0.4, 0.3], [-0.26, 0.45], [-0.12, 0.3], [-0.12, -0.4]], [[-0.12, 0.3], [0.02, 0.45], [0.16, 0.3], [0.16, -0.28], [0.3, -0.45], [0.58, -0.3]], [[0.4, -0.2], [0.6, -0.3], [0.5, -0.52]]],
  focus: [
    { T: [0.4, 8.3, 0], a: 8, r: 11.5, h: 0.5 }, { T: [5.6, 7.8, -2.9], a: 128, r: 12 }, { T: [3.3, 4.2, 0], a: 100, r: 9, h: 1.6 },
    { T: [-3.9, 6.6, 0], a: -20, r: 12, h: 1 }, { T: [0, 4.2, 0], a: 150, r: 11.5, h: 5 }, { T: [5.6, 7.8, 2.9], a: 52, r: 12 }, { T: [0.2, 2.8, -3.9], a: 178, r: 12, h: 1.4 },
  ],
  animate: (t, { pulse }) => { claws.forEach(({ f }, i) => { f.rotation.z = 0.12 + 0.1 * Math.sin(t * 1.3 + i * 2) + 0.3 * pulse; }); tel.rotation.z = 0.06 * Math.sin(t * 1.5) - 0.22 * pulse; },
};
