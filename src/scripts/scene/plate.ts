// A loaded bar whose outer plate is the rest timer: scrolling empties the ring, and the camera drifts enough to show the bar on both sides of the plates.
import * as THREE from 'three';
import { studio } from './studio';
import { clamp, damp, lerp, type CreateAct } from './types';

const ROSE = '#F43F5E', RING = { x: 0.5915, inner: 0.1855, outer: 0.2085 }, POSTER = { left: 0.6, turn: 0, azimuth: 0.56, height: 0.2 }, DISTANCE = 1.46;

const random = (seed: number) => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;

/** Rubber with ground-up flecks in it, like a gym floor. */
function crumb(base: string, flecks: string[], count: number, seed: number, repeat: [number, number]) {
  const c = document.createElement('canvas'), g = c.getContext('2d')!, r = random(seed);
  c.width = c.height = 1024;
  g.fillStyle = base; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < count; i++) {
    const x = r() * 1024, y = r() * 1024, s = 1.5 + r() * r() * 7, a = r() * 6.3;
    g.fillStyle = flecks[(r() * flecks.length) | 0]; g.globalAlpha = 0.35 + r() * 0.65; g.beginPath();
    for (let j = 0; j < 5; j++) { const b = a + j * 1.257, q = s * (0.5 + r() * 0.7); g.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); }
    g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); t.anisotropy = 8;
  return t;
}

function label(font: string) {
  const c = document.createElement('canvas'), g = c.getContext('2d')!;
  c.width = c.height = 1536; g.scale(1.5, 1.5); g.translate(512, 512);
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const turn of [0, Math.PI]) {
    g.save(); g.rotate(turn); g.font = `800 236px ${font}`; g.letterSpacing = '-8px'; g.fillText('20', -4, -254); g.restore();
    g.save(); g.rotate(turn + Math.PI / 2); g.font = `700 104px ${font}`; g.fillText('KG', 0, -262); g.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** The ring and its glow, both cut at the same angle, clockwise from noon. */
function ring(left: { value: number }) {
  const vertexShader = 'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
  const common = `precision highp float;varying vec2 p;uniform float left;const float T=6.28318531;const vec3 rose=vec3(.957,.247,.369);
    float along(){float a=mod(atan(p.x,p.y)+T,T),e=left*T;return a<e?min(a,e-a):-min(a-e,T-a);}`;
  const core = new THREE.Mesh(
    new THREE.RingGeometry(RING.inner, RING.outer, 180),
    new THREE.ShaderMaterial({ uniforms: { left }, vertexShader, fragmentShader: `${common}
      void main(){float w=fwidth(p.x)+fwidth(p.y);gl_FragColor=vec4(mix(vec3(.012),rose*1.03,smoothstep(-w,w,along()*.197)),1.);}` }),
  );
  const glow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.9, 0.9),
    new THREE.ShaderMaterial({
      uniforms: { left }, transparent: true, depthWrite: false,
      // tested a little in front of the plate: the glow spreads over its rim but stays behind the bar
      vertexShader: `varying vec2 p;void main(){p=position.xy;vec4 q=modelViewMatrix*vec4(position,1.),f=projectionMatrix*(q+vec4(0.,0.,.05,0.));
        gl_Position=projectionMatrix*q;gl_Position.z=f.z/f.w*gl_Position.w;}`,
      // adds light without adding opacity, so the glow falls on the page itself
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
      fragmentShader: `${common}
        float soft(float x){return tanh(clamp(.85*x,-9.,9.));} // tanh overflows on large values and leaves a hole in the glow
        float band(float d,float h,float s){return .5*(soft((h+d)/s)+soft((h-d)/s))*(.5+.5*soft(along()*.197/s));}
        void main(){float d=abs(length(p)-.197),g=.5*band(d,.0094,.0044)+.5*band(d,.0158,.0144)+.34*band(d,.032,.0375);
        g*=smoothstep(0.,.03,left)*smoothstep(.33,.24,length(p));gl_FragColor=vec4(rose*g,0.);}`,
    }),
  );
  const group = new THREE.Group();
  core.position.z = -0.0004; group.add(core, glow);
  group.rotation.y = Math.PI / 2; group.position.x = RING.x;
  return group;
}

