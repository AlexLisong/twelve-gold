// The Leo cloth in its object form: a golden lion striding, head high, jaws open, under a mane of four rings of blades.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, ZA, v3, shadow, taper, lathe, ring, feather, shell, swirl, blob, ball, plate, group, THREE } from '../lib/sculpt.js';

const arc = (x, y0, R, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const a = -1.7 + (3.4 * i) / n; return [x, y0 + Math.cos(a) * R * 1.04, Math.sin(a) * R * 0.92]; });
/** An armour band over the back at x: an open half-cylinder with trims, a swirl and a row of hanging blades on each flank. */
function band(x, y0, R, w, m, lames = 3) {
  const c = shadow(new THREE.Mesh(new THREE.CylinderGeometry(R, R, w, 36, 1, true, Math.PI / 2 - 1.7, 3.4), m)); c.rotation.z = Math.PI / 2; c.position.set(x, y0, 0); c.scale.set(1.04, 1, 0.92); fig.add(c);
  for (const dx of [-w / 2, w / 2]) taper(fig, PALE, arc(x + dx, y0, R + 0.02), 0.05, { seg: 32, rad: 6 });
  for (const s of [-1, 1]) { const ey = y0 + Math.cos(1.7) * R * 1.04, ez = s * Math.sin(1.7) * R * 0.92;
    taper(fig, PALE, [[x - w / 2, ey, ez], [x + w / 2, ey, ez]], 0.05, { seg: 4, rad: 6 });
    swirl(fig, [x, y0 + R * 0.42, s * (R * 0.84 + 0.03)], [1, 0, 0], [0, 1, 0], w * 0.3, 1.5, s);
    for (let k = 0; k < lames; k++) feather(fig, GOLD, 0.8 - Math.abs(k - (lames - 1) / 2) * 0.18, 0.19, [x - w / 3 + (k * w * 0.667) / Math.max(1, lames - 1), ey + 0.05, ez + s * 0.02], [s * 0.12, (s * Math.PI) / 2, Math.PI], { bend: 0.06, cup: 0.3, blunt: 0.45 }); }
}
/** A blade that stands out from the x axis at angle th (0 = up), starts r0 from the axis and sweeps back. */
function radial(parent, m, c, th, r0, sweep, L, W, o) { const g = group(parent, c, [th, 0, 0]), h = group(g, [0, r0, 0], [0, 0, sweep]); return feather(h, m, L, W, [0, 0, 0], [0, Math.PI / 2, 0], o); }
/** An armoured leg: thigh with a swirl, knee cop, banded greave, and a clawed paw. */
function leg(hip, knee, ankle, foot, s, k = 1) {
  lathe(fig, GOLD, hip, knee, [[0, 0.46 * k], [0.12, 0.62 * k], [0.35, 0.56 * k], [0.7, 0.4 * k], [1, 0.31 * k]], [1.15, 0.8]); ring(fig, PALE, hip, knee, 0.88, 0.35 * k, 0.045);
  const hk = v3(knee).clone().sub(v3(hip)), fwd = hk.clone().cross(ZA).normalize(), tc = v3(hip).clone().addScaledVector(hk, 0.3);
  swirl(fig, [tc.x, tc.y, tc.z + s * 0.5 * k], hk.clone().normalize().toArray(), fwd.toArray(), 0.3 * k, 1.6, s);
  ball(fig, DEEP, 0.34 * k, knee); shell(fig, GOLD, 0.46 * k, v3(knee).clone().addScaledVector(fwd, -0.1).toArray(), [0, 0, Math.atan2(fwd.y, fwd.x) + Math.PI / 2], { phi: 2.6, theta: 1.25, scale: [1, 1.15, 0.9] });
  lathe(fig, GOLD, knee, ankle, [[0, 0.3 * k], [0.1, 0.38 * k], [0.32, 0.3 * k], [0.7, 0.22 * k], [0.92, 0.25 * k], [1, 0.22 * k]]);
  ring(fig, PALE, knee, ankle, 0.12, 0.39 * k, 0.042); ring(fig, PALE, knee, ankle, 0.52, 0.27 * k, 0.035); ring(fig, PALE, knee, ankle, 0.9, 0.26 * k, 0.04);
  ball(fig, DEEP, 0.24 * k, ankle); lathe(fig, GOLD, ankle, foot, [[0, 0.22 * k], [0.6, 0.27 * k], [1, 0.34 * k]]);
  const kn = v3(knee).clone().sub(v3(ankle)); for (let j = -1; j <= 1; j++) feather(fig, j ? GOLD : PALE, 0.75 - Math.abs(j) * 0.15, 0.12, [ankle[0] - 0.15, ankle[1] + 0.1, ankle[2] + j * 0.13], [0, s * 0.2 + j * 0.5, Math.atan2(kn.y, kn.x) - Math.PI / 2 + 1.0], { bend: 0.3 });
  const p = group(fig, foot, [0, 0, Math.min(0, Math.atan2(foot[1] - 0.25, 2)) - (foot[1] > 0.5 ? 0.5 : 0)]);
  blob(p, GOLD, [0.28, 0.05, 0], [0.62 * k, 0.3 * k, 0.5 * k]); shell(p, DEEP, 0.5 * k, [0.1, 0.02, 0], [0, Math.PI / 2, 0], { phi: 2.4, theta: 1.2, scale: [1.05, 0.75, 1.1] });
  for (let j = 0; j < 4; j++) { const z = (j - 1.5) * 0.25 * k, x = 0.72 * k - Math.abs(j - 1.5) * 0.07; ball(p, PALE, 0.15 * k, [x, -0.08, z]); taper(p, DEEP, [[x + 0.08, -0.04, z], [x + 0.27, -0.06, z], [x + 0.36, -0.2, z]], (u) => 0.07 * (1 - u) + 0.01, { seg: 6, rad: 6, caps: false }); }
}

