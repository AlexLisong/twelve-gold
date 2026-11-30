// Page entry: loads one cloth (?sign=leo), stands it on its plinth, lights it, and starts the showcase film when the page asks for it.
import { V, GOLD, BASE_H, taper, mat, shadow, group, THREE } from './sculpt.js';

export const SIGNS = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces'];
const Q = new URLSearchParams(location.search), sign = SIGNS.includes(Q.get('sign')) ? Q.get('sign') : 'sagittarius';
const { meta } = await import(`../signs/${sign}.js`);

// the plinth, with the sign drawn in gold strokes on both long sides
const [cx, w, d] = meta.base ?? [0, 9, 7];
const blk = shadow(new THREE.Mesh(new THREE.BoxGeometry(w, BASE_H, d), mat('#0c0c0f', { metal: 0.7, rough: 0.3 }))); blk.position.set(cx, BASE_H / 2, 0); V.scene.add(blk);
for (const s of [-1, 1]) { const g = group(V.scene, [cx, BASE_H / 2, s * (d / 2 + 0.03)], [0, s > 0 ? 0 : Math.PI, 0]); for (const st of meta.glyph ?? []) taper(g, GOLD, st.map(([x, y]) => [x, y, 0]), 0.05, { seg: Math.max(8, st.length * 6), rad: 6 }); }

const spot = new THREE.SpotLight('#ffe2b0', 420, 50, 0.5, 0.6, 1.4); spot.position.set(-9, 18, 11); spot.target.position.set(0, 6, 0); V.scene.add(spot, spot.target);
const kick = new THREE.PointLight('#ff9a3a', 60, 24); kick.position.set(7, 5, -7); V.scene.add(kick);
const fill = new THREE.PointLight('#ffd27a', 40, 26); fill.position.set(8, 9, 9); V.scene.add(fill);

const C = meta.C, R = meta.R ?? 33;
V.controls.target.set(C[0], C[1] - 1.5, C[2]); V.controls.maxDistance = 60; V.camera.position.set(C[0] - R * 0.4, C[1] + R * 0.06, R * 0.72);
if (Q.has('a')) { V.controls.autoRotate = false; const a = (Number(Q.get('a')) * Math.PI) / 180, r = Number(Q.get('r') || R * 0.85); V.camera.position.set(C[0] + Math.sin(a) * r, Number(Q.get('h') || C[1] + 1), C[2] + Math.cos(a) * r); }
V.onFrame((t) => meta.animate?.(t, { spread: 0, pulse: 0, beat: 0 }));
for (const id of ['title', 'sub', 'jp']) { const el = document.getElementById(id); if (el) el.textContent = { title: meta.en, sub: `GOLD CLOTH · ${meta.zh}`, jp: meta.jp }[id]; }
document.title = `${meta.en} · gold cloth`;
if (window.__show) (await import('./showcase.js')).start({ V, meta, kick, fill, sign });
window.__ready = true;
