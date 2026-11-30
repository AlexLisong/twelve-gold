// The Leo cloth in its object form: a golden lion in a crouch. The fore legs lie stretched along the ground, the haunches stand higher, the head is up under a mane of flame locks, and the tail curls up behind.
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
  // engraved relief: a long S down the front of the thigh and of the greave, a rim round the knee cop, a double cuff above the hoof
  { const fr = (o, v, t, d, z) => v3(o).clone().addScaledVector(v, t).addScaledVector(v.clone().cross(ZA).normalize(), -d).add(new THREE.Vector3(0, 0, z)).toArray();
    taper(F, PALE, [fr(hip, hk, 0.3, 0.74 * k, -0.2 * k), fr(hip, hk, 0.48, 0.66 * k, 0.2 * k), fr(hip, hk, 0.66, 0.56 * k, -0.14 * k), fr(hip, hk, 0.84, 0.46 * k, 0.1 * k)], (u) => 0.022 * k + 0.02 * k * Math.sin(Math.PI * u), { seg: 20, rad: 6 });
    taper(F, PALE, [fr(knee, ka, 0.2, 0.44 * k, 0.13 * k), fr(knee, ka, 0.4, 0.38 * k, -0.13 * k), fr(knee, ka, 0.6, 0.32 * k, 0.1 * k), fr(knee, ka, 0.8, 0.3 * k, -0.06 * k)], (u) => 0.02 * k + 0.018 * k * Math.sin(Math.PI * u), { seg: 20, rad: 6 });
    ring(F, PALE, knee, ankle, 0.8, 0.3 * k, 0.03); ring(F, PALE, hip, knee, 0.16, 0.71 * k, 0.03).scale.set(1.2, 0.86, 1); }
  ball(F, DEEP, 0.27 * k, ankle);
  if (kind === 'hoof') { lathe(F, DEEP, ankle, foot, [[0, 0.25 * k], [0.3, 0.31 * k], [0.5, 0.28 * k], [0.58, 0.4 * k], [1, 0.52 * k]], [1, 1], 28); ring(F, PALE, ankle, foot, 0.56, 0.41 * k, 0.045); feather(F, GOLD, 0.7 * k, 0.16 * k, [ankle[0] - 0.2 * k, ankle[1] + 0.05, ankle[2]], [0, s > 0 ? -Math.PI / 2 : Math.PI / 2, 0.9], { bend: 0.3, blunt: 0.45 }); }
  else { lathe(F, GOLD, ankle, foot, [[0, 0.26 * k], [0.6, 0.3 * k], [1, 0.36 * k]]); const p = group(F, foot); blob(p, GOLD, [0.3 * k, 0.06, 0], [0.7 * k, 0.32 * k, 0.56 * k]); shell(p, DEEP, 0.56 * k, [0.12 * k, 0.03, 0], [0, Math.PI / 2, 0], { phi: 2.4, theta: 1.2, scale: [1.05, 0.75, 1.1] });
    for (let j = 0; j < 4; j++) { const z = (j - 1.5) * 0.27 * k, x = 0.8 * k - Math.abs(j - 1.5) * 0.08 * k; ball(p, PALE, 0.16 * k, [x, -0.06, z]); taper(p, DEEP, [[x + 0.08, -0.02, z], [x + 0.28 * k, -0.04, z], [x + 0.38 * k, -0.2, z]], (u) => 0.075 * k * (1 - u) + 0.01, { seg: 6, rad: 6, caps: false }); } }
}

