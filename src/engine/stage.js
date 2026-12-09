/**
 * The 3D stage: renderer, post-processing, camera shots, and the game clock
 * (a scheduler whose waits and tweens run in game time, so fast-forward and
 * scripted test runs advance everything together).
 */
import {
  ACESFilmicToneMapping, HalfFloatType, PCFShadowMap, PerspectiveCamera, Scene, Vector2, Vector3,
  WebGLRenderTarget, WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

/** Waits and tweens measured in game seconds. */
export class Scheduler {
  constructor() { this.time = 0; this.tasks = []; }

  /** Advances game time and runs due tasks. */
  update(dt) {
    this.time += dt;
    const due = [];
    for (const t of this.tasks) {
      const k = t.duration <= 0 ? 1 : Math.min(1, (this.time - t.start) / t.duration);
      t.fn?.(k);
      if (k >= 1) due.push(t);
    }
    if (due.length) {
      this.tasks = this.tasks.filter((t) => !due.includes(t));
      for (const t of due) t.resolve();
    }
  }

  /** Resolves after `sec` game seconds. */
  wait(sec) { return this.tween(sec, null); }

  /** Calls `fn(k)` with k going 0..1 over `sec` game seconds. */
  tween(sec, fn) {
    return new Promise((resolve) => this.tasks.push({ start: this.time, duration: sec, fn, resolve }));
  }
}

const SHOTS = {
  wide: { pos: [0, 2.7, 8.6], target: [0, 1.0, 0] },
  close: { pos: [0, 1.75, 5.4], target: [0, 0.85, 0.4] },
  meet: { pos: [0.2, 1.9, 6.2], target: [0.05, 0.85, 0.4] },
  door: { pos: [1.4, 2.0, 6.6], target: [1.6, 0.9, -0.8] },
  party: { pos: [0, 3.2, 9.4], target: [0, 1.0, -0.2] },
};

/**
 * Creates the stage on a canvas.
 * @param {HTMLCanvasElement} canvas
 * @param {object} render `config.render`
 */
export function createStage(canvas, render) {
  const renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, render.maxPixelRatio));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = render.exposure;

  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1, 0.1, 60);
  camera.position.set(...SHOTS.wide.pos);
  const controls = new OrbitControls(camera, canvas);
  controls.target.set(...SHOTS.wide.target);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 3.5;
  controls.maxDistance = 14;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.minAzimuthAngle = -Math.PI * 0.3;
  controls.maxAzimuthAngle = Math.PI * 0.3;

  const composer = new EffectComposer(renderer, new WebGLRenderTarget(1, 1, { samples: 4, type: HalfFloatType }));
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new Vector2(1, 1), render.bloomStrength, render.bloomRadius, render.bloomThreshold));
  composer.addPass(new OutputPass());

  const shot = { from: null, to: null, k: 1, duration: 1, widen: 1 };
  const tmpA = new Vector3(), tmpB = new Vector3(), tmpP = new Vector3();

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // narrow windows pull the camera back so the room still fits
    shot.widen = Math.max(1, 1.55 / camera.aspect);
  }
  window.addEventListener('resize', resize);
  resize();

  return {
    renderer, scene, camera, controls, canvas,
    resize,
    /**
     * Moves the camera to a named shot.
     * @param {keyof typeof SHOTS} name
     * @param {number} [sec] Real seconds the move takes.
     */
    setShot(name, sec = 1.4) {
      const s = SHOTS[name] ?? SHOTS.wide;
      shot.from = { pos: camera.position.clone(), target: controls.target.clone() };
      const target = new Vector3(...s.target);
      const pos = new Vector3(...s.pos).sub(target).multiplyScalar(shot.widen).add(target);
      shot.to = { pos, target };
      shot.k = sec <= 0 ? 1 : 0;
      shot.duration = Math.max(1e-3, sec);
      if (sec <= 0) { camera.position.copy(pos); controls.target.copy(target); }
    },
    /** Advances camera moves and renders one frame. */
    render(realDt) {
      if (shot.to && shot.k < 1) {
        shot.k = Math.min(1, shot.k + realDt / shot.duration);
        const e = shot.k * shot.k * (3 - 2 * shot.k);
        camera.position.copy(tmpA.copy(shot.from.pos).lerp(shot.to.pos, e));
        controls.target.copy(tmpB.copy(shot.from.target).lerp(shot.to.target, e));
      }
      controls.update();
      composer.render();
    },
    /**
     * Projects a world position to CSS pixels on the canvas.
     * @returns {{x: number, y: number, visible: boolean}}
     */
    project(world) {
      tmpP.copy(world).project(camera);
      return { x: (tmpP.x * 0.5 + 0.5) * canvas.clientWidth, y: (-tmpP.y * 0.5 + 0.5) * canvas.clientHeight, visible: tmpP.z < 1 };
    },
    /** Renders and returns the frame as a PNG data URL. */
    capture() { composer.render(); return canvas.toDataURL('image/png'); },
    /** Renders and returns a small JPEG snapshot (for the diary). */
    snapshot(width = 480) {
      composer.render();
      const c = document.createElement('canvas');
      c.width = width; c.height = Math.round((width * canvas.height) / canvas.width);
      c.getContext('2d').drawImage(canvas, 0, 0, c.width, c.height);
      return c.toDataURL('image/jpeg', 0.85);
    },
  };
}
