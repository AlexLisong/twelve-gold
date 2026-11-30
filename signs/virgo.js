// The Virgo cloth in its object form: a kneeling winged maiden, head bowed, hands joined in prayer, in a long skirt of plates.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, v3, shadow, taper, lathe, ring, feather, shell, swirl, ball, plate, group, blob, THREE } from '../lib/sculpt.js';

// ---- small armour kit (yaw: 0 faces +z, PI/2 faces +x)
const hang = (par, m, L, W, pos, yaw, tilt = 0.2, o = {}) => { const g = group(par, pos, [0, yaw, 0]); feather(g, m, L, W, [0, 0, 0], [-tilt, 0, Math.PI], o); return g; };
const rise = (par, m, L, W, pos, yaw, tilt = 0.15, o = {}) => { const g = group(par, pos, [0, yaw, 0]); feather(g, m, L, W, [0, 0, 0], [tilt, 0, 0], o); return g; };
const cop = (par, m, R, pos, yaw, pitch, o) => { const g = shell(par, m, R, pos, [0, 0, 0], o); g.rotation.set(pitch, yaw, 0, 'YXZ'); return g; };
const seg = (par, A, B, prof, rings = [], sq = [1, 1], m = GOLD) => { lathe(par, m, A, B, prof, sq); for (const [t, R] of rings) ring(par, PALE, A, B, t, R, 0.045); };
const hoop = (par, m, R, r, y, sx, sz) => { const t = shadow(new THREE.Mesh(new THREE.TorusGeometry(R, r, 10, 40), m)); t.rotation.x = Math.PI / 2; t.scale.set(sx, sz, 1); t.position.y = y; par.add(t); return t; };
function hand(par, H, d, w) {
  const h = v3(H), dv = v3(d).clone().normalize(), wv = v3(w).clone().normalize(); ball(par, DEEP, 0.3, h.toArray());
  for (let k = 0; k < 4; k++) { const o = (k - 1.5) * 0.14, a = h.clone().addScaledVector(dv, 0.18).addScaledVector(wv, o); taper(par, GOLD, [a.toArray(), a.clone().addScaledVector(dv, 0.4).toArray(), a.clone().addScaledVector(dv, 0.8 - Math.abs(o) * 0.7).toArray()], (u) => 0.08 - 0.035 * u, { seg: 6, rad: 6 }); }
  const th = h.clone().addScaledVector(wv, 0.3); taper(par, PALE, [th.toArray(), th.clone().addScaledVector(wv, 0.2).addScaledVector(dv, 0.3).toArray(), th.clone().addScaledVector(wv, 0.22).addScaledVector(dv, 0.55).toArray()], (u) => 0.085 - 0.03 * u, { seg: 6, rad: 6 });
}
function arm(par, E, H, w) {
  seg(par, [0, 0, 0], E, [[0, 0.42], [0.5, 0.38], [1, 0.32]]); ball(par, DEEP, 0.36, E);
  seg(par, E, H, [[0, 0.32], [0.12, 0.47], [0.4, 0.4], [0.82, 0.27], [1, 0.24]], [[0.14, 0.48], [0.5, 0.375], [0.84, 0.285]]);
  const d = v3(H).clone().sub(v3(E)).normalize(), out = v3(E).clone().normalize().sub(d).normalize(), ep = v3(E).clone().addScaledVector(out, 0.3);
  taper(par, PALE, [ep.toArray(), ep.clone().addScaledVector(out, 0.5).addScaledVector(d, -0.25).toArray(), ep.clone().addScaledVector(out, 0.75).addScaledVector(d, -0.75).toArray()], (u) => 0.16 * (1 - u) + 0.012, { seg: 10, rad: 8 });
  if (w) hand(par, H, d.toArray(), w); else ball(par, DEEP, 0.27, H);
}
function face(par, yaw, angry) {
  const g = group(par, [0, 0, 0], [0, yaw, 0]), e = angry ? 1 : -1;
  plate(g, PALE, [[0, 0.46], [0.25, 0.34], [0.31, -0.12], [0.13, -0.46], [0, -0.57], [-0.13, -0.46], [-0.31, -0.12], [-0.25, 0.34]], 0.07, [0, -0.06, 0.49]);
  taper(g, GOLD, [[0, 0.16, 0.54], [0, -0.04, 0.61], [0, -0.16, 0.66], [0, -0.21, 0.56]], 0.042, { seg: 8, rad: 6 });
  for (const q of [-1, 1]) { plate(g, DEEP, [[0.07, 0.0], [0.23, 0.03 + e * 0.035], [0.21, -0.045], [0.08, -0.05]].map(([x, y]) => [q * x, y]), 0.03, [0, 0.07, 0.54]);
    taper(g, GOLD, [[q * 0.05, 0.17 - e * 0.045, 0.56], [q * 0.16, 0.2, 0.57], [q * 0.27, 0.19 + e * 0.07, 0.55]], 0.03, { seg: 6, rad: 6 });
    taper(g, DEEP, [[q * 0.2, -0.16, 0.54], [q * 0.17, -0.3, 0.55], [q * 0.09, -0.43, 0.55]], 0.02, { seg: 6, rad: 6, caps: false }); }
  taper(g, DEEP, [[-0.1, -0.34 - e * 0.02, 0.555], [0, -0.34 + e * 0.025, 0.575], [0.1, -0.34 - e * 0.02, 0.555]], 0.022, { seg: 6, rad: 6 });
  return g;
}
function torso(par, pos, rot) {
  const T = group(par, pos, rot); blob(T, DEEP, [0, 0.1, 0], [0.74, 0.62, 1.12]);
  lathe(T, GOLD, [0, 0.3, 0], [0, 1.7, 0], [[0, 0.96], [0.25, 0.82], [0.6, 0.66], [1, 0.7]], [0.8, 1.08]);
  for (let k = 0; k < 3; k++) hoop(T, k % 2 ? GOLD : PALE, 0.7 + (k === 0 ? 0.06 : 0) + k * 0.0, 0.065, 0.78 + k * 0.28, 0.82, 1.1);
  lathe(T, GOLD, [0, 1.6, 0], [0, 3.3, 0], [[0, 0.62], [0.25, 0.86], [0.6, 1.06], [0.85, 0.86], [1, 0.4]], [0.76, 1.16]);
  for (const s of [-1, 1]) { ball(T, GOLD, 0.52, [0.4, 2.72, s * 0.5], [0.72, 0.84, 0.96]); taper(T, PALE, [[0.72, 2.2, s * 0.06], [0.66, 2.3, s * 0.55], [0.4, 2.42, s * 0.98]], 0.045, { seg: 12, rad: 6 }); swirl(T, [0.74, 2.76, s * 0.47], [0, 0, 1], [0, 1, 0], 0.22, 1.4, s);
    taper(T, PALE, [[-0.7, 3.0, s * 0.5], [-0.84, 2.3, s * 0.62], [-0.66, 1.5, s * 0.4]], 0.05, { seg: 12, rad: 6 }); }
  plate(T, DEEP, [[0, -0.42], [0.22, 0], [0, 0.42], [-0.22, 0]], 0.08, [0.8, 2.7, 0], [0, Math.PI / 2, 0]); ball(T, PALE, 0.1, [0.88, 2.7, 0]);
  taper(T, PALE, [[-0.68, 0.5, 0], [-0.86, 1.6, 0], [-0.84, 2.6, 0], [-0.5, 3.3, 0]], (u) => 0.07 + 0.04 * Math.sin(u * 12.6) ** 2, { seg: 30, rad: 8 });
  lathe(T, DEEP, [0, 3.2, 0], [0, 3.78, 0], [[0, 0.52], [0.4, 0.36], [1, 0.32]]); hoop(T, PALE, 0.5, 0.06, 3.26, 1, 1);
  return T;
}

