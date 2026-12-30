import * as THREE from 'three';
import { createGlass, roundedShape } from './glass';
import { clamp, damp, easeOut, lerp, type CreateAct } from './types';

const SCREENS = import.meta.glob<string>('../../assets/images/*/screen-session.png', { query: '?url', import: 'default' });
const W = 0.954, H = 2, REST = { rx: -0.05, ry: 0.27 }, DURATION = 1.9;

export const createPhone: CreateAct = async (renderer) => {
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1.6, 0.1, 100);
  camera.position.set(0, 0, 4.6);

  const { group, uniforms } = createGlass({ width: W, height: H, radius: 0.143, depth: 0.09 });
  const sw = (W * 390) / 414, sh = (H * 844) / 868;
  const geometry = new THREE.ShapeGeometry(roundedShape(sw, sh, 0.115), 32);
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < position.count; i++) uv.setXY(i, position.getX(i) / sw + 0.5, position.getY(i) / sh + 0.5);
  const map = await new THREE.TextureLoader().loadAsync(await SCREENS[`../../assets/images/${document.documentElement.lang}/screen-session.png`]());
  map.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const screen = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ map }));
  screen.position.z = 0.004;
  group.add(screen);
  scene.add(group);

  const halo = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 26),
    new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 u;float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
        void main(){float q=max(0.,1.-length(u));gl_FragColor=vec4(vec3(.957,.18,.33)*q*q*q*.07+(hash(gl_FragCoord.xy)-.5)/220.,1.);}`,
    }),
  );
  halo.renderOrder = -1;
  scene.add(halo);

  const base = new THREE.Vector3();
  let time = DURATION, px = 0, py = 0, tall = false, turn = 0;

  const apply = () => {
    const k = easeOut(time / DURATION);
    group.rotation.set(REST.rx + py * 0.035 + lerp(0.1, 0, k), REST.ry + px * 0.07 + lerp(0.95, 0, k) - turn * 0.5, 0);
    group.position.set(base.x, base.y - lerp(0.14, 0, k), base.z + turn * 0.35);
    uniforms.sweep.value.set(lerp(-0.2, 1.3, k), Math.sin(Math.PI * k) * 0.9);
  };

  return {
    scene, camera,
    layout(aspect) {
      const wide = aspect > 1;
      tall = !wide;
      camera.fov = wide ? 26 : 27;
      camera.lookAt(0, 0, 0);
      base.set(wide ? 0.82 : 0.02, wide ? -0.33 : -0.2, 0.1);
      uniforms.lamp.value.copy(base).add(new THREE.Vector3(-0.6, 0.7, -0.1));
      const toward = new THREE.Vector3(base.x - 0.1, base.y + 0.35, base.z).sub(camera.position);
      halo.position.copy(camera.position).addScaledVector(toward, 3.6);
      halo.quaternion.copy(camera.quaternion);
      apply();
    },
    pose() { time = DURATION; px = py = turn = 0; apply(); },
    enter() { time = 0; apply(); },
    update({ dt, scroll, pointer }) {
      time = Math.min(DURATION, time + dt);
      px = damp(px, pointer.x, 3, dt); py = damp(py, pointer.y, 3, dt);
      // no pointer on a phone: the scroll turns the object instead, and brings it closer
      const goal = tall ? clamp((scroll - 0.38) / 0.45) : 0;
      turn = damp(turn, goal, 7, dt);
      apply();
      return time < DURATION || Math.abs(turn - goal) > 0.001 || Math.abs(px - pointer.x) + Math.abs(py - pointer.y) > 0.002;
    },
  };
};