const F = group(fig, [0, 0, 0]);
// ================= the body: a low deep chest that rises to the haunches, under three clean plates =================
const A0 = [-2.9, 3.55, 0], A1 = [2.6, 2.5, 0], at = (t, up = 0) => [A0[0] + (A1[0] - A0[0]) * t, A0[1] + (A1[1] - A0[1]) * t + up, 0];
lathe(F, GOLD, A0, A1, [[0, 0.3], [0.06, 0.95], [0.2, 1.18], [0.45, 0.95], [0.62, 1.0], [0.82, 1.4], [0.95, 1.25], [1, 0.6]], [1.08, 0.95], 48);
for (const s of [-1, 1]) { blob(F, GOLD, [-2.2, 3.3, s * 0.78], [1.2, 1.35, 0.68]); blob(F, GOLD, [1.75, 2.55, s * 0.92], [1.1, 1.45, 0.68]); }
const TL = Math.atan2(A1[1] - A0[1], A1[0] - A0[0]), back = group(F, A0, [0, 0, TL]), F0 = F;
{ const bandL = (x, R, w, m, sw) => { const c = shadow(new THREE.Mesh(new THREE.CylinderGeometry(R, R, w, 48, 1, true, Math.PI / 2 - 1.6, 3.2), m)); c.rotation.z = Math.PI / 2; c.position.set(x, 0, 0); c.scale.set(1.08, 1, 0.95); back.add(c);
    for (const dx of [-w / 2, w / 2]) taper(back, PALE, Array.from({ length: 17 }, (_, i) => { const a = -1.6 + 0.2 * i; return [x + dx, Math.cos(a) * (R + 0.02) * 1.08, Math.sin(a) * (R + 0.02) * 0.95]; }), 0.05, { seg: 32, rad: 6 });
    for (const s of [-1, 1]) swirl(back, [x, Math.cos(1.0) * (R + 0.03) * 1.08, s * Math.sin(1.0) * (R + 0.03) * 0.95], [1, 0, 0], [0, Math.sin(1.0), -s * Math.cos(1.0)], w * sw, 1.7, s); };
  bandL(1.05, 1.22, 1.0, DEEP, 0.3); bandL(2.1, 1.04, 1.0, GOLD, 0.32); bandL(3.15, 1.08, 1.0, DEEP, 0.3);
  taper(back, PALE, [[0.3, 1.0, 0], [1.05, 1.34, 0], [2.1, 1.14, 0], [3.15, 1.2, 0], [4.2, 1.5, 0]], (u) => 0.08 + 0.04 * Math.sin(u * 12.6) ** 2, { seg: 40, rad: 8 }); }
