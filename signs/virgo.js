// The Virgo cloth in its object form: a maiden who kneels upright on both knees, her masked face lifted, hands joined in prayer at the chest,
// a jewel at the brow and at the waist, and two great ribbed fan wings behind the shoulders.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, UP, v3, shadow, taper, lathe, ring, feather, shell, swirl, ball, plate, group, blob, mat, THREE } from '../lib/sculpt.js';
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
/** An armoured hand with jointed fingers. d: along the forearm, w: across the palm (thumb side), c: the palm normal. pose: 'open' | 'grace' | 'point' | 'fist'. */
const POSE = { pray: { curl: [[0.03, 0.05, 0.05], [0.02, 0.04, 0.04], [0.03, 0.05, 0.05], [0.05, 0.08, 0.06]], fan: 0.035, thumb: [0.35, 0.25] }, open: { curl: [[0.1, 0.2, 0.2], [0.05, 0.15, 0.2], [0.12, 0.25, 0.25], [0.25, 0.35, 0.3]], fan: 0.2, thumb: [0.2, 0.3] }, grace: { curl: [[0.0, 0.1, 0.1], [0.1, 0.25, 0.25], [0.55, 0.7, 0.5], [0.75, 0.8, 0.6]], fan: 0.16, thumb: [0.5, 0.5] },
  point: { curl: [[0.0, 0.03, 0.03], [1.25, 1.5, 0.9], [1.3, 1.5, 0.9], [1.35, 1.5, 0.9]], fan: 0.04, thumb: [0.9, 0.9] }, fist: { curl: [[1.25, 1.5, 0.9], [1.3, 1.5, 0.9], [1.3, 1.5, 0.9], [1.35, 1.5, 0.9]], fan: 0.02, thumb: [1.0, 0.9] } };
function jhand(par, H, d, w, c, k = 1, pose = 'open') {
  const P = POSE[pose], h = v3(H), dv = v3(d).clone().normalize(), cv = v3(c).clone().addScaledVector(dv, -v3(c).dot(dv)).normalize(), wv = v3(w).clone().addScaledVector(dv, -v3(w).dot(dv)).addScaledVector(cv, -v3(w).dot(cv)).normalize(), V = (o, a, b, q) => o.clone().addScaledVector(dv, a * k).addScaledVector(cv, b * k).addScaledVector(wv, q * k);
  // wrist, palm and the plate on the back of the hand
  blob(par, DEEP, V(h, 0.05, 0, 0).toArray(), [0.3 * k, 0.3 * k, 0.3 * k]); ring(par, PALE, V(h, -0.12, 0, 0), V(h, 0.02, 0, 0), 0.5, 0.31 * k, 0.045 * k);
  const palm = group(par, V(h, 0.12, 0, 0).toArray()); palm.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(wv, dv, wv.clone().cross(dv)));
  const pb = shadow(new THREE.Mesh(new THREE.BoxGeometry(0.74 * k, 0.56 * k, 0.24 * k), GOLD)); pb.position.y = 0.28 * k; palm.add(pb); const sgn = wv.clone().cross(dv).dot(cv) > 0 ? -1 : 1;
  plate(palm, PALE, [[-0.3, 0.06], [0.3, 0.06], [0.36, 0.5], [0, 0.62], [-0.36, 0.5]].map(([x, y]) => [x * k, y * k]), 0.07 * k, [0, 0, sgn * 0.15 * k]); ball(palm, GOLD, 0.07 * k, [0, 0.34 * k, sgn * 0.2 * k]);
  // four fingers, three phalanges each, a ball at every joint
  const LEN = [[0.42, 0.3, 0.23], [0.47, 0.33, 0.25], [0.43, 0.3, 0.23], [0.34, 0.24, 0.19]];
  for (let f = 0; f < 4; f++) { const off = (1.5 - f) * 0.185, phi = (1.5 - f) * P.fan, dir0 = dv.clone().multiplyScalar(Math.cos(phi)).addScaledVector(wv, Math.sin(phi)); let pos = V(h, 0.68, 0, off), ang = 0;
    ball(par, PALE, 0.088 * k, pos.toArray());
    for (let j = 0; j < 3; j++) { ang += P.curl[f][j]; const dir = dir0.clone().multiplyScalar(Math.cos(ang)).addScaledVector(cv, Math.sin(ang)), nx = pos.clone().addScaledVector(dir, LEN[f][j] * k), r0 = (0.086 - j * 0.012) * k;
      taper(par, j === 1 ? DEEP : GOLD, [pos.toArray(), nx.toArray()], (u) => r0 * (1 - 0.14 * u), { seg: 3, rad: 8, caps: false }); if (j < 2) ball(par, PALE, r0 * 0.9, nx.toArray()); else taper(par, PALE, [nx.toArray(), nx.clone().addScaledVector(dir, 0.1 * k).toArray()], (u) => r0 * 0.86 * (1 - 0.75 * u), { seg: 3, rad: 8, caps: false }); pos = nx; } }
  // the thumb
  { let pos = V(h, 0.24, 0.04, 0.36), ang = 0; const t0 = wv.clone().multiplyScalar(0.72).addScaledVector(dv, 0.62).normalize(); ball(par, PALE, 0.11 * k, pos.toArray());
    for (let j = 0; j < 2; j++) { ang += P.thumb[j]; const dir = t0.clone().multiplyScalar(Math.cos(ang)).addScaledVector(cv, Math.sin(ang) * 0.8).addScaledVector(wv, -Math.sin(ang) * 0.5).normalize(), nx = pos.clone().addScaledVector(dir, (j ? 0.24 : 0.3) * k); taper(par, GOLD, [pos.toArray(), nx.toArray()], (u) => (0.11 - j * 0.02) * k * (1 - 0.2 * u), { seg: 3, rad: 8, caps: false }); ball(par, PALE, (0.09 - j * 0.02) * k, nx.toArray()); pos = nx; } }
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
  jhand(fig, [1.52, 7.42, s * 0.16], [0.24, 1, s * -0.03], [-1, 0.24, 0], [0, 0, -s], 0.92, 'pray');
  for (const t of [0.3, 0.62]) { const q = [0.85 + (1.5 - 0.85) * t, 6.0 + (7.25 - 6.0) * t, s * (1.5 + (0.35 - 1.5) * t)]; plate(fig, PALE, [[0, -0.2], [0.12, 0], [0, 0.2], [-0.12, 0]], 0.05, [q[0] + 0.36, q[1], q[2]], [0, Math.PI / 2 - s * 0.5, 0]); } }
