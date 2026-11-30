// The Gemini cloth in its object form: one standing armoured figure with two faces on one helm and four arms.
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
  lathe(T, GOLD, [0, 0.3, 0], [0, 1.7, 0], [[0, 0.96], [0.25, 0.82], [0.6, 0.66], [1, 0.7]], [0.92, 1.08]);
  for (let k = 0; k < 3; k++) hoop(T, k % 2 ? GOLD : PALE, 0.7 + (k === 0 ? 0.06 : 0) + k * 0.0, 0.065, 0.78 + k * 0.28, 0.94, 1.1);
  lathe(T, GOLD, [0, 1.6, 0], [0, 3.3, 0], [[0, 0.62], [0.25, 0.86], [0.6, 1.06], [0.85, 0.86], [1, 0.4]], [0.96, 1.2]);
  for (const s of [-1, 1]) { ball(T, GOLD, 0.56, [0.56, 2.72, s * 0.52], [0.72, 0.84, 0.96]); taper(T, PALE, [[0.92, 2.2, s * 0.06], [0.86, 2.3, s * 0.55], [0.5, 2.42, s * 1.02]], 0.045, { seg: 12, rad: 6 }); swirl(T, [0.94, 2.76, s * 0.49], [0, 0, 1], [0, 1, 0], 0.22, 1.4, s);
    taper(T, PALE, [[-0.86, 3.0, s * 0.5], [-1.02, 2.3, s * 0.62], [-0.8, 1.5, s * 0.4]], 0.05, { seg: 12, rad: 6 }); }
  plate(T, DEEP, [[0, -0.42], [0.22, 0], [0, 0.42], [-0.22, 0]], 0.08, [0.99, 2.7, 0], [0, Math.PI / 2, 0]); ball(T, PALE, 0.11, [1.08, 2.7, 0]);
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) taper(T, PALE, [[0.9 - k * 0.03, 1.72 - k * 0.3, s * 0.08], [0.84 - k * 0.03, 1.8 - k * 0.3, s * 0.45], [0.6, 1.95 - k * 0.3, s * 0.78]], 0.04, { seg: 10, rad: 6 });
  taper(T, PALE, [[-0.8, 0.5, 0], [-1.02, 1.6, 0], [-1.0, 2.6, 0], [-0.55, 3.3, 0]], (u) => 0.07 + 0.04 * Math.sin(u * 12.6) ** 2, { seg: 30, rad: 8 });
  lathe(T, DEEP, [0, 3.2, 0], [0, 3.78, 0], [[0, 0.52], [0.4, 0.36], [1, 0.32]]); hoop(T, PALE, 0.5, 0.06, 3.26, 1, 1);
  return T;
}

// ================= legs: twin pillars with knee crests and winged greaves =================
for (const s of [-1, 1]) {
  const hip = [0, 6.3, s * 0.78], knee = [0.22, 3.4, s * 0.86], ank = [0, 0.8, s * 0.9];
  seg(fig, hip, knee, [[0, 0.6], [0.14, 0.72], [0.5, 0.6], [0.86, 0.45], [1, 0.42]], [[0.86, 0.47]]);
  swirl(fig, [0.7, 5.25, s * 0.82], [0, 0, 1], [0, 1, 0], 0.3, 1.6, s);
  ball(fig, DEEP, 0.46, knee); cop(fig, GOLD, 0.6, [knee[0] + 0.06, knee[1], knee[2]], Math.PI / 2, 0.75, { phi: 2.8, theta: 1.3, scale: [1, 1.15, 1] });
  rise(fig, PALE, 1.05, 0.17, [0.68, 3.65, s * 0.86], Math.PI / 2, 0.12, { blunt: 0.45 });
  seg(fig, knee, ank, [[0, 0.42], [0.12, 0.56], [0.4, 0.5], [0.8, 0.33], [1, 0.36]], [[0.12, 0.575], [0.55, 0.44], [0.93, 0.36]]);
  taper(fig, PALE, [[0.72, 3.0, s * 0.86], [0.63, 2.0, s * 0.88], [0.4, 0.95, s * 0.9]], (u) => 0.07 - 0.03 * u, { seg: 12, rad: 6 });
  for (let k = 0; k < 3; k++) rise(fig, k === 1 ? PALE : GOLD, 1.5 - k * 0.3, 0.2, [-0.34, 1.05 + k * 0.5, s * (0.9 + 0.38)], s > 0 ? 0.5 : Math.PI - 0.5, 0.5, { bend: 0.2, blunt: 0.45 });
  lathe(fig, GOLD, [-0.5, 0.36, s * 0.9], [1.75, 0.2, s * 0.9], [[0, 0.2], [0.12, 0.42], [0.4, 0.46], [0.7, 0.34], [1, 0.02]], [0.78, 1]); lathe(fig, DEEP, [0, 0.95, s * 0.9], [0, 0.3, s * 0.9], [[0, 0.36], [0.5, 0.44], [1, 0.5]]);
  taper(fig, PALE, [[0.2, 0.72, s * 0.9], [0.9, 0.62, s * 0.9], [1.7, 0.28, s * 0.9]], (u) => 0.06 * (1 - u * 0.7), { seg: 10, rad: 6 }); cop(fig, PALE, 0.5, [0.55, 0.3, s * 0.9], Math.PI / 2, 0.35, { phi: 2.6, theta: 1.15, scale: [1, 0.85, 1.25], trim: GOLD });
  taper(fig, PALE, [[-0.4, 0.5, s * 0.9], [-0.85, 0.75, s * 0.9], [-1.15, 1.25, s * 0.9]], (u) => 0.13 * (1 - u) + 0.012, { seg: 10, rad: 8 }); hoop(fig, PALE, 0.4, 0.055, 0.92, 1, 1).position.set(0, 0.92, s * 0.9);
}
// ================= belt and tassets =================
blob(fig, DEEP, [0, 6.45, 0], [0.76, 0.66, 1.2]); hoop(fig, PALE, 0.98, 0.13, 6.98, 0.84, 1.14);
for (const q of [1, -1]) { const g = group(fig, [q * 0.84, 6.95, 0], [0, q * Math.PI / 2, 0]), tl = group(g, [0, 0, 0], [0.14, 0, 0]);
  plate(tl, GOLD, [[0, -2.25], [0.4, -1.45], [0.52, 0], [-0.52, 0], [-0.4, -1.45]], 0.12, [0, 0, 0]); plate(tl, DEEP, [[0, -1.75], [0.2, -1.15], [0.24, -0.35], [0, -0.15], [-0.24, -0.35], [-0.2, -1.15]], 0.06, [0, 0, 0.09]); ball(tl, PALE, 0.13, [0, -0.72, 0.17]);
  taper(tl, PALE, [[0.52, 0, 0.08], [0.4, -1.45, 0.08], [0, -2.25, 0.08], [-0.4, -1.45, 0.08], [-0.52, 0, 0.08]], 0.05, { seg: 40, rad: 6 }); }