function helm(par, pos, rot) { const h = group(par, pos, rot); blob(h, GOLD, [0, 0, 0], [0.5, 0.56, 0.47]); cop(h, DEEP, 0.58, [-0.02, 0.03, 0], -Math.PI / 2, 0.15, { phi: 4.3, theta: 1.95 }); face(h, Math.PI / 2, false); return h; }

// ================= the skirt: a bell of overlapping plates in three tiers, with a train behind =================
lathe(fig, DEEP, [0, 0, 0], [0, 5.1, 0], [[0, 2.45], [0.06, 2.5], [0.3, 1.9], [0.65, 1.22], [1, 0.82]], [1.12, 1], 40);
const tier = (n, y, r, L, W, tilt, off, m) => { for (let k = 0; k < n; k++) { const a = ((k + off) / n) * 6.283; hang(fig, m(k), L, W, [Math.cos(a) * r * 1.12, y, Math.sin(a) * r], Math.PI / 2 - a, tilt, { blunt: 0.38, cup: 0.3, bend: 0.03 }); } };
tier(20, 2.9, 1.72, 2.95, 0.46, 0.27, 0.5, (k) => (k % 2 ? GOLD : DEEP));
tier(16, 4.2, 1.2, 2.5, 0.42, 0.33, 0, (k) => (k % 2 ? DEEP : GOLD));
tier(12, 5.15, 0.88, 1.7, 0.4, 0.3, 0.5, (k) => (k % 2 ? GOLD : PALE));
{ const g = group(fig, [1.0, 5.1, 0], [0, Math.PI / 2, 0]), tl = group(g, [0, 0, 0], [0.34, 0, 0]);
  plate(tl, PALE, [[0, -4.7], [0.36, -4.0], [0.46, 0], [-0.46, 0], [-0.36, -4.0]], 0.1, [0, 0, 0]); plate(tl, DEEP, [[0, -4.2], [0.2, -3.7], [0.24, -0.4], [0, -0.2], [-0.24, -0.4], [-0.2, -3.7]], 0.06, [0, 0, 0.08]);
  for (const [y, q] of [[-1.0, 1], [-2.0, -1], [-3.0, 1]]) { swirl(tl, [0, y, 0.14], [1, 0, 0], [0, 1, 0], 0.17, 1.4, q); } ball(tl, GOLD, 0.12, [0, -3.75, 0.15]); }