// the helm: mask, tiara of feathers, long hair down the back
const head = helm(T, [0.1, 4.6, 0], [0, 0, 0.16]); head.scale.setScalar(1.5);
plate(head, GOLD, [[0, -0.22], [0.2, 0.02], [0.44, 0.2], [0.2, 0.2], [0, 0.4], [-0.2, 0.2], [-0.44, 0.2], [-0.2, 0.02]], 0.07, [0.53, 0.36, 0], [-0.2, Math.PI / 2, 0, 'YXZ'], 0.03); const gem = blob(head, GEM, [0.6, 0.4, 0], [0.035, 0.17, 0.085]); gem.rotation.z = 0.2;
for (const s of [-1, 1]) {
  const zig = [[0.42, 0.52, s * 0.1], [0.36, 0.88, s * 0.3], [0.44, 0.84, s * 0.16], [0.3, 1.3, s * 0.42], [0.36, 1.22, s * 0.28], [0.2, 1.72, s * 0.5]];   // a thin lightning antler
  for (let i = 0; i < zig.length - 1; i++) taper(head, PALE, [zig[i], zig[i + 1]], (u) => 0.045 - i * 0.006 - 0.006 * u, { seg: 3, rad: 6 });
  taper(head, GOLD, [[0.4, 0.42, s * 0.34], [0.3, 0.5, s * 0.8], [0.22, 0.62, s * 1.25], [0.2, 0.8, s * 1.6]], (u) => 0.075 * Math.pow(1 - u, 0.8) + 0.01, { seg: 16, rad: 8 });
  blob(head, SATIN, [0.02, -0.02, s * 0.5], [0.34, 0.4, 0.07]); const er = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.03, 8, 32), PALE)); er.scale.set(0.94, 1.1, 1); er.position.set(0.02, -0.02, s * 0.53); head.add(er); ball(head, PALE, 0.07, [0.02, -0.02, s * 0.58]); }
for (let k = -3; k <= 3; k++) { const z = k * 0.15, w = 1 + Math.abs(k) * 0.5;
  taper(T, k % 2 ? PALE : GOLD, [[-0.3, 4.75, z], [-0.95, 4.2, z * 1.5], [-1.2, 2.6, z * w], [-1.05, 0.9, z * w * 1.5], [-1.5, -0.6 + Math.abs(k) * 0.2, z * w * 1.9], [-2.0 - (k % 2) * 0.2, -1.2 + Math.abs(k) * 0.25, z * w * 2.2 + 0.2 * Math.sign(k)]], (u) => 0.2 * Math.pow(1 - u, 0.6) + 0.02, { seg: 40, rad: 8 }); }

