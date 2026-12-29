// The black glass slab shared by the phone and the app icon. Colours are display values.
import * as THREE from 'three';

export interface GlassOptions { width: number; height: number; radius: number; depth: number }

export function roundedShape(w: number, h: number, r: number) {
  const s = new THREE.Shape(), x = w / 2, y = h / 2;
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0);
  s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2);
  s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
  s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, 1.5 * Math.PI);
  return s;
}

const vertexShader = `varying vec3 n,ln,wp,lp,vd;
void main(){lp=position;ln=normal;vec4 q=modelMatrix*vec4(position,1.);wp=q.xyz;n=normalize(mat3(modelMatrix)*normal);vd=normalize(cameraPosition-q.xyz);gl_Position=projectionMatrix*viewMatrix*q;}`;

const fragmentShader = `precision highp float;
varying vec3 n,ln,wp,lp,vd;uniform vec3 lamp;uniform vec3 size;uniform vec2 sweep;
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){
  vec3 N=normalize(n),rose=vec3(.957,.247,.369),white=vec3(1.);
  float up=lp.y/size.y+.5,spill=exp(-length(wp-lamp)*.95);
  // face: faint white from the top, rose from the lamp, a soft window reflection
  vec3 c=white*mix(.012,.06,up*up)+rose*spill*.30*(.35+.65*up);
  vec3 rf=reflect(-vd,N);c+=white*smoothstep(0.,.5,rf.y+.25*rf.x)*.05;
  float side=1.-smoothstep(.5,.98,abs(normalize(ln).z));
  c=mix(c,(white*.10+rose*spill*.9)*(.25+.75*up)*1.2,side);
  // lit edge, brightest at the top like the app's cards
  float line=smoothstep(.011,.003,abs(box(lp.xy,size.xy*.5,size.z)));
  c+=vec3(1.,.86,.88)*line*(pow(max(up,0.),2.4)*1.05+.07)*1.1;
  // a reflection gliding along the edge during the entrance
  float g=(up-sweep.x)*5.;c+=vec3(1.,.8,.84)*exp(-g*g)*sweep.y*max(line,side*.8);
  c+=(hash(gl_FragCoord.xy)-.5)/200.;gl_FragColor=vec4(c,1.);
}`;

export function createGlass({ width: w, height: h, radius: r, depth: d }: GlassOptions) {
  const geometry = new THREE.ExtrudeGeometry(roundedShape(w - 0.02, h - 0.02, r - 0.01), {
    depth: d - 0.02, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 5, curveSegments: 32,
  });
  geometry.translate(0, 0, -d + 0.01);
  const uniforms = {
    lamp: { value: new THREE.Vector3() },
    size: { value: new THREE.Vector3(w, h, r) },
    sweep: { value: new THREE.Vector2(0, 0) },
  };
  const group = new THREE.Group();
  group.add(new THREE.Mesh(geometry, new THREE.ShaderMaterial({ vertexShader, fragmentShader, uniforms })));
  return { group, uniforms };
}
