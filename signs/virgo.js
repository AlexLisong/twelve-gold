// The Virgo cloth in its object form: a maiden who kneels upright on both knees, her masked face lifted, hands joined in prayer at the chest,
// a jewel at the brow and at the waist, and two great ribbed fan wings behind the shoulders.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, v3, shadow, taper, lathe, ring, feather, shell, swirl, ball, plate, group, blob, mat, THREE } from '../lib/sculpt.js';
const SATIN = PALE.clone(); SATIN.color.set('#f1cb66'); SATIN.roughness = 0.34;
const GEM = mat('#c1121f', { metal: 0.2, rough: 0.12, emissive: '#7a0010', ei: 0.9 }), WHITE = mat('#f4f1e6', { metal: 0.6, rough: 0.25 });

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
function face(par, yaw) {
  const g = group(par, [0, 0, 0], [0, yaw, 0]);
  plate(g, DEEP, [[0, 0.5], [0.28, 0.38], [0.35, -0.12], [0.15, -0.5], [0, -0.63], [-0.15, -0.5], [-0.35, -0.12], [-0.28, 0.38]], 0.06, [0, -0.06, 0.45]);
  blob(g, PALE, [0, -0.06, 0.43], [0.265, 0.47, 0.17]);
  taper(g, PALE, [[0, 0.2, 0.585], [0, 0.05, 0.615], [0, -0.1, 0.685], [0, -0.165, 0.63]], (u) => 0.03 + 0.04 * u, { seg: 10, rad: 8 });
  for (const q of [-1, 1]) { taper(g, DEEP, [[q * 0.05, 0.05, 0.59], [q * 0.13, 0.03, 0.595], [q * 0.21, 0.06, 0.57]], 0.018, { seg: 8, rad: 6 });   // closed eyes
    taper(g, GOLD, [[q * 0.03, 0.16, 0.6], [q * 0.14, 0.19, 0.6], [q * 0.25, 0.14, 0.55]], (u) => 0.034 - 0.016 * u, { seg: 8, rad: 6 });
    blob(g, PALE, [q * 0.15, -0.12, 0.53], [0.1, 0.1, 0.035]); blob(g, GOLD, [q * 0.035, -0.165, 0.635], [0.035, 0.03, 0.03]); }
  taper(g, DEEP, [[-0.085, -0.3, 0.565], [0, -0.295, 0.6], [0.085, -0.3, 0.565]], 0.02, { seg: 8, rad: 6 });
  taper(g, GOLD, [[-0.06, -0.345, 0.565], [0, -0.35, 0.595], [0.06, -0.345, 0.565]], 0.02, { seg: 6, rad: 6 }); blob(g, PALE, [0, -0.45, 0.505], [0.09, 0.07, 0.045]);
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

function helm(par, pos, rot) { const h = group(par, pos, rot); blob(h, GOLD, [0, 0, 0], [0.5, 0.56, 0.47]); cop(h, DEEP, 0.58, [-0.02, 0.03, 0], -Math.PI / 2, 0.15, { phi: 4.3, theta: 1.95 }); face(h, Math.PI / 2); return h; }

// ================= the legs: kneeling upright. Thighs straight down to the knees, shins laid back along the ground, feet turned up behind =================
for (const s of [-1, 1]) { const hip = [0.1, 4.7, s * 0.82], knee = [0.95, 0.72, s * 0.9], ank = [-2.6, 0.5, s * 1.0];
  seg(fig, hip, knee, [[0, 0.74], [0.15, 0.86], [0.5, 0.74], [0.85, 0.58], [1, 0.52]], [[0.88, 0.6]]); swirl(fig, [0.95, 2.9, s * 1.42], [1, 0, 0], [0, 1, 0], 0.34, 1.7, s);
  ball(fig, DEEP, 0.56, knee); cop(fig, GOLD, 0.78, [knee[0] + 0.1, knee[1] + 0.1, knee[2]], Math.PI / 2, 1.1, { phi: 3.0, theta: 1.35, scale: [1, 1.15, 1] }); rise(fig, PALE, 1.5, 0.24, [1.5, 0.9, s * 0.9], Math.PI / 2, 0.06, { blunt: 0.45 });
  seg(fig, knee, ank, [[0, 0.5], [0.1, 0.66], [0.4, 0.6], [0.8, 0.4], [1, 0.38]], [[0.1, 0.675], [0.5, 0.56], [0.9, 0.4]]); feather(fig, PALE, 2.6, 0.26, [0.4, 1.28, s * 0.92], [0, 0, 0], { bend: 0.02, blunt: 0.4 }).rotation.set(0, 0, Math.PI / 2 + 0.07);
  ball(fig, DEEP, 0.4, ank); lathe(fig, GOLD, [-2.55, 0.5, s * 1.0], [-4.1, 0.34, s * 1.08], [[0, 0.38], [0.2, 0.5], [0.6, 0.42], [1, 0.03]], [1, 0.8]); cop(fig, PALE, 0.5, [-3.0, 0.5, s * 1.02], -Math.PI / 2, 0.4, { phi: 2.8, theta: 1.2, trim: GOLD });
  // side tasset with a great scroll, and a shorter one behind
  hang(fig, GOLD, 3.9, 0.95, [0.25, 5.05, s * 1.3], s > 0 ? 0.25 : Math.PI - 0.25, 0.13, { blunt: 0.42, cup: 0.4 }); swirl(fig, [0.55, 2.6, s * 1.86], [1, 0, 0], [0, 1, 0.13 * s], 0.4, 1.9, s); taper(fig, PALE, [[0.3, 4.3, s * 1.5], [0.75, 3.6, s * 1.7], [0.9, 3.0, s * 1.8]], 0.045, { seg: 10, rad: 6 });
  hang(fig, DEEP, 3.0, 0.85, [-0.6, 5.05, s * 1.1], s > 0 ? -0.9 : Math.PI + 0.9, 0.2, { blunt: 0.42, cup: 0.4 }); }
hang(fig, GOLD, 3.2, 0.9, [-0.95, 5.05, 0], -Math.PI / 2, 0.24, { blunt: 0.42, cup: 0.4 });
blob(fig, DEEP, [0, 4.8, 0], [0.95, 0.72, 1.3]);
// the tabard: a long pointed panel between the knees, with a raised leaf relief
{ const g = group(fig, [1.0, 5.0, 0], [0, Math.PI / 2, 0]), tl = group(g, [0, 0, 0], [0.06, 0, 0]);
  plate(tl, GOLD, [[0, -4.3], [0.5, -3.2], [0.62, 0], [-0.62, 0], [-0.5, -3.2]], 0.12, [0, 0, 0]); plate(tl, DEEP, [[0, -3.7], [0.28, -2.9], [0.34, -0.5], [0, -0.2], [-0.34, -0.5], [-0.28, -2.9]], 0.06, [0, 0, 0.09]);
  taper(tl, PALE, [[0.62, 0, 0.08], [0.58, -1.6, 0.08], [0.5, -3.2, 0.08], [0, -4.3, 0.08], [-0.5, -3.2, 0.08], [-0.58, -1.6, 0.08], [-0.62, 0, 0.08]], 0.05, { seg: 60, rad: 6 });
  feather(tl, PALE, 1.5, 0.2, [0, -2.9, 0.14], [0, 0, 0], { bend: 0, blunt: 0.5 }); for (const q of [-1, 1]) { feather(tl, PALE, 0.9, 0.14, [0, -2.7, 0.14], [0, 0, q * 0.7], { bend: 0, blunt: 0.5 }); swirl(tl, [q * 0.24, -1.0, 0.14], [1, 0, 0], [0, 1, 0], 0.17, 1.5, q); } ball(tl, GOLD, 0.11, [0, -3.0, 0.2]); }
// the belt: a pale band with the red jewel on a winged mount
hoop(fig, WHITE, 0.96, 0.15, 5.12, 0.96, 1.22); hoop(fig, PALE, 0.98, 0.05, 5.3, 0.96, 1.22); hoop(fig, PALE, 0.98, 0.05, 4.94, 0.96, 1.22);
plate(fig, WHITE, [[0, 0.22], [0.5, 0.3], [0.86, 0.12], [0.5, -0.06], [0, -0.26], [-0.5, -0.06], [-0.86, 0.12], [-0.5, 0.3]], 0.1, [1.0, 5.12, 0], [0, Math.PI / 2, 0], 0.03);
const gem2 = blob(fig, GEM, [1.1, 5.12, 0], [0.07, 0.2, 0.15]);

// ================= the body, bowed a little forward =================
const T = torso(fig, [0, 4.75, 0], [0, 0, -0.03]); T.scale.set(0.95, 1, 0.92);
for (const s of [-1, 1]) for (let k = 0; k < 2; k++) cop(T, k ? DEEP : GOLD, 0.52 + k * 0.1, [0, 3.0 - k * 0.14, s * (1.28 + k * 0.12)], s > 0 ? 0 : Math.PI, 0.75 + k * 0.25, { phi: 3.0, theta: 1.05 + k * 0.1, scale: [1.1, 0.8, 1] });
// arms: elbows low, forearms rising to the joined hands
for (const s of [-1, 1]) { const g = group(fig, [0.3, 7.75, s * 1.3]); arm(g, [0.55, -1.75, s * 0.2], [1.2, -0.5, s * -0.95], null);
  const h = group(fig, [1.58, 7.3, s * 0.13], [0, 0, -0.22]); blob(h, PALE, [0, 0.55, 0], [0.25, 0.6, 0.1]);
  for (let k = 0; k < 4; k++) taper(h, GOLD, [[-0.2 + k * 0.13, 0.5, s * 0.07], [-0.2 + k * 0.13, 1.0, s * 0.06], [-0.19 + k * 0.125, 1.42 - Math.abs(k - 1.5) * 0.1, s * 0.03]], (u) => 0.07 - 0.02 * u, { seg: 8, rad: 6 });
  taper(h, GOLD, [[0.2, 0.25, s * 0.06], [0.32, 0.6, s * 0.05], [0.3, 0.95, s * 0.03]], (u) => 0.08 - 0.025 * u, { seg: 8, rad: 6 }); }
// the helm: mask, tiara of feathers, long hair down the back
const head = helm(T, [0.1, 4.6, 0], [0, 0, 0.16]); head.scale.setScalar(1.5);
for (let k = -2; k <= 2; k++) rise(head, k ? GOLD : PALE, 1.15 - Math.abs(k) * 0.24, 0.15, [0.4, 0.36, k * 0.17], Math.PI / 2 - k * 0.32, -0.22, { bend: -0.12, blunt: 0.45 });
plate(head, GOLD, [[0, -0.2], [0.16, 0], [0, 0.36], [-0.16, 0]], 0.06, [0.54, 0.38, 0], [-0.2, Math.PI / 2, 0, 'YXZ']); const gem = blob(head, GEM, [0.6, 0.4, 0], [0.035, 0.17, 0.085]); gem.rotation.z = 0.2;
for (const s of [-1, 1]) { taper(head, GOLD, [[0.3, 0.42, s * 0.3], [0.2, 0.8, s * 0.62], [-0.15, 1.2, s * 0.8], [-0.6, 1.45, s * 0.74]], (u) => 0.1 * Math.pow(1 - u, 0.7) + 0.012, { seg: 20, rad: 8 }); taper(head, PALE, [[0.4, 0.45, s * 0.14], [0.42, 0.9, s * 0.26], [0.2, 1.35, s * 0.3]], (u) => 0.07 * (1 - u) + 0.012, { seg: 14, rad: 8 }); }
for (const s of [-1, 1]) { feather(head, PALE, 1.0, 0.2, [0.05, 0.1, s * 0.5], [s * 0.5, s * 0.4, 0.9], { bend: 0.15, blunt: 0.45 }); feather(head, GOLD, 0.7, 0.16, [0.05, -0.05, s * 0.5], [s * 0.5, s * 0.4, 1.3], { bend: 0.15, blunt: 0.45 }); }
for (let k = -3; k <= 3; k++) { const z = k * 0.15, w = 1 + Math.abs(k) * 0.5;
  taper(T, k % 2 ? PALE : GOLD, [[-0.3, 4.75, z], [-0.95, 4.2, z * 1.5], [-1.2, 2.6, z * w], [-1.05, 0.9, z * w * 1.5], [-1.5, -0.6 + Math.abs(k) * 0.2, z * w * 1.9], [-2.0 - (k % 2) * 0.2, -1.2 + Math.abs(k) * 0.25, z * w * 2.2 + 0.2 * Math.sign(k)]], (u) => 0.2 * Math.pow(1 - u, 0.6) + 0.02, { seg: 40, rad: 8 }); }

// ================= the wings: a high arched shoulder bone on each side, and seven broad ribbed blades that hang from it down to the ground =================
const wings = [-1, 1].map((s) => {
  const root = group(fig, [-1.0, 7.5, s * 0.85]), w = group(root); w.scale.z = s; w.rotation.y = -0.3;
  const bone = [[0, 0, 0], [0, 1.3, 0.7], [-0.1, 1.75, 1.6], [-0.2, 1.4, 2.45], [-0.3, 0.5, 2.95]], curve = new THREE.CatmullRomCurve3(bone.map(v3));
  taper(w, GOLD, bone, (u) => 0.4 - u * 0.24, { seg: 40 }); for (const u of [0.25, 0.5, 0.75]) { const q = curve.getPointAt(u); ball(w, PALE, 0.2 - u * 0.08, [q.x + 0.3 - u * 0.16, q.y, q.z]); }
  for (let i = 6; i >= 0; i--) { const k = i / 6, q = curve.getPointAt(0.08 + 0.92 * k), th = 3.1 - 0.28 * k, L = 7.5 - 3.0 * Math.pow(k, 1.1) + (q.y - 0.3) * 0.6, g = group(w, [q.x - 0.05 - i * 0.03, q.y, q.z], [th, 0, 0]);
    feather(g, i % 2 ? GOLD : SATIN, L, 0.92, [0, 0, 0], [0, Math.PI / 2, 0], { bend: -0.03, cup: 0.14, blunt: 1.45, depth: 0.06 });
    for (const t of [0.34, 0.6, 0.82]) taper(g, PALE, [[0.1, L * t, -0.8 * Math.pow(Math.sin(Math.PI * Math.pow(t, 1.45)), 0.75)], [0.13, L * t - 0.12, 0], [0.1, L * t, 0.8 * Math.pow(Math.sin(Math.PI * Math.pow(t, 1.45)), 0.75)]], 0.035, { seg: 10, rad: 6 }); }
  blob(w, GOLD, [0.1, 0, 0.2], [0.5, 0.7, 0.7]); swirl(w, [0.6, 0, 0.25], [0, 0, 1], [0, 1, 0], 0.3, 1.7, 1); taper(root, GOLD, [[0.6, -0.3, s * -0.3], [0.2, -0.1, 0], [0, 0, s * 0.2]], 0.3, { seg: 8, rad: 10 });
  return root;
});
const pose = (t, spread) => wings.forEach((w, k) => { const q = k ? 1 : -1; w.rotation.set(q * (0.03 + Math.sin(t * 1.1) * 0.015 + spread * 0.5), q * (0.05 + spread * 0.4), 0); });
pose(0, 0);

export const meta = {
  en: 'VIRGO', zh: '处女座黄金圣衣', jp: '乙女座の黄金聖衣 · バルゴ', C: [-0.6, 7.4, 0], R: 33, base: [-0.9, 9.4, 11.4],
  glyph: [[[-0.6, 0.5], [-0.46, 0.56], [-0.4, 0.3], [-0.4, -0.5]], [[-0.4, 0.3], [-0.22, 0.56], [-0.1, 0.3], [-0.1, -0.5]], [[-0.1, 0.3], [0.08, 0.56], [0.2, 0.3], [0.2, -0.3], [0.36, -0.6]], [[0.2, 0.2], [0.46, 0.4], [0.56, 0.1], [0.4, -0.3], [0.04, -0.6]]],
  focus: [
    { T: [0.7, 9.7, 0], a: 104, r: 7, h: 0.2 }, { T: [1.5, 7.9, 0], a: 72, r: 7 }, { T: [-1.0, 6.0, 3.0], a: 62, r: 11, h: 0.6 },
    { T: [1.2, 5.0, 0], a: 98, r: 7.5, h: 0.5 }, { T: [0.6, 7.8, 0], a: 128, r: 10, h: 0.6 }, { T: [-1.0, 6.0, -3.0], a: 122, r: 11, h: 0.6 }, { T: [1.2, 2.2, 0], a: 78, r: 9, h: 0.8 },
    { T: [0.6, 9.6, 0], a: 62, r: 6.5, h: 0.6 }, { T: [-1.4, 5.5, 0], a: 250, r: 16, h: 1.5 },
  ],
  animate: (t, { spread, pulse }) => { pose(t, spread * 0.8); GEM.emissiveIntensity = 0.7 + 1.6 * pulse + 0.2 * Math.sin(t * 2); gem2.scale.set(0.07, 0.2 * (1 + 0.12 * pulse), 0.15 * (1 + 0.12 * pulse)); },
};
