// The Aquarius cloth in its object form: a bust. A maiden's masked face under a jewelled tiara, a breastplate that narrows to a vase-like foot,
// two great rounded shoulder shields that stand at the sides, and two arms that hold a large urn level above the head, its open mouth to the front.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, v3, shadow, taper, lathe, ring, feather, shell, swirl, ball, plate, group, blob, mat, THREE } from '../lib/sculpt.js';

const hang = (par, m, L, W, pos, yaw, tilt = 0.2, o = {}) => { const g = group(par, pos, [0, yaw, 0]); feather(g, m, L, W, [0, 0, 0], [-tilt, 0, Math.PI], o); return g; };
const rise = (par, m, L, W, pos, yaw, tilt = 0.15, o = {}) => { const g = group(par, pos, [0, yaw, 0]); feather(g, m, L, W, [0, 0, 0], [tilt, 0, 0], o); return g; };
const cop = (par, m, R, pos, yaw, pitch, o) => { const g = shell(par, m, R, pos, [0, 0, 0], o); g.rotation.set(pitch, yaw, 0, 'YXZ'); return g; };
const hoop = (par, m, R, r, y, sx = 1, sz = 1) => { const t = shadow(new THREE.Mesh(new THREE.TorusGeometry(R, r, 10, 56), m)); t.rotation.x = Math.PI / 2; t.scale.set(sx, sz, 1); t.position.y = y; par.add(t); return t; };
const SATIN = PALE.clone(); SATIN.color.set('#f1cb66'); SATIN.roughness = 0.34;
const JEWEL = mat('#19b8cc', { metal: 0.25, rough: 0.1, emissive: '#06586a', ei: 0.9 }), DARK = mat('#120c05', { metal: 0.5, rough: 0.6 }); DARK.side = THREE.DoubleSide;
/** A curved mask: brow, nose, eyes, cheeks, lips, chin. Faces +z before yaw. */
function face(par, yaw) {
  const g = group(par, [0, 0, 0], [0, yaw, 0]);
  plate(g, DEEP, [[0, 0.5], [0.28, 0.38], [0.35, -0.12], [0.15, -0.5], [0, -0.63], [-0.15, -0.5], [-0.35, -0.12], [-0.28, 0.38]], 0.06, [0, -0.06, 0.45]);
  blob(g, PALE, [0, -0.06, 0.43], [0.265, 0.47, 0.17]);
  taper(g, PALE, [[0, 0.2, 0.585], [0, 0.05, 0.615], [0, -0.1, 0.685], [0, -0.165, 0.63]], (u) => 0.03 + 0.04 * u, { seg: 10, rad: 8 });
  for (const q of [-1, 1]) { blob(g, DEEP, [q * 0.125, 0.055, 0.58], [0.09, 0.034, 0.02], [0, 0, q * 0.1]);
    taper(g, GOLD, [[q * 0.03, 0.16, 0.6], [q * 0.14, 0.18, 0.6], [q * 0.25, 0.13, 0.55]], (u) => 0.034 - 0.016 * u, { seg: 8, rad: 6 });
    blob(g, PALE, [q * 0.15, -0.12, 0.53], [0.1, 0.1, 0.035]); blob(g, GOLD, [q * 0.035, -0.165, 0.635], [0.035, 0.03, 0.03]); }
  taper(g, DEEP, [[-0.09, -0.3, 0.565], [0, -0.29, 0.6], [0.09, -0.3, 0.565]], 0.022, { seg: 8, rad: 6 });
  taper(g, GOLD, [[-0.065, -0.345, 0.565], [0, -0.35, 0.595], [0.065, -0.345, 0.565]], 0.02, { seg: 6, rad: 6 }); blob(g, PALE, [0, -0.45, 0.505], [0.09, 0.07, 0.045]);
  return g;
}

