// The Taurus cloth in its object form: a massive golden bull that stands four-square. A deep barrel under clean back plates, short thick horns that curve up, great cone spikes on the shoulders, haunches and knees.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, UP, ZA, v3, shadow, taper, lathe, ring, feather, shell, swirl, blob, ball, plate, group, THREE } from '../lib/sculpt.js';

const arc = (x, y0, R, half, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const a = -half + (2 * half * i) / n; return [x, y0 + Math.cos(a) * R * 1.04, Math.sin(a) * R * 0.92]; });
/** A clean armour band over the back at x: an open half-cylinder with a trim on each edge and one large swirl on each flank. */
function band(x, y0, R, w, m, half = 1.7, sw = 0.34) {
  const c = shadow(new THREE.Mesh(new THREE.CylinderGeometry(R, R, w, 48, 1, true, Math.PI / 2 - half, 2 * half), m)); c.rotation.z = Math.PI / 2; c.position.set(x, y0, 0); c.scale.set(1.04, 1, 0.92); F.add(c);
  for (const dx of [-w / 2, w / 2]) taper(F, PALE, arc(x + dx, y0, R + 0.02, half), 0.05, { seg: 32, rad: 6 });
  for (const s of [-1, 1]) { const ey = y0 + Math.cos(half) * R * 1.04, ez = s * Math.sin(half) * R * 0.92; taper(F, PALE, [[x - w / 2, ey, ez], [x + w / 2, ey, ez]], 0.05, { seg: 4, rad: 6 });
    if (sw) { const a = half * 0.62; swirl(F, [x, y0 + Math.cos(a) * (R + 0.03) * 1.04, s * Math.sin(a) * (R + 0.03) * 0.92], [1, 0, 0], [0, Math.sin(a), -s * Math.cos(a)], w * sw, 1.7, s); } }
}
/** A blade that stands out from the x axis at angle th (0 = up), starts r0 from the axis and sweeps back. */
function radial(parent, m, c, th, r0, sweep, L, W, o) { const g = group(parent, c, [th, 0, 0]), h = group(g, [0, r0, 0], [0, 0, sweep]); return feather(h, m, L, W, [0, 0, 0], [0, Math.PI / 2, 0], o); }
/** A horn: a smooth tapered tube with a few raised growth ridges between u0 and u1. */
function horn(parent, pts, rf, n = 8, u0 = 0.04, u1 = 0.6, m = GOLD) { taper(parent, m, pts, rf, { seg: 120, rad: 16, caps: false }); const c = new THREE.CatmullRomCurve3(pts.map(v3)); for (let i = 0; i < n; i++) { const u = u0 + ((u1 - u0) * i) / Math.max(1, n - 1); ring(parent, PALE, c.getPointAt(u), c.getPointAt(u + 0.01), 0, rf(u) * 1.03, rf(u) * 0.09 + 0.012); } return c; }
/** A flame tuft: curved tapered blades that fan out from o round the direction a0 (radians in the xy plane). */
function tuft(parent, o, a0, n = 6, L0 = 1.25, r = 0.17) { for (let k = 0; k < n; k++) { const j = k - (n - 1) / 2, a = a0 + j * 0.42, L = L0 - Math.abs(j) * 0.15, P = (q, m, zz) => [o[0] + Math.cos(q) * L * m, o[1] + Math.sin(q) * L * m, o[2] + j * 0.13 * zz];
  taper(parent, k % 2 ? PALE : GOLD, [o, P(a, 0.5, 1), P(a, 1, 2), P(a + 0.6, 1.2, 2.4)], (u) => r * Math.pow(1 - u, 0.75) + 0.012, { seg: 24, rad: 8 }); } }
