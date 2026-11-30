// Shared viewer for the 3D model pages: renderer, studio light, orbit controls, small mesh helpers.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { THREE };

/** The studio that plated gold needs to look like metal: dark warm walls, with bright strips and softboxes to reflect as hard streaks. Built from code, no image. */
function plateStudio() {
  const s = new THREE.Scene(), lit = (c, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) });
  const room = new THREE.Mesh(new THREE.BoxGeometry(60, 40, 60), new THREE.MeshBasicMaterial({ color: '#4a2c0c', side: THREE.BackSide })); room.position.y = 12; s.add(room);
  const panel = (w, h, d, x, y, z, c, k) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), lit(c, k)); m.position.set(x, y, z); s.add(m); };
  panel(26, 0.5, 26, 0, 31, 0, '#fff6e2', 5);                                   // ceiling softbox
  for (const [a, w, k] of [[0.6, 5, 16], [2.3, 3.5, 11], [3.9, 6, 9], [5.4, 2.5, 13]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 30, 0.5), lit('#fff1d6', k)); m.position.set(Math.sin(a) * 28, 13, Math.cos(a) * 28); m.lookAt(0, 13, 0); s.add(m); }   // tall softboxes: vertical streaks on limbs
  for (const [y, h, k] of [[2.5, 0.9, 5], [8.5, 1.4, 7], [15, 1.8, 5], [22, 2.4, 4]]) for (const q of [0, 1, 2, 3]) { const m = new THREE.Mesh(new THREE.BoxGeometry(34, h, 0.4), lit('#ffe2b0', k)); m.position.set(Math.sin(q * 1.5708) * 29.5, y, Math.cos(q * 1.5708) * 29.5); m.lookAt(0, y, 0); s.add(m); }   // horizontal strips: bands on plates
  panel(60, 0.4, 60, 0, -7.8, 0, '#7a4a14', 1.8);                               // warm floor bounce
  return s;
}
export function createViewer({ bg = '#101418', floor = '#1a2028', cam = [6, 5, 11], look = [0, 3, 0], exposure = 1.05 } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = exposure;
  document.body.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(bg); scene.fog = new THREE.Fog(bg, 30, 70);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new URLSearchParams(location.search).get('env') === 'room' ? new RoomEnvironment() : plateStudio(), 0.03).texture;
  const camera = new THREE.PerspectiveCamera(36, innerWidth / innerHeight, 0.1, 200); camera.position.set(...cam);
  const controls = new OrbitControls(camera, renderer.domElement); controls.target.set(...look); controls.enableDamping = true;
  controls.autoRotate = true; controls.autoRotateSpeed = 1.4; controls.minDistance = 4; controls.maxDistance = 40; controls.maxPolarAngle = Math.PI * 0.52;
  const key = new THREE.DirectionalLight('#fff4e0', 2.6); key.position.set(6, 12, 8); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -10, right: 10, top: 14, bottom: -4, near: 1, far: 40 }); key.shadow.bias = -0.0004; scene.add(key);
  const rim = new THREE.DirectionalLight('#8ab8ff', 1.4); rim.position.set(-8, 6, -8); scene.add(rim);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(40, 64), new THREE.MeshStandardMaterial({ color: floor, roughness: 0.9 }));
  ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
  addEventListener('keydown', (e) => { if (e.code === 'Space') controls.autoRotate = !controls.autoRotate; });
  const hooks = [], clock = new THREE.Clock();
  renderer.setAnimationLoop(() => { const t = clock.getElapsedTime(); for (const f of hooks) f(t); controls.update(); renderer.render(scene, camera); });
  return { THREE, renderer, scene, camera, controls, onFrame: (f) => hooks.push(f) };
}
export const mat = (color, { metal = 0.3, rough = 0.45, emissive = null, ei = 1 } = {}) => new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: rough, ...(emissive ? { emissive, emissiveIntensity: ei } : {}) });
const put = (m, p, r, parent) => { if (p) m.position.set(...p); if (r) m.rotation.set(...r); m.castShadow = m.receiveShadow = true; if (parent) parent.add(m); return m; };
export const box = (parent, m, [w, h, d], p, r, radius = 0.08) => put(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, Math.min(radius, w / 2.01, h / 2.01, d / 2.01)), m), p, r, parent);
export const cyl = (parent, m, [rt, rb, h], p, r, seg = 28) => put(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), m), p, r, parent);
export const ball = (parent, m, rad, p, scale) => { const s = put(new THREE.Mesh(new THREE.SphereGeometry(rad, 32, 24), m), p, null, parent); if (scale) s.scale.set(...scale); return s; };
export const cone = (parent, m, [rad, h], p, r, seg = 24) => put(new THREE.Mesh(new THREE.ConeGeometry(rad, h, seg), m), p, r, parent);
/** A flat shape (points [[x, y], ...]) extruded to a bevelled plate. */
export const plate = (parent, m, pts, depth, p, r, bevel = 0.03) => {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 12 }); g.translate(0, 0, -depth / 2);
  return put(new THREE.Mesh(g, m), p, r, parent);
};
export const group = (parent, p, r) => { const g = new THREE.Group(); if (p) g.position.set(...p); if (r) g.rotation.set(...r); parent.add(g); return g; };
