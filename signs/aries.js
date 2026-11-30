// The Aries cloth in its object form: a golden ram, head high, one fore hoof lifted, with two great ridged spiral horns.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, ZA, v3, shadow, taper, lathe, ring, feather, shell, swirl, blob, ball, plate, group, THREE } from '../lib/sculpt.js';

const F = group(fig, [-0.3, 0, 0]);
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

// ================= the body: a round barrel under three fleece bands =================
const BY = 4.3, bodyY = (x) => BY + 0.4 * ((x + 2.8) / 5);
lathe(F, GOLD, [-2.8, BY, 0], [2.2, BY + 0.4, 0], [[0, 0.3], [0.07, 0.9], [0.25, 1.1], [0.5, 1.05], [0.78, 1.2], [0.94, 1.05], [1, 0.5]], [1.1, 0.95]);
for (const s of [-1, 1]) { blob(F, GOLD, [-2.0, BY - 0.1, s * 0.7], [1.05, 1.25, 0.6]); blob(F, GOLD, [1.4, BY + 0.2, s * 0.8], [0.95, 1.35, 0.6]); }
band(-1.9, bodyY(-1.9), 1.16, 0.95, DEEP, 4); band(-0.85, bodyY(-0.85), 1.18, 0.95, GOLD, 4); band(0.2, bodyY(0.2), 1.22, 0.95, DEEP, 4);
// fleece: curls along the spine, and a collar of blunt lames round the base of the neck
for (let i = 0; i < 7; i++) for (const s of [-1, 1]) swirl(F, [-2.3 + i * 0.5, bodyY(-2.3 + i * 0.5) + 1.2, s * 0.36], [1, 0, 0], [0, 0.35, s], 0.2, 1.4, s * (i % 2 ? 1 : -1));
const collar = [0, 1, 2].map((j) => { const g = group(F, [2.5 - j * 0.42, 5.75 - j * 0.42, 0], [0, 0, 0.75]); const n = 12 + j * 2;
  for (let i = 0; i < n; i++) radial(g, (i + j) % 2 ? GOLD : PALE, [0, 0, 0], ((i + (j % 2) * 0.5) / n) * 6.283, 0.72 + j * 0.2, 0.75 + j * 0.1, 0.85 + j * 0.12, 0.3, { bend: -0.25, cup: 0.5, blunt: 0.75 }); return g; });

// ================= legs =================
leg([1.4, 4.1, 0.8], [1.65, 2.5, 0.85], [1.5, 1.0, 0.85], [1.6, 0.15, 0.85], 1);
leg([1.4, 4.1, -0.8], [2.6, 3.3, -0.85], [2.3, 1.9, -0.85], [1.85, 1.35, -0.85], -1);
leg([-2.0, 4.2, 0.7], [-1.5, 2.75, 0.75], [-2.4, 1.5, 0.75], [-2.2, 0.15, 0.75], 1);
leg([-2.0, 4.2, -0.7], [-1.75, 2.7, -0.75], [-2.9, 1.55, -0.75], [-2.8, 0.15, -0.75], -1);
const tail = group(F, [-2.75, BY + 0.35, 0]); taper(tail, GOLD, [[0, 0, 0], [-0.6, 0.3, 0], [-0.95, -0.25, 0]], (u) => 0.2 - u * 0.06, { seg: 16 }); tuft(tail, [-0.95, -0.25, 0], 4.0, 5, 0.8, 0.15);

// ================= neck, head, and the two spiral horns =================
lathe(F, GOLD, [1.8, 4.9, 0], [3.0, 6.9, 0], [[0, 1.1], [0.5, 0.85], [1, 0.7]]);
const head = group(F, [3.3, 7.3, 0], [0, 0, -0.25]); head.scale.setScalar(1.1);
blob(head, GOLD, [0, 0, 0], [0.85, 0.8, 0.75]); shell(head, DEEP, 0.87, [0, 0.03, 0], [0, Math.PI / 2, 0], { phi: 2.5, theta: 1.2, scale: [0.9, 0.95, 1.0] });
lathe(head, GOLD, [0.3, -0.05, 0], [1.75, -0.55, 0], [[0, 0.66], [0.5, 0.5], [0.88, 0.4], [1, 0.24]], [0.9, 0.8]);
plate(head, PALE, [[0, 0.7], [0.22, 0.35], [0.16, -0.6], [0, -0.85], [-0.16, -0.6], [-0.22, 0.35]], 0.07, [0.98, 0.28, 0], [-Math.PI / 2, 0, -Math.PI / 2 - 0.24]); ball(head, PALE, 0.13, [0.62, 0.72, 0]);
blob(head, DEEP, [1.74, -0.52, 0], [0.14, 0.2, 0.26]); lathe(head, DEEP, [0.35, -0.5, 0], [1.5, -0.85, 0], [[0, 0.42], [0.5, 0.34], [1, 0.2]], [0.4, 0.8]);
for (const s of [-1, 1]) { ball(head, PALE, 0.12, [0.6, 0.2, s * 0.56]); taper(head, DEEP, [[0.32, 0.36, s * 0.62], [0.6, 0.42, s * 0.56], [0.9, 0.26, s * 0.42]], 0.065, { seg: 10, rad: 6 });
  feather(head, GOLD, 0.85, 0.2, [-0.2, -0.3, s * 0.62], [s * 1.5, 0, 0.5], { bend: 0.15, cup: 0.5 });
  const HP = Array.from({ length: 30 }, (_, i) => { const u = i / 29, a = 1.75 + u * 8.3, R = 1.45 * (1 - 0.5 * u); return [0.1 + Math.cos(a) * R, -0.75 + Math.sin(a) * R, s * (0.5 + u * 1.3)]; });
  horn(head, HP, (u) => 0.47 * Math.pow(1 - u, 0.75) + 0.03, 26); ring(head, PALE, HP[0], HP[1], 0.5, 0.5, 0.07); }

export const meta = {
  en: 'ARIES', zh: '白羊座黄金圣衣', jp: '牡羊座の黄金聖衣 · アリエス', C: [0, 6.3, 0], R: 31, base: [-0.3, 9.4, 7],
  glyph: [[[-0.55, 0.12], [-0.5, 0.45], [-0.3, 0.56], [-0.1, 0.4], [0, -0.58], [0.1, 0.4], [0.3, 0.56], [0.5, 0.45], [0.55, 0.12]]],
  focus: [
    { T: [3.5, 7.1, 0], a: 122, r: 8, h: 0.4 }, { T: [3.0, 6.8, -1.6], a: 172, r: 7, h: 0.4 }, { T: [4.3, 6.8, 0], a: 64, r: 6.5 },
    { T: [2.0, 5.3, -0.6], a: 150, r: 7, h: 0.8 }, { T: [1.8, 1.9, -0.85], a: 150, r: 6.5, h: 0.5 }, { T: [-1.0, 5.2, -1.1], a: 184, r: 8, h: 1.2 }, { T: [3.0, 6.8, 1.6], a: 20, r: 7.5, h: 0.6 },
  ],
  animate: (t, { pulse }) => { head.rotation.z = -0.25 + 0.05 * pulse + 0.02 * Math.sin(t * 1.1); tail.rotation.x = Math.sin(t * 2.2) * 0.2; collar.forEach((g, j) => g.scale.setScalar(1 + 0.02 * pulse * (j + 1))); },
};
