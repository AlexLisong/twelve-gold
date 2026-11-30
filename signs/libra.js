// The Libra cloth in its object form: a balance that stands on a mound of its own armour. The seated torso is the pillar, the leg pieces are its buttresses,
// the helm sits at the front. A beam crosses at the shoulders with a round shield pan on chains at each end, and three weapons fan up from the neck.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, SATIN, EMERALD, DARK, v3, shadow, taper, lathe, ring, feather, shell, swirl, ball, plate, group, blob, THREE } from '../lib/sculpt.js';

const cop = (par, m, R, pos, yaw, pitch, o) => { const g = shell(par, m, R, pos, [0, 0, 0], o); g.rotation.set(pitch, yaw, 0, 'YXZ'); return g; };
const hoop = (par, m, R, r, y, sx = 1, sz = 1) => { const t = shadow(new THREE.Mesh(new THREE.TorusGeometry(R, r, 10, 56), m)); t.rotation.x = Math.PI / 2; t.scale.set(sx, sz, 1); t.position.y = y; par.add(t); return t; };

// ================= the mound: a wide seat, two great leg columns as buttresses, two knee columns at the front, scrolls at the foot =================
lathe(fig, GOLD, [0.4, 0, 0], [0.4, 0.3, 0], [[0, 3.7], [0.7, 3.7], [1, 3.55]], [1, 1.08], 72); lathe(fig, SATIN, [0.4, 0.28, 0], [0.4, 0.56, 0], [[0, 3.4], [0.6, 3.4], [0.95, 3.2], [1, 0.02]], [1, 1.08], 72); hoop(fig, PALE, 3.7, 0.05, 0.3, 1, 1.08).position.x = 0.4;
for (const [x, z] of [[3.3, 0], [-2.5, 0], [0.4, 3.6], [0.4, -3.6]]) { lathe(fig, GOLD, [x, 0, z], [x, 0.42, z], [[0, 1.5], [0.7, 1.5], [1, 1.36]], [1, 1], 40); lathe(fig, GOLD, [x, 0.41, z], [x, 0.43, z], [[0, 1.36], [1, 0.01]], [1, 1], 40); }
lathe(fig, DEEP, [0, 0.4, 0], [0, 2.7, 0], [[0, 2.5], [0.08, 2.62], [0.2, 2.5], [0.6, 2.2], [1, 1.7]], [0.92, 1.15], 72); hoop(fig, PALE, 2.63, 0.06, 0.6, 0.92, 1.15);
for (const s of [-1, 1]) {
  const A = [-0.2, 0.45, s * 1.75], B = [-0.35, 5.6, s * 3.0]; lathe(fig, GOLD, A, B, [[0, 1.22], [0.05, 1.34], [0.12, 1.22], [0.55, 1.06], [0.8, 1.02], [0.93, 0.84], [1, 0.3]], [1, 1], 48);
  for (const [t, R] of [[0.06, 1.35], [0.8, 1.03]]) ring(fig, PALE, A, B, t, R, 0.05); lathe(fig, SATIN, [A[0] + (B[0] - A[0]) * 0.8, A[1] + (B[1] - A[1]) * 0.8, A[2] + (B[2] - A[2]) * 0.8], B, [[0, 1.04], [0.65, 0.86], [1, 0.31]], [1, 1], 48); swirl(fig, [0.86, 3.2, s * 2.4], [0, 0, 1], [0, 1, 0], 0.4, 1.9, s);
  taper(fig, SATIN, [[-0.35, 5.3, s * 2.95], [-0.2, 6.0, s * 3.25], [0.1, 6.6, s * 3.7]], (u) => 0.3 * (1 - u) + 0.02, { seg: 12, rad: 10 }); taper(fig, SATIN, [[0.6, 4.6, s * 2.9], [0.75, 5.3, s * 3.1], [0.6, 5.9, s * 3.45]], (u) => 0.16 * (1 - u) + 0.02, { seg: 10, rad: 8 });
  const C = [2.0, 0.45, s * 1.55], D = [1.65, 2.85, s * 1.45]; lathe(fig, GOLD, C, D, [[0, 1.0], [0.08, 1.1], [0.2, 0.98], [0.75, 0.9], [0.92, 0.72], [1, 0.2]], [1, 1], 40); ring(fig, PALE, C, D, 0.09, 1.11, 0.05); ring(fig, PALE, C, D, 0.74, 0.92, 0.05); lathe(fig, SATIN, [C[0] + (D[0] - C[0]) * 0.74, C[1] + (D[1] - C[1]) * 0.74, C[2] + (D[2] - C[2]) * 0.74], D, [[0, 0.92], [0.7, 0.74], [1, 0.21]], [1, 1], 40);
  swirl(fig, [3.02, 1.35, s * 1.62], [0, 0, 1], [0, 1, 0], 0.46, 1.9, s);
  { const g = group(fig, [2.2, 0.82, s * 2.75], [0, s * 0.5, 0]); lathe(g, SATIN, [0, 0, -0.5], [0, 0, 0.5], [[0, 0.3], [0.1, 0.36], [0.9, 0.36], [1, 0.3]]); swirl(g, [0, 0, 0.52], [1, 0, 0], [0, 1, 0], 0.34, 1.9, s); swirl(g, [0, 0, -0.52], [1, 0, 0], [0, 1, 0], 0.34, 1.9, s); taper(g, SATIN, [[-0.3, -0.1, 0], [-1.2, -0.2, s * 0.2], [-2.0, -0.2, s * 0.9]], (u) => 0.3 - 0.1 * u, { seg: 10, rad: 10 }); }
}
plate(fig, SATIN, [[0, 1.0], [0.42, 0.55], [0.34, -0.5], [0, -0.95], [-0.34, -0.5], [-0.42, 0.55]], 0.14, [3.0, 1.55, 0], [0.12, Math.PI / 2, 0, 'YXZ'], 0.05); taper(fig, PALE, [[3.12, 2.3, 0], [3.16, 1.5, 0], [3.05, 0.8, 0]], 0.05, { seg: 8, rad: 6 });
let gem;
// ================= the torso: the pillar of the balance. A round emblem on the chest, domed shoulders, an open neck =================
lathe(fig, GOLD, [0, 2.3, 0], [0, 7.75, 0], [[0, 1.85], [0.2, 1.72], [0.48, 1.56], [0.72, 1.86], [0.88, 1.7], [1, 0.82]], [0.84, 1.08], 72);
for (const y of [3.2, 3.62, 4.04]) hoop(fig, PALE, 1.66, 0.05, y, 0.85, 1.09);
{ const em = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.1, 10, 40), PALE)); em.rotation.y = Math.PI / 2; em.position.set(1.5, 6.2, 0); fig.add(em); blob(fig, SATIN, [1.42, 6.2, 0], [0.16, 0.5, 0.5]); gem = blob(fig, EMERALD, [1.56, 6.2, 0], [0.1, 0.26, 0.26]); }
for (const s of [-1, 1]) { taper(fig, PALE, [[1.5, 6.85, s * 0.2], [1.45, 6.95, s * 0.9], [1.0, 7.0, s * 1.6]], 0.055, { seg: 12, rad: 6 }); taper(fig, PALE, [[1.56, 5.55, s * 0.3], [1.42, 5.25, s * 1.0], [0.9, 5.0, s * 1.62]], 0.055, { seg: 12, rad: 6 });
  taper(fig, SATIN, [[1.5, 6.2, s * 0.62], [1.32, 6.42, s * 1.3], [0.7, 6.75, s * 1.9]], (u) => 0.17 * (1 - u) + 0.04, { seg: 14, rad: 8 }); taper(fig, SATIN, [[0, 7.55, s * 0.8], [0, 8.3, s * 1.2], [0.05, 9.0, s * 1.25]], (u) => 0.3 * Math.pow(1 - u, 0.8) + 0.015, { seg: 14, rad: 10 });
  blob(fig, DEEP, [-0.1, 6.7, s * 1.85], [0.8, 0.72, 0.8]); cop(fig, SATIN, 1.1, [-0.1, 6.6, s * 2.0], s > 0 ? 0 : Math.PI, 0.55, { phi: 3.5, theta: 1.3 }); cop(fig, GOLD, 0.86, [-0.1, 6.95, s * 1.9], s > 0 ? 0 : Math.PI, 0.35, { phi: 3.3, theta: 1.2 }); }