// the breastplate under the mane
shell(F, GOLD, 1.42, [1.95, 2.5, 0], [0, 0, -Math.PI / 2 - 0.15], { phi: 6.283, theta: 1.25 }); plate(F, DEEP, [[0, -0.55], [0.3, 0], [0, 0.55], [-0.3, 0]], 0.08, [3.36, 2.3, 0], [0, Math.PI / 2, 0]); ball(F, PALE, 0.13, [3.45, 2.3, 0]);
for (const s of [-1, 1]) swirl(F, [3.14, 2.4, s * 0.68], [0, 0, 1], [0.3, 1, 0], 0.28, 1.6, s);
// ================= legs: the fore legs stretched forward on the ground, the hind legs folded under the raised haunches =================
leg([1.85, 2.5, 1.05], [2.35, 0.78, 1.15], [4.3, 0.56, 1.15], [4.75, 0.28, 1.15], 1, 1.12, 'paw');
leg([1.85, 2.5, -1.05], [2.6, 0.78, -1.15], [4.75, 0.56, -1.15], [5.2, 0.28, -1.15], -1, 1.12, 'paw');
leg([-2.3, 3.35, 0.9], [-1.25, 1.95, 1.05], [-2.75, 1.15, 1.02], [-2.35, 0.28, 1.02], 1, 1.18, 'paw');
leg([-2.3, 3.35, -0.9], [-1.5, 1.95, -1.05], [-3.1, 1.15, -1.02], [-2.7, 0.28, -1.02], -1, 1.18, 'paw');
// ================= the tail: rises behind in an S and ends in a flame tuft =================
const tail = group(F, [-3.05, 3.75, 0]), TP = [[0, 0, 0], [-0.9, 0.1, 0], [-1.7, 0.75, 0], [-1.85, 1.85, 0.05], [-1.35, 2.75, 0.1], [-1.5, 3.55, 0.1]];
taper(tail, GOLD, TP, (u) => 0.2 - u * 0.1, { seg: 44 }); for (const i of [1, 2, 3, 4]) ring(tail, PALE, TP[i], TP[i + 1], 0, 0.19 - i * 0.02, 0.035); tuft(tail, [-1.5, 3.55, 0.1], 1.75, 7, 1.25, 0.18);
// ================= neck, head and the mane =================
lathe(F, GOLD, [2.1, 2.9, 0], [3.3, 4.75, 0], [[0, 1.35], [0.5, 1.12], [1, 0.92]], [1, 1], 36);
const head = group(F, [3.65, 5.25, 0], [0, 0, 0.1]); head.scale.setScalar(1.25);
blob(head, GOLD, [0, 0, 0], [0.98, 0.88, 0.86]); shell(head, DEEP, 0.99, [0, 0.03, 0], [0, Math.PI / 2, 0], { phi: 2.5, theta: 1.25, scale: [0.9, 0.93, 1.0] });
lathe(head, GOLD, [0.4, -0.02, 0], [1.6, -0.22, 0], [[0, 0.72], [0.45, 0.6], [0.85, 0.5], [1, 0.3]], [0.72, 1.0]);
plate(head, PALE, [[0, 0.55], [0.2, 0.35], [0.24, -0.5], [0, -0.75], [-0.24, -0.5], [-0.2, 0.35]], 0.07, [1.0, 0.36, 0], [-Math.PI / 2, 0, -Math.PI / 2 + 0.22]);
blob(head, DEEP, [1.6, -0.05, 0], [0.2, 0.2, 0.3]);
for (const s of [-1, 1]) { blob(head, PALE, [1.3, -0.32, s * 0.3], [0.36, 0.26, 0.3]); ball(head, PALE, 0.13, [0.72, 0.3, s * 0.5]); taper(head, DEEP, [[0.45, 0.42, s * 0.62], [0.75, 0.5, s * 0.5], [1.0, 0.38, s * 0.34]], 0.07, { seg: 10, rad: 6 });
  feather(head, GOLD, 0.6, 0.24, [-0.05, 0.68, s * 0.62], [s * 0.5, s * 0.5, -0.3], { bend: 0.15, cup: 0.5 });
  taper(head, PALE, [[1.28, -0.4, s * 0.32], [1.33, -0.75, s * 0.33], [1.27, -1.08, s * 0.31]], (u) => 0.11 * (1 - u) + 0.012, { seg: 8, rad: 8, caps: false }); }
