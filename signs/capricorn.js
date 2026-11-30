// The Capricorn cloth in its object form: a slender golden goat, chin tucked, one fore leg raised, with two long ridged horns that sweep up and back like blades.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, ZA, v3, shadow, taper, lathe, ring, feather, shell, swirl, blob, ball, plate, group, THREE } from '../lib/sculpt.js';

const F = group(fig, [0.4, 0, 0]);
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

// ================= the body: lean, with three armour bands and a crest of blades down the spine =================
const BY = 4.5, bodyY = (x) => BY + 0.3 * ((x + 2.6) / 4.6);
lathe(F, GOLD, [-2.6, BY, 0], [2.0, BY + 0.3, 0], [[0, 0.25], [0.07, 0.78], [0.25, 0.92], [0.5, 0.8], [0.78, 1.0], [0.94, 0.9], [1, 0.45]], [1.12, 0.85]);
for (const s of [-1, 1]) { blob(F, GOLD, [-1.9, BY - 0.1, s * 0.58], [0.95, 1.15, 0.5]); blob(F, GOLD, [1.3, BY + 0.1, s * 0.66], [0.85, 1.25, 0.5]); }
band(-1.7, bodyY(-1.7), 0.99, 0.9, DEEP); band(-0.7, bodyY(-0.7), 0.92, 0.9, GOLD); band(0.3, bodyY(0.3), 0.98, 0.9, DEEP);
for (let i = 0; i < 9; i++) feather(F, i % 2 ? PALE : GOLD, 0.75 - Math.abs(i - 5) * 0.05, 0.16, [-2.3 + i * 0.47, bodyY(-2.3 + i * 0.47) + 0.92 + (i > 6 ? (i - 6) * 0.22 : 0), 0], [0, Math.PI / 2, 0.6], { bend: 0, cup: 0.1, blunt: 0.4 });
// the breastplate with its emblem
shell(F, GOLD, 1.02, [1.45, BY + 0.2, 0], [0, 0, -Math.PI / 2], { phi: 6.283, theta: 1.25 }); plate(F, DEEP, [[0, -0.45], [0.24, 0], [0, 0.45], [-0.24, 0]], 0.08, [2.46, BY + 0.15, 0], [0, Math.PI / 2, 0]); ball(F, PALE, 0.11, [2.54, BY + 0.15, 0]);
for (const s of [-1, 1]) swirl(F, [2.3, BY + 0.2, s * 0.5], [0, 0, 1], [0.3, 1, 0], 0.2, 1.5, s);

// ================= legs: slim, the far fore leg raised high =================
leg([1.3, 4.3, 0.66], [1.5, 2.6, 0.7], [1.4, 1.0, 0.7], [1.5, 0.15, 0.7], 1, 0.85);
leg([1.3, 4.3, -0.66], [2.6, 3.9, -0.7], [2.5, 2.4, -0.7], [2.05, 1.8, -0.7], -1, 0.85);
leg([-1.9, 4.4, 0.58], [-1.4, 2.85, 0.62], [-2.3, 1.5, 0.62], [-2.1, 0.15, 0.62], 1, 0.85);
leg([-1.9, 4.4, -0.58], [-1.65, 2.8, -0.62], [-2.8, 1.55, -0.62], [-2.7, 0.15, -0.62], -1, 0.85);
const tail = group(F, [-2.55, BY + 0.35, 0]); taper(tail, GOLD, [[0, 0, 0], [-0.5, 0.5, 0], [-0.6, 1.2, 0]], (u) => 0.17 - u * 0.06, { seg: 16 }); tuft(tail, [-0.6, 1.2, 0], 1.9, 5, 0.8, 0.13);