lathe(fig, DEEP, [0, 7.6, 0], [0, 8.2, 0], [[0, 0.86], [0.5, 0.7], [1, 0.78]], [1, 1], 40); hoop(fig, PALE, 0.8, 0.07, 8.18); lathe(fig, DARK, [0, 7.9, 0], [0, 8.17, 0], [[0, 0.02], [0.05, 0.7], [1, 0.74]]);
taper(fig, PALE, [[-1.5, 3.0, 0], [-1.42, 4.6, 0], [-1.6, 6.2, 0], [-1.0, 7.5, 0]], (u) => 0.08 + 0.04 * Math.sin(u * 12.6) ** 2, { seg: 30, rad: 8 });

// ================= the helm at the front of the mound: a fierce mask with two horns and a crest =================
const helm = group(fig, [2.3, 3.0, 0]); helm.scale.setScalar(1.2);
blob(helm, GOLD, [0, 0, 0], [0.8, 0.86, 0.84]);
plate(helm, DEEP, [[0, 0.56], [0.56, 0.47], [0.69, -0.1], [0.34, -0.68], [0, -0.88], [-0.34, -0.68], [-0.69, -0.1], [-0.56, 0.47]], 0.1, [0.68, -0.05, 0], [0, Math.PI / 2, 0], 0.04); blob(helm, SATIN, [0.72, -0.08, 0], [0.11, 0.6, 0.52]);
taper(helm, PALE, [[0.86, 0.3, 0], [0.92, 0, 0], [1.0, -0.26, 0], [0.9, -0.36, 0]], (u) => 0.06 + 0.05 * u, { seg: 10, rad: 8 });
for (const s of [-1, 1]) { blob(helm, DARK, [0.84, 0.08, s * 0.27], [0.03, 0.06, 0.17], [s * 0.35, 0, 0]); taper(helm, PALE, [[0.86, 0.2, s * 0.06], [0.88, 0.3, s * 0.3], [0.78, 0.2, s * 0.56]], (u) => 0.06 - 0.02 * u, { seg: 8, rad: 6 });
  taper(helm, PALE, [[0.86, -0.5, s * 0.14], [0.98, -0.72, s * 0.16], [0.92, -0.95, s * 0.12]], (u) => 0.06 * (1 - u) + 0.012, { seg: 8, rad: 6 });
  taper(helm, SATIN, [[0.3, 0.55, s * 0.5], [0.55, 0.9, s * 0.95], [0.45, 1.3, s * 1.2], [0.15, 1.6, s * 1.1]], (u) => 0.2 * Math.pow(1 - u, 0.8) + 0.015, { seg: 24, rad: 10 });
  feather(helm, GOLD, 1.1, 0.26, [0.5, -0.2, s * 0.72], [0, Math.PI / 2 - s * 0.9, Math.PI - s * 0.3], { bend: 0.1, blunt: 0.45 }); }
