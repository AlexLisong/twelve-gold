// The Gemini cloth in its object form: one standing armoured figure with two faces on one helm and four arms.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, UP, v3, shadow, taper, lathe, ring, feather, shell, swirl, ball, plate, group, blob, THREE } from '../lib/sculpt.js';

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
  seg(par, [0, 0, 0], E, [[0, 0.46], [0.3, 0.56], [0.7, 0.46], [1, 0.36]], [[0.72, 0.47]]); ball(par, DEEP, 0.33, E);
  seg(par, E, H, [[0, 0.32], [0.12, 0.47], [0.4, 0.4], [0.82, 0.27], [1, 0.24]], [[0.14, 0.48], [0.5, 0.375], [0.84, 0.285]]);
  const d = v3(H).clone().sub(v3(E)).normalize(), out = v3(E).clone().normalize().sub(d).normalize(), ep = v3(E).clone().addScaledVector(out, 0.3);
  taper(par, PALE, [ep.toArray(), ep.clone().addScaledVector(out, 0.5).addScaledVector(d, -0.25).toArray(), ep.clone().addScaledVector(out, 0.75).addScaledVector(d, -0.75).toArray()], (u) => 0.16 * (1 - u) + 0.012, { seg: 10, rad: 8 });
  shell(par, GOLD, 0.47, E, [0, 0, 0], { phi: 6.2, theta: 1.15 }).quaternion.setFromUnitVectors(UP, out); ring(par, PALE, [0, 0, 0], E, 0.32, 0.56, 0.04);
  if (w) hand(par, H, d.toArray(), w); else ball(par, DEEP, 0.27, H);
}
function face(par, yaw, angry) {
  const g = group(par, [0, 0, 0], [0, yaw, 0]), e = angry ? 1 : -1, tilt = angry ? 0.32 : -0.08;
  plate(g, DEEP, [[0, 0.5], [0.28, 0.38], [0.35, -0.12], [0.15, -0.5], [0, -0.63], [-0.15, -0.5], [-0.35, -0.12], [-0.28, 0.38]], 0.06, [0, -0.06, 0.45]);
  blob(g, PALE, [0, -0.06, 0.43], [0.265, 0.47, 0.17]);                                                   // the mask: a curved shell, not a flat plate
  taper(g, PALE, [[0, 0.2, 0.585], [0, 0.05, 0.615], [0, -0.1, 0.685], [0, -0.165, 0.63]], (u) => 0.03 + 0.04 * u, { seg: 10, rad: 8 });
  for (const q of [-1, 1]) { blob(g, DEEP, [q * 0.125, 0.055, 0.58], [0.085, 0.03, 0.02], [0, 0, q * tilt]);
    taper(g, GOLD, [[q * 0.03, 0.15 - e * 0.04, 0.6], [q * 0.14, 0.165, 0.6], [q * 0.25, 0.12 + e * 0.06, 0.55]], (u) => 0.036 - 0.016 * u, { seg: 8, rad: 6 });
    blob(g, PALE, [q * 0.15, -0.12, 0.53], [0.1, 0.1, 0.035]); blob(g, GOLD, [q * 0.035, -0.165, 0.635], [0.035, 0.03, 0.03]); }
  taper(g, DEEP, [[-0.1, -0.3 - e * 0.025, 0.56], [0, -0.3 + e * 0.02, 0.6], [0.1, -0.3 - e * 0.025, 0.56]], 0.022, { seg: 8, rad: 6 });
  taper(g, GOLD, [[-0.07, -0.345, 0.565], [0, -0.35, 0.595], [0.07, -0.345, 0.565]], 0.02, { seg: 6, rad: 6 }); blob(g, PALE, [0, -0.45, 0.505], [0.09, 0.07, 0.045]);
  plate(g, GOLD, [[0, 0.09], [0.05, 0], [0, -0.09], [-0.05, 0]], 0.03, [0, 0.3, 0.57]);
  return g;
}
function torso(par, pos, rot) {
  const T = group(par, pos, rot); blob(T, DEEP, [0, 0.1, 0], [0.74, 0.62, 1.12]);
  lathe(T, GOLD, [0, 0.3, 0], [0, 1.7, 0], [[0, 0.96], [0.25, 0.82], [0.6, 0.66], [1, 0.7]], [0.92, 1.08]);
  for (let k = 0; k < 3; k++) hoop(T, k % 2 ? GOLD : PALE, 0.7 + (k === 0 ? 0.06 : 0) + k * 0.0, 0.065, 0.78 + k * 0.28, 0.94, 1.1);
  lathe(T, GOLD, [0, 1.6, 0], [0, 3.3, 0], [[0, 0.62], [0.25, 0.86], [0.6, 1.06], [0.85, 0.86], [1, 0.4]], [0.96, 1.2]);
  for (const s of [-1, 1]) { ball(T, GOLD, 0.56, [0.56, 2.72, s * 0.52], [0.72, 0.84, 0.96]); taper(T, PALE, [[0.92, 2.2, s * 0.06], [0.86, 2.3, s * 0.55], [0.5, 2.42, s * 1.02]], 0.045, { seg: 12, rad: 6 }); swirl(T, [0.94, 2.76, s * 0.49], [0, 0, 1], [0, 1, 0], 0.22, 1.4, s);
    taper(T, PALE, [[-0.86, 3.0, s * 0.5], [-1.02, 2.3, s * 0.62], [-0.8, 1.5, s * 0.4]], 0.05, { seg: 12, rad: 6 }); }
  for (const z of [-0.15, 0.15]) taper(T, PALE, [[0.95, 2.4, z], [1.05, 2.7, z], [0.94, 3.0, z]], 0.05, { seg: 10, rad: 8 });
  taper(T, PALE, [[0.84, 3.06, -0.34], [0.93, 3.0, -0.15], [0.95, 2.98, 0], [0.93, 3.0, 0.15], [0.84, 3.06, 0.34]], 0.05, { seg: 14, rad: 8 }); taper(T, PALE, [[0.86, 2.34, -0.34], [0.95, 2.4, -0.15], [0.97, 2.42, 0], [0.95, 2.4, 0.15], [0.86, 2.34, 0.34]], 0.05, { seg: 14, rad: 8 });
  plate(T, DEEP, [[0, -0.95], [0.3, -0.2], [0.2, 0.25], [0, 0.4], [-0.2, 0.25], [-0.3, -0.2]], 0.08, [0.7, 1.55, 0], [0, Math.PI / 2, 0]); ball(T, PALE, 0.1, [0.8, 1.6, 0]);
  taper(T, PALE, [[-0.8, 0.5, 0], [-1.02, 1.6, 0], [-1.0, 2.6, 0], [-0.55, 3.3, 0]], (u) => 0.07 + 0.04 * Math.sin(u * 12.6) ** 2, { seg: 30, rad: 8 });
  lathe(T, DEEP, [0, 3.2, 0], [0, 3.78, 0], [[0, 0.6], [0.4, 0.5], [1, 0.46]]); lathe(T, GOLD, [0, 3.18, 0], [0, 3.72, 0], [[0, 0.52], [0.45, 0.62], [1, 0.8]], [0.9, 0.84]); hoop(T, PALE, 0.8, 0.05, 3.72, 0.9, 0.84); hoop(T, PALE, 0.54, 0.06, 3.22, 1, 1);
  return T;
}

