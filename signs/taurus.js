// The Taurus cloth in its object form: a golden bull in the charge. Head low, long horns forward, a great hump of shoulder, one fore hoof pawing.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, ZA, v3, shadow, taper, lathe, ring, feather, shell, swirl, blob, ball, plate, group, THREE } from '../lib/sculpt.js';

const F = group(fig, [-1.1, 0, 0]);
const arc = (x, y0, R, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const a = -1.7 + (3.4 * i) / n; return [x, y0 + Math.cos(a) * R * 1.04, Math.sin(a) * R * 0.92]; });
/** An armour band over the back at x: an open half-cylinder with trims, a swirl and a row of hanging blades on each flank. */
function band(x, y0, R, w, m, lames = 3) {
  const c = shadow(new THREE.Mesh(new THREE.CylinderGeometry(R, R, w, 36, 1, true, Math.PI / 2 - 1.7, 3.4), m)); c.rotation.z = Math.PI / 2; c.position.set(x, y0, 0); c.scale.set(1.04, 1, 0.92); F.add(c);
  for (const dx of [-w / 2, w / 2]) taper(F, PALE, arc(x + dx, y0, R + 0.02), 0.05, { seg: 32, rad: 6 });
  for (const s of [-1, 1]) { const ey = y0 + Math.cos(1.7) * R * 1.04, ez = s * Math.sin(1.7) * R * 0.92;
    taper(F, PALE, [[x - w / 2, ey, ez], [x + w / 2, ey, ez]], 0.05, { seg: 4, rad: 6 });
    swirl(F, [x, y0 + R * 0.42, s * (R * 0.84 + 0.03)], [1, 0, 0], [0, 1, 0], w * 0.3, 1.5, s);
    for (let k = 0; k < lames; k++) feather(F, GOLD, 0.8 - Math.abs(k - (lames - 1) / 2) * 0.18, 0.19, [x - w / 3 + (k * w * 0.667) / Math.max(1, lames - 1), ey + 0.05, ez + s * 0.02], [s * 0.12, (s * Math.PI) / 2, Math.PI], { bend: 0.06, cup: 0.3, blunt: 0.45 }); }
}
/** A blade that stands out from the x axis at angle th (0 = up), starts r0 from the axis and sweeps back. */
function radial(parent, m, c, th, r0, sweep, L, W, o) { const g = group(parent, c, [th, 0, 0]), h = group(g, [0, r0, 0], [0, 0, sweep]); return feather(h, m, L, W, [0, 0, 0], [0, Math.PI / 2, 0], o); }
/** A horn: a tapered tube with raised growth ridges along it. */
function horn(parent, pts, rf, n = 18) { taper(parent, GOLD, pts, rf, { seg: 96, rad: 14, caps: false }); const c = new THREE.CatmullRomCurve3(pts.map(v3)); for (let i = 1; i < n; i++) { const u = (i / n) * 0.92; ring(parent, i % 3 ? DEEP : PALE, c.getPointAt(u), c.getPointAt(u + 0.01), 0, rf(u) * 1.05, rf(u) * 0.14 + 0.012); } }
/** A flame tuft: curved tapered blades that fan out from o round the direction a0 (radians in the xy plane). */
function tuft(parent, o, a0, n = 6, L0 = 1.25, r = 0.17) { for (let k = 0; k < n; k++) { const j = k - (n - 1) / 2, a = a0 + j * 0.42, L = L0 - Math.abs(j) * 0.15, P = (q, m, zz) => [o[0] + Math.cos(q) * L * m, o[1] + Math.sin(q) * L * m, o[2] + j * 0.13 * zz];
  taper(parent, k % 2 ? PALE : GOLD, [o, P(a, 0.5, 1), P(a, 1, 2), P(a + 0.6, 1.2, 2.4)], (u) => r * Math.pow(1 - u, 0.75) + 0.012, { seg: 24, rad: 8 }); } }