for (let k = 0; k < 14; k++) { const a = (k + 0.5) / 14 * 6.283, front = Math.abs(Math.sin(a)) < 0.35; hang(fig, k % 2 ? GOLD : DEEP, front ? 2.0 : 3.1 - 0.35 * Math.abs(Math.cos(a)), 0.5, [Math.cos(a) * 0.9, 6.95, Math.sin(a) * 1.2], Math.PI / 2 - a, 0.27, { blunt: 0.4, cup: 0.35 }); }
for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283; if (Math.abs(Math.sin(a)) > 0.3) hang(fig, PALE, 1.45, 0.4, [Math.cos(a) * 0.95, 7.0, Math.sin(a) * 1.26], Math.PI / 2 - a, 0.36, { blunt: 0.45, cup: 0.35 }); }

// ================= the body =================
const T = torso(fig, [0, 6.4, 0]);
hang(T, DEEP, 2.9, 0.75, [-1.0, 2.9, 0], -Math.PI / 2, 0.06, { blunt: 0.35, cup: 0.3 });
for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { cop(T, k === 1 ? DEEP : GOLD, 0.6 + k * 0.1, [0, 3.0 - k * 0.14, s * (1.32 + k * 0.12)], s > 0 ? 0 : Math.PI, 0.72 + k * 0.2, { phi: 3.0, theta: 1.05 + k * 0.08, scale: [1.12, 0.8, 1] });
  if (!k) { for (let j = 0; j < 3; j++) rise(T, j === 1 ? PALE : GOLD, 2.1 - Math.abs(j - 1) * 0.55, 0.27, [(j - 1) * 0.4, 3.4, s * 1.42], s > 0 ? 0 : Math.PI, 0.62, { bend: 0.2, blunt: 0.45 }); } }