// ================= legs: twin pillars with knee crests and winged greaves =================
for (const s of [-1, 1]) {
  const hip = [0, 6.3, s * 0.78], knee = [0.22, 3.4, s * 0.86], ank = [0, 0.8, s * 0.9];
  seg(fig, hip, knee, [[0, 0.6], [0.14, 0.72], [0.5, 0.6], [0.86, 0.45], [1, 0.42]], [[0.86, 0.47]]);
  swirl(fig, [0.7, 5.25, s * 0.82], [0, 0, 1], [0, 1, 0], 0.3, 1.6, s);
  ball(fig, DEEP, 0.36, knee); rise(fig, GOLD, 2.25, 0.3, [0.4, 0.95, s * 0.89], Math.PI / 2, 0.1, { blunt: 0.4, cup: 0.5, bend: 0.02 }); swirl(fig, [0.12, 2.35, s * 1.42], [1, 0, 0], [0, 1, 0], 0.26, 1.5, s); cop(fig, GOLD, 0.72, [knee[0] + 0.06, knee[1], knee[2]], Math.PI / 2, 0.75, { phi: 2.9, theta: 1.3, scale: [1, 1.2, 1] }); hang(fig, GOLD, 1.9, 0.5, [0.72, 5.6, s * 0.84], Math.PI / 2, 0.06, { blunt: 0.4, cup: 0.4 }); hang(fig, DEEP, 1.7, 0.42, [0.1, 5.6, s * 1.5], s > 0 ? 0 : Math.PI, 0.06, { blunt: 0.4, cup: 0.4 });
  rise(fig, PALE, 1.05, 0.17, [0.68, 3.65, s * 0.86], Math.PI / 2, 0.12, { blunt: 0.45 });
  seg(fig, knee, ank, [[0, 0.42], [0.12, 0.56], [0.4, 0.5], [0.8, 0.33], [1, 0.36]], [[0.12, 0.575], [0.55, 0.44], [0.93, 0.36]]);
  taper(fig, PALE, [[0.72, 3.0, s * 0.86], [0.63, 2.0, s * 0.88], [0.4, 0.95, s * 0.9]], (u) => 0.07 - 0.03 * u, { seg: 12, rad: 6 });
  for (let k = 0; k < 2; k++) rise(fig, k ? PALE : GOLD, 2.3 - k * 0.7, 0.34, [-0.3, 1.7 + k * 0.5, s * (0.9 + 0.4)], s > 0 ? -0.5 : Math.PI + 0.5, 0.32 + k * 0.22, { bend: 0.14, blunt: 0.42 });
  lathe(fig, GOLD, [-0.5, 0.36, s * 0.9], [1.75, 0.2, s * 0.9], [[0, 0.2], [0.12, 0.42], [0.4, 0.46], [0.7, 0.34], [1, 0.02]], [0.78, 1]); lathe(fig, DEEP, [0, 0.95, s * 0.9], [0, 0.3, s * 0.9], [[0, 0.36], [0.5, 0.44], [1, 0.5]]);
  taper(fig, PALE, [[0.2, 0.72, s * 0.9], [0.9, 0.62, s * 0.9], [1.7, 0.28, s * 0.9]], (u) => 0.06 * (1 - u * 0.7), { seg: 10, rad: 6 }); cop(fig, PALE, 0.5, [0.55, 0.3, s * 0.9], Math.PI / 2, 0.35, { phi: 2.6, theta: 1.15, scale: [1, 0.85, 1.25], trim: GOLD });
  taper(fig, PALE, [[-0.4, 0.5, s * 0.9], [-0.85, 0.75, s * 0.9], [-1.15, 1.25, s * 0.9]], (u) => 0.13 * (1 - u) + 0.012, { seg: 10, rad: 8 }); hoop(fig, PALE, 0.4, 0.055, 0.92, 1, 1).position.set(0, 0.92, s * 0.9);
}
// ================= belt and tassets =================
blob(fig, DEEP, [0, 6.45, 0], [0.76, 0.66, 1.2]); hoop(fig, PALE, 0.98, 0.13, 6.98, 0.84, 1.14);
for (const q of [1, -1]) { const g = group(fig, [q * 0.84, 6.95, 0], [0, q * Math.PI / 2, 0]), tl = group(g, [0, 0, 0], [0.14, 0, 0]);
  plate(tl, GOLD, [[0, -4.3], [0.46, -3.2], [0.6, 0], [-0.6, 0], [-0.46, -3.2]], 0.12, [0, 0, 0]); plate(tl, DEEP, [[0, -3.6], [0.24, -2.8], [0.3, -0.4], [0, -0.15], [-0.3, -0.4], [-0.24, -2.8]], 0.06, [0, 0, 0.09]); for (const y of [-0.8, -1.7, -2.6]) { ball(tl, PALE, 0.13, [0, y, 0.17]); }
  taper(tl, PALE, [[0.6, 0, 0.08], [0.56, -1.6, 0.08], [0.46, -3.2, 0.08], [0, -4.3, 0.08], [-0.46, -3.2, 0.08], [-0.56, -1.6, 0.08], [-0.6, 0, 0.08]], 0.05, { seg: 60, rad: 6 }); }
