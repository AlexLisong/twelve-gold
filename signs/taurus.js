// The Taurus cloth in its object form: a massive golden bull that stands four-square. A deep barrel under clean back plates, short thick horns that curve up, great cone spikes on the shoulders, haunches and knees.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, UP, ZA, v3, shadow, taper, lathe, ring, feather, shell, swirl, blob, ball, box, plate, group, mat, THREE, SATIN, RUBY, SAPPHIRE, EMERALD } from '../lib/sculpt.js';
const DARK = mat('#030303', { metal: 0, rough: 0.95 });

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
  lathe(F, GOLD, hip, knee, [[0, 0.5 * k], [0.14, 0.7 * k], [0.4, 0.62 * k], [0.75, 0.45 * k], [1, 0.37 * k]], [1.2, 0.86], 36); ring(F, PALE, hip, knee, 0.9, 0.4 * k, 0.045); ring(F, PALE, hip, knee, 0.56, 0.6 * k, 0.03).scale.set(1.2, 0.86, 1); ring(F, PALE, hip, knee, 0.68, 0.52 * k, 0.03).scale.set(1.2, 0.86, 1);
  const hk = v3(knee).clone().sub(v3(hip)), dn = hk.clone().normalize(), fwd = hk.clone().cross(ZA).normalize(), tc = v3(hip).clone().addScaledVector(hk, 0.3), side = new THREE.Vector3(0, 0, s);
  shell(F, SATIN, 0.78 * k, tc.clone().addScaledVector(side, -0.1 * k).toArray(), [0, 0, 0], { phi: 2.5, theta: 1.2, scale: [1.05, 1.25, 0.82] }).quaternion.setFromUnitVectors(UP, dn.clone().negate().addScaledVector(side, 1.3).normalize());
  swirl(F, [tc.x, tc.y, tc.z + s * 0.6 * k], dn.toArray(), fwd.toArray(), 0.3 * k, 1.7, s);
  ball(F, DEEP, 0.3 * k, knee); shell(F, GOLD, 0.52 * k, v3(knee).clone().addScaledVector(fwd, -0.1 * k).toArray(), [0, 0, Math.atan2(fwd.y, fwd.x) + Math.PI / 2], { phi: 2.8, theta: 1.25, scale: [1, 1.18, 0.95] });
  lathe(F, GOLD, knee, ankle, [[0, 0.34 * k], [0.1, 0.46 * k], [0.35, 0.38 * k], [0.75, 0.28 * k], [0.92, 0.31 * k], [1, 0.27 * k]], [1, 1], 32); ring(F, PALE, knee, ankle, 0.11, 0.47 * k, 0.045); ring(F, PALE, knee, ankle, 0.9, 0.32 * k, 0.04);
  const ka = v3(ankle).clone().sub(v3(knee)), f2 = ka.clone().cross(ZA).normalize(), sh = group(F, v3(knee).clone().addScaledVector(ka, 0.14).addScaledVector(f2, -0.3 * k).toArray()); sh.quaternion.setFromUnitVectors(UP, ka.clone().normalize());
  feather(sh, SATIN, ka.length() * 0.72, 0.2 * k, [0, 0, 0], [0, s > 0 ? Math.PI / 2 : -Math.PI / 2, 0], { bend: 0.02, cup: 0.6, blunt: 0.4 });
  lathe(F, SATIN, v3(ankle).clone().addScaledVector(ka, -0.1).toArray(), v3(ankle).clone().addScaledVector(ka, 0.07).toArray(), [[0, 0.3 * k], [0.5, 0.37 * k], [1, 0.3 * k]], [1, 1], 28);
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
band(-2.05, BY + 0.02, 1.74, 1.15, SATIN, 1.45, 0.3); band(-0.85, BY + 0.05, 1.7, 1.15, GOLD, 1.5, 0.34); band(0.35, BY + 0.1, 1.8, 1.15, SATIN, 1.4, 0.3);
taper(F, PALE, [[-3.0, BY + 1.3, 0], [-2.05, BY + 1.86, 0], [-0.85, BY + 1.84, 0], [0.35, BY + 1.98, 0], [1.3, BY + 2.42, 0]], (u) => 0.1 + 0.04 * Math.sin(u * 9.4) ** 2, { seg: 40, rad: 8 });
// the great shoulder shell: one wide dome with a rolled rim and thick pale scroll ridges, a tall spike on each side; smaller layered haunch plates behind
const sad = group(F, [1.35, 4.45, 0], [0, 0, -0.12]), SR = 2.35, SP = (th, ph, lift = 0.03) => [(SR + lift) * Math.sin(th) * Math.cos(ph), (SR + lift) * Math.cos(th), (SR + lift) * Math.sin(th) * Math.sin(ph)];
shell(sad, GOLD, SR, [0, 0, 0], [0, 0, 0], { phi: 6.283, theta: 1.22, scale: [1, 1, 1], trim: null }); { const rim = shadow(new THREE.Mesh(new THREE.TorusGeometry(SR * Math.sin(1.22), 0.1, 10, 64), PALE)); rim.rotation.x = Math.PI / 2; rim.position.y = SR * Math.cos(1.22); sad.add(rim); const r2 = shadow(new THREE.Mesh(new THREE.TorusGeometry(SR * Math.sin(1.08) + 0.02, 0.04, 8, 64), PALE)); r2.rotation.x = Math.PI / 2; r2.position.y = SR * Math.cos(1.08); sad.add(r2); }
taper(sad, PALE, [SP(0.95, 0), SP(0.5, 0), SP(0.05, 0), SP(0.5, Math.PI), SP(0.95, Math.PI)], (u) => 0.08 + 0.05 * Math.sin(Math.PI * u), { seg: 40, rad: 8 });
for (const s of [-1, 1]) {
  taper(sad, PALE, [SP(1.05, s * 0.35), SP(0.72, s * 0.7), SP(0.5, s * 1.35), SP(0.66, s * 2.0), SP(0.95, s * 2.15), SP(1.02, s * 1.8), SP(0.86, s * 1.62)], (u) => 0.07 + 0.11 * Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 0.8, { seg: 60, rad: 10 });
  taper(sad, PALE, [SP(1.06, s * 0.75), SP(0.86, s * 1.0), SP(0.82, s * 1.3), SP(0.98, s * 1.36)], (u) => 0.06 + 0.07 * Math.sin(Math.PI * u), { seg: 24, rad: 8 }); taper(sad, PALE, [SP(0.3, s * 0.9), SP(0.42, s * 1.5), SP(0.36, s * 2.2)], (u) => 0.05 + 0.05 * Math.sin(Math.PI * u), { seg: 20, rad: 8 });
  spike(sad, SP(0.42, s * 0.55, -0.1), SP(0.42, s * 0.55, 1.5), 0.42); spike(sad, SP(0.8, s * 2.5, -0.1), SP(0.8, s * 2.5, 0.95), 0.3);
  shell(F, GOLD, 1.36, [-2.1, 5.0, s * 0.85], [s * 0.9, 0, 0], { phi: 6.283, theta: 1.0, scale: [1.25, 0.72, 1] }); shell(F, SATIN, 1.56, [-2.15, 4.7, s * 0.9], [s * 1.08, 0, 0], { phi: 6.283, theta: 0.92, scale: [1.25, 0.7, 1] });
  swirl(F, [-2.1, 4.4, s * 1.86], [1, 0, 0], [0, 1, s * 0.12], 0.4, 1.8, -s); spike(F, [-2.25, 5.85, s * 1.25], [-3.0, 7.0, s * 1.85], 0.36); }
