// The Sagittarius cloth in its object form: a golden winged centaur drawing a bow (three.js).
// v4: statue proportions (long legs, short barrel, tall archer), one polished gold, engraved swirls. Sculpted by code. Lathe-turned armour, tapered tubes, bent and cupped feathers with ridges, trimmed shells.
// A fan model made by hand; no mesh from any statue is used.
import { fig, GOLD, DEEP, PALE, SATIN, UP, v3, shadow, taper, lathe, ring, feather, shell, swirl, ball, plate, group, THREE } from '../lib/sculpt.js';
const STR = new THREE.LineBasicMaterial({ color: '#ffe9b0' });
const arcPts = (x, R, a0, a1, n = 16, y0 = 4.3) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((a1 - a0) * i) / n; return [x, y0 + Math.cos(a) * R * 1.04, Math.sin(a) * R * 0.92]; });
// ================= the horse: a short deep barrel on long armoured legs =================
const BY = 5.15;
lathe(fig, GOLD, [-2.05, BY, 0], [1.55, BY + 0.15, 0], [[0, 0.05], [0.06, 0.55], [0.2, 0.9], [0.4, 0.8], [0.6, 0.78], [0.8, 0.92], [0.93, 0.8], [1, 0.35]], [1.05, 0.9]);
for (const s of [-1, 1]) { ball(fig, GOLD, 0.72, [-1.45, BY - 0.15, s * 0.46], [1.05, 1.2, 0.7]); ball(fig, GOLD, 0.68, [1.1, BY - 0.1, s * 0.48], [0.95, 1.2, 0.7]); }
for (const [x, R, m, w] of [[-1.15, 0.9, DEEP, 0.95], [-0.1, 0.83, GOLD, 1.0]]) {
  const c = shadow(new THREE.Mesh(new THREE.CylinderGeometry(R, R * 0.97, w, 36, 1, true, Math.PI / 2 - 1.7, 3.4), m)); c.rotation.z = Math.PI / 2; c.position.set(x, BY, 0); c.scale.set(1.04, 1, 0.92); fig.add(c);
  for (const dx of [-w / 2, w / 2]) taper(fig, PALE, arcPts(x + dx, R + 0.02, -1.7, 1.7, 16, BY), 0.05, { seg: 32, rad: 6 });
  for (const s of [-1, 1]) { const ey = BY + Math.cos(1.7) * R * 1.04, ez = s * Math.sin(1.7) * R * 0.92; taper(fig, PALE, [[x - w / 2, ey, ez], [x + w / 2, ey, ez]], 0.05, { seg: 4, rad: 6 });
    swirl(fig, [x, BY + 0.38, s * (R * 0.9 + 0.03)], [1, 0, 0], [0, 1, 0], 0.3, 1.5, s);
    for (let k = 0; k < 3; k++) feather(fig, GOLD, 0.8 - Math.abs(k - 1) * 0.18, 0.19, [x - w / 3 + (k * w) / 3, ey + 0.05, ez + s * 0.02], [s * 0.12, s * Math.PI / 2, Math.PI], { bend: 0.06, cup: 0.3, blunt: 0.45 }); }
}
taper(fig, PALE, [[-2.0, BY + 0.8, 0], [-1.1, BY + 0.98, 0], [-0.1, BY + 0.9, 0], [0.9, BY + 1.0, 0]], (u) => 0.08 + 0.04 * Math.sin(u * 9.42) ** 2, { seg: 40, rad: 8 });
// the skirt: three rimmed shields hung from the waist over the breast and both shoulders, each with an engraved emblem
function shield(pos, yaw, k = 1) {
  const sh = group(fig, pos, [0, Math.PI / 2 - yaw, 0]); sh.scale.setScalar(k); const tilt = -0.2;
  const out = [[0, -1.75], [0.5, -1.25], [0.92, -0.45], [1.02, 0.45], [0.7, 0.95], [0.28, 0.82], [0, 0.98], [-0.28, 0.82], [-0.7, 0.95], [-1.02, 0.45], [-0.92, -0.45], [-0.5, -1.25]];
  plate(sh, GOLD, out, 0.16, [0, 0, 0], [tilt, 0, 0], 0.06); taper(sh, PALE, [...out, out[0]].map(([x, y]) => [x, y * Math.cos(tilt), 0.13 - y * Math.sin(tilt)]), 0.06, { seg: 72, rad: 6, caps: false });
  plate(sh, DEEP, [[0, -1.15], [0.36, -0.4], [0.26, 0.3], [0, 0.52], [-0.26, 0.3], [-0.36, -0.4]], 0.07, [0, -0.05, 0.13], [tilt, 0, 0]); ball(sh, PALE, 0.13, [0, 0, 0.26]);
  for (const s of [-1, 1]) { swirl(sh, [s * 0.56, 0.22, 0.2], [1, 0, 0], [0, 1, 0], 0.27, 1.5, s); swirl(sh, [s * 0.42, -0.62, 0.3], [1, 0, 0], [0, 1, 0], 0.2, 1.3, -s); }
  return sh;
}
shield([2.05, BY + 0.05, 0], 0, 1.0); for (const s of [-1, 1]) shield([1.35, BY + 0.12, s * 0.98], s * 1.2, 0.9);
// the tail: a slim stem that falls behind the hocks and ends in a flame tuft
taper(fig, GOLD, [[-2.0, BY + 0.25, 0], [-2.75, BY + 0.2, 0], [-3.1, 4.2, 0], [-3.0, 2.9, 0.05], [-2.85, 2.1, 0.1]], (u) => 0.15 - u * 0.06, { seg: 30 });
for (let k = 0; k < 6; k++) { const a = -0.5 + k * 0.5, z = (k - 2.5) * 0.14, L = 1.25 - Math.abs(k - 2.5) * 0.16;
  taper(fig, k % 2 ? PALE : GOLD, [[-2.85, 2.15, 0.1], [-2.85 - Math.cos(a) * L * 0.5, 1.95 + Math.sin(a) * L * 0.4, 0.1 + z], [-2.85 - Math.cos(a) * L, 1.9 + Math.sin(a) * L * 0.95, 0.1 + z * 2], [-2.85 - Math.cos(a + 0.7) * L * 1.05, 1.9 + Math.sin(a + 0.7) * L * 1.25, 0.1 + z * 2.4]], (u) => 0.17 * Math.pow(1 - u, 0.75) + 0.012, { seg: 24, rad: 8 }); }