for (let k = 0; k < 12; k++) { const a = (k + 0.5) / 12 * 6.283; if (Math.abs(Math.sin(a)) < 0.3) continue; hang(fig, k % 2 ? GOLD : DEEP, 2.7, 0.66, [Math.cos(a) * 0.92, 6.95, Math.sin(a) * 1.22], Math.PI / 2 - a, 0.2, { blunt: 0.32, cup: 0.3, bend: -0.04 }); }
for (let k = 0; k < 12; k++) { const a = k / 12 * 6.283; if (Math.abs(Math.sin(a)) < 0.3) continue; hang(fig, PALE, 1.35, 0.6, [Math.cos(a) * 0.97, 7.02, Math.sin(a) * 1.28], Math.PI / 2 - a, 0.3, { blunt: 0.32, cup: 0.3, bend: -0.04 }); }

// ================= the body =================
const T = torso(fig, [0, 6.4, 0]); T.scale.set(1.12, 1, 1.2);
hang(T, DEEP, 2.9, 0.75, [-1.0, 2.9, 0], -Math.PI / 2, 0.06, { blunt: 0.35, cup: 0.3 });
for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { cop(T, k === 1 ? DEEP : GOLD, 0.6 + k * 0.1, [0, 3.0 - k * 0.14, s * (1.32 + k * 0.12)], s > 0 ? 0 : Math.PI, 0.72 + k * 0.2, { phi: 3.0, theta: 1.05 + k * 0.08, scale: [1.12, 0.8, 1] });
  if (!k) { for (let j = 0; j < 3; j++) rise(T, j === 1 ? PALE : GOLD, 2.1 - Math.abs(j - 1) * 0.55, 0.27, [(j - 1) * 0.4, 3.4, s * 1.42], s > 0 ? 0 : Math.PI, 0.62, { bend: 0.2, blunt: 0.45 }); } }