// ================= legs: four thick columns, planted =================
leg([1.75, 3.9, 1.3], [1.95, 2.35, 1.38], [1.85, 0.95, 1.38], [1.95, 0.14, 1.38], 1, 1.85);
leg([1.55, 3.9, -1.3], [2.1, 2.4, -1.38], [2.2, 0.95, -1.38], [2.35, 0.14, -1.38], -1, 1.85);
leg([-2.1, 4.0, 1.1], [-1.75, 2.45, 1.2], [-2.5, 1.05, 1.2], [-2.35, 0.14, 1.2], 1, 1.75);
leg([-2.2, 4.0, -1.1], [-2.0, 2.45, -1.2], [-2.85, 1.05, -1.2], [-2.7, 0.14, -1.2], -1, 1.75);
for (const [K, s, q] of [[[1.95, 2.35, 1.38], 1, 1], [[2.1, 2.4, -1.38], -1, 1], [[-1.75, 2.45, 1.2], 1, 0.8], [[-2.0, 2.45, -1.2], -1, 0.8]]) { blob(F, SATIN, [K[0] + 0.42 * q, K[1], K[2] + s * 0.2 * q], [0.4 * q, 0.6 * q, 0.6 * q]); ring(F, GOLD, [K[0] + 0.5 * q, K[1], K[2] + s * 0.2 * q], [K[0] + 1.0 * q, K[1] - 0.1, K[2] + s * 0.4 * q], 0.3, 0.52 * q, 0.05); spike(F, [K[0] + 0.75 * q, K[1] - 0.02, K[2] + s * 0.3 * q], [K[0] + 2.0 * q, K[1] - 0.3, K[2] + s * 0.8 * q], 0.4 * q); }
// ================= the tail: thin, hanging, with a tuft =================
const tail = group(F, [-3.15, BY + 0.75, 0]), TP = [[0, 0, 0], [-0.55, 0.15, 0], [-0.85, -0.9, 0], [-0.8, -2.4, 0.05], [-0.95, -3.4, 0.1]];
taper(tail, GOLD, TP, (u) => 0.17 - u * 0.09, { seg: 40 }); for (const i of [1, 2, 3]) ring(tail, PALE, TP[i], TP[i + 1], 0, 0.16 - i * 0.02, 0.03); lathe(tail, PALE, [-0.95, -3.35, 0.1], [-1.1, -4.2, 0.12], [[0, 0.06], [0.35, 0.26], [1, 0.01]], [1, 0.6], 4); ball(tail, GOLD, 0.11, [-0.95, -3.36, 0.1]);
// ================= neck and head: carried forward, short horns that curve out and up =================
lathe(F, GOLD, [2.3, 5.35, 0], [4.0, 5.15, 0], [[0, 1.5], [0.5, 1.25], [1, 1.02]], [1, 1], 40); for (const t of [0.35, 0.7]) ring(F, PALE, [2.3, 5.35, 0], [4.0, 5.15, 0], t, 1.52 - t * 0.5, 0.06);
for (let i = 0; i < 4; i++) feather(F, i % 2 ? PALE : GOLD, 1.3 - i * 0.14, 0.34, [2.5 + i * 0.42, 4.05 - i * 0.02, 0], [0, Math.PI / 2, Math.PI - 0.25], { bend: 0.05, cup: 0.2, blunt: 0.5 });
const head = group(F, [4.45, 5.05, 0], [0, 0, -0.32]); head.scale.setScalar(1.22);
blob(head, GOLD, [0, 0.05, 0], [0.95, 0.92, 1.0]);
// the muzzle: a square block that narrows a little to a flat nose, with a jaw plate under it
{ box(head, GOLD, [1.35, 0.9, 1.12], [0.95, -0.22, 0], [0, 0, -0.14], 0.26); box(head, SATIN, [0.3, 0.5, 0.9], [1.62, -0.4, 0], [0, 0, -0.14], 0.14);
  for (const sz of [-1, 1]) { taper(head, PALE, [[0.3, 0.2, sz * 0.58], [1.0, 0.1, sz * 0.58], [1.5, 0.02, sz * 0.5]], 0.035, { seg: 8, rad: 6 }); blob(head, DARK, [1.775, -0.4, sz * 0.27], [0.03, 0.04, 0.11], [sz * 0.5, 0, 0]); }
 lathe(head, DEEP, [0.2, -0.78, 0], [1.5, -0.98, 0], [[0, 0.62], [0.5, 0.56], [1, 0.4]], [0.3, 0.96]); }