const jaw = group(head, [0.25, -0.5, 0], [0, 0, -0.36]);
lathe(jaw, GOLD, [0, 0, 0], [1.25, 0, 0], [[0, 0.5], [0.5, 0.44], [0.9, 0.36], [1, 0.2]], [0.36, 0.9]); blob(jaw, DEEP, [0.55, 0.12, 0], [0.55, 0.06, 0.26]);
for (const s of [-1, 1]) { taper(jaw, PALE, [[1.02, 0.08, s * 0.25], [1.06, 0.3, s * 0.26], [1.02, 0.52, s * 0.25]], (u) => 0.09 * (1 - u) + 0.012, { seg: 8, rad: 8, caps: false }); for (let j = 0; j < 3; j++) ball(jaw, PALE, 0.06, [0.5 + j * 0.16, 0.14, s * 0.3]); }
feather(jaw, GOLD, 0.8, 0.22, [0.75, -0.14, 0], [0, 0, Math.PI + 0.5], { bend: 0.1, ridge: false });
// the mane: three rings of rounded flame locks that sweep back and curl up at the tip, and a crest of locks over the brow
/** One flame lock: a fat teardrop tube that leaves the neck at angle th, sweeps back, and flicks up at its tip, with a pale ridge along its crown. */
function lock(parent, c, th, r0, sweep, L, w, m) {
  const g = group(parent, c, [th, 0, 0]), dx = -Math.sin(sweep), dy = Math.cos(sweep), P = [[0, r0 - 0.15, 0], [dx * L * 0.3, r0 + dy * L * 0.3 + 0.16 * L, 0], [dx * L * 0.7, r0 + dy * L * 0.7 + 0.1 * L, 0], [dx * L * 0.98 - 0.02 * L, r0 + dy * L * 0.98 + 0.2 * L, 0], [dx * L * 1.02 + 0.08 * L, r0 + dy * L * 1.02 + 0.42 * L, 0]];
  taper(g, m, P, (u) => w * Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + u * 0.95)), 0.6) * (1 - 0.45 * u) + 0.012, { seg: 30, rad: 12, caps: false });
  taper(g, m === PALE ? GOLD : PALE, P.slice(0, 4).map(([x, y, z]) => [x, y + w * 0.82, z]), (u) => 0.03 + 0.03 * Math.sin(Math.PI * u), { seg: 16, rad: 6, caps: false }); return g;
}
const mane = [0, 1, 2].map((j) => { const g = group(F, [3.5 - j * 0.6, 5.15 - j * 0.42, 0], [0, 0, 0.5]), n = 8 + j * 2;
  for (let i = 0; i < n; i++) { const th = ((i + (j % 2) * 0.5) / n) * 6.283, low = Math.cos(th) < -0.4; lock(g, [0, 0, 0], th, 0.9 + j * 0.2, 0.55 + j * 0.2, (1.45 + j * 0.4) * (low ? 1.12 : 1), 0.34 + j * 0.03, (i + j) % 3 === 0 ? PALE : j % 2 ? DEEP : GOLD); }
  return g; });
for (let k = -2; k <= 2; k++) lock(F, [3.85, 5.25, 0], k * 0.3, 1.0, 0.95, 1.35 - Math.abs(k) * 0.18, 0.24, k % 2 ? GOLD : PALE);

export const meta = {
  en: 'LEO', zh: '狮子座黄金圣衣', jp: '獅子座の黄金聖衣 · レオ', C: [0, 5.6, 0], R: 35, base: [0, 12.2, 7],
  glyph: [Array.from({ length: 13 }, (_, i) => [-0.34 + Math.cos(i * 0.5236) * 0.19, -0.12 + Math.sin(i * 0.5236) * 0.19]), [[-0.17, -0.02], [-0.28, 0.36], [-0.02, 0.6], [0.3, 0.42], [0.26, 0], [0.12, -0.36], [0.28, -0.56], [0.55, -0.42]]],
  focus: [
    { T: [4.2, 6.3, 0], a: 124, r: 9, h: 0.2 }, { T: [3.0, 6.6, -0.9], a: 172, r: 10, h: 0.4 }, { T: [4.6, 6.2, 0], a: 62, r: 7.5, h: 0.2 },
    { T: [4.4, 2.4, -1.1], a: 140, r: 6.5, h: 1.2 }, { T: [-4.6, 7.6, 0.1], a: 232, r: 7.5, h: 0.6 }, { T: [-0.6, 5.2, -1], a: 180, r: 8.5, h: 1.4 }, { T: [3.2, 4.4, 0], a: 96, r: 7.5 }, { T: [-2.2, 3.6, 1.2], a: 20, r: 8, h: 1 },
  ],
  animate: (t, { pulse }) => { jaw.rotation.z = -0.36 - 0.1 * pulse - 0.03 * Math.sin(t * 1.3); tail.rotation.set(Math.sin(t * 1.4) * 0.12, Math.sin(t * 1.1) * 0.1, pulse * 0.06); mane.forEach((g, j) => g.scale.setScalar(1 + pulse * 0.02 * (j + 1))); },
};