// legs: thigh plate with a swirl, a domed knee cop with a crest, a slim greave with bands, a fetlock tuft, a flared hoof
function leg(hip, knee, ankle, hoof, s) {
  lathe(fig, GOLD, hip, knee, [[0, 0.44], [0.12, 0.58], [0.35, 0.52], [0.7, 0.36], [1, 0.29]], [1.12, 0.8]); ring(fig, PALE, hip, knee, 0.88, 0.32, 0.045);
  const hk = v3(knee).clone().sub(v3(hip)), fwd = hk.clone().cross(new THREE.Vector3(0, 0, 1)).normalize(), dn = hk.clone().normalize(), tc = v3(hip).clone().addScaledVector(hk, 0.3);
  swirl(fig, [tc.x, tc.y, tc.z + s * 0.47], dn.toArray(), fwd.toArray(), 0.3, 1.6, s); taper(fig, PALE, [0.05, 0.3, 0.6, 0.85].map((t) => { const p = v3(hip).clone().addScaledVector(hk, t).addScaledVector(fwd, -0.5 + t * 0.2); return [p.x, p.y, p.z + s * 0.2]; }), 0.04, { seg: 16, rad: 6 });
  ball(fig, DEEP, 0.33, knee); shell(fig, GOLD, 0.44, v3(knee).clone().addScaledVector(fwd, -0.1).toArray(), [0, 0, Math.atan2(fwd.y, fwd.x) + Math.PI / 2], { phi: 2.6, theta: 1.25, scale: [1, 1.15, 0.9], trim: PALE });
  feather(fig, PALE, 0.8, 0.14, v3(knee).clone().addScaledVector(fwd, -0.36).toArray(), [0, s > 0 ? Math.PI / 2 : -Math.PI / 2, 0], { bend: -0.1, blunt: 0.45 });
  lathe(fig, GOLD, knee, ankle, [[0, 0.28], [0.1, 0.35], [0.32, 0.27], [0.7, 0.19], [0.92, 0.22], [1, 0.2]]); ring(fig, PALE, knee, ankle, 0.12, 0.36, 0.042); ring(fig, PALE, knee, ankle, 0.52, 0.245, 0.035); ring(fig, PALE, knee, ankle, 0.9, 0.235, 0.04);
  const ka = v3(ankle).clone().sub(v3(knee)), f2 = ka.clone().cross(new THREE.Vector3(0, 0, 1)).normalize(), g = group(fig, v3(knee).clone().addScaledVector(ka, 0.16).addScaledVector(f2, -0.26).toArray()); g.quaternion.setFromUnitVectors(UP, ka.clone().normalize());
  feather(g, DEEP, ka.length() * 0.7, 0.17, [0, 0, 0], [0, s > 0 ? Math.PI / 2 : -Math.PI / 2, 0], { bend: 0.02, cup: 0.55, blunt: 0.4 });
  lathe(fig, DEEP, ankle, hoof, [[0, 0.2], [0.3, 0.25], [0.5, 0.21], [0.58, 0.31], [1, 0.44]]); ring(fig, PALE, ankle, hoof, 0.56, 0.32, 0.04);
  const back = f2.clone().negate(); for (let k = -1; k <= 1; k++) { const g2 = group(fig, [ankle[0] + back.x * 0.12, ankle[1] + back.y * 0.12, ankle[2] + k * 0.12]); feather(g2, k ? GOLD : PALE, 0.8 - Math.abs(k) * 0.15, 0.12, [0, 0, 0], [0, s * 0.2 + k * 0.5, Math.atan2(back.y, back.x) - Math.PI / 2 - 0.5], { bend: 0.3 }); }
}
leg([1.2, 4.85, 0.55], [2.5, 4.55, 0.6], [2.15, 3.15, 0.6], [1.65, 2.6, 0.6], 1);              // near fore: lifted high, the hoof tucked back
leg([1.15, 4.8, -0.55], [1.5, 2.95, -0.58], [1.35, 1.15, -0.58], [1.5, 0.2, -0.58], -1);
leg([-1.5, 4.85, 0.58], [-0.95, 3.15, 0.62], [-1.75, 1.4, 0.62], [-1.55, 0.2, 0.62], 1);
leg([-1.5, 4.85, -0.58], [-1.1, 3.1, -0.62], [-2.05, 1.45, -0.62], [-1.95, 0.2, -0.62], -1);