// ================= four arms: the upper pair raised with open palms, the lower pair held out and down =================
const arms = [], orbs = [];
for (const s of [-1, 1]) {
  const u = group(fig, [0, 9.55, s * 1.62]); arm(u, [0.25, 0.75, s * 1.75], [1.15, 2.55, s * 1.55], [0, 0, s]); arms.push([u, s, 1]);
  for (let k = 0; k < 2; k++) cop(u, k ? DEEP : GOLD, 0.98 - k * 0.2, [0, 0.12 + k * 0.42, s * (0.12 - k * 0.3)], s > 0 ? 0 : Math.PI, 0.5 - k * 0.2, { phi: 3.3, theta: 1.25, scale: [1.2, 0.9, 1] }); swirl(u, [0, 0.55, s * 0.98], [1, 0, 0], [0, 0.6, s * -0.5], 0.3, 1.5, s);
  const l = group(fig, [0.15, 8.75, s * 1.3]); arm(l, [0.55, -1.45, s * 1.35], [2.1, -1.75, s * 0.95], [0, 0, s]); arms.push([l, s, -1]); cop(l, DEEP, 0.62, [0, 0.05, s * 0.05], s > 0 ? 0 : Math.PI, 0.7, { phi: 3.0, theta: 1.2, scale: [1.1, 0.9, 1] });
  const o = group(l, [2.75, -1.2, s * 0.95]); ball(o, PALE, 0.42, [0, 0, 0]); for (const [rx, rz] of [[1.2, 0], [0.4, 0.9]]) { const r = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.03, 6, 40), GOLD)); r.rotation.set(rx, 0, rz); o.add(r); } orbs.push(o);
}
// ================= the aureole: a sun ring behind the shoulders, with rays that turn slowly =================
for (let k = 0; k < 7; k++) { const z = (k - 3) * 0.5; hang(fig, k % 2 ? GOLD : DEEP, 8.5 - Math.abs(k - 3) * 0.55, 0.6, [-1.05 - Math.abs(k - 3) * 0.04, 9.55, z], -Math.PI / 2 - z * 0.16, 0.1, { blunt: 0.3, cup: 0.22, bend: -0.03 }); }
const halo = group(fig, [-1.75, 9.7, 0]);
for (const [R, r, m] of [[3.35, 0.1, PALE], [3.0, 0.05, GOLD]]) { const t = shadow(new THREE.Mesh(new THREE.TorusGeometry(R, r, 10, 96), m)); t.rotation.y = Math.PI / 2; halo.add(t); }
for (let k = 0; k < 28; k++) { const a = (k / 28) * 6.283, L = k % 2 ? 0.4 : 0.8, a2 = a + 0.09; taper(halo, k % 2 ? GOLD : PALE, [[0, Math.sin(a) * 3.38, Math.cos(a) * 3.38], [0, Math.sin(a + 0.03) * (3.4 + L * 0.5), Math.cos(a + 0.03) * (3.4 + L * 0.5)], [0, Math.sin(a2) * (3.4 + L), Math.cos(a2) * (3.4 + L)]], (u) => 0.17 * Math.pow(1 - u, 0.8) + 0.01, { seg: 8, rad: 8, caps: false }); ball(halo, k % 2 ? PALE : GOLD, 0.075, [0, Math.sin(a) * 3.17, Math.cos(a) * 3.17]); }
for (const s of [-1, 1]) taper(fig, GOLD, [[-0.95, 9.2, s * 0.6], [-1.5, 9.5, s * 1.7], [-1.75, 9.7, s * 3.0]], 0.07, { seg: 10, rad: 6 });
// ================= the helm: two faces, one calm, one stern, under one crest =================
const head = group(fig, [0, 11.0, 0]); head.scale.setScalar(1.72);
blob(head, GOLD, [0, 0, 0], [0.5, 0.56, 0.5]); face(head, Math.PI / 2 - 0.98, false); face(head, Math.PI / 2 + 0.98, true);
{ const arch = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.13, 10, 40), DEEP)); arch.scale.set(1, 1.06, 1.25); head.add(arch);
  for (const z of [-0.19, 0.19]) { const r = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.04, 8, 40), PALE)); r.scale.set(1, 1.06, 1); r.position.z = z; head.add(r); } }