for (const [z, yaw, L] of [[0, 0, 3.0], [1.1, -0.5, 2.5], [-1.1, 0.5, 2.5], [2.0, -1.0, 2.0], [-2.0, 1.0, 2.0]]) rise(fig, z ? GOLD : DEEP, L, 0.55, [-2.3 + Math.abs(z) * 0.35, 0.16, z], -Math.PI / 2 + yaw, 1.47, { blunt: 0.4, cup: 0.2 });
hoop(fig, PALE, 0.9, 0.12, 5.12, 0.95, 1.0); hoop(fig, GOLD, 0.84, 0.07, 5.32, 0.9, 1.0);

// ================= the body, bowed a little forward =================
const T = torso(fig, [0, 4.75, 0], [0, 0, -0.1]); T.scale.set(0.9, 1, 0.86);
for (const s of [-1, 1]) for (let k = 0; k < 2; k++) cop(T, k ? DEEP : GOLD, 0.52 + k * 0.1, [0, 3.0 - k * 0.14, s * (1.28 + k * 0.12)], s > 0 ? 0 : Math.PI, 0.75 + k * 0.25, { phi: 3.0, theta: 1.05 + k * 0.1, scale: [1.1, 0.8, 1] });
// arms: elbows low, forearms rising to the joined hands
for (const s of [-1, 1]) { const g = group(fig, [0.3, 7.75, s * 1.3]); arm(g, [0.55, -1.75, s * 0.2], [1.2, -0.5, s * -0.95], null);
  const h = group(fig, [1.58, 7.3, s * 0.13], [0, 0, -0.22]); blob(h, PALE, [0, 0.55, 0], [0.25, 0.6, 0.1]);
  for (let k = 0; k < 4; k++) taper(h, GOLD, [[-0.2 + k * 0.13, 0.5, s * 0.07], [-0.2 + k * 0.13, 1.0, s * 0.06], [-0.19 + k * 0.125, 1.42 - Math.abs(k - 1.5) * 0.1, s * 0.03]], (u) => 0.07 - 0.02 * u, { seg: 8, rad: 6 });
  taper(h, GOLD, [[0.2, 0.25, s * 0.06], [0.32, 0.6, s * 0.05], [0.3, 0.95, s * 0.03]], (u) => 0.08 - 0.025 * u, { seg: 8, rad: 6 }); }
// the helm: mask, tiara of feathers, long hair down the back
const head = helm(T, [0.12, 4.42, 0], [0, 0, -0.32]); head.scale.setScalar(1.22);
for (let k = -2; k <= 2; k++) rise(head, k ? GOLD : PALE, 1.15 - Math.abs(k) * 0.24, 0.15, [0.4, 0.36, k * 0.17], Math.PI / 2 - k * 0.32, -0.22, { bend: -0.12, blunt: 0.45 });
plate(head, DEEP, [[0, -0.16], [0.11, 0], [0, 0.2], [-0.11, 0]], 0.06, [0.55, 0.36, 0], [0, Math.PI / 2, 0]); ball(head, PALE, 0.07, [0.62, 0.38, 0]);
for (const s of [-1, 1]) { feather(head, PALE, 1.0, 0.2, [0.05, 0.1, s * 0.5], [s * 0.5, s * 0.4, 0.9], { bend: 0.15, blunt: 0.45 }); feather(head, GOLD, 0.7, 0.16, [0.05, -0.05, s * 0.5], [s * 0.5, s * 0.4, 1.3], { bend: 0.15, blunt: 0.45 }); }
for (let k = -3; k <= 3; k++) { const z = k * 0.15, w = 1 + Math.abs(k) * 0.5;
  taper(T, k % 2 ? PALE : GOLD, [[-0.3, 4.75, z], [-0.95, 4.2, z * 1.5], [-1.2, 2.6, z * w], [-1.05, 0.9, z * w * 1.5], [-1.5, -0.6 + Math.abs(k) * 0.2, z * w * 1.9], [-2.0 - (k % 2) * 0.2, -1.2 + Math.abs(k) * 0.25, z * w * 2.2 + 0.2 * Math.sign(k)]], (u) => 0.2 * Math.pow(1 - u, 0.6) + 0.02, { seg: 40, rad: 8 }); }