// ================= the foot: a vase that flares to two rolled rims, clad in long pointed leaves, with a great scroll on each hip =================
const body = group(fig); body.scale.set(1.2, 1, 1.24);
const FOOT = [[0, 2.3], [0.035, 2.46], [0.075, 2.3], [0.115, 2.42], [0.16, 2.24], [0.45, 1.86], [0.8, 1.4], [1, 1.24]], SX = 0.9;
lathe(body, GOLD, [0, 0, 0], [0, 3.5, 0], FOOT, [SX, 1], 80); hoop(body, PALE, 2.47, 0.045, 0.13, SX, 1); hoop(body, PALE, 2.43, 0.045, 0.41, SX, 1);
for (const [y0, y1, r0, r1] of [[0.0, 0.72, 2.5, 2.34], [0.64, 1.32, 2.3, 2.12], [1.24, 1.92, 2.08, 1.9]]) { lathe(body, SATIN, [0, y0, 0], [0, y1, 0], [[0, r0 - 0.08], [0.12, r0 + 0.04], [0.85, r1 + 0.03], [1, r1 - 0.1]], [SX, 1], 80); }
taper(body, PALE, Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * 6.283; return [Math.cos(a) * 2.5 * SX, 0.36 + 0.13 * Math.sin(a * 8), Math.sin(a) * 2.5]; }), 0.04, { seg: 240, rad: 6, closed: true });
for (const [a, L, W, m, tilt] of [[0, 2.7, 0.8, GOLD, 0.26], [0.85, 1.75, 1.05, DEEP, 0.3], [2.3, 1.75, 1.0, DEEP, 0.3], [3.1416, 2.0, 0.9, GOLD, 0.3]]) for (const s of a === 0 || a > 3.1 ? [1] : [-1, 1])
  hang(body, m, L, W, [Math.cos(a) * 1.32 * SX, 3.36, s * Math.sin(a) * 1.32], Math.PI / 2 - s * a, tilt, { blunt: a === 0 ? 0.5 : 0.75, cup: 0.4, bend: 0.02 });
for (const s of [-1, 1]) { const a = s * 0.85, c = Math.cos(a), z = Math.sin(a); swirl(body, [c * 1.74 * SX, 2.5, z * 1.74], [-z, 0, c], [-c * 0.3, 0.95, -z * 0.3], 0.44, 1.9, s); }
lathe(body, DEEP, [0, 3.3, 0], [0, 3.85, 0], [[0, 1.3], [0.2, 1.38], [0.8, 1.34], [1, 1.2]], [SX, 1], 64); hoop(body, PALE, 1.38, 0.06, 3.4, SX, 1); hoop(body, PALE, 1.34, 0.06, 3.76, SX, 1);
plate(body, PALE, [[0, -0.3], [0.22, 0], [0, 0.3], [-0.22, 0]], 0.08, [1.28, 3.58, 0], [0, Math.PI / 2, 0]);

// ================= the breastplate: wide at the shoulders, a clean shield at the front with two great scrolls and a jewel at the throat =================
lathe(body, GOLD, [0, 3.7, 0], [0, 6.85, 0], [[0, 1.18], [0.14, 1.24], [0.5, 1.7], [0.74, 1.95], [0.9, 1.55], [1, 0.72]], [0.62, 0.84], 72);
plate(body, SATIN, [[0, -1.25], [0.7, -0.8], [0.98, 0.3], [0.86, 1.05], [0.28, 0.9], [0, 1.1], [-0.28, 0.9], [-0.86, 1.05], [-0.98, 0.3], [-0.7, -0.8]], 0.14, [1.04, 4.95, 0], [0.19, Math.PI / 2, 0, 'YXZ'], 0.05); for (const y of [4.0, 4.3]) hoop(body, PALE, 1.22, 0.04, y, 0.62, 0.84);
for (const s of [-1, 1]) { swirl(body, [1.27, 5.3, s * 0.36], [0, 0, 1], [-0.19, 1, 0], 0.3, 1.9, s); swirl(body, [1.36, 4.72, s * 0.3], [0, 0, 1], [-0.19, 1, 0], 0.24, 1.7, -s); }
plate(body, GOLD, [[0, -0.42], [0.3, -0.12], [0.3, 0.16], [0, 0.42], [-0.3, 0.16], [-0.3, -0.12]], 0.1, [0.92, 6.4, 0], [0.3, Math.PI / 2, 0, 'YXZ']);
plate(body, JEWEL, [[0, -0.28], [0.17, 0], [0, 0.28], [-0.17, 0]], 0.08, [0.99, 6.42, 0], [0.3, Math.PI / 2, 0, 'YXZ']);
taper(body, PALE, [[-0.86, 3.9, 0], [-1.2, 5.0, 0], [-1.42, 6.0, 0], [-0.9, 6.8, 0]], (u) => 0.08 + 0.04 * Math.sin(u * 12.6) ** 2, { seg: 30, rad: 8 }); hang(body, DEEP, 2.6, 0.85, [-1.4, 6.3, 0], -Math.PI / 2, 0.02, { blunt: 0.4, cup: 0.3 });
lathe(body, DEEP, [0, 6.75, 0], [0, 7.6, 0], [[0, 0.8], [0.4, 0.66], [1, 0.62]]); hoop(body, PALE, 0.62, 0.06, 6.92);

