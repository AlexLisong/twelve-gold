// The Aries cloth in its object form, after the product photos: a golden ram on four tall straight legs. Round shoulder domes, swept plates over the haunches, a narrow face carried low,
// and two long pale horns that rise, loop back and down, and sweep out to the sides.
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

const F = group(fig, [-0.4, 0, 0]);
const SATIN = PALE.clone(); SATIN.color.set('#f1cb66'); SATIN.roughness = 0.3;
// ================= the body: a compact barrel carried high, under two clean plates =================
const BY = 5.25;
lathe(F, GOLD, [-2.5, BY, 0], [2.1, BY + 0.25, 0], [[0, 0.35], [0.07, 1.0], [0.25, 1.2], [0.5, 1.1], [0.78, 1.3], [0.94, 1.15], [1, 0.55]], [1.05, 0.98], 48);
band(-1.3, BY + 0.06, 1.26, 1.2, DEEP, 1.5, 0.3); band(-0.05, BY + 0.14, 1.26, 1.2, GOLD, 1.5, 0.32);
taper(F, PALE, [[-2.4, BY + 0.95, 0], [-1.3, BY + 1.4, 0], [-0.05, BY + 1.46, 0], [1.1, BY + 1.75, 0]], (u) => 0.09 + 0.04 * Math.sin(u * 9.4) ** 2, { seg: 40, rad: 8 });
for (const s of [-1, 1]) {
  // the round shoulder dome over each fore leg, and a smaller one over each hind leg, each with a swirl
  blob(F, GOLD, [1.5, 5.0, s * 1.08], [1.15, 1.2, 1.0]); blob(F, PALE, [1.5, 5.0, s * 2.04], [0.2, 0.2, 0.06]); swirl(F, [1.5, 4.9, s * 2.08], [1, 0, 0], [0, 1, 0], 0.46, 1.9, s); taper(F, PALE, Array.from({ length: 13 }, (_, i) => { const a = -0.3 + i * 0.3; return [1.5 + Math.cos(a) * 1.02, 5.0 + Math.sin(a) * 1.07, s * 1.5]; }), 0.045, { seg: 30, rad: 6 });
  blob(F, GOLD, [-1.75, 5.05, s * 0.9], [0.95, 1.05, 0.8]); swirl(F, [-1.75, 4.95, s * 1.72], [1, 0, 0], [0, 1, 0], 0.34, 1.8, -s);
  // swept plates over the haunch: three angular fins that point back and out
  for (let k = 0; k < 3; k++) { const g = group(F, [-0.9 - k * 0.5, 6.1 - k * 0.32, s * (1.05 + k * 0.1)], [0, s * (0.5 + k * 0.1), 0]); feather(g, k === 1 ? PALE : GOLD, 2.3 - k * 0.3, 0.55, [0, 0, 0], [s * 0.35, 0, 1.2 + k * 0.12], { bend: -0.08, cup: 0.3, blunt: 0.42 }); }
  plate(F, DEEP, [[-0.7, -0.5], [0.7, -0.5], [0.9, 0.2], [0, 0.6], [-0.9, 0.2]], 0.1, [-0.6, 5.9, s * 1.12], [s * -0.5, 0, 0]); swirl(F, [-0.6, 5.95, s * 1.22], [1, 0, 0], [0, 0.88, s * -0.48], 0.26, 1.7, s); }
