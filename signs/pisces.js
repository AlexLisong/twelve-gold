// The Pisces cloth in its object form, after the design sheet: ONE fish that lies level, made of long layered armour plates.
// A pointed beak of scrolled plates, a round dark eye hole, clusters of blade fins above and below, a narrow tail root and a fan tail. It stands on its lower fins and a slim wave stand.
// The fish lies along z with its head toward +z, so its flank faces the statue's front (+x).
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, v3, shadow, taper, lathe, feather, swirl, ball, cyl, plate, group, blob, mat, THREE } from '../lib/sculpt.js';

const DARK = mat('#0a0704', { metal: 0.4, rough: 0.7 }), SILVER = mat('#eef0f4', { metal: 1, rough: 0.18 }), TX = 0.8;   // TX: body thickness as a share of its height
/** A silver teardrop inlay, as on the statue's fins and plates. */
const drop = (par, pos, rot, k = 1) => blob(par, SILVER, pos, [0.05 * k, 0.2 * k, 0.09 * k], rot);
/** A flat blade from A to B whose face looks toward `face`. */
function blade(par, m, A, B, W, face = [1, 0, 0], o = {}) {
  const a = v3(A), y = v3(B).clone().sub(a), L = y.length(); y.normalize(); const z = v3(face).clone().addScaledVector(y, -v3(face).dot(y)).normalize(), x = y.clone().cross(z), g = group(par, a.toArray());
  g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); feather(g, m, L, W, [0, 0, 0], [0, 0, 0], { bend: 0.02, cup: 0.25, blunt: 0.5, ...o }); return g;
}
/** An angular fin plate from A to B: straight sides and a slanted, notched end, with a raised spine. */
function slab(par, m, A, B, W, face = [1, 0, 0]) {
  const a = v3(A), y = v3(B).clone().sub(a), L = y.length(); y.normalize(); const z = v3(face).clone().addScaledVector(y, -v3(face).dot(y)).normalize(), x = y.clone().cross(z), g = group(par, a.toArray());
  g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); plate(g, m, [[-W * 0.62, 0], [W * 0.62, 0], [W, L * 0.72], [W * 0.35, L], [-W * 0.2, L * 0.9], [-W * 0.86, L * 0.8]], 0.09, [0, 0, 0], null, 0.03);
  taper(g, m === PALE ? GOLD : PALE, [[0, 0.05, 0.07], [W * 0.1, L * 0.5, 0.07], [W * 0.3, L * 0.93, 0.07]], (u) => 0.05 - 0.025 * u, { seg: 8, rad: 6 }); taper(g, m === PALE ? GOLD : PALE, [[0, 0.05, -0.07], [W * 0.1, L * 0.5, -0.07], [W * 0.3, L * 0.93, -0.07]], (u) => 0.05 - 0.025 * u, { seg: 8, rad: 6 }); return g;
}
const CY = 4.9, fish = group(fig, [0, CY, 0.3]);
// the body outline: half-height H(z) and half-thickness T(z) along the length. z runs from the tail root (-3.3) to the beak (5.9)
const PTS = [[-3.3, 0.5], [-2.4, 0.78], [-1.2, 1.25], [0.2, 1.62], [1.6, 1.72], [2.9, 1.55], [3.9, 1.2], [4.7, 0.78]], H = (z) => { for (let i = 1; i < PTS.length; i++) if (z <= PTS[i][0]) { const [z0, h0] = PTS[i - 1], [z1, h1] = PTS[i]; return h0 + ((h1 - h0) * (z - z0)) / (z1 - z0); } return 0.78; }, T = (z) => H(z) * 0.5;

