// The Cancer cloth in its object form: a golden crab, reared up at the front on eight pointed legs, both pincers raised.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, taper, lathe, ring, feather, swirl, ball, blob, group } from '../lib/sculpt.js';

const TILT = 0.3, BC = [-0.2, 4.5, 0], RX = 2.9, RY = 1.75, RZ = 3.5;
const body = group(fig, BC, [0, 0, TILT]);
const bw = ([x, y, z]) => [BC[0] + x * Math.cos(TILT) - y * Math.sin(TILT), BC[1] + x * Math.sin(TILT) + y * Math.cos(TILT), z];
const top = (x, z, lift = 0.03) => [x, RY * Math.sqrt(Math.max(0.0001, 1 - (x / RX) ** 2 - (z / RZ) ** 2)) + lift, z];
const rim = (a, k = 1, y = 0) => [Math.cos(a) * RX * k, y, Math.sin(a) * RZ * k];

// ---- the carapace: a wide dome with plate seams, ridges, engraved swirls and a spiked rim
blob(body, GOLD, [0, 0, 0], [RX, RY, RZ]); blob(body, DEEP, [0.1, -0.45, 0], [RX * 0.86, 1.25, RZ * 0.84]);
taper(body, PALE, Array.from({ length: 40 }, (_, i) => rim((i / 40) * 6.283, 1.01)), 0.12, { seg: 160, rad: 8, closed: true });
taper(body, GOLD, Array.from({ length: 40 }, (_, i) => rim((i / 40) * 6.283, 0.93, -0.38)), 0.09, { seg: 160, rad: 8, closed: true });
for (const z of [0, -1.15, 1.15, -2.1, 2.1]) { const k = Math.sqrt(1 - (z / RZ) ** 2) * 0.96; taper(body, PALE, [-1, -0.6, -0.2, 0.2, 0.6, 1].map((u) => top(u * RX * k, z)), z ? 0.055 : 0.1, { seg: 40, rad: 8 }); }
for (const x of [-1.25, 0.1, 1.3]) { const k = Math.sqrt(1 - (x / RX) ** 2) * 0.97; taper(body, DEEP, [-1, -0.75, -0.4, 0, 0.4, 0.75, 1].map((u) => top(x + 0.25 * (1 - u * u), u * RZ * k, 0.02)), 0.07, { seg: 48, rad: 8 }); }
for (const s of [-1, 1]) for (const [x, z, sz] of [[0.75, 0.6, 0.24], [-0.55, 0.6, 0.26], [0.7, 1.65, 0.22], [-0.6, 1.65, 0.24], [-1.75, 0.6, 0.17], [1.85, 0.55, 0.15]]) {
  const p = top(x, s * z, 0.02), e = 0.01, ux = top(x + e, s * z, 0.02), uz = top(x, s * z + e, 0.02), nu = Math.hypot(e, ux[1] - p[1]), nv = Math.hypot(e, uz[1] - p[1]);
  swirl(body, p, [e / nu, (ux[1] - p[1]) / nu, 0], [0, (uz[1] - p[1]) / nv, e / nv], sz, 1.5, s);
}
for (let k = 0; k < 5; k++) ball(body, PALE, 0.15 - Math.abs(k - 2) * 0.02, top(-1.9 + k * 0.95, 0, 0.1));
// the crest on the back and the spines along the front rim
for (const [x, L] of [[-0.4, 1.5], [0.5, 1.2], [-1.3, 1.1]]) taper(body, PALE, [top(x, 0, 0), [x - 0.25, top(x, 0)[1] + L * 0.6, 0], [x - 0.75, top(x, 0)[1] + L, 0]], (u) => 0.2 * (1 - u) + 0.015, { seg: 14, rad: 8 });
for (let k = -5; k <= 5; k++) { const a = k * 0.2, p = rim(a, 1), L = 0.95 - Math.abs(k) * 0.07 + (k % 2 ? 0 : 0.3); taper(body, k % 2 ? GOLD : PALE, [p, [p[0] + Math.cos(a) * L * 0.6, 0.1, p[2] + Math.sin(a) * L * 0.7], [p[0] + Math.cos(a) * L, 0.38, p[2] + Math.sin(a) * L * 1.15]], (u) => 0.17 * (1 - u) + 0.012, { seg: 10, rad: 8 }); }
// a fringe of blades round the back rim
for (let k = -7; k <= 7; k++) { const a = Math.PI + k * 0.19, p = rim(a, 0.99, -0.05); feather(body, k % 2 ? GOLD : DEEP, 1.25 - Math.abs(k) * 0.04, 0.3, p, [0, 0, 0], { bend: 0.12, cup: 0.3, blunt: 0.4 }).rotation.set(Math.PI - 0.75, -a + Math.PI / 2, 0, 'YXZ'); }
// the face: two eyes on stalks, mouth plates
const eyes = [-1, 1].map((s) => { const g = group(body, [2.55, 0.6, s * 0.7]); taper(g, GOLD, [[0, 0, 0], [0.3, 0.55, s * 0.08], [0.42, 1.2, s * 0.2]], (u) => 0.16 - u * 0.05, { seg: 12, rad: 8 }); ring(g, PALE, [0.3, 0.55, s * 0.08], [0.42, 1.2, s * 0.2], 0.75, 0.15, 0.04); ball(g, PALE, 0.27, [0.45, 1.36, s * 0.22]); ball(g, DEEP, 0.12, [0.66, 1.42, s * 0.24]); return g; });
for (const s of [-1, 1]) { feather(body, PALE, 1.1, 0.26, [2.75, -0.25, s * 0.3], [0, 0, 0], { bend: 0.2, blunt: 0.4 }).rotation.set(Math.PI - 0.25, Math.PI / 2 - s * 0.25, 0, 'YXZ'); feather(body, GOLD, 0.9, 0.22, [2.6, -0.3, s * 0.95], [0, 0, 0], { bend: 0.2, blunt: 0.4 }).rotation.set(Math.PI - 0.3, Math.PI / 2 - s * 0.6, 0, 'YXZ'); }
// the belly: banded apron plates
for (let k = 0; k < 5; k++) taper(body, k % 2 ? PALE : GOLD, [-1, -0.5, 0, 0.5, 1].map((u) => [1.5 - k * 0.75, -1.62 + 0.3 * u * u + Math.abs(k - 2) * 0.05, u * (1.9 - Math.abs(k - 2) * 0.25)]), 0.11, { seg: 24, rad: 8 });