// ================= the archer =================
const up = group(fig, [1.2, BY + 0.6, 0], [0, 0, 0.15]); up.scale.setScalar(1.14);
lathe(up, GOLD, [0, -0.3, 0], [0, 1.25, 0], [[0, 0.92], [0.2, 0.8], [0.45, 0.58], [0.7, 0.52], [1, 0.6]], [0.86, 1.1]);
for (let k = 0; k < 3; k++) { const r = shadow(new THREE.Mesh(new THREE.TorusGeometry(0.56 + k * 0.03, 0.065, 8, 36), k % 2 ? GOLD : PALE)); r.rotation.x = Math.PI / 2; r.position.y = 0.5 + k * 0.26; r.scale.set(0.86, 1.1, 1); up.add(r); }
lathe(up, GOLD, [0, 1.15, 0], [0, 2.55, 0], [[0, 0.58], [0.25, 0.8], [0.6, 1.0], [0.85, 0.8], [1, 0.36]], [0.76, 1.16]);
for (const s of [-1, 1]) { ball(up, GOLD, 0.5, [0.36, 2.0, s * 0.44], [0.72, 0.84, 0.94]); taper(up, PALE, [[0.62, 1.48, s * 0.06], [0.56, 1.6, s * 0.5], [0.32, 1.72, s * 0.9]], 0.045, { seg: 12, rad: 6 }); swirl(up, [0.66, 2.04, s * 0.42], [0, 0, 1], [0, 1, 0], 0.22, 1.4, s); }
plate(up, DEEP, [[0, -0.42], [0.22, 0], [0, 0.42], [-0.22, 0]], 0.08, [0.72, 1.98, 0], [0, Math.PI / 2, 0]); ball(up, PALE, 0.1, [0.8, 1.98, 0]);
lathe(up, DEEP, [0, 2.45, 0], [0, 2.9, 0], [[0, 0.5], [0.4, 0.34], [1, 0.3]]);
for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { shell(up, k === 1 ? DEEP : GOLD, 0.5 + k * 0.09, [-0.02, 2.36 - k * 0.12, s * (0.9 + k * 0.1)], [s * (0.75 + k * 0.22), 0, 0], { phi: 3.0, theta: 1.05 + k * 0.08, scale: [1.1, 0.8, 1], trim: PALE });
  if (!k) { for (let j = 0; j < 3; j++) feather(up, GOLD, 1.5 - j * 0.3, 0.17, [-0.1 - j * 0.28, 2.78, s * 0.92], [s * (0.85 + j * 0.12), 0, 0.35 + j * 0.5], { bend: s * 0.14, blunt: 0.45 }); swirl(up, [0, 2.92, s * 1.0], [1, 0, 0], [0, 0.35, s], 0.24, 1.4, s); } }