// ================= the head: a maiden's mask under a tiara with a jewel, wide cheek wings, long plates of hair behind =================
const head = group(fig, [0.2, 8.45, 0]); head.scale.setScalar(2.2);
blob(head, GOLD, [0, 0, 0], [0.5, 0.56, 0.5]); face(head, Math.PI / 2); cop(head, DEEP, 0.58, [-0.03, 0.03, 0], -Math.PI / 2, 0.12, { phi: 4.2, theta: 1.9 });
plate(head, GOLD, [[0, 0.74], [0.2, 0.26], [0.4, 0.1], [0.22, -0.04], [0, 0.06], [-0.22, -0.04], [-0.4, 0.1], [-0.2, 0.26]], 0.08, [0.53, 0.4, 0], [-0.22, Math.PI / 2, 0, 'YXZ'], 0.03);
const gem = plate(head, JEWEL, [[0, -0.15], [0.09, 0], [0, 0.15], [-0.09, 0]], 0.05, [0.6, 0.48, 0], [-0.22, Math.PI / 2, 0, 'YXZ']);
taper(head, PALE, [[0.5, 0.36, -0.4], [0.6, 0.3, -0.18], [0.63, 0.3, 0], [0.6, 0.3, 0.18], [0.5, 0.36, 0.4]], 0.035, { seg: 16, rad: 6 });
for (const s of [-1, 1]) {
  plate(head, GOLD, [[0, 0.5], [0.3, 0.62], [0.52, 0.2], [0.44, -0.5], [0.16, -0.78], [0.08, -0.3]].map(([z, y]) => [-s * z, y]), 0.07, [0.36, 0, s * 0.42], [0, Math.PI / 2 - s * 0.75, 0], 0.03);
  taper(head, PALE, [[0.42, 0.5, s * 0.44], [0.2, 0.62, s * 0.7], [0.02, 0.2, s * 0.86], [0.06, -0.5, s * 0.8], [0.26, -0.78, s * 0.56]], 0.03, { seg: 20, rad: 6 });
  taper(head, PALE, [[0.05, 0.25, s * 0.5], [0.0, 0.8, s * 0.72], [-0.1, 1.45, s * 0.62]], (u) => 0.13 * Math.pow(1 - u, 0.8) + 0.012, { seg: 16, rad: 8 });
  for (let k = 0; k < 2; k++) rise(head, k ? PALE : GOLD, 0.75 - k * 0.2, 0.14, [0.3 - k * 0.25, 0.48, s * (0.22 + k * 0.14)], Math.PI / 2 - s * (0.5 + k * 0.5), -0.2, { bend: -0.2, blunt: 0.45 });
  for (let k = 0; k < 3; k++) taper(head, k % 2 ? PALE : GOLD, [[-0.3, 0.3, s * (0.12 + k * 0.14)], [-0.62, -0.2, s * (0.16 + k * 0.2)], [-0.66, -0.9, s * (0.2 + k * 0.26)], [-0.8, -1.5, s * (0.22 + k * 0.32)]], (u) => 0.13 * Math.pow(1 - u, 0.6) + 0.015, { seg: 20, rad: 8 }); }