taper(helm, DEEP, [[0.82, -0.44, -0.2], [0.9, -0.5, 0], [0.82, -0.44, 0.2]], 0.03, { seg: 8, rad: 6 });
for (const s of [-1, 1]) { feather(helm, SATIN, 1.3, 0.3, [0.6, 0.1, s * 0.62], [0, Math.PI / 2 - s * 0.6, Math.PI - s * 0.55], { bend: 0.16, blunt: 0.5 }); taper(helm, PALE, [[0.8, 0.42, s * 0.2], [0.72, 0.5, s * 0.5], [0.5, 0.42, s * 0.74]], 0.04, { seg: 10, rad: 6 }); }
feather(helm, PALE, 0.75, 0.24, [0.66, 0.5, 0], [0, Math.PI / 2, -0.3], { bend: -0.12, blunt: 0.45 }); ball(helm, GOLD, 0.11, [0.86, 0.5, 0]);

// ================= the beam: through the shoulders, banded ends with pointed tips. It tips a little on the beat; the pans stay level =================
const HALF = 6.3, DROP = 4.4, beam = group(fig, [0, 7.9, 0]);
lathe(beam, GOLD, [0, 0, -HALF], [0, 0, HALF], [[0, 0.22], [0.1, 0.25], [0.12, 0.15], [0.5, 0.18], [0.88, 0.15], [0.9, 0.25], [1, 0.22]], [1, 1], 24);
for (const s of [-1, 1]) { lathe(beam, PALE, [0, 0, s * HALF], [0, 0, s * (HALF + 0.6)], [[0, 0.22], [0.25, 0.3], [1, 0.01]], [1, 1], 20); for (const z of [5.75, 6.25]) ring(beam, PALE, [0, 0, s * (z - 0.1)], [0, 0, s * (z + 0.1)], 0.5, 0.27, 0.045); ring(beam, PALE, [0, 0, s * 2.6], [0, 0, s * 2.8], 0.5, 0.2, 0.04); }
const pans = [-1, 1].map((s) => {
  const p = group(beam, [0, -0.25, s * 5.95]); p.scale.setScalar(0.86); ball(p, PALE, 0.2, [0, -0.02, 0]); const dish = group(p, [0, 3.15 - DROP, 0]);
  for (let k = 0; k < 3; k++) { const a = (k / 3) * 6.283 + 0.52, e = [Math.cos(a) * 1.55, -DROP, Math.sin(a) * 1.55]; for (let j = 0; j <= 22; j++) { const t = j / 22, l = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.028, 6, 12), PALE)); l.position.set(e[0] * t, -0.05 + (e[1] + 0.05) * t, e[2] * t); l.rotation.set(j % 2 ? 0 : Math.PI / 2, a, 0); p.add(l); } ball(p, PALE, 0.11, e); }
  // the pan is a round shield: a wide lens with a rolled rim, studs, and a dish inside
  lathe(dish, GOLD, [0, -3.85, 0], [0, -3.15, 0], [[0, 0.3], [0.25, 1.1], [0.7, 1.75], [1, 1.95]], [1, 1], 56); lathe(dish, DEEP, [0, -3.16, 0], [0, -2.9, 0], [[0, 1.95], [0.5, 1.7], [1, 0.9]], [1, 1], 56); lathe(dish, SATIN, [0, -3.4, 0], [0, -2.92, 0], [[0, 0.05], [0.6, 0.6], [1, 0.92]], [1, 1], 40);
  const rim = shadow(new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.09, 10, 56), PALE)); rim.rotation.x = Math.PI / 2; rim.position.y = -3.15; dish.add(rim); lathe(dish, DEEP, [0, -4.1, 0], [0, -3.82, 0], [[0, 0.02], [0.5, 0.26], [1, 0.36]]);
  { const r2 = shadow(new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.05, 8, 48), PALE)); r2.rotation.x = Math.PI / 2; r2.position.y = -3.63; dish.add(r2); }
  // two small weapons lie in the dish
  for (const q of [-1, 1]) { const g = group(dish, [q * 0.35, -2.78, q * 0.2], [0, 0.6 * q, 0]); lathe(g, GOLD, [-0.8, 0, 0], [0.8, 0, 0], [[0, 0.02], [0.1, 0.16], [0.5, 0.12], [0.85, 0.2], [1, 0.02]], [1, 1], 16); ball(g, PALE, 0.15, [0.62, 0.02, 0]); }
  return p;
});