// the black face guard with its gold studs, the brow plate above it
plate(head, DARK, [[0, 0.66], [0.5, 0.4], [0.46, -0.4], [0.26, -0.62], [-0.26, -0.62], [-0.46, -0.4], [-0.5, 0.4]], 0.07, [1.0, 0.34, 0], [-Math.PI / 2, 0, -Math.PI / 2 + 0.14]);
taper(head, PALE, [[0.4, 0.44, -0.5], [0.34, 0.46, 0], [0.4, 0.44, 0.5]], 0.04, { seg: 6, rad: 6 });
blob(head, GOLD, [0.66, 0.74, 0], [0.2, 0.07, 0.2], [0, 0, -0.5]); blob(head, RUBY, [0.69, 0.79, 0], [0.13, 0.07, 0.13], [0, 0, -0.5]);
for (const [x, z] of [[0.95, 0.26], [0.95, -0.26], [1.3, 0.26], [1.3, -0.26]]) lathe(head, PALE, [x, 0.4 - (x - 0.55) * 0.14, z], [x + 0.03, 0.66 - (x - 0.55) * 0.14, z], [[0, 0.11], [0.3, 0.09], [1, 0.01]], [1, 1], 12);
plate(head, PALE, [[-0.66, 0.1], [0, 0.36], [0.66, 0.1], [0.52, -0.14], [0, 0.04], [-0.52, -0.14]], 0.1, [0.36, 0.78, 0], [-Math.PI / 2 + 0.5, 0, -Math.PI / 2, 'ZXY']);
spike(head, [0.2, 0.86, 0], [0.5, 1.6, 0], 0.24);
for (const s of [-1, 1]) { ball(head, PALE, 0.13, [0.62, 0.3, s * 0.78]); taper(head, DEEP, [[0.3, 0.46, s * 0.84], [0.62, 0.52, s * 0.76], [0.92, 0.38, s * 0.66]], 0.07, { seg: 10, rad: 6 });
  feather(head, GOLD, 0.8, 0.26, [-0.3, -0.05, s * 0.86], [s * 1.35, 0, 0.3], { bend: 0.12, cup: 0.5 });
  // horn: pale, thick at the root, sweeps out and down, then up in an S with the tip turned in
  const HP = [[-0.05, 0.42, s * 0.6], [-0.05, 0.3, s * 1.3], [0.05, 0.36, s * 1.95], [0.16, 0.95, s * 2.35], [0.14, 1.7, s * 2.2], [0.08, 2.3, s * 2.4]];
  horn(head, HP, (u) => 0.34 * Math.pow(1 - u, 0.55) + 0.02, 2, 0.05, 0.12, SATIN); ring(head, GOLD, HP[0], HP[1], 0.3, 0.4, 0.08); }