// the helm: a faceplate, a crown of seven flame spikes, two great horns each side
const head = group(up, [0.08, 3.32, 0], [0, 0, -0.5]);
ball(head, GOLD, 0.5, [0, 0, 0], [0.96, 1.08, 0.9]); shell(head, DEEP, 0.54, [0.02, 0.02, 0], [0, Math.PI / 2, 0], { phi: 2.2, theta: 1.35, trim: PALE });
plate(head, PALE, [[0, 0.42], [0.2, 0.3], [0.26, -0.15], [0, -0.5], [-0.26, -0.15], [-0.2, 0.3]], 0.06, [0.47, -0.08, 0], [0, Math.PI / 2, 0]);
for (const [z, L, lean] of [[0, 2.3, 0.1], [0.17, 2.0, 0.16], [-0.17, 2.0, 0.16], [0.32, 1.55, 0.24], [-0.32, 1.55, 0.24], [0.44, 1.05, 0.32], [-0.44, 1.05, 0.32]]) taper(head, z ? GOLD : PALE, [[0.16, 0.34, z], [0.3, 0.34 + L * 0.4, z * 1.5], [0.22 - lean, 0.34 + L * 0.78, z * 1.9], [-lean * 1.6, 0.34 + L, z * 2.1]], (u) => 0.125 * Math.pow(1 - u, 0.7) + 0.012, { seg: 22, rad: 8 });
for (const s of [-1, 1]) { taper(head, GOLD, [[0, 0.1, s * 0.42], [-0.15, 0.55, s * 1.0], [-0.4, 1.35, s * 1.3], [-0.3, 2.2, s * 1.1], [-0.05, 2.7, s * 0.85]], (u) => 0.19 * Math.pow(1 - u, 0.75) + 0.012, { seg: 30, rad: 10 });
  taper(head, PALE, [[-0.1, 0, s * 0.44], [-0.5, 0.3, s * 0.95], [-1.0, 0.95, s * 1.1], [-1.15, 1.6, s * 0.9]], (u) => 0.15 * Math.pow(1 - u, 0.75) + 0.012, { seg: 24, rad: 10 });
  feather(head, GOLD, 0.6, 0.14, [0.2, -0.2, s * 0.44], [0, s * 0.2, Math.PI - 0.2], { bend: 0 }); }