// ================= the shoulder shields: two tall cupped panels with rounded tops and pointed feet, an oval relief on each =================
const shields = [-1, 1].map((s) => {
  const g = group(fig, [-0.1, 6.9, s * 3.3], [0, Math.PI / 2 - s * 0.7, 0]), RT = 1.9, RB = 1.1, A = 1.05, H = 3.4, lean = group(g, [0, 0, 0], [-0.36, 0, 0]);
  const add = (geo, m, y, sy = 1) => { const mesh = shadow(new THREE.Mesh(geo, m)); mesh.position.y = y; mesh.scale.y = sy; lean.add(mesh); return mesh; };
  add(new THREE.CylinderGeometry(RT, RB, H, 40, 1, true, -A, 2 * A), GOLD, 0);
  add(new THREE.SphereGeometry(RT, 40, 14, Math.PI / 2 - A, 2 * A, 0, Math.PI / 2), GOLD, H / 2, 0.36);
  add(new THREE.CylinderGeometry(RB, 0.15, 1.3, 40, 1, true, -A, 2 * A), GOLD, -H / 2 - 0.65);
  const on = (th, y, lift = 0.03) => { const r = (y > H / 2 ? RT * Math.sqrt(Math.max(0.01, 1 - ((y - H / 2) / (RT * 0.36)) ** 2)) : y < -H / 2 ? RB - (RB - 0.15) * ((-H / 2 - y) / 1.3) : RB + (RT - RB) * ((y + H / 2) / H)) + lift; return [Math.sin(th) * r, y, Math.cos(th) * r]; };
  for (const q of [-1, 1]) taper(lean, PALE, [-2.95, -2.3, -1.7, 0, 1.7, 2.12, 2.36].map((y) => on(q * A * (y > 1.9 ? 0.9 - (y - 1.9) * 1.0 : 1), y)), 0.08, { seg: 40, rad: 8 });
  taper(lean, PALE, [-A, -A / 2, 0, A / 2, A].map((th) => on(th, -1.7, 0.04)), 0.06, { seg: 20, rad: 6 });
  for (const q of [-1, 1]) taper(lean, PALE, [on(q * A, 1.0, 0.04), on(q * A * 1.03, 1.9, 0.2), [Math.sin(q * A) * RT * 1.34, 3.2, Math.cos(q * A) * RT * 1.02]], (u) => 0.2 * (1 - u) + 0.02, { seg: 14, rad: 8 });
  blob(fig, GOLD, [-0.05, 7.2, s * 2.0], [0.95, 0.85, 0.95]); swirl(fig, [0.84, 7.1, s * 2.15], [0, 0, 1], [0, 1, 0], 0.34, 1.8, s);
  taper(lean, PALE, Array.from({ length: 24 }, (_, i) => on(Math.cos((i / 24) * 6.283) * 0.5, 0.2 + Math.sin((i / 24) * 6.283) * 1.15)), 0.07, { seg: 72, rad: 6, closed: true });
  taper(lean, DEEP, Array.from({ length: 20 }, (_, i) => on(Math.cos((i / 20) * 6.283) * 0.26, 0.2 + Math.sin((i / 20) * 6.283) * 0.7)), 0.045, { seg: 60, rad: 6, closed: true });
  swirl(lean, on(0, -1.3, 0.04), [1, 0, 0], [0, 1, 0], 0.22, 1.7, s); ball(lean, PALE, 0.09, on(0, 0.2, 0.05));
  // the strut that carries the shield on the shoulder
  taper(fig, GOLD, [[-0.2, 6.3, s * 1.6], [-0.3, 6.7, s * 2.5], [-0.1, 6.8, s * 3.5]], 0.38, { seg: 10, rad: 10 });
  return g;
});

// ================= the arms: they rise behind the head and close on the urn =================
for (const s of [-1, 1]) { const S = [-0.1, 8.2, s * 3.9], E = [0.0, 10.7, s * 3.3], H = [0.1, 11.5, s * 1.25];
  lathe(fig, GOLD, S, E, [[0, 0.56], [0.3, 0.66], [0.8, 0.56], [1, 0.48]], [1, 1], 32); ring(fig, PALE, S, E, 0.3, 0.67, 0.045); ball(fig, DEEP, 0.5, E); cop(fig, GOLD, 0.7, E, s > 0 ? 0 : Math.PI, 0.9, { phi: 3.4, theta: 1.25 });
  lathe(fig, GOLD, E, H, [[0, 0.46], [0.1, 0.68], [0.4, 0.58], [0.85, 0.4], [1, 0.36]], [1, 1], 32); for (const [t, R] of [[0.1, 0.695], [0.45, 0.565], [0.86, 0.41]]) ring(fig, PALE, E, H, t, R, 0.045);
  
  blob(fig, DEEP, [0.1, 11.5, s * 1.2], [0.42, 0.4, 0.4]); }