// ---- eight legs: a thick thigh up to a spiked knee, a banded shin down, a long pointed claw to the ground
function leg(H, K, A, F, s) {
  ball(fig, DEEP, 0.4, H); lathe(fig, GOLD, H, K, [[0, 0.4], [0.15, 0.62], [0.55, 0.52], [0.9, 0.36], [1, 0.38]], [1, 0.8]); ring(fig, PALE, H, K, 0.12, 0.6, 0.05); ring(fig, PALE, H, K, 0.9, 0.39, 0.05);
  ball(fig, DEEP, 0.44, K); taper(fig, PALE, [K, [K[0], K[1] + 0.55, K[2] + s * 0.25], [K[0], K[1] + 1.0, K[2] + s * 0.65]], (u) => 0.2 * (1 - u) + 0.012, { seg: 10, rad: 8 });
  lathe(fig, GOLD, K, A, [[0, 0.38], [0.12, 0.52], [0.5, 0.42], [0.88, 0.28], [1, 0.3]], [1, 0.8]); ring(fig, PALE, K, A, 0.14, 0.52, 0.05); ring(fig, PALE, K, A, 0.5, 0.43, 0.045); ring(fig, PALE, K, A, 0.88, 0.3, 0.045);
  swirl(fig, [(K[0] + A[0]) / 2, (K[1] + A[1]) / 2 + 0.2, (K[2] + A[2]) / 2 + s * 0.4], [1, 0, 0], [0, 0.8, s * -0.6], 0.2, 1.3, s);
  ball(fig, DEEP, 0.32, A); taper(fig, PALE, [A, [(A[0] + F[0]) / 2, (A[1] + F[1]) / 2, (A[2] + F[2]) / 2 + s * 0.3], F], (u) => 0.3 * Math.pow(1 - u, 0.8) + 0.015, { seg: 16, rad: 10 });
}
for (const s of [-1, 1]) for (let k = 0; k < 4; k++) {
  const a = 0.5 + k * 0.62, H = bw(rim(s * a, 0.9, -0.3)), f = (k - 1.6) * -0.42, dx = Math.sin(f), dz = s * Math.cos(f), up = 1.7 + (k % 2) * 0.3;
  leg(H, [H[0] + dx * 1.7, H[1] + up, H[2] + dz * 1.7], [H[0] + dx * 2.6, 1.7 + (k === 0 ? 0.4 : 0), H[2] + dz * 2.6], [H[0] + dx * 2.45, 0.02, H[2] + dz * 2.45], s);
}

