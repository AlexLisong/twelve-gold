// The Libra cloth in its object form: a golden balance. The two pans are its round shields; its swords and tridents stand round the pillar.
// A fan model sculpted by code; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, taper, lathe, ring, feather, swirl, ball, group, shadow, THREE } from '../lib/sculpt.js';

// ---- the foot and the pillar: a turned baluster with engraved bands
lathe(fig, DEEP, [0, 0, 0], [0, 0.5, 0], [[0, 2.5], [0.5, 2.6], [1, 2.3]]);
lathe(fig, GOLD, [0, 0.5, 0], [0, 2.3, 0], [[0, 2.3], [0.12, 2.1], [0.35, 1.25], [0.7, 0.85], [1, 0.75]]);
for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.283; feather(fig, k % 2 ? PALE : GOLD, 1.7, 0.42, [Math.cos(a) * 2.15, 0.55, Math.sin(a) * 2.15], [0, -a + Math.PI / 2, 0], { bend: -0.3, cup: 0.3, blunt: 0.45 }).rotation.set(-0.62, -a + Math.PI / 2, 0, 'YXZ'); }
lathe(fig, GOLD, [0, 2.3, 0], [0, 9.6, 0], [[0, 0.75], [0.04, 1.0], [0.1, 0.5], [0.22, 0.66], [0.36, 0.44], [0.5, 0.4], [0.62, 0.56], [0.72, 0.36], [0.86, 0.34], [0.93, 0.62], [1, 0.42]]);
for (const [t, R] of [[0.04, 1.02], [0.1, 0.52], [0.22, 0.68], [0.5, 0.42], [0.62, 0.58], [0.72, 0.38], [0.93, 0.64]]) ring(fig, PALE, [0, 2.3, 0], [0, 9.6, 0], t, R, 0.055);
for (const s of [-1, 1]) { swirl(fig, [0.64, 3.95, s * 0.3], [0, 0, 1], [0, 1, 0], 0.24, 1.5, s); swirl(fig, [0.55, 6.85, s * 0.26], [0, 0, 1], [0, 1, 0], 0.2, 1.4, -s); }
// the crown of the pillar: a sun disc with rays, and a spear finial
ball(fig, PALE, 0.62, [0, 10.15, 0], [1, 1, 1]); ring(fig, GOLD, [0, 10.15, -0.1], [0, 10.15, 0.1], 0.5, 0.9, 0.09).rotation.set(0, Math.PI / 2, 0);
for (let k = 0; k < 12; k++) { const a = (k / 12) * 6.283; if (Math.abs(Math.sin(a)) > 0.95 && Math.cos(a) < 0.3) continue; taper(fig, k % 2 ? GOLD : PALE, [[0, 10.15 + Math.sin(a) * 0.95, Math.cos(a) * 0.95], [0, 10.15 + Math.sin(a) * (k % 2 ? 1.55 : 1.9), Math.cos(a) * (k % 2 ? 1.55 : 1.9)]], (u) => 0.12 * (1 - u) + 0.01, { seg: 6, rad: 8 }); }
lathe(fig, GOLD, [0, 10.7, 0], [0, 13.3, 0], [[0, 0.3], [0.2, 0.16], [0.45, 0.3], [0.55, 0.12], [1, 0.01]]); ring(fig, PALE, [0, 10.7, 0], [0, 13.3, 0], 0.45, 0.31, 0.04);