// ================= the weapons: a trident straight up from the neck, a rod with a spiked head on each side =================
lathe(fig, GOLD, [0, 8.0, 0], [0, 11.3, 0], [[0, 0.2], [0.05, 0.26], [0.1, 0.15], [0.5, 0.14], [0.9, 0.16], [0.95, 0.34], [1, 0.26]], [1, 1], 20); for (const t of [0.3, 0.6]) ring(fig, PALE, [0, 8.0, 0], [0, 11.3, 0], t, 0.16, 0.04);
blob(fig, SATIN, [0, 11.45, 0], [0.3, 0.34, 0.5]); taper(fig, SATIN, [[0, 11.4, 0], [0, 12.2, 0], [0, 12.9, 0], [0, 13.9, 0]], (u) => 0.1 + 0.2 * Math.sin(Math.PI * Math.min(1, u * 1.15)) * (1 - u * 0.7), { seg: 16, rad: 8 });
for (const q of [-1, 1]) { taper(fig, SATIN, [[0, 11.45, q * 0.2], [0, 11.55, q * 0.75], [0, 12.1, q * 0.95], [0, 12.6, q * 0.9], [0, 13.2, q * 0.86]], (u) => 0.1 + 0.14 * Math.sin(Math.PI * Math.min(1, Math.max(0, u - 0.3) * 1.5)) * (1 - u * 0.6) - 0.08 * Math.max(0, u - 0.85) / 0.15, { seg: 20, rad: 8 }); }
for (const s of [-1, 1]) { const A = [-0.15, 7.95, s * 0.35], d = [0, Math.cos(0.72), s * Math.sin(0.72)], B = A.map((v, i) => v + d[i] * 3.5);
  lathe(fig, GOLD, A, B, [[0, 0.2], [0.05, 0.24], [0.33, 0.17], [0.34, 0.24], [0.66, 0.17], [0.67, 0.24], [0.95, 0.18], [1, 0.3]], [1, 1], 20); for (const t of [0.34, 0.67]) ring(fig, PALE, A, B, t, 0.25, 0.04);
  const h = B.map((v, i) => v + d[i] * 0.35); blob(fig, PALE, h, [0.34, 0.34, 0.34]); taper(fig, PALE, [h, h.map((v, i) => v + d[i] * 0.85)], (u) => 0.22 * (1 - u) + 0.012, { seg: 6, rad: 8 });
  for (let k = 0; k < 4; k++) { const a = (k / 4) * 6.283 + 0.78, n = [Math.cos(a), -Math.sin(a) * d[2] * s, Math.sin(a) * d[1] * s]; taper(fig, GOLD, [h, h.map((v, i) => v + n[i] * 0.6 + d[i] * 0.12)], (u) => 0.16 * (1 - u) + 0.012, { seg: 5, rad: 8 }); } }