/** An armoured leg: thigh with a swirl, knee cop with a crest, banded greave, fetlock tuft, flared hoof. */
function leg(hip, knee, ankle, hoof, s, k = 1) {
  lathe(F, GOLD, hip, knee, [[0, 0.46 * k], [0.12, 0.62 * k], [0.35, 0.56 * k], [0.7, 0.4 * k], [1, 0.31 * k]], [1.15, 0.8]); ring(F, PALE, hip, knee, 0.88, 0.35 * k, 0.045);
  const hk = v3(knee).clone().sub(v3(hip)), fwd = hk.clone().cross(ZA).normalize(), tc = v3(hip).clone().addScaledVector(hk, 0.3);
  swirl(F, [tc.x, tc.y, tc.z + s * 0.5 * k], hk.clone().normalize().toArray(), fwd.toArray(), 0.3 * k, 1.6, s);
  ball(F, DEEP, 0.34 * k, knee); shell(F, GOLD, 0.46 * k, v3(knee).clone().addScaledVector(fwd, -0.1).toArray(), [0, 0, Math.atan2(fwd.y, fwd.x) + Math.PI / 2], { phi: 2.6, theta: 1.25, scale: [1, 1.15, 0.9] });
  feather(F, PALE, 0.8 * k, 0.14, v3(knee).clone().addScaledVector(fwd, -0.36 * k).toArray(), [0, s > 0 ? Math.PI / 2 : -Math.PI / 2, 0], { bend: -0.1, blunt: 0.45 });
  lathe(F, GOLD, knee, ankle, [[0, 0.3 * k], [0.1, 0.38 * k], [0.32, 0.3 * k], [0.7, 0.21 * k], [0.92, 0.24 * k], [1, 0.21 * k]]);
  ring(F, PALE, knee, ankle, 0.12, 0.39 * k, 0.042); ring(F, PALE, knee, ankle, 0.52, 0.265 * k, 0.035); ring(F, PALE, knee, ankle, 0.9, 0.25 * k, 0.04);
  ball(F, DEEP, 0.22 * k, ankle); lathe(F, DEEP, ankle, hoof, [[0, 0.2 * k], [0.3, 0.26 * k], [0.5, 0.22 * k], [0.58, 0.33 * k], [1, 0.46 * k]]); ring(F, PALE, ankle, hoof, 0.56, 0.34 * k, 0.04);
  const kn = v3(knee).clone().sub(v3(ankle)); for (let j = -1; j <= 1; j++) feather(F, j ? GOLD : PALE, 0.75 - Math.abs(j) * 0.15, 0.12, [ankle[0] - 0.15, ankle[1] + 0.1, ankle[2] + j * 0.13], [0, s * 0.2 + j * 0.5, Math.atan2(kn.y, kn.x) - Math.PI / 2 + 1.0], { bend: 0.3 });
}

// ================= the body: a huge shoulder, a hump, three armour bands =================
const BY = 4.3, bodyY = (x) => BY + 0.6 * ((x + 3.2) / 5.4);
lathe(F, GOLD, [-3.2, BY, 0], [2.2, BY + 0.6, 0], [[0, 0.3], [0.07, 0.95], [0.25, 1.12], [0.5, 1.0], [0.75, 1.5], [0.92, 1.4], [1, 0.6]], [1.15, 0.98]);
for (const s of [-1, 1]) { blob(F, GOLD, [-2.3, BY - 0.1, s * 0.75], [1.15, 1.35, 0.65]); blob(F, GOLD, [1.4, BY + 0.4, s * 1.0], [1.1, 1.6, 0.7]); }
blob(F, GOLD, [1.15, 6.15, 0], [1.5, 0.95, 1.1]);
band(-2.0, bodyY(-2.0), 1.21, 0.95, DEEP); band(-0.95, bodyY(-0.95), 1.13, 0.95, GOLD); band(0.1, bodyY(0.1), 1.36, 0.95, DEEP, 4);
// layered pauldrons over the shoulders and a spine crest on the hump
for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { shell(F, k === 1 ? DEEP : GOLD, 1.2 + k * 0.14, [1.35 - k * 0.12, 5.55 - k * 0.32, s * (0.72 + k * 0.1)], [s * (0.72 + k * 0.24), 0, 0], { phi: 6.283, theta: 1.02 + k * 0.08, scale: [1.2, 0.85, 1] });
  if (k === 2) for (const dx of [-0.6, 0.6]) swirl(F, [1.2 + dx, 4.75, s * 1.86], [1, 0, 0], [0, 1, s * 0.25], 0.26, 1.5, s * Math.sign(dx)); }
for (let i = 0; i < 6; i++) feather(F, i % 2 ? PALE : GOLD, 0.95 - Math.abs(i - 2) * 0.12, 0.2, [-0.1 + i * 0.5, 6.55 + (i < 4 ? i * 0.17 : 0.5 - (i - 3) * 0.2), 0], [0, Math.PI / 2, 0.75], { bend: 0, cup: 0.1, blunt: 0.4 });
taper(F, PALE, [[-3.1, BY + 0.95, 0], [-2.0, BY + 1.5, 0], [-0.95, BY + 1.45, 0], [-0.3, BY + 1.7, 0]], (u) => 0.08 + 0.04 * Math.sin(u * 9.4) ** 2, { seg: 30, rad: 8 });

// ================= legs: heavy, the far fore hoof pawing the ground =================
leg([1.5, 4.2, 0.95], [1.8, 2.5, 1.0], [1.6, 1.0, 1.0], [1.75, 0.15, 1.0], 1, 1.3);
leg([1.5, 4.2, -0.95], [2.75, 3.0, -1.0], [2.3, 1.65, -1.0], [1.85, 1.05, -1.0], -1, 1.3);
leg([-2.3, 4.2, 0.8], [-1.7, 2.7, 0.85], [-2.8, 1.5, 0.85], [-2.6, 0.15, 0.85], 1, 1.3);
leg([-2.3, 4.2, -0.8], [-2.0, 2.7, -0.85], [-3.3, 1.6, -0.85], [-3.2, 0.15, -0.85], -1, 1.3);