// ================= the body: deep chest, lean flanks, three armour bands =================
const BY = 4.6, bodyY = (x) => BY + 0.6 * ((x + 3) / 5.4);
lathe(fig, GOLD, [-3.0, BY, 0], [2.4, BY + 0.6, 0], [[0, 0.25], [0.06, 0.8], [0.22, 1.0], [0.45, 0.85], [0.62, 0.9], [0.82, 1.3], [0.95, 1.15], [1, 0.5]], [1.1, 0.9]);
for (const s of [-1, 1]) { blob(fig, GOLD, [-2.15, BY - 0.2, s * 0.62], [1.1, 1.3, 0.6]); blob(fig, GOLD, [1.5, BY + 0.2, s * 0.8], [1.0, 1.45, 0.6]); }
band(-1.85, bodyY(-1.85), 1.08, 0.95, DEEP); band(-0.8, bodyY(-0.8), 0.96, 0.95, GOLD); band(0.25, bodyY(0.25), 1.0, 0.95, DEEP);
taper(fig, PALE, [[-2.9, BY + 0.85, 0], [-1.85, BY + 1.3, 0], [-0.8, BY + 1.28, 0], [0.3, BY + 1.45, 0], [1.2, BY + 1.9, 0]], (u) => 0.08 + 0.04 * Math.sin(u * 12.6) ** 2, { seg: 40, rad: 8 });
// the breastplate under the mane, with its emblem
shell(fig, GOLD, 1.32, [1.75, BY + 0.3, 0], [0, 0, -Math.PI / 2], { phi: 6.283, theta: 1.25, trim: PALE }); plate(fig, DEEP, [[0, -0.55], [0.3, 0], [0, 0.55], [-0.3, 0]], 0.08, [3.06, BY + 0.2, 0], [0, Math.PI / 2, 0]); ball(fig, PALE, 0.13, [3.14, BY + 0.2, 0]);
for (const s of [-1, 1]) swirl(fig, [2.86, BY + 0.25, s * 0.62], [0, 0, 1], [0.3, 1, 0], 0.26, 1.5, s);