plate(head, DEEP, [[0, -0.3], [0.17, 0], [0, 0.34], [-0.17, 0]], 0.08, [0.66, 0.12, 0], [0, Math.PI / 2, 0]); ball(head, PALE, 0.09, [0.74, 0.12, 0]);
plate(head, PALE, [[-0.78, 0.42], [-0.95, 1.0], [-0.55, 1.5], [0.15, 1.72], [0.85, 1.5], [0.45, 1.2], [0.62, 0.48], [0.3, 0.62], [-0.3, 0.62]], 0.1, [0, 0, 0], null, 0.04);
plate(head, DEEP, [[-0.5, 0.7], [-0.6, 1.0], [-0.35, 1.3], [0.1, 1.42], [0.45, 1.3], [0.2, 1.1], [0.3, 0.72]], 0.16, [0, 0, 0]);
for (const s of [-1, 1]) { taper(head, GOLD, [[0, 0.42, s * 0.32], [0, 0.8, s * 0.82], [0, 1.45, s * 1.05], [0, 2.15, s * 0.82]], (u) => 0.17 * Math.pow(1 - u, 0.75) + 0.012, { seg: 26, rad: 10 });
  taper(head, PALE, [[0.3, 0.3, s * 0.36], [0.5, 0.6, s * 0.7], [0.55, 1.1, s * 0.78]], (u) => 0.1 * (1 - u) + 0.012, { seg: 12, rad: 8 }); taper(head, PALE, [[-0.3, 0.3, s * 0.36], [-0.5, 0.6, s * 0.7], [-0.55, 1.1, s * 0.78]], (u) => 0.1 * (1 - u) + 0.012, { seg: 12, rad: 8 }); }

export const meta = {
  en: 'GEMINI', zh: '双子座黄金圣衣', jp: '双子座の黄金聖衣 · ジェミニ', C: [0.1, 9.8, 0], R: 35, base: [0.1, 6.6, 10.4],
  glyph: [[[-0.5, 0.58], [0, 0.42], [0.5, 0.58]], [[-0.5, -0.58], [0, -0.42], [0.5, -0.58]], [[-0.22, 0.45], [-0.22, -0.45]], [[0.22, 0.45], [0.22, -0.45]]],
  focus: [
    { T: [0.3, 11.2, -0.4], a: 146, r: 8.5 }, { T: [0.6, 9.3, 0], a: 104, r: 11.5 }, { T: [0.3, 11.2, 0.4], a: 34, r: 8.5 },
    { T: [2.2, 7.9, -1.0], a: 128, r: 10, h: 1.2 }, { T: [0.5, 2.2, 0], a: 72, r: 9, h: 0.7 }, { T: [1.0, 12.0, 1.6], a: 62, r: 7 }, { T: [0.3, 5.6, 0], a: 112, r: 11.5, h: 0.5 }, { T: [0.2, 11.6, 0], a: 92, r: 9, h: 0.3 },
  ],
  animate: (t, { pulse }) => { for (const [g, s, q] of arms) g.rotation.x = -s * q * (0.025 * Math.sin(t * 1.1) + 0.04 * pulse); halo.rotation.x = t * 0.12; for (const o of orbs) { o.rotation.y = t * 1.4; o.scale.setScalar(1 + 0.12 * pulse); } },
};