// ================= four arms: the upper pair raised with open palms, the lower pair held out and down =================
const arms = [], orbs = [];
for (const s of [-1, 1]) {
  const u = group(fig, [0, 9.55, s * 1.62]); arm(u, [0.25, 0.75, s * 1.75], [1.15, 2.55, s * 1.55], [0, 0, s]); arms.push([u, s, 1]);
  const l = group(fig, [0.15, 8.75, s * 1.3]); arm(l, [0.55, -1.45, s * 1.35], [2.1, -1.75, s * 0.95], [0, 0, s]); arms.push([l, s, -1]);
  const o = group(l, [2.75, -1.2, s * 0.95]); ball(o, PALE, 0.42, [0, 0, 0]); for (const [rx, rz] of [[1.2, 0], [0.4, 0.9]]) { const r = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.03, 6, 40), GOLD)); r.rotation.set(rx, 0, rz); o.add(r); } orbs.push(o);
}
// ================= the aureole: a sun ring behind the shoulders, with rays that turn slowly =================
const halo = group(fig, [-1.25, 9.7, 0]);
for (const [R, r, m] of [[3.35, 0.1, PALE], [3.0, 0.05, GOLD]]) { const t = shadow(new THREE.Mesh(new THREE.TorusGeometry(R, r, 10, 96), m)); t.rotation.y = Math.PI / 2; halo.add(t); }
for (let k = 0; k < 28; k++) { const a = (k / 28) * 6.283, L = k % 2 ? 0.55 : 1.05; taper(halo, k % 2 ? GOLD : PALE, [[0, Math.sin(a) * 3.4, Math.cos(a) * 3.4], [0, Math.sin(a) * (3.4 + L), Math.cos(a) * (3.4 + L)]], (u) => 0.11 * (1 - u) + 0.01, { seg: 5, rad: 8, caps: false }); ball(halo, k % 2 ? PALE : GOLD, 0.075, [0, Math.sin(a) * 3.17, Math.cos(a) * 3.17]); }
for (const s of [-1, 1]) taper(fig, GOLD, [[-0.85, 9.2, s * 0.6], [-1.15, 9.5, s * 1.6], [-1.25, 9.7, s * 3.0]], 0.07, { seg: 10, rad: 6 });
// ================= the helm: two faces, one calm, one stern, under one crest =================
const head = group(fig, [0, 11.12, 0]); head.scale.setScalar(1.5);
blob(head, GOLD, [0, 0, 0], [0.5, 0.56, 0.5]); face(head, 0, false); face(head, Math.PI, true);
{ const arch = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.13, 10, 40), DEEP)); arch.scale.set(1, 1.06, 2.3); head.add(arch);
  for (const z of [-0.3, 0.3]) { const r = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.045, 8, 40), PALE)); r.scale.set(1, 1.06, 1); r.position.z = z; head.add(r); } }
plate(head, DEEP, [[0, -0.3], [0.17, 0], [0, 0.34], [-0.17, 0]], 0.08, [0.66, 0.12, 0], [0, Math.PI / 2, 0]); ball(head, PALE, 0.09, [0.74, 0.12, 0]);
plate(head, PALE, [[-0.78, 0.42], [-0.95, 1.0], [-0.55, 1.5], [0.15, 1.72], [0.85, 1.5], [0.45, 1.2], [0.62, 0.48], [0.3, 0.62], [-0.3, 0.62]], 0.1, [0, 0, 0], null, 0.04);
plate(head, DEEP, [[-0.5, 0.7], [-0.6, 1.0], [-0.35, 1.3], [0.1, 1.42], [0.45, 1.3], [0.2, 1.1], [0.3, 0.72]], 0.16, [0, 0, 0]);
for (const s of [-1, 1]) { taper(head, GOLD, [[0, 0.42, s * 0.32], [0, 0.8, s * 0.82], [0, 1.45, s * 1.05], [0, 2.15, s * 0.82]], (u) => 0.17 * Math.pow(1 - u, 0.75) + 0.012, { seg: 26, rad: 10 });
  taper(head, PALE, [[0.3, 0.3, s * 0.36], [0.5, 0.6, s * 0.7], [0.55, 1.1, s * 0.78]], (u) => 0.1 * (1 - u) + 0.012, { seg: 12, rad: 8 }); taper(head, PALE, [[-0.3, 0.3, s * 0.36], [-0.5, 0.6, s * 0.7], [-0.55, 1.1, s * 0.78]], (u) => 0.1 * (1 - u) + 0.012, { seg: 12, rad: 8 }); }

export const meta = {
  en: 'GEMINI', zh: '双子座黄金圣衣', jp: '双子座の黄金聖衣 · ジェミニ', C: [0.1, 9.6, 0], R: 34, base: [0.1, 6.6, 10.4],
  glyph: [[[-0.5, 0.58], [0, 0.42], [0.5, 0.58]], [[-0.5, -0.58], [0, -0.42], [0.5, -0.58]], [[-0.22, 0.45], [-0.22, -0.45]], [[0.22, 0.45], [0.22, -0.45]]],
  focus: [
    { T: [0, 11.3, -0.3], a: 152, r: 8 }, { T: [0.6, 9.3, 0], a: 104, r: 11.5 }, { T: [0, 11.3, 0.3], a: 28, r: 8 },
    { T: [2.2, 7.9, -1.0], a: 128, r: 10, h: 1.2 }, { T: [0.5, 2.2, 0], a: 72, r: 9, h: 0.7 }, { T: [1.0, 12.0, 1.6], a: 62, r: 7 }, { T: [0.3, 5.6, 0], a: 112, r: 11.5, h: 0.5 }, { T: [-0.6, 12.6, 0], a: 96, r: 9.5, h: 0.4 },
  ],
  animate: (t, { pulse }) => { for (const [g, s, q] of arms) g.rotation.x = -s * q * (0.025 * Math.sin(t * 1.1) + 0.04 * pulse); halo.rotation.x = t * 0.12; for (const o of orbs) { o.rotation.y = t * 1.4; o.scale.setScalar(1 + 0.12 * pulse); } },
};