/** A great cone spike from A to its tip B, on a rolled collar. */
function spike(parent, A, B, r, m = PALE) { lathe(parent, m, A, B, [[0, r * 0.92], [0.07, r], [0.3, r * 0.7], [0.7, r * 0.28], [1, 0.012]], [1, 1], 32); ring(parent, GOLD, A, B, 0.03, r * 1.06, r * 0.13); ring(parent, DEEP, A, B, 0.12, r * 0.94, r * 0.07); }
/** A heavy armoured leg: a broad thigh under a plate with a swirl, a knee cop, a banded greave, then a flared hoof or a clawed paw. */
function leg(hip, knee, ankle, foot, s, k = 1, kind = 'hoof') {
  lathe(F, GOLD, hip, knee, [[0, 0.5 * k], [0.14, 0.7 * k], [0.4, 0.62 * k], [0.75, 0.45 * k], [1, 0.37 * k]], [1.2, 0.86], 36); ring(F, PALE, hip, knee, 0.9, 0.4 * k, 0.045);
  const hk = v3(knee).clone().sub(v3(hip)), dn = hk.clone().normalize(), fwd = hk.clone().cross(ZA).normalize(), tc = v3(hip).clone().addScaledVector(hk, 0.3), side = new THREE.Vector3(0, 0, s);
  shell(F, DEEP, 0.78 * k, tc.clone().addScaledVector(side, -0.1 * k).toArray(), [0, 0, 0], { phi: 2.5, theta: 1.2, scale: [1.05, 1.25, 0.82] }).quaternion.setFromUnitVectors(UP, dn.clone().negate().addScaledVector(side, 1.3).normalize());
  swirl(F, [tc.x, tc.y, tc.z + s * 0.6 * k], dn.toArray(), fwd.toArray(), 0.3 * k, 1.7, s);
  ball(F, DEEP, 0.38 * k, knee); shell(F, GOLD, 0.52 * k, v3(knee).clone().addScaledVector(fwd, -0.1 * k).toArray(), [0, 0, Math.atan2(fwd.y, fwd.x) + Math.PI / 2], { phi: 2.8, theta: 1.25, scale: [1, 1.18, 0.95] });
  lathe(F, GOLD, knee, ankle, [[0, 0.34 * k], [0.1, 0.46 * k], [0.35, 0.38 * k], [0.75, 0.28 * k], [0.92, 0.31 * k], [1, 0.27 * k]], [1, 1], 32); ring(F, PALE, knee, ankle, 0.11, 0.47 * k, 0.045); ring(F, PALE, knee, ankle, 0.9, 0.32 * k, 0.04);
  const ka = v3(ankle).clone().sub(v3(knee)), f2 = ka.clone().cross(ZA).normalize(), sh = group(F, v3(knee).clone().addScaledVector(ka, 0.14).addScaledVector(f2, -0.3 * k).toArray()); sh.quaternion.setFromUnitVectors(UP, ka.clone().normalize());
  feather(sh, PALE, ka.length() * 0.72, 0.2 * k, [0, 0, 0], [0, s > 0 ? Math.PI / 2 : -Math.PI / 2, 0], { bend: 0.02, cup: 0.6, blunt: 0.4 });
  ball(F, DEEP, 0.27 * k, ankle);
  if (kind === 'hoof') { lathe(F, DEEP, ankle, foot, [[0, 0.25 * k], [0.3, 0.31 * k], [0.5, 0.28 * k], [0.58, 0.4 * k], [1, 0.52 * k]], [1, 1], 28); ring(F, PALE, ankle, foot, 0.56, 0.41 * k, 0.045); feather(F, GOLD, 0.7 * k, 0.16 * k, [ankle[0] - 0.2 * k, ankle[1] + 0.05, ankle[2]], [0, s > 0 ? -Math.PI / 2 : Math.PI / 2, 0.9], { bend: 0.3, blunt: 0.45 }); }
  else { lathe(F, GOLD, ankle, foot, [[0, 0.26 * k], [0.6, 0.3 * k], [1, 0.36 * k]]); const p = group(F, foot); blob(p, GOLD, [0.3 * k, 0.06, 0], [0.7 * k, 0.32 * k, 0.56 * k]); shell(p, DEEP, 0.56 * k, [0.12 * k, 0.03, 0], [0, Math.PI / 2, 0], { phi: 2.4, theta: 1.2, scale: [1.05, 0.75, 1.1] });
    for (let j = 0; j < 4; j++) { const z = (j - 1.5) * 0.27 * k, x = 0.8 * k - Math.abs(j - 1.5) * 0.08 * k; ball(p, PALE, 0.16 * k, [x, -0.06, z]); taper(p, DEEP, [[x + 0.08, -0.02, z], [x + 0.28 * k, -0.04, z], [x + 0.38 * k, -0.2, z]], (u) => 0.075 * k * (1 - u) + 0.01, { seg: 6, rad: 6, caps: false }); } }
}