// ================= legs: striding, the far fore paw lifted =================
leg([1.6, 4.4, 0.85], [2.25, 2.65, 0.9], [2.0, 0.95, 0.9], [2.15, 0.27, 0.9], 1, 1.12);
leg([1.6, 4.4, -0.85], [2.95, 3.5, -0.9], [2.75, 2.1, -0.9], [3.0, 1.55, -0.9], -1, 1.12);
leg([-2.2, 4.4, 0.72], [-1.45, 2.85, 0.8], [-2.55, 1.45, 0.8], [-2.35, 0.27, 0.8], 1, 1.12);
leg([-2.2, 4.4, -0.72], [-1.85, 2.8, -0.8], [-3.15, 1.6, -0.8], [-3.0, 0.27, -0.8], -1, 1.12);

// ================= the tail: an S that ends in a flame tuft =================
const tail = group(fig, [-2.9, BY + 0.3, 0]);
const TP = [[0, 0, 0], [-0.9, 0.5, 0], [-1.75, 0, 0], [-2.0, -1.2, 0.05], [-1.6, -2.3, 0.1], [-1.9, -3.1, 0.1], [-2.6, -3.3, 0.1]];
taper(tail, GOLD, TP, (u) => 0.2 - u * 0.09, { seg: 44 }); for (const i of [1, 2, 3, 4]) ring(tail, PALE, TP[i], TP[i + 1], 0, 0.2 - i * 0.012, 0.035);
for (let k = 0; k < 7; k++) { const a = -1.0 + k * 0.42, z = (k - 3) * 0.12, L = 1.3 - Math.abs(k - 3) * 0.14, o = [-2.6, -3.3, 0.1];
  taper(tail, k % 2 ? PALE : GOLD, [o, [o[0] - Math.cos(a) * L * 0.5, o[1] + Math.sin(a) * L * 0.45, o[2] + z], [o[0] - Math.cos(a) * L, o[1] + Math.sin(a) * L, o[2] + z * 2], [o[0] - Math.cos(a + 0.7) * L * 1.05, o[1] + Math.sin(a + 0.7) * L * 1.3, o[2] + z * 2.4]], (u) => 0.18 * Math.pow(1 - u, 0.75) + 0.012, { seg: 24, rad: 8 }); }

// ================= neck, head and the mane =================
lathe(fig, GOLD, [1.9, BY + 0.6, 0], [3.2, BY + 2.4, 0], [[0, 1.3], [0.5, 1.1], [1, 0.9]]);
const head = group(fig, [3.6, BY + 2.85, 0], [0, 0, 0.12]); head.scale.setScalar(1.22);
blob(head, GOLD, [0, 0, 0], [0.98, 0.88, 0.86]); shell(head, DEEP, 0.99, [0, 0.03, 0], [0, Math.PI / 2, 0], { phi: 2.5, theta: 1.25, scale: [0.9, 0.93, 1.0] });
lathe(head, GOLD, [0.4, -0.02, 0], [1.6, -0.22, 0], [[0, 0.72], [0.45, 0.6], [0.85, 0.5], [1, 0.3]], [0.72, 1.0]);
plate(head, PALE, [[0, 0.55], [0.2, 0.35], [0.24, -0.5], [0, -0.75], [-0.24, -0.5], [-0.2, 0.35]], 0.07, [1.0, 0.36, 0], [-Math.PI / 2, 0, -Math.PI / 2 + 0.22]);
blob(head, DEEP, [1.6, -0.05, 0], [0.2, 0.2, 0.3]); for (const s of [-1, 1]) { blob(head, PALE, [1.3, -0.32, s * 0.3], [0.36, 0.26, 0.3]);
  ball(head, PALE, 0.13, [0.72, 0.3, s * 0.5]); taper(head, DEEP, [[0.45, 0.42, s * 0.62], [0.75, 0.5, s * 0.5], [1.0, 0.38, s * 0.34]], 0.07, { seg: 10, rad: 6 });
  feather(head, GOLD, 0.6, 0.24, [-0.05, 0.68, s * 0.62], [s * 0.5, s * 0.5, -0.3], { bend: 0.15, cup: 0.5 });
  taper(head, PALE, [[1.28, -0.4, s * 0.32], [1.33, -0.75, s * 0.33], [1.27, -1.08, s * 0.31]], (u) => 0.11 * (1 - u) + 0.012, { seg: 8, rad: 8, caps: false });
  for (let j = 0; j < 3; j++) taper(head, PALE, [[1.3, -0.3, s * 0.42], [1.5, -0.25 + j * 0.12, s * (0.85 + j * 0.06)], [1.3, -0.3 + j * 0.2, s * 1.25]], 0.022, { seg: 8, rad: 5, caps: false }); }
