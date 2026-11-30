// The Pisces cloth in its object form: two golden fish back to back like the sign, one rising and one diving, tied by a band above a breaking wave.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, UP, taper, lathe, ring, feather, swirl, ball, group, THREE } from '../lib/sculpt.js';

const CY = 7.1, TH = 0.56, X = new THREE.Vector3(1, 0, 0);
/** One fish in the y-z plane, tail low and head high, its back turned to the centre line. flip turns it over: the diving fish. */
function fish(flip) {
  const G = group(fig, [0, CY, 0], [flip ? Math.PI : 0, 0, 0]), B = group(G); B.scale.x = TH;
  const sp = [[-3.9, -2.95], [-2.2, -2.0], [0, -1.55], [2.2, -1.75], [3.9, -2.75]].map(([y, z]) => new THREE.Vector3(0, y, z)), cv = new THREE.CatmullRomCurve3(sp);
  const r = (u) => 0.2 + 1.0 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.pow(u, 0.8) * 0.93)), 0.85);
  const at = (u) => { const c = cv.getPointAt(u), t = cv.getTangentAt(u), n = new THREE.Vector3(0, -t.z, t.y); if (n.z > 0) n.negate(); return { c, t, n }; };
  const side = (u, o, sx, lift = 0) => { const { c, n } = at(u), R = r(u); return [sx * (TH * R * Math.sqrt(Math.max(0, 1 - o * o)) + lift), c.y + n.y * o * R, c.z + n.z * o * R]; };
  taper(B, GOLD, sp, r, { seg: 90, rad: 24 });
  // overlapping scale rows on both flanks
  for (let i = 0; i < 12; i++) { const u = 0.19 + i * 0.047, { t } = at(u), R = r(u);
    for (const o of i % 2 ? [-0.36, 0.36] : [-0.68, 0, 0.68]) for (const sx of [-1, 1]) feather(G, [GOLD, PALE, DEEP][(i + (o > 0 ? 1 : 0)) % 3], R * 0.74, R * 0.3, side(u, o, sx, 0.02), [Math.atan2(-t.z, -t.y), sx * Math.PI / 2, 0], { bend: 0.1, cup: 0.4, blunt: 0.5, ridge: o === 0 }); }
  // the dorsal fin along the outer edge, a small fin under the tail, three pectoral blades on each flank
  for (let i = 0; i < 11; i++) { const u = 0.24 + i * 0.052, { c, t, n } = at(u), d = n.clone().multiplyScalar(0.8).addScaledVector(t, -0.62).normalize(), p = c.clone().addScaledVector(n, r(u) * 0.85);
    feather(G, i % 2 ? PALE : GOLD, 0.8 + 1.15 * Math.sin((i / 10) * Math.PI), 0.3, [0, p.y, p.z], [Math.atan2(d.z, d.y), Math.PI / 2, 0], { bend: 0.03, cup: 0.15, blunt: 0.4 }); }
  for (let i = 0; i < 3; i++) { const u = 0.1 + i * 0.05, { c, t, n } = at(u), d = n.clone().multiplyScalar(-0.7).addScaledVector(t, -0.75).normalize(), p = c.clone().addScaledVector(n, -r(u) * 0.8);
    feather(G, i % 2 ? GOLD : PALE, 0.75 + i * 0.2, 0.24, [0, p.y, p.z], [Math.atan2(d.z, d.y), Math.PI / 2, 0], { bend: 0.03, cup: 0.15, blunt: 0.4 }); }
  for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { const { t, n } = at(0.7), d = X.clone().multiplyScalar(sx * 0.75).addScaledVector(t, -0.65).addScaledVector(n, 0.25 - k * 0.3).normalize();
    feather(G, k % 2 ? GOLD : PALE, 1.7 - k * 0.3, 0.27, side(0.7, 0.1 - k * 0.2, sx), [0, 0, 0], { bend: sx * -0.12, cup: 0.25, blunt: 0.4 }).quaternion.setFromUnitVectors(UP, d); }
  // the fan tail on a hinge
  const { c: c0, t: t0 } = at(0), tail = group(G, [0, c0.y, c0.z]), ta = Math.atan2(-t0.z, -t0.y);
  for (let k = -3; k <= 3; k++) feather(tail, k % 2 ? PALE : GOLD, 1.55 + 0.42 * Math.abs(k), 0.4, [0, 0, 0], [ta + k * 0.3, Math.PI / 2, 0], { bend: 0.02 * k, cup: 0.2, blunt: 0.38 });
  ball(tail, DEEP, 0.34, [0, 0, 0], [0.7, 1, 1]); { const { c, t } = at(0.06); ring(G, PALE, c, c.clone().add(t), 0, r(0.06) * 0.95, 0.06).scale.x = 1; }
  // the head: gill plates, eyes, lips, barbels and a crest of spines
  for (const [u, k, w] of [[0.76, 1.03, 0.07], [0.71, 1.02, 0.045]]) for (const sx of [-1, 1]) taper(G, PALE, [-1.25, -0.8, -0.4, 0, 0.4, 0.8, 1.25].map((a) => side(u - 0.035 * Math.cos(a), Math.sin(a) * k, sx, 0.03)), w, { seg: 28, rad: 8 });
  for (const sx of [-1, 1]) { ball(G, PALE, 0.25, side(0.875, -0.12, sx, -0.02)); ball(G, DEEP, 0.12, side(0.88, -0.12, sx, 0.17)); swirl(G, side(0.81, 0.25, sx, 0.03), at(0.81).t.toArray(), at(0.81).n.toArray(), 0.2, 1.4, sx);
    const { c, t, n } = at(0.99), m = c.clone().addScaledVector(t, 0.3); taper(G, PALE, [[sx * 0.14, m.y, m.z], [sx * 0.6, m.y + t.y * 0.5 - n.y * 0.3, m.z + t.z * 0.5 - n.z * 0.3], [sx * 0.95, m.y - n.y * 0.9, m.z - n.z * 0.9], [sx * 0.8, m.y - t.y * 0.6 - n.y * 1.3, m.z - t.z * 0.6 - n.z * 1.3]], (u) => 0.08 * (1 - u) + 0.015, { seg: 20, rad: 8 }); }
  { const { c, t } = at(1), m = c.clone().addScaledVector(t, 0.36); ball(G, PALE, 0.2, [0, m.y, m.z], [1.25, 1, 1]); ring(G, DEEP, c, c.clone().add(t), 0.22, 0.3, 0.07).scale.set(1, 1, 1); }
  for (let i = 0; i < 4; i++) { const u = 0.8 + i * 0.045, { c, t, n } = at(u), p = c.clone().addScaledVector(n, r(u) * 0.9), L = 0.95 - i * 0.14; taper(G, PALE, [[0, p.y, p.z], [0, p.y + (n.y * 0.7 - t.y * 0.3) * L, p.z + (n.z * 0.7 - t.z * 0.3) * L], [0, p.y + (n.y - t.y * 0.9) * L, p.z + (n.z - t.z * 0.9) * L]], (v) => 0.14 * (1 - v) + 0.012, { seg: 10, rad: 8 }); }
  // the band round the waist
  taper(G, PALE, Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * 6.283; return side(0.5 + 0.0001, Math.sin(a) * 1.0, Math.cos(a) >= 0 ? 1 : -1, 0.05).map((v, j) => (j === 0 ? Math.cos(a) * (TH * r(0.5) + 0.05) : v)); }), 0.11, { seg: 96, rad: 8, closed: true });
  return { G, tail };
}
const fishes = [fish(false), fish(true)];

