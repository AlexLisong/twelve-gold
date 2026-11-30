// The Capricorn cloth in its object form: a slender golden goat that stands tall, chin tucked, one fore leg raised. Two horns rise almost straight up in the shape of a lyre.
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

const F0 = group(fig, [-0.2, 0, 0]), B = group(F0, [0, 0.7, 0]), SATIN = PALE.clone(); SATIN.color.set('#f1cb66'); SATIN.roughness = 0.3;
let F = B;
// ================= the body: lean and carried high at the chest, with large swirls engraved on shoulder, flank and haunch =================
const A0 = [-2.5, 4.55, 0], A1 = [1.9, 5.15, 0];
lathe(F, GOLD, A0, A1, [[0, 0.3], [0.07, 0.9], [0.25, 1.1], [0.5, 0.9], [0.78, 1.18], [0.94, 1.05], [1, 0.52]], [1.15, 0.86], 48);
for (const s of [-1, 1]) { blob(F, GOLD, [-1.85, 4.5, s * 0.6], [1.0, 1.25, 0.56]); blob(F, GOLD, [1.3, 5.0, s * 0.7], [0.95, 1.4, 0.56]);
  shell(F, DEEP, 1.08, [1.3, 5.35, s * 0.5], [s * 0.95, 0, 0], { phi: 6.283, theta: 1.05, scale: [1.1, 0.95, 1] }); shell(F, DEEP, 1.02, [-1.85, 4.85, s * 0.42], [s * 0.95, 0, 0], { phi: 6.283, theta: 1.05, scale: [1.15, 0.95, 1] });
  swirl(F, [1.3, 4.85, s * 1.3], [1, 0, 0], [0, 1, s * 0.1], 0.44, 2.0, s); swirl(F, [-1.85, 4.45, s * 1.2], [1, 0, 0], [0, 1, s * 0.1], 0.42, 2.0, -s);
  taper(F, PALE, [[-1.0, 5.25, s * 0.86], [-0.55, 4.8, s * 0.92], [-0.1, 5.15, s * 0.9], [0.3, 4.75, s * 0.92]], (u) => 0.05 + 0.03 * Math.sin(Math.PI * u), { seg: 24, rad: 6 }); ball(F, PALE, 0.1, [-0.32, 4.45, s * 0.88]); }
