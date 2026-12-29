import * as THREE from 'three';

/** A photo studio to reflect: one big softbox above, two strips, a low front fill, and an optional rose panel. */
export function studio(renderer: THREE.WebGLRenderer, rose = 0) {
  const env = new THREE.Scene();
  env.background = new THREE.Color(0x020202);
  const softbox = (k: number, x: number, y: number, z: number, w: number, h: number, color = '#fff') => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(k), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m);
  };
  softbox(8, 0, 5, 1, 6, 2.2); softbox(5, 5, 1.6, 2.5, 0.7, 5); softbox(5, -5, 1.4, 1, 0.7, 5); softbox(1.1, 0, 0.4, 6, 7, 1.2); softbox(3, 0, 2, -5, 7, 0.7);
  if (rose) softbox(rose, -3.5, 1.5, 4, 3, 3, '#f43f5e');
  const pmrem = new THREE.PMREMGenerator(renderer), { texture } = pmrem.fromScene(env, 0.015);
  pmrem.dispose();
  return texture;
}
