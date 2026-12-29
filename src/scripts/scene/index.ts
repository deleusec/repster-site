import { WebGLRenderer } from 'three';
import { createIcon } from './icon';
import { createPhone } from './phone';
import { createPlate } from './plate';
import { clamp, type CreateAct, type Input } from './types';

const ACTS: Record<string, CreateAct> = { phone: createPhone, plate: createPlate, icon: createIcon };

/** Renders the poster pose; used by scripts/posters.mjs so images and 3D always match. */
export async function still(name: string, width: number, height: number) {
  const canvas = document.createElement('canvas'), renderer = new WebGLRenderer({ canvas, antialias: true });
  renderer.setClearColor(0, 1); renderer.setSize(width, height, false);
  const act = await ACTS[name](renderer);
  act.camera.aspect = width / height; act.layout(width / height); act.camera.updateProjectionMatrix(); act.pose();
  renderer.render(act.scene, act.camera);
  const url = canvas.toDataURL('image/jpeg', 0.95);
  renderer.dispose();
  return url;
}

/** Brings one stage to life. Rejects, leaving the poster in place, when the device cannot draw it well. */
export async function mount(stage: HTMLElement) {
  const canvas = stage.querySelector('canvas')!;
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, failIfMajorPerformanceCaveat: true, powerPreference: 'low-power' });
  renderer.setClearColor(0, stage.dataset.scene === 'phone' ? 1 : 0);
  const act = await ACTS[stage.dataset.scene!](renderer);

  const input: Input = { dt: 0, scroll: 0.5, pointer: { x: 0, y: 0 } };
  let visible = false, frame = 0, last = 0;
  const draw = () => renderer.render(act.scene, act.camera);
  const tick = (now: number) => {
    input.dt = Math.min(0.05, (now - last) / 1000); last = now;
    const moving = act.update(input);
    draw();
    frame = visible && moving ? requestAnimationFrame(tick) : 0;
  };
  // draws only while something moves, so a still page costs nothing
  const wake = () => { if (visible && !frame && stage.dataset.live) { last = performance.now(); frame = requestAnimationFrame(tick); } };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = stage;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h, false);
    act.camera.aspect = w / h; act.layout(w / h); act.camera.updateProjectionMatrix();
    draw();
  };
  const scroll = () => { const r = stage.getBoundingClientRect(); input.scroll = clamp((innerHeight - r.top) / (innerHeight + r.height)); wake(); };

  act.pose(); resize();
  await renderer.compileAsync(act.scene, act.camera);
  new ResizeObserver(resize).observe(stage);
  addEventListener('scroll', scroll, { passive: true });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches)
    addEventListener('pointermove', (e) => { input.pointer.x = (e.clientX / innerWidth) * 2 - 1; input.pointer.y = (e.clientY / innerHeight) * 2 - 1; wake(); }, { passive: true });
  canvas.addEventListener('webglcontextlost', () => { visible = false; delete stage.dataset.live; });

  // Nobody has seen the poster yet: play the entrance. Otherwise take over from it without a jump.
  const poster = stage.querySelector('img');
  const seen = () => { const r = stage.getBoundingClientRect(); return r.top < innerHeight * 0.85 && r.bottom > 0 && (!poster || +getComputedStyle(poster).opacity > 0.02); };
  let entered = seen();
  if (!entered) { act.enter(); draw(); }
  stage.dataset.live = 'true';
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) scroll(); else { cancelAnimationFrame(frame); frame = 0; } }).observe(stage);
  // hold the first frame of the entrance until a good part of the stage is on screen
  if (!entered && stage.dataset.scene === 'phone') {
    const hold = act.update; act.update = () => false;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { act.update = hold; entered = true; io.disconnect(); wake(); } }, { threshold: 0.3 });
    io.observe(stage);
  }
}
