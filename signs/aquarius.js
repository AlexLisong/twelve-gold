// The Aquarius cloth in its object form: the water bearer. A kneeling armoured figure tips a great urn from its shoulder, and the water falls to the base.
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

// ================= legs: the far leg kneels forward, the near knee rests on the ground =================
function leg(hip, knee, ank, s, pitch) {
  seg(fig, hip, knee, [[0, 0.6], [0.14, 0.7], [0.5, 0.58], [0.86, 0.45], [1, 0.42]], [[0.2, 0.71], [0.86, 0.47]]);
  ball(fig, DEEP, 0.46, knee); cop(fig, GOLD, 0.6, knee, Math.PI / 2, pitch, { phi: 2.8, theta: 1.35, scale: [1, 1.1, 1] });
  seg(fig, knee, ank, [[0, 0.42], [0.12, 0.55], [0.4, 0.49], [0.8, 0.33], [1, 0.36]], [[0.12, 0.565], [0.55, 0.43], [0.93, 0.36]]);
  const k = v3(knee), d = v3(ank).clone().sub(k), n = new THREE.Vector3(0, 0, s).cross(d).normalize().multiplyScalar(-s), g = group(fig, k.clone().addScaledVector(d, 0.2).addScaledVector(n, -0.42).toArray()); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  for (let j = 0; j < 3; j++) feather(g, j === 1 ? PALE : GOLD, 1.4 - j * 0.25, 0.19, [0, j * 0.4, s * 0.3], [0, s > 0 ? 0.4 : Math.PI - 0.4, 0], { bend: 0.25, blunt: 0.45 });
}
leg([0.1, 3.5, -0.8], [2.6, 3.8, -0.95], [2.5, 0.8, -0.95], -1, 0.3);
swirl(fig, [1.4, 3.7, -1.45], [1, 0, 0], [0, 1, 0], 0.28, 1.6, 1);
blob(fig, GOLD, [3.1, 0.36, -0.95], [1.0, 0.36, 0.5]); blob(fig, DEEP, [2.38, 0.42, -0.95], [0.5, 0.42, 0.46]); cop(fig, PALE, 0.52, [3.48, 0.26, -0.95], Math.PI / 2, 0.5, { phi: 2.6, theta: 1.2, scale: [1, 0.8, 1], trim: GOLD });
leg([0, 3.4, 0.8], [1.0, 0.62, 0.95], [-2.0, 0.6, 0.95], 1, 1.5);
swirl(fig, [0.5, 2.1, 1.5], [0.34, -0.94, 0], [0.94, 0.34, 0], 0.28, 1.6, -1);
blob(fig, GOLD, [-2.5, 0.52, 0.95], [0.42, 0.56, 0.46], [0, 0, 0.35]); blob(fig, DEEP, [-2.75, 0.2, 0.95], [0.3, 0.2, 0.44]);
// belt and tassets
blob(fig, DEEP, [0, 3.5, 0], [0.76, 0.66, 1.2]); hoop(fig, PALE, 0.98, 0.13, 4.0, 0.84, 1.14);
{ const g = group(fig, [0.84, 4.0, 0], [0, Math.PI / 2, 0]), tl = group(g, [0, 0, 0], [0.75, 0, 0]);
  plate(tl, GOLD, [[0, -2.1], [0.4, -1.4], [0.52, 0], [-0.52, 0], [-0.4, -1.4]], 0.12, [0, 0, 0]); plate(tl, DEEP, [[0, -1.65], [0.2, -1.1], [0.24, -0.35], [0, -0.15], [-0.24, -0.35], [-0.2, -1.1]], 0.06, [0, 0, 0.09]); ball(tl, PALE, 0.13, [0, -0.7, 0.17]); }
for (const [a, s, L, tilt] of [[0.8, -1, 1.7, 0.9], [1.5708, -1, 2.0, 0.25], [2.4, -1, 1.8, 0.3], [3.1416, 1, 2.2, 0.35], [0.8, 1, 1.7, 0.45], [1.5708, 1, 2.0, 0.3], [2.4, 1, 1.8, 0.3]]) hang(fig, a === 1.5708 ? GOLD : DEEP, L, 0.46, [Math.cos(a) * 0.86, 4.0, s * Math.sin(a) * 1.17], Math.PI / 2 - s * a, tilt, { blunt: 0.4, cup: 0.35 });