// ================= the body: a smooth core under long overlapping plates =================
lathe(fish, DEEP, [0, 0, -3.3], [0, 0, 4.7], PTS.map(([z, h]) => [(z + 3.3) / 8, h * 0.94]), [TX, 1], 48);
// plate bands: each band is a shell a little larger than the core, its rear edge lifted, so the bands overlap like lames
for (let k = 0; k < 6; k++) { const z1 = 4.4 - k * 1.22, z0 = z1 - 1.5, m = k % 2 ? DEEP : GOLD; if (z0 < -3.3) continue;
  lathe(fish, m, [0, 0, z0], [0, 0, z1], [[0, H(z0) + 0.14], [0.12, H(z0 + 0.18) + 0.1], [0.6, H(z0 + 0.9) + 0.03], [1, H(z1) + 0.0]], [TX + 0.02, 1], 48);
  if (k % 2 === 0) taper(fish, PALE, Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * 6.283; return [Math.cos(a) * (H(z0) + 0.15) * (TX + 0.02), Math.sin(a) * (H(z0) + 0.15), z0]; }), 0.045, { seg: 72, rad: 6, closed: true }); }
// long flank plates on each side: three rows of blades that run toward the tail, the middle row longest
for (const s of [-1, 1]) { for (const [y0, L, W, z0, m] of [[0.75, 3.4, 0.42, 2.9, GOLD], [0.0, 4.4, 0.5, 1.6, PALE], [-0.75, 3.6, 0.42, 2.9, GOLD], [0.38, 2.6, 0.34, -0.2, DEEP], [-0.38, 2.6, 0.34, -0.2, DEEP]]) { const z1 = z0 - L, xa = s * (Math.sqrt(Math.max(0.02, 1 - (y0 / (H(z0) + 0.14)) ** 2)) * (H(z0) + 0.14) * (TX + 0.02) + 0.06), xb = s * (Math.sqrt(Math.max(0.02, 1 - (y0 * 0.55 / (H(z1) + 0.14)) ** 2)) * (H(z1) + 0.14) * (TX + 0.02) + 0.1);
    blade(fish, m, [xa, y0, z0], [xb, y0 * 0.55, z1], W, [s, 0, 0], { blunt: 0.32, bend: -0.01, ridge: false }); }
  swirl(fish, [s * 1.2, 0.95, 0.9], [0, 0, 1], [-0.5 * s, 1, 0], 0.28, 1.7, s); swirl(fish, [s * 1.12, -1.0, 1.4], [0, 0, 1], [0.5 * s, 1, 0], 0.24, 1.5, -s); drop(fish, [s * 1.42, 0.0, 0.2], [Math.PI / 2, 0, 0], 1.3); drop(fish, [s * 1.2, 0.0, -1.5], [Math.PI / 2, 0, 0], 1.1); }

// ================= the eye: a round dark hole with a raised rim, on each flank =================
for (const s of [-1, 1]) { const e = group(fish, [s * 1.4, 0.12, 2.75], [0, 0, Math.PI / 2]); cyl(e, DARK, [0.6, 0.6, 0.12], [0, 0, 0], null, 40); const r = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.09, 10, 40), PALE)); r.rotation.x = Math.PI / 2; e.add(r);
  const hx = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.1, 6, 6), GOLD)); hx.rotation.x = Math.PI / 2; e.add(hx); for (let k = 0; k < 6; k++) ball(e, PALE, 0.07, [Math.cos(k * 1.0472) * 0.95, 0, Math.sin(k * 1.0472) * 0.95]);
  for (let k = -1; k <= 1; k++) slab(fish, k ? GOLD : PALE, [s * 1.42, 0.12 + k * 0.42, 2.0], [s * 1.5, 0.12 + k * 1.15, 0.2 - Math.abs(k) * 0.3], 0.36, [s, 0, 0]); }

// ================= the head: a beak of layered plates that hooks down, a lower jaw, scrolls on the cheek =================
lathe(fish, GOLD, [0, 0.05, 4.4], [0, -0.35, 6.3], [[0, 0.92], [0.3, 0.72], [0.7, 0.36], [1, 0.02]], [0.74, 1], 40);
for (const s of [-1, 1]) { blade(fish, PALE, [s * 0.84, 0.5, 3.7], [s * 0.3, 0.05, 6.1], 0.46, [s, 0.3, 0], { blunt: 0.3 }); blade(fish, GOLD, [s * 0.86, 1.05, 3.3], [s * 0.42, 0.75, 5.2], 0.4, [s, 0.5, 0], { blunt: 0.3 }); blade(fish, DEEP, [s * 0.86, -0.35, 3.9], [s * 0.42, -0.6, 5.5], 0.36, [s, -0.2, 0], { blunt: 0.3 }); drop(fish, [s * 0.66, 0.62, 4.6], [1.4, 0, 0]); drop(fish, [s * 0.9, 1.0, 3.9], [1.3, 0, 0], 0.9);
  swirl(fish, [s * 0.74, 0.3, 4.9], [0, 0, 1], [0, 1, 0], 0.18, 1.6, s); }