// ================= the wings: behind each shoulder a pale crescent fan of flat panels. It rises beside the head, arcs outward, and comes down to a point at the hip =================
const wings = [-1, 1].map((s) => {
  const root = group(fig, [-1.0, 7.5, s * 0.85]), w = group(root); w.scale.z = s; w.rotation.y = -0.28;
  const N = 8, A0 = -0.45, A1 = 2.6, CY = 0.1, CZ = 1.35, RO = 3.3, P = [];
  for (let i = 0; i <= N; i++) { const k = i / N, a = A0 + (A1 - A0) * k, ro = RO * (1 + 0.06 * Math.sin(k * 3.1416)), wd = 1.9 * (1 - Math.pow(k, 2.0)), ri = ro - Math.max(wd, 0.02), x = -0.25 * k;
    P.push([[x, CY + Math.cos(a) * ri, CZ + Math.sin(a) * ri], [x - 0.1, CY + Math.cos(a) * ro, CZ + Math.sin(a) * ro]]); }
  const pos = []; for (let i = 0; i < N; i++) { const [a0, b0] = P[i], [a1, b1] = P[i + 1]; pos.push(...a0, ...b0, ...b1, ...a0, ...b1, ...a1); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals(); w.add(shadow(new THREE.Mesh(geo, SATIN)));
  for (let i = 0; i <= N; i++) taper(w, PALE, [P[i][0].map((v, j) => v + (j ? 0 : 0.03)), P[i][1].map((v, j) => v + (j ? 0 : 0.03))], 0.035, { seg: 3, rad: 6 });
  taper(w, PALE, P.map((q) => q[1]), 0.05, { seg: 60, rad: 6 }); taper(w, PALE, P.map((q) => q[0]), 0.04, { seg: 60, rad: 6 });
  blob(w, GOLD, [0.1, 0, 0.2], [0.5, 0.7, 0.7]); swirl(w, [0.6, 0, 0.25], [0, 0, 1], [0, 1, 0], 0.3, 1.7, 1); taper(w, GOLD, [[0, 0.1, 0.3], [-0.05, 0.9, 0.7], P[0][0]], 0.16, { seg: 10, rad: 8 });
  taper(root, GOLD, [[0.6, -0.3, s * -0.3], [0.2, -0.1, 0], [0, 0, s * 0.2]], 0.3, { seg: 8, rad: 10 });
  return root;
});
const pose = (t, spread) => wings.forEach((w, k) => { const q = k ? 1 : -1; w.rotation.set(q * (0.03 + Math.sin(t * 1.1) * 0.015 + spread * 0.5), q * (0.05 + spread * 0.4), 0); });
pose(0, 0);

export const meta = {
  en: 'VIRGO', zh: '处女座黄金圣衣', jp: '乙女座の黄金聖衣 · バルゴ', C: [-0.6, 7.4, 0], R: 38, base: [-0.9, 9.4, 11.0],
  glyph: [[[-0.6, 0.5], [-0.46, 0.56], [-0.4, 0.3], [-0.4, -0.5]], [[-0.4, 0.3], [-0.22, 0.56], [-0.1, 0.3], [-0.1, -0.5]], [[-0.1, 0.3], [0.08, 0.56], [0.2, 0.3], [0.2, -0.3], [0.36, -0.6]], [[0.2, 0.2], [0.46, 0.4], [0.56, 0.1], [0.4, -0.3], [0.04, -0.6]]],
  focus: [
    { T: [0.7, 9.7, 0], a: 104, r: 7, h: 0.2 }, { T: [1.6, 8.0, 0], a: 72, r: 6 }, { T: [-1.0, 8.0, 3.2], a: 62, r: 10, h: 0.4 },
    { T: [1.2, 5.0, 0], a: 98, r: 7.5, h: 0.5 }, { T: [0.6, 7.8, 0], a: 128, r: 10, h: 0.6 }, { T: [-1.0, 8.0, -3.2], a: 122, r: 10, h: 0.4 }, { T: [1.2, 2.2, 0], a: 78, r: 9, h: 0.8 },
    { T: [0.6, 9.6, 0], a: 62, r: 6.5, h: 0.6 }, { T: [-1.4, 5.5, 0], a: 250, r: 16, h: 1.5 },
  ],
  animate: (t, { spread, pulse }) => { pose(t, spread * 0.8); GEM.emissiveIntensity = 0.7 + 1.6 * pulse + 0.2 * Math.sin(t * 2); gem2.scale.set(0.07, 0.2 * (1 + 0.12 * pulse), 0.15 * (1 + 0.12 * pulse)); },
};