export const meta = {
  en: 'TAURUS', zh: '金牛座黄金圣衣', jp: '牡牛座の黄金聖衣 · タウラス', C: [0.3, 5.7, 0], R: 30, base: [0.2, 11.6, 8.6],
  glyph: [Array.from({ length: 13 }, (_, i) => [0 + Math.cos(i * 0.5236) * 0.32, -0.22 + Math.sin(i * 0.5236) * 0.32]), [[-0.5, 0.58], [-0.32, 0.22], [0, 0.1], [0.32, 0.22], [0.5, 0.58]]],
  focus: [
    { T: [4.6, 7.0, 0], a: 116, r: 9, h: 0.5 }, { T: [1.6, 7.6, -1.8], a: 150, r: 9.5, h: 0.8 }, { T: [-0.4, 6.4, -1.6], a: 178, r: 10.5, h: 1.6 },
    { T: [2.9, 3.6, -1.6], a: 140, r: 7.5, h: 0.5 }, { T: [-3.6, 5.2, 0.2], a: 235, r: 9, h: 0.8 }, { T: [5.2, 6.4, 0], a: 66, r: 7.5 }, { T: [-2.0, 6.8, 1.5], a: 15, r: 9.5, h: 1.2 }, { T: [4.6, 8.6, 0], a: 92, r: 8, h: 0.6 },
  ],
  animate: (t, { pulse }) => { head.rotation.z = -0.32 - 0.05 * pulse + 0.02 * Math.sin(t * 1.2); tail.rotation.set(Math.sin(t * 1.6) * 0.1, 0, 0.06 * pulse); },
};