export const meta = {
  en: 'LIBRA', zh: '天秤座黄金圣衣', jp: '天秤座の黄金聖衣 · ライブラ', C: [0.3, 8.2, 0], R: 40, base: [0.4, 8.6, 15.4],
  glyph: [[[-0.6, -0.5], [0.6, -0.5]], [[-0.6, -0.12], [-0.24, -0.12], [-0.4, 0.2], [0, 0.56], [0.4, 0.2], [0.24, -0.12], [0.6, -0.12]]],
  focus: [
    { T: [2.6, 3.3, 0], a: 100, r: 8.5, h: 0.4 }, { T: [0, 3.9, 5.95], a: 62, r: 9.5, h: 1.6 }, { T: [1.0, 6.2, 0], a: 84, r: 9.5 },
    { T: [0, 3.9, -5.95], a: 122, r: 9.5, h: 1.6 }, { T: [0, 12.2, 0], a: 100, r: 8.5, h: 0.2 }, { T: [2.4, 1.3, 1.8], a: 62, r: 8.5, h: 1.2 }, { T: [0, 7.9, -6.1], a: 150, r: 7.5, h: 0.3 },
    { T: [0, 10.3, 2.0], a: 70, r: 8, h: 0.2 }, { T: [1.0, 3.2, -2.4], a: 128, r: 10, h: 0.8 },
  ],
  animate: (t, { pulse }) => { EMERALD.emissiveIntensity = 0.7 + 1.5 * pulse; gem.scale.set(0.1, 0.26 * (1 + 0.1 * pulse), 0.26 * (1 + 0.1 * pulse)); const a = Math.sin(t * 0.9) * 0.03 + pulse * 0.025 * Math.sin(t * 3.1416); beam.rotation.x = a; pans.forEach((p) => { p.rotation.x = -a; }); },
};