// the chest: a V of pointed leaf plates with scrolls
for (let r = 0; r < 3; r++) for (const i of r === 1 ? [-0.5, 0.5] : [-1, 0, 1]) { const z = i * 0.7; feather(F, r === 1 ? PALE : (i ? GOLD : DEEP), 1.5 - r * 0.1, 0.42, [2.5 - r * 0.2 - Math.abs(z) * 0.3, 6.3 - r * 0.85, z], [0, Math.PI / 2 - z * 0.45, Math.PI - 0.2], { bend: 0.1, cup: 0.3, blunt: 0.5 }); }
for (const s of [-1, 1]) swirl(F, [2.62, 5.6, s * 0.55], [0, 0, 1], [0.2, 1, 0], 0.26, 1.7, s);
// ================= legs: four tall straight columns =================
leg([1.5, 4.5, 1.02], [1.62, 2.75, 1.06], [1.55, 1.05, 1.06], [1.7, 0.14, 1.06], 1, 1.18);
leg([1.5, 4.5, -1.02], [1.86, 2.75, -1.06], [1.9, 1.05, -1.06], [2.05, 0.14, -1.06], -1, 1.18);
leg([-1.75, 4.55, 0.88], [-1.5, 2.85, 0.94], [-2.0, 1.15, 0.94], [-1.85, 0.14, 0.94], 1, 1.18);
leg([-1.75, 4.55, -0.88], [-1.7, 2.85, -0.94], [-2.3, 1.15, -0.94], [-2.15, 0.14, -0.94], -1, 1.18);
const tail = group(F, [-2.45, BY + 0.45, 0]); taper(tail, GOLD, [[0, 0, 0], [-0.6, 0.3, 0], [-0.95, -0.25, 0]], (u) => 0.22 - u * 0.06, { seg: 16 }); tuft(tail, [-0.95, -0.25, 0], 4.0, 5, 0.8, 0.15);
// ================= neck and head: the narrow face carried low and forward =================
lathe(F, GOLD, [1.8, 5.8, 0], [2.9, 7.0, 0], [[0, 1.2], [0.5, 0.98], [1, 0.8]], [1, 1], 36); ring(F, PALE, [1.8, 5.8, 0], [2.9, 7.0, 0], 0.5, 1.0, 0.06);
const head = group(F, [3.1, 7.2, 0], [0, 0, -0.85]); head.scale.setScalar(1.15);
blob(head, GOLD, [0, 0, 0], [0.86, 0.82, 0.78]);
lathe(head, GOLD, [0.3, -0.05, 0], [1.85, -0.25, 0], [[0, 0.7], [0.5, 0.54], [0.88, 0.42], [1, 0.26]], [0.9, 0.8]);
plate(head, DEEP, [[0, 0.9], [0.28, 0.42], [0.2, -0.6], [0, -0.95], [-0.2, -0.6], [-0.28, 0.42]], 0.08, [1.05, 0.4, 0], [-Math.PI / 2, 0, -Math.PI / 2 - 0.1]); taper(head, PALE, [[0.2, 0.84, 0], [1.0, 0.58, 0], [1.8, 0.1, 0]], (u) => 0.07 - 0.03 * u, { seg: 12, rad: 6 });
blob(head, DEEP, [1.85, -0.25, 0], [0.14, 0.22, 0.28]); lathe(head, DEEP, [0.35, -0.5, 0], [1.6, -0.64, 0], [[0, 0.44], [0.5, 0.36], [1, 0.2]], [0.4, 0.8]);
const horns = [];
for (const s of [-1, 1]) { ball(head, PALE, 0.12, [0.7, 0.24, s * 0.58]); taper(head, DEEP, [[0.4, 0.42, s * 0.64], [0.7, 0.46, s * 0.56], [1.0, 0.28, s * 0.44]], 0.07, { seg: 10, rad: 6 });
  feather(head, GOLD, 0.8, 0.22, [-0.2, -0.4, s * 0.66], [s * 1.5, 0, 0.5], { bend: 0.15, cup: 0.5 });
  // the horn: up from the crown, a wide loop back and down, then a long sweep out to the side with the tip flicked up
  const g = group(F, [0, 0, 0]); horns.push(g);
  const HP = [[2.95, 7.6, s * 0.45], [2.75, 8.75, s * 0.85], [2.0, 9.5, s * 1.5], [1.1, 9.15, s * 2.2], [0.85, 8.1, s * 2.7], [1.35, 7.2, s * 3.1], [2.2, 6.8, s * 3.6], [2.9, 6.95, s * 4.2], [3.2, 7.5, s * 4.65]];
  horn(g, HP, (u) => (u < 0.5 ? 0.6 + 0.08 * Math.sin(Math.PI * u * 2) : 0.6 * Math.pow(1 - (u - 0.5) / 0.5, 0.75)) + 0.03, 2, 0.03, 0.07, SATIN); ring(g, GOLD, HP[0], HP[1], 0.2, 0.68, 0.1); ball(g, SATIN, 0.6, HP[0]);
  taper(g, PALE, HP.slice(1, 7).map(([x, y, z]) => [x, y + 0.02, z + s * 0.58]), 0.035, { seg: 40, rad: 6, caps: false }); }
taper(F, PALE, [[2.5, 7.5, 0], [2.3, 8.3, 0], [1.9, 9.2, 0]], (u) => 0.24 * Math.pow(1 - u, 0.8) + 0.015, { seg: 16, rad: 10 });

export const meta = {
  en: 'ARIES', zh: '白羊座黄金圣衣', jp: '牡羊座の黄金聖衣 · アリエス', C: [0, 6.9, 0], R: 39, base: [-0.3, 8.6, 10.6],
  glyph: [[[-0.55, 0.12], [-0.5, 0.45], [-0.3, 0.56], [-0.1, 0.4], [0, -0.58], [0.1, 0.4], [0.3, 0.56], [0.5, 0.45], [0.55, 0.12]]],
  focus: [
    { T: [3.0, 8.4, 0], a: 116, r: 9.5, h: 0.2 }, { T: [1.3, 10.2, -2.6], a: 150, r: 9, h: 0.4 }, { T: [3.4, 8.0, 0], a: 68, r: 7.5 },
    { T: [1.2, 6.6, -1.4], a: 150, r: 8, h: 0.8 }, { T: [1.5, 3.4, -1.0], a: 140, r: 7.5, h: 0.4 }, { T: [-1.4, 7.4, -1.3], a: 190, r: 8.5, h: 1.4 }, { T: [2.4, 8.6, 4.0], a: 40, r: 7.5, h: 0.4 }, { T: [2.0, 9.4, 0], a: 92, r: 13, h: 0.4 },
  ],
  animate: (t, { pulse }) => { head.rotation.z = -0.85 + 0.04 * pulse + 0.02 * Math.sin(t * 1.1); tail.rotation.x = Math.sin(t * 2.2) * 0.2; },
};