// ================= the tail: whipped up over the back =================
const tail = group(F, [-3.1, BY + 0.6, 0]), TP = [[0, 0, 0], [-0.8, 0.7, 0], [-1.2, 1.9, 0], [-0.8, 3.0, 0.15], [0, 3.5, 0.3]];
taper(tail, GOLD, TP, (u) => 0.19 - u * 0.09, { seg: 40 }); for (const i of [1, 2, 3]) ring(tail, PALE, TP[i], TP[i + 1], 0, 0.185 - i * 0.02, 0.035);
tuft(tail, [0, 3.5, 0.3], 0.2, 7, 1.3, 0.18);

// ================= neck and head: nose down, horns forward =================
lathe(F, GOLD, [2.0, 5.3, 0], [3.7, 4.7, 0], [[0, 1.4], [0.5, 1.15], [1, 0.9]]);
for (let i = 0; i < 5; i++) feather(F, i % 2 ? PALE : GOLD, 1.25 - i * 0.12, 0.26, [2.1 + i * 0.36, 4.15 - i * 0.03, 0], [0, Math.PI / 2, Math.PI - 0.25], { bend: 0.05, cup: 0.2, blunt: 0.45 });
const head = group(F, [4.2, 4.4, 0], [0, 0, -0.55]); head.scale.setScalar(1.15);
blob(head, GOLD, [0, 0, 0], [0.95, 0.85, 0.92]); shell(head, DEEP, 0.97, [0, 0.03, 0], [0, Math.PI / 2, 0], { phi: 2.6, theta: 1.25, scale: [0.95, 0.9, 1.0] });
lathe(head, GOLD, [0.4, -0.05, 0], [1.75, -0.2, 0], [[0, 0.75], [0.5, 0.6], [0.85, 0.56], [1, 0.36]], [0.8, 1.0]);
plate(head, PALE, [[0, 0.6], [0.26, 0.3], [0.2, -0.55], [0, -0.8], [-0.2, -0.55], [-0.26, 0.3]], 0.07, [0.95, 0.5, 0], [-Math.PI / 2, 0, -Math.PI / 2 + 0.1]); ball(head, PALE, 0.14, [0.75, 0.75, 0]);
blob(head, DEEP, [1.75, -0.2, 0], [0.16, 0.34, 0.44]); ring(head, PALE, [1.78, -0.62, 0], [1.9, -0.62, 0], 0.5, 0.3, 0.055);
lathe(head, DEEP, [0.3, -0.5, 0], [1.55, -0.66, 0], [[0, 0.5], [0.5, 0.4], [1, 0.26]], [0.4, 0.9]);
for (const s of [-1, 1]) { ball(head, DEEP, 0.09, [1.86, -0.12, s * 0.2]); ball(head, PALE, 0.14, [0.72, 0.28, s * 0.62]); taper(head, DEEP, [[0.42, 0.42, s * 0.72], [0.72, 0.5, s * 0.6], [1.0, 0.36, s * 0.46]], 0.075, { seg: 10, rad: 6 });
  feather(head, GOLD, 0.9, 0.24, [-0.2, 0.1, s * 0.8], [s * 1.35, 0, 0.3], { bend: 0.12, cup: 0.5 });
  const HP = [[-0.15, 0.5, s * 0.5], [-0.2, 0.95, s * 1.4], [0.15, 1.5, s * 2.15], [0.8, 2.3, s * 2.45], [1.25, 3.4, s * 2.15]];
  horn(head, HP, (u) => 0.4 * Math.pow(1 - u, 0.8) + 0.02, 16); ring(head, PALE, HP[0], HP[1], 0.3, 0.44, 0.07); }

export const meta = {
  en: 'TAURUS', zh: '金牛座黄金圣衣', jp: '牡牛座の黄金聖衣 · タウラス', C: [0, 6.1, 0], R: 34, base: [-0.1, 12, 7.4],
  glyph: [Array.from({ length: 13 }, (_, i) => [0 + Math.cos(i * 0.5236) * 0.32, -0.22 + Math.sin(i * 0.5236) * 0.32]), [[-0.5, 0.58], [-0.32, 0.22], [0, 0.1], [0.32, 0.22], [0.5, 0.58]]],
  focus: [
    { T: [4.0, 4.6, 0], a: 118, r: 8.5, h: 0.6 }, { T: [4.3, 6.4, -2.4], a: 150, r: 7 }, { T: [0.2, 5.6, -1.2], a: 176, r: 8.5, h: 1.2 },
    { T: [1.0, 1.7, -1.0], a: 150, r: 6.5, h: 0.5 }, { T: [-4.1, 7.6, 0.2], a: 226, r: 7, h: 0.6 }, { T: [3.9, 3.6, 0], a: 70, r: 7 }, { T: [-1.5, 5.2, 1.2], a: 8, r: 9, h: 1.2 },
  ],
  animate: (t, { pulse }) => { head.rotation.z = -0.55 - 0.06 * pulse + 0.02 * Math.sin(t * 1.2); tail.rotation.set(Math.sin(t * 1.6) * 0.14, 0, 0.1 * pulse); },
};