// ---- the knot and its ribbons
ball(fig, PALE, 0.46, [0, CY, 0]); ring(fig, GOLD, [-0.1, CY, 0], [0.1, CY, 0], 0.5, 0.56, 0.08); lathe(fig, GOLD, [0, CY, -0.5], [0, CY, 0.5], [[0, 0.2], [0.5, 0.3], [1, 0.2]]);
for (const q of [-1, 1]) for (const s of [-1, 1]) taper(fig, s > 0 ? GOLD : PALE, [[q * 0.2, CY, 0], [q * 1.3, CY + 0.55, s * 0.4], [q * 1.95, CY - 0.5, s * 1.0], [q * 1.45, CY - 1.5, s * 1.35], [q * 2.0, CY - 2.25, s * 1.7], [q * 2.5, CY - 2.0, s * 1.9]], (u) => 0.16 * (1 - u * 0.8), { seg: 40, rad: 8 }).scale.set(1, 1, 1);

// ---- the wave: a foot, a ring of breaking crests, and a spout that climbs to the knot
lathe(fig, DEEP, [0, 0, 0], [0, 0.45, 0], [[0, 3.6], [0.5, 3.7], [1, 3.45]]); lathe(fig, GOLD, [0, 0.45, 0], [0, 1.5, 0], [[0, 3.45], [0.25, 3.0], [0.6, 1.9], [1, 0.75]]);
for (const [y, R] of [[0.45, 3.47], [0.72, 3.0], [1.08, 1.93]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(R, 0.07, 8, 64), PALE); t.rotation.x = Math.PI / 2; t.position.y = y; t.castShadow = true; fig.add(t); }
for (let k = 0; k < 10; k++) { const a = (k / 10) * 6.283 + 0.3, e = [Math.cos(a), Math.sin(a)], q = k % 2 ? 0.78 : 1.12, R0 = k % 2 ? 2.95 : 2.55, P = (rr, y) => [e[0] * (R0 + rr * q) - e[1] * y * 0.12, 0.35 + y * q, e[1] * (R0 + rr * q) + e[0] * y * 0.12];
  taper(fig, k % 2 ? PALE : GOLD, [P(0.25, 0), P(0.75, 0.9), P(0.55, 1.9), P(-0.1, 2.25), P(-0.55, 1.75), P(-0.3, 1.25), P(0.02, 1.5)], (u) => 0.5 * Math.pow(1 - u, 0.7) + 0.05, { seg: 40, rad: 12 });
  if (k % 2 === 0) for (let j = 0; j < 3; j++) ball(fig, PALE, 0.13 - j * 0.02, P(-0.55 - j * 0.3, 2.3 + j * 0.3 - j * j * 0.12)); }