export const createPlate: CreateAct = async (renderer) => {
  const font = getComputedStyle(document.body).fontFamily;
  await Promise.allSettled([document.fonts.load(`800 40px ${font}`), document.fonts.load(`700 40px ${font}`)]);
  renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(22, 1, 0.05, 60);
  scene.fog = new THREE.Fog(0x010101, 1.55, 2.25); // the bar runs off into the dark
    scene.environment = studio(renderer); scene.environmentIntensity = 0.8;
  const key = new THREE.SpotLight(0xffffff, 34, 0, 0.6, 0.6);
  key.position.set(1.1, 3.2, 2); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 5; key.shadow.bias = -0.0004;
  const back = new THREE.SpotLight(0xffffff, 26, 0, 0.7, 0.8);
  back.position.set(-1.6, 1.6, -2.2);
  const rim = new THREE.PointLight(ROSE, 4);
  rim.position.set(-1.3, 0.8, -1.1);
  scene.add(key, key.target, back, back.target, rim);

  const rough = crumb('#8c8c8c', ['#b8b8b8', '#707070', '#d0d0d0'], 5000, 5, [6, 2]);
  rough.colorSpace = THREE.NoColorSpace;
  const steel = new THREE.MeshStandardMaterial({ color: 0xc9c9ce, metalness: 1, roughness: 0.22 });
  const rubber = new THREE.MeshPhysicalMaterial({
    map: crumb('#141415', ['#2b2b2d', ROSE, '#3a3a3d', '#1d1d1f'], 1500, 4, [6, 1.2]), roughnessMap: rough, roughness: 0.75, bumpMap: rough, bumpScale: 0.25,
  });

  const lathe = (pts: number[][], material: THREE.Material) => {
    const m = new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 96), material);
    m.rotation.z = -Math.PI / 2; m.castShadow = m.receiveShadow = true;
    return m;
  };
  const rod = (r: number, l: number, x: number, material: THREE.Material) => {
    const e = Math.min(0.006, l / 4), m = lathe([[0, -l / 2], [r - e, -l / 2], [r, -l / 2 + e], [r, l / 2 - e], [r - e, l / 2], [0, l / 2]], material);
    m.position.x = x;
    return m;
  };
  const text = label(font), h = 0.036;
  const print = new THREE.MeshPhysicalMaterial({ map: text, transparent: true, roughness: 0.45, emissive: 0xffffff, emissiveMap: text, emissiveIntensity: 0.45, polygonOffset: true, polygonOffsetFactor: -2 });
  const plate = (x: number) => {
    const g = new THREE.Group();
    g.add(lathe([[0.026, -h], [0.062, -h], [0.068, -h + 0.012], [0.165, -h + 0.012], [0.172, -h], [0.218, -h], [0.225, -h + 0.007], [0.225, h - 0.007], [0.218, h], [0.172, h], [0.165, h - 0.012], [0.068, h - 0.012], [0.062, h], [0.026, h]], rubber));
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.053, 0.006, 64), steel);
    hub.rotation.z = Math.PI / 2; hub.position.x = h + 0.001; hub.castShadow = true;
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.225, 96), print);
    face.rotation.y = Math.PI / 2; face.position.x = h - 0.0112;
    g.add(hub, face); g.position.x = x;
    return g;
  };

  const bar = new THREE.Group(), turning = new THREE.Group(), left = { value: POSTER.left };
  turning.add(plate(0.554), plate(0.474));
  const light = new THREE.PointLight(ROSE, 0);
  light.position.set(0.95, 0, 0);
  bar.add(rod(0.0155, 1, 0, steel), rod(0.035, 0.03, 0.42, steel), rod(0.0252, 0.42, 0.64, steel), rod(0.0205, 0.008, 0.853, rubber), turning, ring(left), light);
  bar.position.y = 0.285;
  scene.add(bar);

  const now = { ...POSTER }, target = new THREE.Vector3(0.57, 0.285, 0);
  const apply = () => {
    left.value = now.left; turning.rotation.x = now.turn; light.intensity = 0.24 * (0.06 + 0.94 * now.left);
    camera.position.set(target.x + Math.cos(now.azimuth) * DISTANCE, target.y + now.height, Math.sin(now.azimuth) * DISTANCE);
    camera.lookAt(target);
  };
  return {
    scene, camera,
    layout(aspect) {
      // wide stages keep the left side for the text
      if (aspect > 1.2) camera.setViewOffset(aspect, 1, -0.292, 0, aspect, 1); else camera.clearViewOffset();
      apply();
    },
    pose() { Object.assign(now, POSTER); apply(); },
    enter() {},
    update({ dt, scroll, pointer }) {
      const k = clamp((scroll - 0.15) / 0.7), goal = {
        left: lerp(1, 0.12, clamp((scroll - 0.25) / 0.5)), turn: lerp(0.5, -0.5, k),
        azimuth: lerp(0.82, 0.3, k) + pointer.x * 0.04, height: lerp(0.33, 0.07, k) - pointer.y * 0.03,
      };
      let rest = 0;
      for (const key of ['left', 'turn', 'azimuth', 'height'] as const) { now[key] = damp(now[key], goal[key], 6, dt); rest += Math.abs(now[key] - goal[key]); }
      apply();
      return rest > 0.001;
    },
  };
};