const F = group(fig, [-0.4, 0, 0]);
// ================= the body: a deep barrel, huge shoulders and haunches, three clean back plates =================
const BY = 4.75;
lathe(F, GOLD, [-3.1, BY, 0], [2.7, BY + 0.15, 0], [[0, 0.4], [0.06, 1.2], [0.22, 1.55], [0.5, 1.5], [0.75, 1.7], [0.92, 1.55], [1, 0.8]], [1.04, 1.06], 56);
for (const s of [-1, 1]) { blob(F, GOLD, [-2.05, BY - 0.05, s * 1.0], [1.35, 1.7, 0.85]); blob(F, GOLD, [1.65, BY + 0.2, s * 1.15], [1.35, 1.9, 0.9]); }
blob(F, GOLD, [1.5, 6.25, 0], [1.5, 0.9, 1.35]);
band(-2.05, BY + 0.02, 1.74, 1.15, DEEP, 1.45, 0.3); band(-0.85, BY + 0.05, 1.7, 1.15, GOLD, 1.5, 0.34); band(0.35, BY + 0.1, 1.8, 1.15, DEEP, 1.4, 0.3);
taper(F, PALE, [[-3.0, BY + 1.3, 0], [-2.05, BY + 1.86, 0], [-0.85, BY + 1.84, 0], [0.35, BY + 1.98, 0], [1.3, BY + 2.42, 0]], (u) => 0.1 + 0.04 * Math.sin(u * 9.4) ** 2, { seg: 40, rad: 8 });
// shoulder and haunch plates, each under a great spike
for (const s of [-1, 1]) { shell(F, GOLD, 1.4, [1.65, 5.2, s * 0.95], [s * 0.85, 0, 0], { phi: 6.283, theta: 1.0, scale: [1.2, 0.72, 1] }); shell(F, DEEP, 1.62, [1.65, 4.85, s * 1.0], [s * 1.05, 0, 0], { phi: 6.283, theta: 0.95, scale: [1.2, 0.7, 1] });
  shell(F, GOLD, 1.36, [-2.1, 5.0, s * 0.85], [s * 0.9, 0, 0], { phi: 6.283, theta: 1.0, scale: [1.25, 0.72, 1] });
  swirl(F, [1.65, 4.3, s * 2.1], [1, 0, 0], [0, 1, s * 0.12], 0.42, 1.8, s); swirl(F, [-2.1, 4.4, s * 1.86], [1, 0, 0], [0, 1, s * 0.12], 0.4, 1.8, -s);
  spike(F, [1.75, 6.0, s * 1.5], [2.3, 8.0, s * 2.55], 0.52); spike(F, [-2.25, 5.85, s * 1.25], [-3.3, 7.4, s * 2.0], 0.46); }
