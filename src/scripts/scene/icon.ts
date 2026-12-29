// The app icon as an object: a raised white mark on a block of black glass.
import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { LOGO_PATH } from '../../logo';
import { roundedShape } from './glass';
import { studio } from './studio';
import { clamp, damp, easeOut, lerp, type CreateAct } from './types';

const SIZE = 1.6, DEPTH = 0.3, REST = { x: -0.14, y: 0.44 };

export const createIcon: CreateAct = async (renderer) => {
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(24, 1.25, 0.1, 100);
  camera.position.set(0, 0, 6.2);
  scene.environment = studio(renderer, 5); scene.environmentIntensity = 0.9;

  const block = new THREE.ExtrudeGeometry(roundedShape(SIZE - 0.08, SIZE - 0.08, 0.34), { depth: DEPTH - 0.08, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 10, curveSegments: 40 });
  block.translate(0, 0, -DEPTH / 2 + 0.04);
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x14070b, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.06, reflectivity: 0.6 });

  const svg = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${LOGO_PATH}"/></svg>`);
  const mark = new THREE.ExtrudeGeometry(svg.paths.flatMap((p) => p.toShapes()), { depth: 2.6, bevelEnabled: true, bevelSize: 0.16, bevelThickness: 0.22, bevelOffset: -0.16, bevelSegments: 4, curveSegments: 8 });
  const k = (SIZE * 0.72) / 28;
  mark.translate(-14, -10, 0);
  mark.rotateX(Math.PI); // SVG y points down
  mark.translate(0, 0, 2.6);
  mark.scale(k, k, k);
  const white = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.28, clearcoat: 0.6, clearcoatRoughness: 0.15, emissive: 0xffffff, emissiveIntensity: 0.22 });

  const group = new THREE.Group(), logo = new THREE.Mesh(mark, white);
  logo.position.z = DEPTH / 2 - 0.01;
  logo.castShadow = true;
  const body = new THREE.Mesh(block, glass);
  body.receiveShadow = true;
  group.add(body, logo);
  scene.add(group);

  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(-1.6, 3, 4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 5; key.shadow.bias = -0.0005;
  Object.assign(key.shadow.camera, { left: -1.4, right: 1.4, top: 1.4, bottom: -1.4, near: 1, far: 9 });
  const rose = new THREE.PointLight('#f43f5e', 9);
  rose.position.set(-1.6, 0.8, 1.6);
  scene.add(key, rose);

  const now = { ...REST, lift: 0 };
  const apply = () => { group.rotation.set(now.x, now.y, 0); group.position.y = now.lift; };
  return {
    scene, camera,
    layout: apply,
    pose() { Object.assign(now, REST, { lift: 0 }); apply(); },
    enter() {},
    update({ dt, scroll, pointer }) {
      // turns with the scroll, then settles facing the visitor
      const p = easeOut((scroll - 0.12) / 0.42) ** 1.5 * clamp((scroll - 0.1) * 8);
      const x = lerp(0.35, REST.x, p) + pointer.y * 0.14, y = lerp(-2.1, REST.y, p) + pointer.x * 0.3, lift = lerp(-0.12, 0, p);
      now.x = damp(now.x, x, 5, dt); now.y = damp(now.y, y, 5, dt); now.lift = damp(now.lift, lift, 5, dt);
      apply();
      return Math.abs(now.x - x) + Math.abs(now.y - y) > 0.001;
    },
  };
};