taper(fig, GOLD, [[0, 1.3, 0], [0.12, 2.6, 0.1], [-0.12, 4.2, -0.1], [0, CY - 0.3, 0]], (u) => 0.62 - 0.36 * u, { seg: 40, rad: 14 });
taper(fig, PALE, Array.from({ length: 40 }, (_, i) => { const u = i / 39, a = u * 15, R = 0.7 - 0.36 * u; return [Math.cos(a) * R, 1.4 + u * (CY - 1.9), Math.sin(a) * R]; }), 0.07, { seg: 160, rad: 6 });

export const meta = {
  en: 'PISCES', zh: '双鱼座黄金圣衣', jp: '魚座の黄金聖衣 · ピスケス', C: [0, 8.7, 0], R: 32, base: [0, 8.4, 10.6],
  glyph: [[[-0.5, 0.6], [-0.24, 0.32], [-0.15, 0], [-0.24, -0.32], [-0.5, -0.6]], [[0.5, 0.6], [0.24, 0.32], [0.15, 0], [0.24, -0.32], [0.5, -0.6]], [[-0.5, 0], [0.5, 0]]],
  focus: [
    { T: [0, 10.6, -2.5], a: 122, r: 9.5 }, { T: [0, 3.6, 2.5], a: 62, r: 9.5, h: 0.8 }, { T: [0.3, 7.1, 0], a: 96, r: 9 },
    { T: [0.5, 7.4, -1.6], a: 138, r: 7.5 }, { T: [0, 12, 3.2], a: 74, r: 10 }, { T: [0, 1.6, 0], a: 112, r: 11, h: 1.8 }, { T: [0, 3, -3.2], a: 128, r: 9.5, h: 0.8 },
  ],
  animate: (t, { pulse }) => fishes.forEach(({ tail }, i) => { tail.rotation.x = 0.1 * Math.sin(t * 1.4 + i * 2) + 0.2 * pulse * (i ? 1 : -1); }),
};