const jaw = group(head, [0.25, -0.5, 0], [0, 0, -0.42]);
lathe(jaw, GOLD, [0, 0, 0], [1.25, 0, 0], [[0, 0.5], [0.5, 0.44], [0.9, 0.36], [1, 0.2]], [0.36, 0.9]); blob(jaw, DEEP, [0.55, 0.12, 0], [0.55, 0.06, 0.26]);
for (const s of [-1, 1]) { taper(jaw, PALE, [[1.02, 0.08, s * 0.25], [1.06, 0.3, s * 0.26], [1.02, 0.52, s * 0.25]], (u) => 0.09 * (1 - u) + 0.012, { seg: 8, rad: 8, caps: false }); for (let j = 0; j < 3; j++) ball(jaw, PALE, 0.06, [0.5 + j * 0.16, 0.14, s * 0.3]); }
feather(jaw, GOLD, 0.8, 0.22, [0.75, -0.14, 0], [0, 0, Math.PI + 0.5], { bend: 0.1, ridge: false });
// the mane: four rings of blades, each longer and swept further back
const mane = [0, 1, 2, 3].map((j) => { const g = group(fig, [3.5 - j * 0.5, BY + 2.8 - j * 0.34, 0], [0, 0, 0.3]), n = 13 + j * 2;
  for (let i = 0; i < n; i++) { const th = ((i + (j % 2) * 0.5) / n) * 6.283, low = Math.cos(th) < -0.5; radial(g, [GOLD, PALE, DEEP, GOLD][(i + j) % 4 === 0 ? 1 : j % 2 ? 2 : 0], [0, 0, 0], th, 0.95 + j * 0.16, 0.42 + j * 0.2, (1.35 + j * 0.3) * (low ? 1.2 : 1), 0.34 + j * 0.03, { bend: -0.12, cup: 0.3, blunt: 0.4 }); }
  return g; });

export const meta = {
  en: 'LEO', zh: '狮子座黄金圣衣', jp: '獅子座の黄金聖衣 · レオ', C: [-0.2, 7.0, 0], R: 34, base: [-0.3, 11.4, 7],
  glyph: [Array.from({ length: 13 }, (_, i) => [-0.34 + Math.cos(i * 0.5236) * 0.19, -0.12 + Math.sin(i * 0.5236) * 0.19]), [[-0.17, -0.02], [-0.28, 0.36], [-0.02, 0.6], [0.3, 0.42], [0.26, 0], [0.12, -0.36], [0.28, -0.56], [0.55, -0.42]]],
  focus: [
    { T: [4.2, 7.4, 0], a: 124, r: 8 }, { T: [3.0, 8.0, -0.9], a: 172, r: 9.5, h: 0.8 }, { T: [5.0, 7.0, 0], a: 62, r: 6.5 },
    { T: [2.9, 2.0, -0.9], a: 150, r: 6.5, h: 0.6 }, { T: [-5.2, 1.6, 0.1], a: 232, r: 7, h: 0.8 }, { T: [-0.8, 5.3, -1], a: 180, r: 8.5, h: 1 }, { T: [2.9, 5.0, 0], a: 96, r: 7.5 },
  ],
  animate: (t, { pulse }) => { jaw.rotation.z = -0.42 - 0.1 * pulse - 0.03 * Math.sin(t * 1.3); tail.rotation.set(Math.sin(t * 1.4) * 0.12, Math.sin(t * 1.1) * 0.1, pulse * 0.06); mane.forEach((g, j) => g.scale.setScalar(1 + pulse * 0.02 * (j + 1))); },
};