// arms and bow in world space
const AIM = 0.95, d = [Math.cos(AIM), Math.sin(AIM), 0], n = [-Math.sin(AIM), Math.cos(AIM), 0], at = (o, a, b, z = 0) => [o[0] + d[0] * a + n[0] * b, o[1] + d[1] * a + n[1] * b, o[2] + z];
const SY = BY + 3.18, SL = [0.82, SY, 1.0], SR = [0.82, SY, -1.0], GRIP = at([0.82, SY, 0.38], 2.9, 0.15), NOCK = at(GRIP, -3.15, 0);
function arm(S, E, Hd) {
  lathe(fig, GOLD, S, E, [[0, 0.38], [0.5, 0.35], [1, 0.3]]); ball(fig, DEEP, 0.34, E); const o = v3(E).clone().sub(v3(S)).normalize(); shell(fig, GOLD, 0.4, E, [0, 0, 0], { phi: 6.2, theta: 1.1, trim: PALE }).quaternion.setFromUnitVectors(UP, o.clone().negate().add(new THREE.Vector3(0, 0, 0.6 * Math.sign(S[2]))).normalize());
  lathe(fig, GOLD, E, Hd, [[0, 0.3], [0.12, 0.43], [0.4, 0.37], [0.82, 0.25], [1, 0.23]]); ring(fig, PALE, E, Hd, 0.14, 0.44, 0.045); ring(fig, PALE, E, Hd, 0.5, 0.345, 0.035); ring(fig, PALE, E, Hd, 0.82, 0.265, 0.04);
  ball(fig, DEEP, 0.29, Hd, [1, 1, 1.15]); for (let k = 0; k < 4; k++) ball(fig, GOLD, 0.1, [Hd[0] + d[0] * 0.2 + n[0] * (k - 1.5) * 0.13, Hd[1] + d[1] * 0.2 + n[1] * (k - 1.5) * 0.13, Hd[2] + 0.12]);
}
arm(SL, at(SL, 1.5, 0.05, -0.22), GRIP); arm(SR, [-0.75, SY - 0.15, -1.45], NOCK);
const TOP = at(GRIP, -1.1, 3.5), BOT = at(GRIP, -1.1, -3.5);
taper(fig, GOLD, [at(TOP, 0.22, -0.3), at(TOP, 0.46, 0.12), at(TOP, 0.13, 0.32), TOP, at(GRIP, -0.22, 2.4), at(GRIP, 0.22, 1.15), GRIP, at(GRIP, 0.22, -1.15), at(GRIP, -0.22, -2.4), BOT, at(BOT, 0.13, -0.32), at(BOT, 0.46, -0.12), at(BOT, 0.22, 0.3)],
  (u) => 0.055 + 0.14 * Math.pow(Math.sin(Math.PI * u), 0.6), { seg: 140, rad: 10 });
{ const g = group(fig, GRIP, [0, 0, AIM - Math.PI / 2]); for (const q of [0, Math.PI]) { feather(g, PALE, 1.5, 0.18, [0.13, 0, 0], [0, Math.PI / 2, q], { bend: 0.1 }); for (const s of [-1, 1]) feather(g, GOLD, 0.8, 0.11, [0.1, q ? -0.6 : 0.6, 0], [0, Math.PI / 2 + s * 0.9, q + (q ? -1 : 1) * 0.5], { bend: 0.2 }); } ring(g, PALE, [0, -0.34, 0], [0, 0.34, 0], 0, 0.22, 0.05); ring(g, PALE, [0, -0.34, 0], [0, 0.34, 0], 1, 0.22, 0.05); }
fig.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([TOP, NOCK, BOT].map(v3)), STR));
const TIP = at(GRIP, 2.1, 0); lathe(fig, PALE, at(NOCK, -0.3, 0), TIP, [[0, 0.055], [1, 0.055]]);
lathe(fig, PALE, TIP, at(TIP, 1.3, 0), [[0, 0.07], [1, 0.01]]).geometry = new THREE.LatheGeometry([[0.08, 0], [0.34, 0.16], [0.22, 0.4], [0.005, 1.3]].map(([r, y]) => new THREE.Vector2(r, y)), 4);
{ const f = group(fig, at(NOCK, 0.25, 0), [0, 0, AIM - Math.PI / 2]); for (const a of [0, 2.09, 4.19]) feather(f, GOLD, 0.85, 0.12, [0, 0, 0], [0, a, Math.PI], { bend: 0.1, ridge: false }); }