// ================= neck, head, beard, and the two long horns =================
lathe(F, GOLD, [1.7, 5.0, 0], [2.7, 7.0, 0], [[0, 0.9], [0.5, 0.68], [1, 0.56]]);
for (const t of [0.3, 0.55, 0.8]) ring(F, PALE, [1.7, 5.0, 0], [2.7, 7.0, 0], t, 0.92 - t * 0.38, 0.05);
const head = group(F, [2.95, 7.4, 0], [0, 0, -0.45]); head.scale.setScalar(1.05);
blob(head, GOLD, [0, 0, 0], [0.8, 0.75, 0.68]); shell(head, DEEP, 0.82, [0, 0.03, 0], [0, Math.PI / 2, 0], { phi: 2.5, theta: 1.2, scale: [0.88, 0.95, 1.0] });
lathe(head, GOLD, [0.3, -0.05, 0], [1.6, -0.35, 0], [[0, 0.6], [0.5, 0.45], [0.88, 0.36], [1, 0.22]], [0.9, 0.8]);
plate(head, PALE, [[0, 0.65], [0.2, 0.32], [0.14, -0.55], [0, -0.8], [-0.14, -0.55], [-0.2, 0.32]], 0.07, [0.92, 0.3, 0], [-Math.PI / 2, 0, -Math.PI / 2 - 0.16]); ball(head, PALE, 0.12, [0.55, 0.68, 0]);
blob(head, DEEP, [1.6, -0.33, 0], [0.13, 0.18, 0.23]); lathe(head, DEEP, [0.35, -0.48, 0], [1.4, -0.68, 0], [[0, 0.4], [0.5, 0.32], [1, 0.18]], [0.4, 0.8]);
for (let j = -1; j <= 1; j++) feather(head, j ? GOLD : PALE, 1.5 - Math.abs(j) * 0.35, 0.15, [1.0 + j * 0.14, -0.72, 0], [0, Math.PI / 2, Math.PI + 0.25 + j * 0.2], { bend: 0.12, cup: 0.3, blunt: 0.4 });
for (const s of [-1, 1]) { ball(head, PALE, 0.11, [0.55, 0.2, s * 0.5]); taper(head, DEEP, [[0.3, 0.34, s * 0.56], [0.56, 0.4, s * 0.5], [0.84, 0.26, s * 0.38]], 0.06, { seg: 10, rad: 6 });
  feather(head, GOLD, 0.9, 0.18, [-0.25, 0.0, s * 0.55], [s * 1.35, 0, 0.6], { bend: 0.15, cup: 0.5 });
  const HP = [[0.1, 0.55, s * 0.32], [-0.3, 1.9, s * 0.55], [-1.3, 3.3, s * 0.85], [-2.8, 4.2, s * 1.15], [-4.3, 4.3, s * 1.4]];
  horn(head, HP, (u) => 0.34 * Math.pow(1 - u, 0.7) + 0.02, 26); ring(head, PALE, HP[0], HP[1], 0.25, 0.38, 0.06); }

export const meta = {
  en: 'CAPRICORN', zh: '摩羯座黄金圣衣', jp: '山羊座の黄金聖衣 · カプリコーン', C: [0.6, 8.3, 0], R: 35, base: [0.3, 8.6, 7],
  glyph: [[[-0.58, 0.5], [-0.42, 0.5], [-0.26, -0.3], [-0.06, 0.44], [0.12, 0.5], [0.26, 0.2], [0.3, -0.34], [0.16, -0.58], [0, -0.44], [0.12, -0.24], [0.4, -0.2], [0.56, -0.4], [0.4, -0.58], [0.24, -0.46]]],
  focus: [
    { T: [3.7, 7.3, 0], a: 124, r: 7.5, h: 0.3 }, { T: [2.6, 10.6, -0.7], a: 165, r: 9, h: 0.2 }, { T: [4.2, 6.6, 0], a: 62, r: 6 },
    { T: [2.9, 2.6, -0.7], a: 150, r: 6.5, h: 0.5 }, { T: [1.4, 12.6, 0], a: 200, r: 8, h: 0.4 }, { T: [-0.3, 5.3, -1], a: 180, r: 7.5, h: 1 }, { T: [2.9, 4.7, 0], a: 98, r: 7 },
  ],
  animate: (t, { pulse }) => { head.rotation.z = -0.45 - 0.05 * pulse + 0.02 * Math.sin(t * 1.1); tail.rotation.x = Math.sin(t * 2.4) * 0.25; },
};