// ================= the body =================
const T = torso(fig, [0, 3.45, 0], [0, 0, -0.06]);
for (const s of [-1, 1]) for (let k = 0; k < 3; k++) cop(T, k === 1 ? DEEP : GOLD, 0.58 + k * 0.1, [0, 3.0 - k * 0.14, s * (1.3 + k * 0.12)], s > 0 ? 0 : Math.PI, 0.72 + k * 0.2, { phi: 3.0, theta: 1.05 + k * 0.08, scale: [1.12, 0.8, 1] });
const head = helm(T, [0.2, 4.4, -0.08], [-0.22, 0, -0.12]); head.scale.setScalar(1.2);
for (let k = -1; k <= 1; k++) taper(head, k ? GOLD : PALE, [[0.42, 0.34, k * 0.2], [0.2, 0.85 - Math.abs(k) * 0.15, k * 0.3], [-0.5, 1.0 - Math.abs(k) * 0.2, k * 0.36], [-1.2, 0.75 - Math.abs(k) * 0.15, k * 0.4]], (u) => 0.13 * Math.pow(1 - u, 0.7) + 0.012, { seg: 20, rad: 8 });
for (const s of [-1, 1]) feather(head, PALE, 1.0, 0.2, [0.05, 0.05, s * 0.5], [s * 0.4, s * 0.5, 1.2], { bend: 0.15, blunt: 0.45 });
plate(head, DEEP, [[0, -0.16], [0.11, 0], [0, 0.2], [-0.11, 0]], 0.06, [0.55, 0.36, 0], [0, Math.PI / 2, 0]);

// ================= the urn on the near shoulder, tipped forward =================
const B = v3([-1.0, 8.8, 2.1]), M = v3([2.1, 7.9, 1.92]), ax = M.clone().sub(B), len = ax.length(); ax.normalize();
const un = new THREE.Vector3(0, 1, 0).addScaledVector(ax, -ax.y).normalize(), P = (t, r = 0, a = 0) => B.clone().addScaledVector(ax, t * len).addScaledVector(un, r * Math.cos(a)).addScaledVector(new THREE.Vector3().crossVectors(ax, un), r * Math.sin(a)).toArray();
const urn = group(fig);
lathe(urn, GOLD, B.toArray(), M.toArray(), [[0, 0.02], [0.02, 0.5], [0.1, 0.85], [0.28, 1.16], [0.48, 1.22], [0.66, 0.9], [0.78, 0.55], [0.86, 0.48], [0.94, 0.62], [1, 0.84]], [1, 1], 40);
lathe(urn, DEEP, P(0.9), P(1.0), [[0, 0.3], [1, 0.8]], [1, 1], 32);
for (const [t, R, r] of [[0.1, 0.87, 0.06], [0.28, 1.18, 0.05], [0.38, 1.23, 0.07], [0.58, 1.08, 0.07], [0.78, 0.57, 0.06], [0.86, 0.5, 0.07], [1.0, 0.85, 0.09]]) ring(urn, PALE, B.toArray(), M.toArray(), t, R, r);
for (let k = 0; k < 10; k++) { const a = (k / 10) * 6.283; feather(urn, k % 2 ? DEEP : PALE, 1.0, 0.24, [0, 0, 0], [0, 0, 0], { bend: -0.05, cup: 0.3, blunt: 0.45 }).position.set(...P(0.39, 1.24, a)); const f = urn.children[urn.children.length - 1], out = v3(P(0.39, 1, a)).sub(v3(P(0.39))).normalize(); f.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(ax, out), ax, out)); }
for (const a of [0, Math.PI]) taper(urn, PALE, [P(0.52, 1.12, a), P(0.58, 1.75, a), P(0.74, 1.75, a), P(0.84, 1.15, a), P(0.86, 0.52, a)], (u) => 0.1 + 0.06 * Math.sin(u * Math.PI), { seg: 30, rad: 10 });
// arms: the near hand under the neck of the urn, the far arm over the head to steady it
{ const g = group(fig, [0.2, 6.5, 1.5]); arm(g, [1.35, -0.75, 0.75], [1.5, 0.62, 0.42], [0, 0, 1]); }
{ const g = group(fig, [0.2, 6.5, -1.5]); arm(g, [0.75, 1.75, 0.15], [0.3, 2.85, 2.45], [1, 0, 0]); }

