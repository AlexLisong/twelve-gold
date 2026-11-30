// Showcase film for one gold cloth: a deterministic camera and light timeline cut on the beat (120 bpm, 48 beats, 24 s).
// frame(t) draws the exact frame for time t, so capture.py can step it at 30 fps. showcase.html?sign=leo&live plays it with the music.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

export const BPM = 120, BEAT = 60 / BPM, BEATS = 48, DUR = BEATS * BEAT;
import { BASE_H } from './sculpt.js';
/** The standard 22-shot cut for a cloth, built from its centre C, its full-shot distance R and its list of close-up points (model space). */
function autoShots(m) {
  const R = m.R, C = m.C, F = m.focus.map((f) => ({ T: [f.T[0], f.T[1] + BASE_H, f.T[2]], a: f.a, r: f.r, h: f.h ?? 0.3 })), f = (i) => F[i % F.length];
  const cu = (b, i, da, k, extra = {}) => ({ b, T: f(i).T, a: [f(i).a + da, f(i).a - da], h: [f(i).h, f(i).h], r: [f(i).r * k, f(i).r * k * 0.94], ...extra });
  return [
    { b: 0, T: C, a: [0, 14], h: [1, 1], r: [1.3 * R, 1.15 * R], mode: 'sil' },
    cu(4, 0, 3, 1, { mode: 'strobe' }), cu(5, 1, -3, 1, { mode: 'strobe' }), cu(6, 2, 3, 1, { mode: 'strobe' }), cu(7, 3, 2, 1, { mode: 'strobe' }), cu(7.5, 4, 1, 1, { mode: 'strobe' }),
    { b: 8, T: C, a: [142, 118], h: [1.2, 2.6], r: [1.06 * R, 0.97 * R], f: 1.6 },
    cu(12, 0, 14, 1.15), cu(14, 1, -13, 1.15),
    { b: 16, T: C, a: [-52, -112], h: [1.5, 4], r: [1.03 * R, 0.94 * R], f: 1.2 },
    cu(20, 2, 14, 1.15), cu(22, 3, 11, 1.15),
    ...Array.from({ length: 8 }, (_, k) => cu(24 + k, k + 4, k % 2 ? 4 : -4, 0.92, { f: 0.7 })),
    { b: 32, T: C, mode: 'step', f: 1.8 },
    { b: 40, T: [C[0], C[1] - 1.3, C[2]], a: [140, 126], h: [2, 2], r: [R, 1.12 * R], f: 1.2, mode: 'end' },
  ];
}
const lerp = (a, b, u) => a + (b - a) * u, clamp = (x) => Math.min(1, Math.max(0, x)), easeOut = (u) => 1 - Math.pow(1 - u, 3), rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export function start({ V, meta, kick, fill, sign }) {
  const SHOTS = meta.shots ?? autoShots(meta), R = meta.R ?? 33;
  const { renderer, scene, camera } = V; renderer.setAnimationLoop(null); V.controls.enabled = false; scene.fog = null; scene.traverse((o) => { if (o.geometry?.type === 'CircleGeometry') o.material.color.set('#040405'); });
  const size = renderer.getDrawingBufferSize(new THREE.Vector2());
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 }));
  composer.addPass(new RenderPass(scene, camera)); const bloom = new UnrealBloomPass(size.clone(), 0.12, 0.4, 1.0); composer.addPass(bloom); composer.addPass(new OutputPass());
  addEventListener('resize', () => { renderer.getDrawingBufferSize(size); composer.setSize(innerWidth, innerHeight); });
  const lights = []; scene.traverse((o) => { if (o.isLight) lights.push([o, o.intensity]); });
  const rim = lights.find(([o]) => o.isDirectionalLight && o.position.x < 0)[0];
  // stars far behind, and gold dust that rises round the figure
  { const n = 1400, p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = rnd(i) * 6.283, y = rnd(i + 0.5) * 0.9 + 0.02, r = 95; p.set([Math.cos(a) * r * Math.sqrt(1 - y * y), y * r, Math.sin(a) * r * Math.sqrt(1 - y * y)], i * 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: '#cfd8ff', size: 0.32, sizeAttenuation: true, transparent: true, opacity: 0.8, fog: false }))); }
  const DN = 420, dp = new Float32Array(DN * 3), dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(dp, 3));
  const dm = new THREE.PointsMaterial({ color: '#ffcf6a', size: 0.11, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }); scene.add(new THREE.Points(dg, dm));
  const $ = (id) => document.getElementById(id), title = $('title'), sub = $('sub'), jp = $('jp'), credit = $('credit'), fade = $('fade'), shade = $('shade');

  function frame(t) {
    t = Math.min(Math.max(t, 0), DUR - 1e-4); const beat = t / BEAT, phase = beat - Math.floor(beat);
    let i = SHOTS.length - 1; while (SHOTS[i].b > beat) i--; const s = SHOTS[i], end = i + 1 < SHOTS.length ? SHOTS[i + 1].b : BEATS, lb = beat - s.b, lt = lb * BEAT, u = lb / (end - s.b);
    let a, h, r, L = 1, flash = (s.f ?? 0.9) * 0.45 * Math.exp(-lt * 9);
    if (s.mode === 'step') { const k = Math.floor(lb), fr = lb - k; a = 140 + 45 * (k + easeOut(clamp(fr * 1.6))); h = lerp(-0.103 * R, 0.091 * R, u); r = lerp(0.97 * R, 1.03 * R, u); flash += 0.25 * Math.exp(-fr * BEAT * 10); }
    else { const v = 0.3 * easeOut(clamp(u * 4)) + 0.7 * u; a = lerp(s.a[0], s.a[1], v); h = lerp(s.h[0], s.h[1], v); r = lerp(s.r[0], s.r[1], v); }
    if (s.mode === 'sil') { L = 0.012 + 0.03 * u; flash = 0; } else if (s.mode === 'strobe') { L = 1.15 * Math.exp(-lt * 5.5); flash = 0; } else r *= 1 + 0.07 * Math.exp(-lt * 8);
    const ar = (a * Math.PI) / 180; camera.position.set(s.T[0] + Math.sin(ar) * r, s.T[1] + h, s.T[2] + Math.cos(ar) * r); camera.lookAt(s.T[0], s.T[1], s.T[2]);
    if (window.__look) { const [x, y, z, la, lr, lh] = window.__look, q = (la * Math.PI) / 180; camera.position.set(x + Math.sin(q) * lr, y + lh, z + Math.cos(q) * lr); camera.lookAt(x, y, z); }  // tools/look.py
    const pulse = beat >= 8 && beat < 44 ? Math.exp(-phase * BEAT * 7) : 0;
    for (const [o, base] of lights) o.intensity = base * L; rim.intensity = 1.4 * Math.max(L, s.mode === 'sil' ? 1.6 : 0); kick.intensity = 60 * L * (1 + 2.2 * pulse); fill.intensity = 40 * L * (1 + 0.8 * pulse);
    scene.environmentIntensity = Math.max(0.01, L); renderer.toneMappingExposure = 0.84 * (1 + flash); bloom.strength = 0.07 + 0.05 * pulse + 0.2 * flash;
    const spread = beat >= 16 && beat < 20 ? 0.3 * Math.exp(-(beat - 16) * BEAT * 1.4) : beat >= 32 ? 0.1 * pulse + (beat >= 44 ? 0.26 * Math.exp(-(beat - 44) * BEAT * 1.2) : 0) : 0;
    meta.animate?.(t, { spread, pulse, beat });
    for (let k = 0; k < DN; k++) { const a0 = rnd(k) * 6.283 + t * 0.05 * (rnd(k + 9) - 0.5), rr = 2 + rnd(k + 1) * 9, y = (rnd(k + 2) * 16 + t * (0.25 + rnd(k + 3) * 0.6)) % 16; dp.set([Math.cos(a0) * rr + Math.sin(t * 0.7 + k) * 0.25, 1 + y, Math.sin(a0) * rr + Math.cos(t * 0.6 + k * 1.3) * 0.25], k * 3); }
    dg.attributes.position.needsUpdate = true; dm.opacity = 0.9 * clamp(Math.max(L, 0.15));
    const tb = beat - 40; shade.style.opacity = clamp(tb / 1.2); title.style.opacity = clamp(tb / 0.6); title.style.letterSpacing = `${lerp(0.36, 0.2, easeOut(clamp(tb / 6)))}em`; sub.style.opacity = clamp((tb - 2) / 0.6); jp.style.opacity = clamp((tb - 3) / 0.6); credit.style.opacity = 0.85 * clamp((tb - 4) / 0.6);
    fade.style.opacity = Math.max(clamp(1 - t / 0.5), clamp((beat - 46.6) / 1.4));
    composer.render();
  }
  window.__frame = (t) => new Promise((res) => { frame(t); requestAnimationFrame(() => res(true)); });
  window.__dur = DUR; window.__cam = camera;
  if (new URLSearchParams(location.search).has('live')) {
    const audio = new Audio(`./out/${sign}.wav`), go = $('go'); go.style.display = 'grid'; frame(9 * BEAT);
    go.onclick = () => { go.style.display = 'none'; audio.currentTime = 0; audio.play(); const loop = () => { frame(audio.currentTime); if (!audio.ended) requestAnimationFrame(loop); else go.style.display = 'grid'; }; loop(); };
  } else frame(0);
}
