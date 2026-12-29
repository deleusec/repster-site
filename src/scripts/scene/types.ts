import type { Camera, PerspectiveCamera, Scene, WebGLRenderer } from 'three';

export interface Input {
  /** Seconds since the last frame. */
  dt: number;
  /** 0 when the stage enters the viewport from below, 1 when it leaves at the top. */
  scroll: number;
  /** Pointer position over the page, -1 to 1. Stays at 0 on touch screens. */
  pointer: { x: number; y: number };
}

export interface Act {
  scene: Scene;
  camera: PerspectiveCamera & Camera;
  layout(aspect: number): void;
  /** Puts the act in the exact pose of its poster image. */
  pose(): void;
  /** Starts the entrance. */
  enter(): void;
  /** Advances the act; returns false once nothing moves any more. */
  update(input: Input): boolean;
}

export type CreateAct = (renderer: WebGLRenderer) => Promise<Act>;

export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const clamp = (x: number) => Math.min(1, Math.max(0, x));
export const easeOut = (x: number) => 1 - (1 - clamp(x)) ** 4;
/** Frame-rate independent smoothing. */
export const damp = (a: number, b: number, speed: number, dt: number) => lerp(a, b, 1 - Math.exp(-speed * dt));