taper(fish, PALE, [[0, 0.95, 3.6], [0, 0.85, 4.6], [0, 0.4, 5.6], [0, -0.3, 6.32]], (u) => 0.1 - 0.06 * u, { seg: 24, rad: 8 });
lathe(fish, DEEP, [0, -0.95, 3.9], [0, -1.15, 5.5], [[0, 0.5], [0.4, 0.38], [1, 0.02]], [0.8, 1], 32); for (const s of [-1, 1]) blade(fish, GOLD, [s * 0.46, -0.8, 3.8], [s * 0.14, -1.2, 5.3], 0.3, [s, -0.4, 0], { blunt: 0.3 });

// ================= fins: blade clusters above and below, a pectoral fan on each flank =================
const fins = [];
const cluster = (z, y, n, L, lean, up, W = 0.44) => { const g = group(fish, [0, y, z]); for (let k = 0; k < n; k++) { const a = lean + (k - (n - 1) / 2) * 0.3, len = L * (1 - Math.abs(k - (n - 1) / 2) * 0.14); slab(g, k % 2 ? PALE : GOLD, [(k % 2 ? 0.08 : -0.08), 0, -k * 0.42 + (n - 1) * 0.21], [(k % 2 ? 0.08 : -0.08), up * Math.cos(a) * len, -Math.sin(a) * len - k * 0.42 + (n - 1) * 0.21], W * 0.92, [up, 0, 0]); } fins.push([g, up]); return g; };
cluster(1.3, H(1.3) + 0.05, 4, 2.3, 0.5, 1, 0.5); cluster(-1.0, H(-1.0) + 0.05, 3, 1.9, 0.6, 1); taper(fish, PALE, [[0, H(2.4) + 0.12, 2.4], [0, H(1.3) + 0.3, 1.3], [0, H(0) + 0.14, 0.1]], (u) => 0.05 + 0.08 * Math.sin(Math.PI * u), { seg: 16, rad: 8 }); swirl(fish, [0.12, H(1.3) + 0.5, 1.5], [0, 0, 1], [0, 1, 0], 0.2, 1.6, 1);
cluster(2.2, -H(2.2) - 0.05, 4, 2.6, 0.55, -1, 0.5); cluster(-0.9, -H(-0.9) - 0.05, 3, 1.8, 0.65, -1);
for (const s of [-1, 1]) { const g = group(fish, [s * 1.3, -0.55, 2.0]); for (let k = 0; k < 4; k++) blade(g, k % 2 ? GOLD : PALE, [0, 0, 0], [s * (1.5 + k * 0.25), -0.35 - k * 0.3, -1.3 - k * 0.2], 0.36, [s * 0.3, 1, 0], { blunt: 0.5 }); fins.push([g, 0]); }