// ---- the beam and the two pans. The beam tips on the beat; the pans stay level.
const beam = group(fig, [0, 9.75, 0]);
taper(beam, GOLD, [[0, 0.85, -4.75], [0, 0.35, -4.95], [0, -0.3, -4.35], [0, 0.15, -2.4], [0, 0.42, 0], [0, 0.15, 2.4], [0, -0.3, 4.35], [0, 0.35, 4.95], [0, 0.85, 4.75]], (u) => 0.1 + 0.2 * Math.pow(Math.sin(Math.PI * u), 0.7), { seg: 120, rad: 12 });
for (const s of [-1, 1]) { ball(beam, PALE, 0.2, [0, 0.9, s * 4.72]); for (const z of [1.2, 2.5, 3.6]) ring(beam, PALE, [0, 0.3 - z * 0.08, s * (z - 0.1)], [0, 0.29 - z * 0.08, s * (z + 0.1)], 0.5, 0.3 - z * 0.03, 0.045); }
const pans = [-1, 1].map((s) => {
  const p = group(beam, [0, -0.3, s * 4.35]); ball(p, PALE, 0.17, [0, -0.2, 0]);
  for (let k = 0; k < 3; k++) { const a = (k / 3) * 6.283 + 0.52, e = [Math.cos(a) * 1.45, -4.55, Math.sin(a) * 1.45]; taper(p, PALE, [[0, -0.2, 0], e], 0.035, { seg: 4, rad: 6, caps: false }); for (let j = 1; j < 12; j++) ball(p, GOLD, 0.075, e.map((v, i) => (i === 1 ? -0.2 + (v + 0.2) * (j / 12) : v * (j / 12)))); ball(p, PALE, 0.13, e); }
  // the shield: a shallow dish with a wide rim, a boss and engraved swirls
  lathe(p, GOLD, [0, -5.25, 0], [0, -4.55, 0], [[0, 0.05], [0.12, 0.7], [0.5, 1.3], [1, 1.62]], [1, 1], 48);
  const rim = shadow(new THREE.Mesh(new THREE.TorusGeometry(1.64, 0.1, 10, 48), PALE)); rim.rotation.x = Math.PI / 2; rim.position.y = -4.55; p.add(rim);
  const r2 = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.05, 8, 40), PALE)); r2.rotation.x = Math.PI / 2; r2.position.y = -5.03; p.add(r2);
  lathe(p, DEEP, [0, -5.5, 0], [0, -5.2, 0], [[0, 0.02], [0.5, 0.3], [1, 0.42]]); ball(p, PALE, 0.2, [0, -4.98, 0]);
  for (let k = 0; k < 6; k++) { const a = (k / 6) * 6.283; swirl(p, [Math.cos(a) * 1.25, -4.68, Math.sin(a) * 1.25], [-Math.sin(a), 0, Math.cos(a)], [Math.cos(a) * 0.9, 0.42, Math.sin(a) * 0.9], 0.17, 1.3, k % 2 ? 1 : -1); }
  return p;
});

// ---- the weapons: two tridents upright beside the pillar, two swords crossed behind it
for (const s of [-1, 1]) {
  const T = group(fig, [-0.2, 0, s * 1.75], [s * -0.07, 0, 0]);
  lathe(T, GOLD, [0, 0.4, 0], [0, 7.6, 0], [[0, 0.16], [0.03, 0.26], [0.06, 0.12], [0.5, 0.11], [0.94, 0.12], [0.97, 0.3], [1, 0.2]]); ring(T, PALE, [0, 0.4, 0], [0, 7.6, 0], 0.5, 0.13, 0.04);
  taper(T, PALE, [[0, 7.6, 0], [0, 8.4, 0], [0, 9.6, 0]], (u) => 0.17 * (1 - u) + 0.012, { seg: 10, rad: 8 });
  for (const q of [-1, 1]) taper(T, GOLD, [[0, 7.6, 0], [0, 7.75, q * 0.5], [0, 8.3, q * 0.62], [0, 9.1, q * 0.5]], (u) => 0.13 * (1 - u * 0.9) + 0.012, { seg: 16, rad: 8 });
  const S = group(fig, [-0.95, 0.55, s * 0.5], [s * 0.36, 0, 0.1]);
  feather(S, PALE, 6.4, 0.34, [0, 2.2, 0], [0, Math.PI / 2, 0], { bend: 0, cup: 0.12, blunt: 0.2, depth: 0.07 });
  taper(S, GOLD, [[0, 2.15, -0.75], [0, 2.3, -0.35], [0, 2.2, 0], [0, 2.3, 0.35], [0, 2.15, 0.75]], (u) => 0.06 + 0.1 * Math.sin(Math.PI * u), { seg: 20, rad: 8 });
  lathe(S, DEEP, [0, 0.7, 0], [0, 2.2, 0], [[0, 0.24], [0.15, 0.14], [0.5, 0.17], [0.9, 0.13], [1, 0.2]]); ball(S, PALE, 0.25, [0, 0.62, 0]);
}

export const meta = {
  en: 'LIBRA', zh: '天秤座黄金圣衣', jp: '天秤座の黄金聖衣 · ライブラ', C: [0, 8.4, 0], R: 34, base: [0, 7.4, 12],
  glyph: [[[-0.6, -0.5], [0.6, -0.5]], [[-0.6, -0.12], [-0.24, -0.12], [-0.4, 0.2], [0, 0.56], [0.4, 0.2], [0.24, -0.12], [0.6, -0.12]]],
  focus: [
    { T: [0, 10.4, 0], a: 104, r: 9.5 }, { T: [0, 4.9, 4.35], a: 62, r: 9.5, h: 1.4 }, { T: [0.3, 5.6, 0], a: 96, r: 9 },
    { T: [0, 4.9, -4.35], a: 128, r: 9.5, h: 1.4 }, { T: [0, 1.4, 0], a: 74, r: 9, h: 0.8 }, { T: [0, 9.8, -4.2], a: 150, r: 7.5 }, { T: [-0.2, 8.6, 1.7], a: 40, r: 7 },
  ],
  animate: (t, { pulse }) => { const a = Math.sin(t * 0.9) * 0.035 + pulse * 0.03 * Math.sin(t * 3.1416); beam.rotation.x = a; pans.forEach((p) => { p.rotation.x = -a; }); },
};