// ================= the wings: a high arched bone, four rows, the long primaries sweeping down past the hocks =================
const wings = [-1, 1].map((s) => {
  const root = group(fig, [0.55, BY + 2.9, s * 0.48]), w = group(root); w.scale.z = s;
  const bone = [[0, 0, 0], [-0.55, 1.35, 0.15], [-1.9, 2.0, 0.38], [-3.4, 1.6, 0.65], [-4.5, 0.55, 0.9]], curve = new THREE.CatmullRomCurve3(bone.map(v3));
  taper(w, GOLD, bone, (u) => 0.32 - u * 0.2, { seg: 40 });
  const row = (nf, u0, u1, a0, a1, L0, L1, W, m, dz, bend, blunt) => { for (let i = 0; i < nf; i++) { const u = i / (nf - 1), p = curve.getPointAt(u0 + (u1 - u0) * u), ang = a0 + (a1 - a0) * Math.pow(u, 0.85), L = L0 + (L1 - L0) * Math.sin(u * Math.PI * 0.5);
    feather(w, typeof m === 'function' ? m(i) : m, L, W * (0.85 + 0.3 * u), [p.x, p.y, p.z + dz + i * 0.014], [0, 0, ang - Math.PI / 2], { bend, cup: 0.2, blunt }); } };
  row(15, 0.16, 1.0, 4.68, 4.12, 3.4, 6.4, 0.44, GOLD, 0, 0.045, 0.36);
  row(13, 0.12, 0.97, 4.64, 4.14, 2.4, 4.3, 0.42, SATIN, 0.11, 0.05, 0.36);
  row(11, 0.08, 0.94, 4.6, 4.16, 1.5, 2.6, 0.38, GOLD, 0.22, 0.06, 0.45);
  row(10, 0.04, 0.9, 4.55, 4.18, 0.9, 1.3, 0.32, SATIN, 0.33, 0.1, 0.5);
  return root;
});
const C = [-0.3, 8.3, 0];
export const meta = {
  en: 'SAGITTARIUS', zh: '射手座黄金圣衣', jp: '射手座の黄金聖衣 · サジタリアス', C, R: 33, base: [-0.6, 9.4, 7],
  glyph: [[[-0.6, -0.6], [0.6, 0.6]], [[0.08, 0.6], [0.6, 0.6], [0.6, 0.08]], [[-0.45, -0.02], [-0.02, -0.45]]],
  animate: (t, { spread }) => wings.forEach((w, k) => { const q = k ? 1 : -1; w.rotation.set(q * (0.16 + Math.sin(t * 1.1) * 0.025 + spread), q * -0.3, 0); }),
  // hand-cut shot list. b: start beat. T: look-at point (world). a: azimuth deg (90 = dead front). h: camera height above T. r: distance.
  shots: [
    { b: 0, T: [-0.5, 8.6, 0], a: [0, 14], h: [1, 1], r: [43, 38], mode: 'sil' },
    { b: 4, T: [0.9, 11.5, 0], a: [125, 119], h: [0.3, 0.3], r: [9.5, 9], mode: 'strobe' },
    { b: 5, T: [3.2, 13.7, 0.4], a: [30, 36], h: [-0.5, -0.5], r: [10, 9.6], mode: 'strobe' },
    { b: 6, T: [-2.6, 8.4, 2.4], a: [-48, -55], h: [1, 1], r: [15, 14.4], mode: 'strobe' },
    { b: 7, T: [2.1, 6.9, 0], a: [94, 90], h: [0, 0], r: [8.6, 8.3], mode: 'strobe' },
    { b: 7.5, T: [1.6, 2.7, 0], a: [42, 40], h: [-0.2, -0.2], r: [7.4, 7.2], mode: 'strobe' },
    { b: 8, T: C, a: [142, 118], h: [1.2, 2.6], r: [35, 32], f: 1.6 },
    { b: 12, T: [0.9, 11.7, 0], a: [132, 104], h: [0.6, 0.1], r: [10.5, 9.5] },
    { b: 14, T: [2.5, 12.6, 0.4], a: [18, 44], h: [-1.2, -0.3], r: [14, 13] },
    { b: 16, T: [-1.5, 8.4, 0], a: [-52, -112], h: [1.5, 4], r: [34, 31], f: 1.2 },
    { b: 20, T: [2, 6.8, 0], a: [106, 78], h: [0.2, 0.7], r: [10.5, 9.5] },
    { b: 22, T: [0.2, 3.7, 0], a: [36, 14], h: [-1.2, -0.7], r: [13.5, 12.5] },
    { b: 24, T: [-3.2, 3.9, 0], a: [-34, -26], h: [0.4, 0.4], r: [8.5, 8], f: 0.7 },
    { b: 25, T: [2.4, 6.1, 0.6], a: [44, 36], h: [0.2, 0.2], r: [8.6, 8], f: 0.7 },
    { b: 26, T: [1.1, 10.3, 1.1], a: [64, 56], h: [0.6, 0.6], r: [9, 8.4], f: 0.7 },
    { b: 27, T: [0.5, 13.5, 0], a: [104, 96], h: [1, 1], r: [8.6, 8.1], f: 0.7 },
    { b: 28, T: [4.1, 14.9, 0.4], a: [6, 14], h: [0, 0], r: [6.6, 6.2], f: 0.7 },
    { b: 29, T: [-3, 7.2, 3], a: [-24, -16], h: [0.4, 0.4], r: [11, 10.4], f: 0.7 },
    { b: 30, T: [-0.6, 1.0, 3.5], a: [-6, 6], h: [0.5, 0.5], r: [6.6, 6.2], f: 0.7 },
    { b: 31, T: [1.2, 11.3, 0], a: [94, 88], h: [0.2, 0.2], r: [6, 5.2], f: 0.7 },
    { b: 32, T: C, mode: 'step', f: 1.8 },
    { b: 40, T: [-0.3, 8.7, 0], a: [140, 126], h: [2, 2], r: [33, 37], f: 1.2, mode: 'end' },
  ],
};