// ---- the two pincers: shoulder, elbow, a great banded hand, a fixed finger and a hinged finger with teeth
const claws = [-1, 1].map((s) => {
  const S = bw([2.0, -0.2, s * 2.35]), E = [S[0] + 1.75, S[1] + 0.2, s * 4.3], Wr = [S[0] + 2.5, S[1] + 2.4, s * 3.7];
  ball(fig, DEEP, 0.55, S); lathe(fig, GOLD, S, E, [[0, 0.4], [0.2, 0.58], [0.6, 0.52], [1, 0.4]]); ring(fig, PALE, S, E, 0.2, 0.59, 0.05); ring(fig, PALE, S, E, 0.85, 0.46, 0.05);
  ball(fig, DEEP, 0.5, E); taper(fig, PALE, [E, [E[0] + 0.3, E[1] - 0.5, E[2] + s * 0.5], [E[0] + 0.4, E[1] - 0.6, E[2] + s * 1.1]], (u) => 0.24 * (1 - u) + 0.012, { seg: 10, rad: 8 });
  lathe(fig, GOLD, E, Wr, [[0, 0.42], [0.15, 0.6], [0.6, 0.5], [1, 0.4]]); ring(fig, PALE, E, Wr, 0.15, 0.61, 0.05); ring(fig, PALE, E, Wr, 0.6, 0.51, 0.045); ball(fig, DEEP, 0.46, Wr);
  const c = group(fig, Wr, [0, 0, 0]); c.rotation.set(s * -0.15, s * 0.88, -0.1, 'YXZ');
  lathe(c, GOLD, [0, 0, 0], [0, 2.2, 0], [[0, 0.4], [0.2, 0.95], [0.55, 1.1], [0.85, 0.9], [1, 0.6]], [1, 0.62]); ring(c, PALE, [0, 0, 0], [0, 2.2, 0], 0.12, 0.72, 0.06).scale.set(1, 0.62, 1);
  for (const q of [-1, 1]) { swirl(c, [0, 1.25, q * 0.69], [1, 0, 0], [0, 1, 0], 0.36, 1.7, q); ball(c, PALE, 0.11, [0, 1.25, q * 0.72]); }
  for (let k = 0; k < 4; k++) taper(c, PALE, [[0.95 - k * 0.04, 0.7 + k * 0.42, 0], [1.3, 0.95 + k * 0.42, 0]], (u) => 0.12 * (1 - u) + 0.01, { seg: 6, rad: 8 });
  taper(c, GOLD, [[0.45, 1.8, 0], [0.95, 2.9, 0], [0.85, 3.9, 0], [0.3, 4.6, 0]], (u) => 0.5 * Math.pow(1 - u, 0.7) + 0.02, { seg: 30, rad: 12 });
  for (let k = 0; k < 4; k++) ball(c, PALE, 0.12, [0.52 - k * 0.02, 2.75 + k * 0.4, 0], [1.4, 1, 1]);
  const f = group(c, [-0.45, 1.9, 0]);
  ball(f, DEEP, 0.36, [0, 0, 0]); taper(f, GOLD, [[0, 0, 0], [-0.5, 0.95, 0], [-0.45, 1.9, 0], [0.05, 2.6, 0]], (u) => 0.4 * Math.pow(1 - u, 0.7) + 0.02, { seg: 30, rad: 12 });
  for (let k = 0; k < 3; k++) ball(f, PALE, 0.11, [-0.12 + k * 0.02, 0.95 + k * 0.4, 0], [1.4, 1, 1]);
  return { c, f, s };
});

export const meta = {
  en: 'CANCER', zh: '巨蟹座黄金圣衣', jp: '蟹座の黄金聖衣 · キャンサー', C: [0.6, 7.2, 0], R: 41, base: [0.5, 11, 13],
  glyph: [[[-0.22, 0.27], [-0.38, 0.12], [-0.54, 0.27], [-0.38, 0.42], [-0.22, 0.27], [-0.12, 0.45], [0.15, 0.54], [0.42, 0.46], [0.6, 0.28]],
    [[0.22, -0.27], [0.38, -0.12], [0.54, -0.27], [0.38, -0.42], [0.22, -0.27], [0.12, -0.45], [-0.15, -0.54], [-0.42, -0.46], [-0.6, -0.28]]],
  focus: [
    { T: [4.6, 9.6, -3.7], a: 128, r: 12.5 }, { T: [2.7, 6.2, 0], a: 92, r: 8.5, h: 0.8 }, { T: [-0.2, 5.6, 0], a: 150, r: 10.5, h: 4.5 },
    { T: [4.6, 9.6, 3.7], a: 52, r: 12.5 }, { T: [0.3, 3.2, -4.4], a: 178, r: 12, h: 1.4 }, { T: [3.7, 5.6, -4.2], a: 135, r: 8, h: 0.4 }, { T: [-1.6, 4.6, 0], a: -70, r: 11, h: 2.5 },
  ],
  animate: (t, { pulse }) => { claws.forEach(({ f, s }, i) => { f.rotation.z = 0.12 + 0.1 * Math.sin(t * 1.3 + i * 2) + 0.3 * pulse; }); eyes.forEach((e, i) => { e.rotation.z = 0.06 * Math.sin(t * 1.7 + i); }); },
};