band(-0.35, 4.84, 1.1, 1.5, GOLD, 1.25, 0);
taper(F, PALE, [[-2.4, 5.3, 0], [-1.4, 5.72, 0], [-0.35, 5.9, 0], [0.7, 6.05, 0], [1.5, 6.5, 0]], (u) => 0.07 + 0.03 * Math.sin(u * 12.6) ** 2, { seg: 40, rad: 8 });
// the breast: a great pale barrel of four lames, carried at the front like a drum
lathe(F, SATIN, [1.75, 3.95, 0], [2.15, 6.0, 0], [[0, 0.5], [0.08, 0.98], [0.25, 1.12], [0.5, 1.16], [0.75, 1.08], [0.93, 0.9], [1, 0.5]], [1, 1.02], 48); for (const t of [0.08, 0.3, 0.52, 0.74, 0.93]) ring(F, GOLD, [1.75, 3.95, 0], [2.15, 6.0, 0], t, t < 0.1 || t > 0.9 ? 0.96 : 1.16, 0.045);
for (const s of [-1, 1]) swirl(F, [3.05, 5.1, s * 0.5], [0, 0, 1], [-0.19, 1, 0], 0.22, 1.7, s);
// ================= legs: long, straight and slim, the near fore leg raised with the hoof tucked back =================
F = F0;
leg([1.25, 5.4, -0.74], [1.35, 3.2, -0.78], [1.3, 1.2, -0.78], [1.42, 0.14, -0.78], -1, 1.16);
leg([1.3, 5.45, 0.74], [2.7, 4.6, 0.8], [2.75, 2.9, 0.8], [2.2, 2.2, 0.8], 1, 1.16);
leg([-1.85, 5.15, 0.64], [-1.5, 3.25, 0.7], [-2.1, 1.45, 0.7], [-1.95, 0.14, 0.7], 1, 1.16);
leg([-1.85, 5.15, -0.64], [-1.7, 3.25, -0.7], [-2.5, 1.5, -0.7], [-2.4, 0.14, -0.7], -1, 1.16);
F = B;
const tail = group(F, [-2.45, 4.95, 0]); taper(tail, GOLD, [[0, 0, 0], [-0.5, 0.5, 0], [-0.6, 1.1, 0]], (u) => 0.17 - u * 0.06, { seg: 16 }); tuft(tail, [-0.6, 1.1, 0], 1.9, 5, 0.75, 0.13);
// ================= the long upright neck, the head with chin tucked, the beard =================
const N0 = [1.65, 5.6, 0], N1 = [2.3, 7.45, 0];
lathe(F, GOLD, N0, N1, [[0, 0.98], [0.3, 0.72], [0.7, 0.58], [1, 0.52]], [1.05, 0.9], 36); for (const t of [0.25, 0.5, 0.75]) ring(F, PALE, N0, N1, t, 0.8 - t * 0.3, 0.045);
for (let i = 0; i < 3; i++) feather(F, i % 2 ? PALE : GOLD, 1.1 - i * 0.1, 0.28, [2.25 + i * 0.05, 6.9 - i * 0.62, 0], [0, Math.PI / 2, Math.PI - 0.5], { bend: 0.08, cup: 0.3, blunt: 0.5 });
const head = group(F, [2.5, 7.9, 0], [0, 0, -0.72]); head.scale.setScalar(1.15);
blob(head, GOLD, [0, 0, 0], [0.8, 0.76, 0.7]);
lathe(head, GOLD, [0.3, -0.05, 0], [1.7, -0.3, 0], [[0, 0.62], [0.5, 0.47], [0.88, 0.38], [1, 0.24]], [0.9, 0.82]);
plate(head, DEEP, [[0, 0.75], [0.26, 0.4], [0.18, -0.6], [0, -0.9], [-0.18, -0.6], [-0.26, 0.4]], 0.08, [0.95, 0.34, 0], [-Math.PI / 2, 0, -Math.PI / 2 - 0.13]); plate(head, PALE, [[0, 0.26], [0.14, 0], [0, -0.26], [-0.14, 0]], 0.07, [0.6, 0.66, 0], [-Math.PI / 2 - 0.1, 0, -Math.PI / 2, 'ZXY']);
blob(head, DEEP, [1.7, -0.3, 0], [0.13, 0.18, 0.24]); lathe(head, DEEP, [0.35, -0.48, 0], [1.45, -0.66, 0], [[0, 0.4], [0.5, 0.32], [1, 0.18]], [0.4, 0.8]);
for (let j = -1; j <= 1; j++) feather(head, j ? GOLD : PALE, 1.5 - Math.abs(j) * 0.35, 0.16, [1.0 + j * 0.14, -0.74, 0], [0, Math.PI / 2, Math.PI + 0.3 + j * 0.2], { bend: 0.12, cup: 0.3, blunt: 0.4 });
// the horns: a lyre. They leave the brow close together, swell apart, lean in, and the tips flick out.
for (const s of [-1, 1]) { ball(head, PALE, 0.11, [0.55, 0.2, s * 0.52]); taper(head, DEEP, [[0.3, 0.36, s * 0.58], [0.56, 0.42, s * 0.52], [0.84, 0.26, s * 0.4]], 0.06, { seg: 10, rad: 6 }); feather(head, GOLD, 0.9, 0.18, [-0.3, 0.0, s * 0.58], [s * 1.35, 0, 0.7], { bend: 0.15, cup: 0.5 });
  const HP = [[2.45, 8.35, s * 0.3], [2.4, 8.8, s * 0.95], [2.25, 9.5, s * 1.42], [2.15, 10.4, s * 1.38], [2.15, 11.2, s * 1.05], [2.25, 11.8, s * 1.08], [2.35, 12.25, s * 1.38]];
  horn(F, HP, (u) => 0.4 * Math.pow(1 - u, 0.55) + 0.02, 4, 0.04, 0.3, SATIN); ring(F, GOLD, HP[0], HP[1], 0.3, 0.46, 0.08); }

export const meta = {
  en: 'CAPRICORN', zh: '摩羯座黄金圣衣', jp: '山羊座の黄金聖衣 · カプリコーン', C: [0.2, 8.4, 0], R: 34, base: [0, 8.2, 6.8],
  glyph: [[[-0.58, 0.5], [-0.42, 0.5], [-0.26, -0.3], [-0.06, 0.44], [0.12, 0.5], [0.26, 0.2], [0.3, -0.34], [0.16, -0.58], [0, -0.44], [0.12, -0.24], [0.4, -0.2], [0.56, -0.4], [0.4, -0.58], [0.24, -0.46]]],
  focus: [
    { T: [2.9, 10.1, 0], a: 122, r: 8, h: 0.3 }, { T: [2.0, 12.4, 0], a: 100, r: 9.5, h: 0.2 }, { T: [3.4, 9.5, 0], a: 64, r: 6.5 },
    { T: [2.3, 4.9, 0.8], a: 60, r: 7.5, h: 0.6 }, { T: [2.1, 13.6, 0], a: 150, r: 7, h: 0.2 }, { T: [-0.4, 7.1, -1], a: 180, r: 8.5, h: 1 }, { T: [1.3, 7.3, -1.2], a: 150, r: 7, h: 0.5 }, { T: [2.6, 7.0, 0], a: 100, r: 8 },
  ],
  animate: (t, { pulse }) => { head.rotation.z = -0.72 - 0.04 * pulse + 0.02 * Math.sin(t * 1.1); tail.rotation.x = Math.sin(t * 2.4) * 0.25; },
};