// ================= the urn: level above the head, a round belly, a narrow neck, a wide rolled mouth that opens to the front =================
const urn = group(fig, [0.15, 11.55, 0], [0, 0.5, -0.16]); urn.scale.setScalar(0.82);
{ const A = [-2.1, 0, 0], B = [2.25, 0, 0];
  lathe(urn, GOLD, A, B, [[0, 0.05], [0.05, 0.7], [0.18, 1.24], [0.4, 1.42], [0.6, 1.24], [0.74, 0.86], [0.82, 0.8], [0.93, 1.14], [1, 1.26]], [1, 1], 64);
  lathe(urn, DARK, [0.9, 0, 0], [2.24, 0, 0], [[0, 0.02], [0.02, 0.7], [0.5, 0.74], [1, 1.2]], [1, 1], 48);
  ring(urn, PALE, A, B, 1.0, 1.27, 0.1); ring(urn, PALE, A, B, 0.93, 1.16, 0.05); ring(urn, PALE, A, B, 0.78, 0.84, 0.07); ring(urn, PALE, A, B, 0.4, 1.43, 0.05); ring(urn, PALE, A, B, 0.18, 1.25, 0.05); ball(urn, PALE, 0.2, [-2.12, 0, 0]);
  for (const s of [-1, 1]) { swirl(urn, [-0.6, 0.25, s * 1.38], [1, 0, 0], [0, 1, 0], 0.5, 1.9, s); swirl(urn, [-0.7, 1.36, s * 0.3], [1, 0, 0], [0, 0, 1], 0.34, 1.6, -s);
    taper(urn, PALE, [[1.3, 0.2, s * 0.8], [1.2, 0.5, s * 1.5], [0.5, 0.6, s * 1.75], [0.05, 0.2, s * 1.5], [0.3, -0.05, s * 1.36]], (u) => 0.1 - 0.03 * u, { seg: 24, rad: 8 }); } }

export const meta = {
  en: 'AQUARIUS', zh: '水瓶座黄金圣衣', jp: '水瓶座の黄金聖衣 · アクエリアス', C: [0, 8.4, 0], R: 35, base: [0, 7.8, 11.6],
  glyph: [[[-0.6, 0.2], [-0.4, 0.42], [-0.2, 0.2], [0, 0.42], [0.2, 0.2], [0.4, 0.42], [0.6, 0.2]], [[-0.6, -0.3], [-0.4, -0.08], [-0.2, -0.3], [0, -0.08], [0.2, -0.3], [0.4, -0.08], [0.6, -0.3]]],
  focus: [
    { T: [0.8, 8.5, 0], a: 98, r: 7.5, h: 0.2 }, { T: [1.2, 11.6, 0.4], a: 104, r: 8, h: 0.2 }, { T: [1.2, 5.2, 0], a: 84, r: 8.5 },
    { T: [0.8, 6.8, -3.4], a: 126, r: 10, h: 0.5 }, { T: [1.8, 1.8, 0], a: 104, r: 10, h: 0.9 }, { T: [0.8, 6.8, 3.4], a: 56, r: 10, h: 0.5 }, { T: [0.6, 8.6, 0], a: 128, r: 7, h: 0.4 },
    { T: [0, 10.8, 2.8], a: 58, r: 8.5, h: 0.3 }, { T: [0.3, 9.6, 0], a: 92, r: 15, h: 0.4 },
  ],
  animate: (t, { pulse }) => { JEWEL.emissiveIntensity = 0.7 + 1.6 * pulse + 0.2 * Math.sin(t * 2); gem.scale.setScalar(1 + 0.15 * pulse); urn.rotation.z = -0.16 + 0.012 * Math.sin(t * 1.1); shields.forEach((g, i) => { g.rotation.z = (i ? -1 : 1) * 0.02 * pulse; }); },
};
