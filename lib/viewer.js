// Shared viewer for the 3D model pages: renderer, studio light, orbit controls, small mesh helpers.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
export { THREE };

export function createViewer({ bg = '#101418', floor = '#1a2028', cam = [6, 5, 11], look = [0, 3, 0], exposure = 1.05 } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(innerWidth, innerHeight);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = exposure;
  document.body.appendChild(renderer.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color(bg); scene.fog = new THREE.Fog(bg, 30, 70);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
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