// ================= legs: four thick columns, planted =================
leg([1.75, 3.9, 1.3], [1.95, 2.35, 1.38], [1.85, 0.95, 1.38], [1.95, 0.14, 1.38], 1, 1.85);
leg([1.55, 3.9, -1.3], [2.1, 2.4, -1.38], [2.2, 0.95, -1.38], [2.35, 0.14, -1.38], -1, 1.85);
leg([-2.1, 4.0, 1.1], [-1.75, 2.45, 1.2], [-2.5, 1.05, 1.2], [-2.35, 0.14, 1.2], 1, 1.75);
leg([-2.2, 4.0, -1.1], [-2.0, 2.45, -1.2], [-2.85, 1.05, -1.2], [-2.7, 0.14, -1.2], -1, 1.75);
for (const [K, s] of [[[1.95, 2.35, 1.38], 1], [[2.1, 2.4, -1.38], -1]]) spike(F, [K[0] + 0.55, K[1] + 0.05, K[2] + s * 0.1], [K[0] + 2.1, K[1] - 0.4, K[2] + s * 0.6], 0.5);
// ================= the tail: thin, hanging, with a tuft =================
const tail = group(F, [-3.15, BY + 0.75, 0]), TP = [[0, 0, 0], [-0.55, 0.15, 0], [-0.85, -0.9, 0], [-0.8, -2.4, 0.05], [-0.95, -3.4, 0.1]];
taper(tail, GOLD, TP, (u) => 0.17 - u * 0.09, { seg: 40 }); for (const i of [1, 2, 3]) ring(tail, PALE, TP[i], TP[i + 1], 0, 0.16 - i * 0.02, 0.03); tuft(tail, [-0.95, -3.4, 0.1], -1.75, 5, 0.95, 0.15);
// ================= neck and head: carried forward, short horns that curve out and up =================
lathe(F, GOLD, [2.3, 5.35, 0], [4.0, 5.15, 0], [[0, 1.5], [0.5, 1.25], [1, 1.02]], [1, 1], 40); for (const t of [0.35, 0.7]) ring(F, PALE, [2.3, 5.35, 0], [4.0, 5.15, 0], t, 1.52 - t * 0.5, 0.06);
for (let i = 0; i < 4; i++) feather(F, i % 2 ? PALE : GOLD, 1.3 - i * 0.14, 0.34, [2.5 + i * 0.42, 4.05 - i * 0.02, 0], [0, Math.PI / 2, Math.PI - 0.25], { bend: 0.05, cup: 0.2, blunt: 0.5 });
const head = group(F, [4.45, 5.05, 0], [0, 0, -0.32]); head.scale.setScalar(1.22);
blob(head, GOLD, [0, 0, 0], [0.98, 0.9, 0.98]);
lathe(head, GOLD, [0.35, -0.08, 0], [1.4, -0.26, 0], [[0, 0.86], [0.5, 0.78], [0.86, 0.74], [1, 0.5]], [0.88, 1.06], 32);
// the dark face guard with its studs, a brow plate, the muzzle and its ring
plate(head, DEEP, [[0, 0.6], [0.44, 0.36], [0.4, -0.36], [0.22, -0.6], [-0.22, -0.6], [-0.4, -0.36], [-0.44, 0.36]], 0.09, [0.88, 0.56, 0], [-Math.PI / 2, 0, -Math.PI / 2 + 0.12]);
for (const [x, z] of [[0.55, 0], [0.82, 0.22], [0.82, -0.22], [1.1, 0.22], [1.1, -0.22], [1.3, 0]]) taper(head, PALE, [[x, 0.6 - (x - 0.55) * 0.14, z], [x + 0.03, 0.8 - (x - 0.55) * 0.14, z]], (u) => 0.07 * (1 - u) + 0.01, { seg: 4, rad: 8 });
plate(head, PALE, [[-0.62, 0.1], [0, 0.34], [0.62, 0.1], [0.5, -0.12], [0, 0.04], [-0.5, -0.12]], 0.1, [0.52, 0.72, 0], [-Math.PI / 2 + 0.5, 0, -Math.PI / 2, 'ZXY']);
spike(head, [0.35, 0.82, 0], [0.75, 1.65, 0], 0.26); blob(head, DEEP, [1.42, -0.26, 0], [0.18, 0.44, 0.56]); for (const s of [-1, 1]) ball(head, GOLD, 0.1, [1.57, -0.16, s * 0.26]); ring(head, PALE, [1.46, -0.78, 0], [1.6, -0.78, 0], 0.5, 0.32, 0.06);
lathe(head, DEEP, [0.3, -0.56, 0], [1.3, -0.74, 0], [[0, 0.6], [0.5, 0.5], [1, 0.34]], [0.42, 0.94]);
for (const s of [-1, 1]) { ball(head, PALE, 0.14, [0.72, 0.26, s * 0.7]); taper(head, DEEP, [[0.4, 0.42, s * 0.78], [0.72, 0.5, s * 0.68], [1.02, 0.34, s * 0.54]], 0.08, { seg: 10, rad: 6 });
  feather(head, GOLD, 0.8, 0.26, [-0.3, -0.05, s * 0.86], [s * 1.35, 0, 0.3], { bend: 0.12, cup: 0.5 });
  const HP = [[-0.05, 0.45, s * 0.55], [-0.1, 0.6, s * 1.3], [0, 0.95, s * 1.85], [0.14, 1.5, s * 2.02], [0.24, 1.95, s * 1.8]];
  horn(head, HP, (u) => 0.5 * Math.pow(1 - u, 0.7) + 0.02, 3, 0.06, 0.3, PALE); ring(head, PALE, HP[0], HP[1], 0.35, 0.5, 0.09); }

export const meta = {
  en: 'TAURUS', zh: '金牛座黄金圣衣', jp: '牡牛座の黄金聖衣 · タウラス', C: [0.3, 6.0, 0], R: 35, base: [0.2, 11.6, 8.6],
  glyph: [Array.from({ length: 13 }, (_, i) => [0 + Math.cos(i * 0.5236) * 0.32, -0.22 + Math.sin(i * 0.5236) * 0.32]), [[-0.5, 0.58], [-0.32, 0.22], [0, 0.1], [0.32, 0.22], [0.5, 0.58]]],
  focus: [
    { T: [4.6, 7.0, 0], a: 116, r: 9, h: 0.5 }, { T: [1.6, 7.6, -1.8], a: 150, r: 9.5, h: 0.8 }, { T: [-0.4, 6.4, -1.6], a: 178, r: 10.5, h: 1.6 },
    { T: [2.9, 3.6, -1.6], a: 140, r: 7.5, h: 0.5 }, { T: [-3.6, 5.2, 0.2], a: 235, r: 9, h: 0.8 }, { T: [5.2, 6.4, 0], a: 66, r: 7.5 }, { T: [-2.0, 6.8, 1.5], a: 15, r: 9.5, h: 1.2 }, { T: [4.6, 8.6, 0], a: 92, r: 8, h: 0.6 },
  ],
  animate: (t, { pulse }) => { head.rotation.z = -0.32 - 0.05 * pulse + 0.02 * Math.sin(t * 1.2); tail.rotation.set(Math.sin(t * 1.6) * 0.1, 0, 0.06 * pulse); },
};