// ================= the wings: folded down behind, the long primaries falling to the train =================
const wings = [-1, 1].map((s) => {
  const root = group(fig, [-0.5, 7.0, s * 0.55]), w = group(root); w.scale.set(0.92, 0.92, 0.92 * s);
  const bone = [[0, 0, 0], [-0.5, 1.5, 0.25], [-1.6, 2.5, 0.6], [-2.8, 2.3, 1.0], [-3.6, 1.2, 1.35]], curve = new THREE.CatmullRomCurve3(bone.map(v3));
  taper(w, GOLD, bone, (u) => 0.3 - u * 0.19, { seg: 40 });
  const row = (nf, u0, u1, a0, a1, L0, L1, W, m, dz, bend, blunt) => { for (let i = 0; i < nf; i++) { const u = i / (nf - 1), p = curve.getPointAt(u0 + (u1 - u0) * u), ang = a0 + (a1 - a0) * Math.pow(u, 0.85), L = L0 + (L1 - L0) * Math.sin(u * Math.PI * 0.5);
    feather(w, m, L, W * (0.85 + 0.3 * u), [p.x, p.y, p.z + dz + i * 0.014], [0, 0, ang - Math.PI / 2], { bend, cup: 0.2, blunt }); } };
  row(15, 0.14, 1.0, 4.74, 4.42, 3.6, 7.6, 0.44, GOLD, 0, 0.04, 0.36);
  row(13, 0.1, 0.97, 4.72, 4.44, 2.6, 5.0, 0.42, DEEP, 0.11, 0.05, 0.36);
  row(11, 0.07, 0.94, 4.7, 4.46, 1.6, 3.0, 0.38, GOLD, 0.22, 0.06, 0.45);
  row(10, 0.04, 0.9, 4.66, 4.48, 0.9, 1.5, 0.32, PALE, 0.33, 0.1, 0.5);
  return root;
});
const pose = (t, spread) => wings.forEach((w, k) => { const q = k ? 1 : -1; w.rotation.set(q * (0.1 + Math.sin(t * 1.1) * 0.02 + spread), q * 0.22, 0); });
pose(0, 0);

export const meta = {
  en: 'VIRGO', zh: '处女座黄金圣衣', jp: '乙女座の黄金聖衣 · バルゴ', C: [-1.0, 7.2, 0], R: 31, base: [-1.2, 10, 8.4],
  glyph: [[[-0.6, 0.5], [-0.46, 0.56], [-0.4, 0.3], [-0.4, -0.5]], [[-0.4, 0.3], [-0.22, 0.56], [-0.1, 0.3], [-0.1, -0.5]], [[-0.1, 0.3], [0.08, 0.56], [0.2, 0.3], [0.2, -0.3], [0.36, -0.6]], [[0.2, 0.2], [0.46, 0.4], [0.56, 0.1], [0.4, -0.3], [0.04, -0.6]]],
  focus: [
    { T: [0.8, 9.3, 0], a: 112, r: 7, h: 0.2 }, { T: [1.5, 7.7, 0], a: 70, r: 6.5 }, { T: [-3.0, 6.0, 1.6], a: -40, r: 12, h: 1 },
    { T: [1.6, 2.6, 0], a: 100, r: 9, h: 0.8 }, { T: [0.6, 7.6, 0], a: 132, r: 9.5, h: 0.6 }, { T: [-2.4, 8.6, -1.2], a: 205, r: 10, h: 1.5 }, { T: [0.6, 9.2, 0], a: 60, r: 6, h: 0.9 },
  ],
  animate: (t, { spread }) => pose(t, spread * 0.8),
};