// ================= the tail: a narrow root with two bands, then a fan of seven long blades =================
lathe(fish, GOLD, [0, 0, -4.3], [0, 0, -3.2], [[0, 0.44], [0.5, 0.42], [1, 0.56]], [0.74, 1], 32); for (const z of [-4.2, -3.75]) taper(fish, PALE, Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * 6.283; return [Math.cos(a) * 0.37, Math.sin(a) * 0.48, z]; }), 0.045, { seg: 40, rad: 6, closed: true });
const tail = group(fish, [0, 0, -4.2]);
for (let k = 0; k < 7; k++) { const a = (k - 3) * 0.3, L = 2.7 - Math.abs(k - 3) * 0.16; slab(tail, k % 2 ? PALE : GOLD, [(k % 2 ? 0.07 : -0.07), Math.sin(a) * 0.25, 0], [(k % 2 ? 0.07 : -0.07), Math.sin(a) * L, -Math.cos(a) * L], 0.42, [a >= 0 ? 1 : -1, 0, 0]); }
for (const s of [-1, 1]) { blob(tail, GOLD, [s * 0.12, 0, -0.45], [0.14, 0.5, 0.4]); for (let k = -1; k <= 1; k++) drop(tail, [s * 0.2, k * 0.75, -1.35 + Math.abs(k) * 0.2], [Math.PI / 2 - k * 0.5, 0, 0], 1.2); }

// ================= the stand: a bevelled rectangular base and a slanted support =================
{ const base = (w, d, h, y, m) => { const g = new THREE.BoxGeometry(w, h, d), q = g.attributes.position; for (let i = 0; i < q.count; i++) if (q.getY(i) > 0) q.setXYZ(i, q.getX(i) * 0.93, q.getY(i), q.getZ(i) * 0.97); g.computeVertexNormals(); const mesh = shadow(new THREE.Mesh(g, m)); mesh.position.set(0, y + h / 2, 0.3); fig.add(mesh); };
  base(4.4, 10.6, 0.3, 0, DEEP); base(4.0, 10.2, 0.22, 0.3, GOLD); { const c = [[1.86, 0.54, -4.65], [1.86, 0.54, 5.25], [-1.86, 0.54, 5.25], [-1.86, 0.54, -4.65]]; c.forEach((q, i) => taper(fig, PALE, [q, c[(i + 1) % 4]], 0.05, { seg: 2, rad: 6 })); }
  lathe(fig, GOLD, [0, 0.5, -0.6], [0, CY - 1.5, 0.9], [[0, 0.7], [0.12, 0.42], [0.5, 0.3], [0.88, 0.4], [1, 0.6]], [1, 0.7], 6); for (const s of [-1, 1]) { swirl(fig, [s * 1.2, 0.56, 3.0], [1, 0, 0], [0, 0, 1], 0.36, 1.7, s); swirl(fig, [s * 1.2, 0.56, -2.4], [1, 0, 0], [0, 0, 1], 0.36, 1.7, -s); } }

export const meta = {
  en: 'PISCES', zh: '双鱼座黄金圣衣', jp: '魚座の黄金聖衣 · ピスケス', C: [0, 6.4, 0], R: 39, base: [0, 6.8, 14.6],
  glyph: [[[-0.45, 0.6], [-0.2, 0.3], [-0.12, 0], [-0.2, -0.3], [-0.45, -0.6]], [[0.45, 0.6], [0.2, 0.3], [0.12, 0], [0.2, -0.3], [0.45, -0.6]], [[-0.5, 0], [0.5, 0]]],
  focus: [
    { T: [1.2, 6.7, 2.6], a: 84, r: 8.5, h: 0.4 }, { T: [0.3, 6.3, 5.4], a: 62, r: 8, h: 0.5 }, { T: [0.5, 6.6, -5.6], a: 110, r: 9.5, h: 0.6 },
    { T: [0.4, 8.6, 0.6], a: 100, r: 9, h: 1.2 }, { T: [0.8, 6.6, 0.3], a: 92, r: 9.5, h: 0.3 }, { T: [0.4, 4.2, 1.6], a: 76, r: 9, h: -0.4 }, { T: [0.6, 1.2, 1.6], a: 70, r: 9, h: 2.2 }, { T: [0, 6.6, 0], a: 150, r: 16, h: 2 },
  ],
  animate: (t, { pulse }) => { tail.rotation.x = 0.08 * Math.sin(t * 1.6) + 0.12 * pulse; fins.forEach(([g, up], i) => { if (up) g.rotation.x = up * (0.05 * Math.sin(t * 1.9 + i) + 0.1 * pulse); else g.rotation.z = (i % 2 ? 1 : -1) * 0.12 * pulse; }); },
};