// ================= the water: ribbons that fall from the lip and spread in rings on the base =================
const water = group(fig), lip = P(1.0, 0.72, Math.PI), PX = 4.15, PZ = 1.9, streams = [];
for (let k = 0; k < 7; k++) { const q = k - 3, z0 = lip[2] + q * 0.11, z1 = PZ + q * 0.24, x1 = PX + (k % 2 ? 0.16 : -0.12) - Math.abs(q) * 0.07;
  streams.push(taper(water, k % 2 ? PALE : GOLD, [[lip[0] - 0.25, lip[1] + 0.12, z0], [lip[0] + 0.35, lip[1] + 0.02, z0], [x1 - 1.0, lip[1] - 0.9, (z0 + z1) / 2], [x1 - 0.3, 4.2, z1 * 0.8 + z0 * 0.2], [x1 - 0.05, 2.1, z1], [x1, 0.08, z1 + q * 0.03]], (u) => (0.1 + 0.07 * Math.sin(u * 9 + k * 1.7) ** 2) * (0.6 + 0.6 * u), { seg: 60, rad: 8 })); }
for (let k = 0; k < 9; k++) { const a = (k / 9) * 6.283 + 0.3, r = 0.5 + (k % 3) * 0.12, L = 0.9 + (k % 3) * 0.35; taper(water, k % 2 ? GOLD : PALE, [[PX + Math.cos(a) * r * 0.4, 0.1, PZ + Math.sin(a) * r * 0.4], [PX + Math.cos(a) * r, 0.5 * L, PZ + Math.sin(a) * r], [PX + Math.cos(a) * (r + 0.45), 0.85 * L, PZ + Math.sin(a) * (r + 0.45)], [PX + Math.cos(a) * (r + 0.85), 0.55 * L, PZ + Math.sin(a) * (r + 0.85)]], (u) => 0.11 * (1 - u) + 0.015, { seg: 16, rad: 8 }); ball(water, PALE, 0.07 + (k % 3) * 0.02, [PX + Math.cos(a + 0.4) * (r + 0.9), 0.9 * L + 0.4, PZ + Math.sin(a + 0.4) * (r + 0.9)]); }
const ripples = [0.75, 1.25, 1.75].map((R, k) => { const t = shadow(new THREE.Mesh(new THREE.TorusGeometry(R, 0.07 - k * 0.012, 8, 48), k % 2 ? GOLD : PALE)); t.rotation.x = Math.PI / 2; t.position.set(PX, 0.05, PZ); water.add(t); return t; });

export const meta = {
  en: 'AQUARIUS', zh: '水瓶座黄金圣衣', jp: '水瓶座の黄金聖衣 · アクエリアス', C: [1.2, 6.9, 0.5], R: 30, base: [1.4, 10.4, 8.4],
  glyph: [[[-0.6, 0.12], [-0.4, 0.4], [-0.2, 0.12], [0, 0.4], [0.2, 0.12], [0.4, 0.4], [0.6, 0.12]], [[-0.6, -0.4], [-0.4, -0.12], [-0.2, -0.4], [0, -0.12], [0.2, -0.4], [0.4, -0.12], [0.6, -0.4]]],
  focus: [
    { T: [0.8, 8.3, 1.9], a: 62, r: 9, h: 0.6 }, { T: [0.6, 8.0, 0], a: 118, r: 7 }, { T: [3.6, 3.6, 1.9], a: 50, r: 9, h: 0.5 },
    { T: [0.6, 6.2, 0], a: 100, r: 8.5 }, { T: [4.1, 0.8, 1.9], a: 75, r: 7.5, h: 1.6 }, { T: [2.3, 3.2, -0.9], a: 140, r: 8.5, h: 0.6 }, { T: [2.2, 7.6, 1.9], a: 30, r: 6.5, h: -0.3 },
  ],
  animate: (t, { pulse }) => { streams.forEach((s, k) => { s.scale.z = 1 + 0.035 * Math.sin(t * 3 + k * 1.3); s.position.z = -PZ * (s.scale.z - 1); }); ripples.forEach((r, k) => r.scale.setScalar(1 + 0.06 * Math.sin(t * 2.2 - k * 1.1) + 0.05 * pulse)); },
};
