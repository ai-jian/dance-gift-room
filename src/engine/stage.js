/**
 * The 3D stage: renderer, post-processing, camera shots, and the game clock
 * (a scheduler whose waits and tweens run in game time, so fast-forward and
 * scripted test runs advance everything together).
 */
import {
  ACESFilmicToneMapping, Color, HalfFloatType, PCFShadowMap, PerspectiveCamera, Scene, Vector2, Vector3,
  WebGLRenderTarget, WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';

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

/**
 * The painterly finish, in display colours: pulls saturation down, tints
 * shadows and highlights (night teal under fluorescent yellow-green), adds a
 * soft vignette and a moving grain like canvas texture.
 */
const GRADE = {
  uniforms: { tDiffuse: { value: null } },
  vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float uSat, uGrain, uVignette, uTime; uniform vec3 uShadow, uHigh; varying vec2 vUv;
    float h(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      vec3 col = mix(vec3(l), c.rgb, uSat);
      col *= mix(uShadow, uHigh, smoothstep(0.05, 0.85, l));
      vec2 d = vUv - 0.5;
      col *= 1.0 - uVignette * smoothstep(0.25, 0.8, dot(d, d) * 2.2);
      float n = h(floor(vUv * vec2(900.0, 520.0)) + fract(uTime) * 17.0) - 0.5;
      col += n * uGrain;
      gl_FragColor = vec4(col, c.a);
    }`,
};

/** The camera never backs further toward the front wall than this (narrow screens widen every shot). */
const MAX_CAMERA_Z = 9.6;

const SHOTS = {
  // eye level with the creatures (about 1 m tall): the camera looks across the floor, not down on it
  wide: { pos: [0, 1.2, 8.6], target: [0, 0.8, 0] },
  close: { pos: [0, 0.95, 5.4], target: [0, 0.7, 0.4] },
  meet: { pos: [0.2, 1.0, 6.2], target: [0.05, 0.7, 0.4] },
  door: { pos: [1.4, 1.2, 6.6], target: [1.6, 0.9, -0.8] },
  party: { pos: [0, 1.3, 9.4], target: [0, 0.85, -0.2] },
};

/**
 * Creates the stage on a canvas.
 * @param {HTMLCanvasElement} canvas
 * @param {object} render `config.render`
 * @param {{adaptive?: boolean}} [opts] `adaptive`: lower the pixel ratio when frames run long (see `render.adaptive`).
 */
export function createStage(canvas, render, opts = {}) {
  const renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  const A = render.adaptive;
  // the ratios this screen can actually show, best first (a 1x screen has nothing above 1 to give up)
  const steps = [...new Set((A?.steps ?? [render.maxPixelRatio]).filter((s) => s <= render.maxPixelRatio).map((s) => Math.min(window.devicePixelRatio, s)))];
  let step = 0;
  const ratioNow = () => steps[step] ?? Math.min(window.devicePixelRatio, render.maxPixelRatio);
  renderer.setPixelRatio(ratioNow());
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
  controls.maxDistance = 9.5;
  controls.maxPolarAngle = Math.PI * 0.49;
  controls.minAzimuthAngle = -Math.PI * 0.3;
  controls.maxAzimuthAngle = Math.PI * 0.3;

  const composer = new EffectComposer(renderer, new WebGLRenderTarget(1, 1, { samples: 4, type: HalfFloatType }));
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new UnrealBloomPass(new Vector2(1, 1), render.bloomStrength, render.bloomRadius, render.bloomThreshold));
  composer.addPass(new OutputPass());
  const grade = render.grade ? new ShaderPass(GRADE) : null;
  if (grade) {
    const g = render.grade;
    Object.assign(grade.uniforms, {
      uSat: { value: g.saturation }, uGrain: { value: g.grain }, uVignette: { value: g.vignette },
      uShadow: { value: new Color(g.shadowTint) }, uHigh: { value: new Color(g.highlightTint) }, uTime: { value: 0 },
    });
    grade.material.uniforms = grade.uniforms;
    composer.addPass(grade);
  }

  // `free`: a scripted shot the orbit limits must not clamp (the title shot stands out on the street)
  const shot = { from: null, to: null, k: 1, duration: 1, widen: 1, free: false, freeFrom: false };
  const baseFov = camera.fov;
  const setFov = (f) => { if (Math.abs(camera.fov - f) > 1e-3) { camera.fov = f; camera.updateProjectionMatrix(); } };
  const tmpA = new Vector3(), tmpB = new Vector3(), tmpP = new Vector3();

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(ratioNow());
    composer.setPixelRatio(ratioNow()); // the post-processing buffers follow the same ratio
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // narrow windows pull the camera back so the room still fits
    shot.widen = Math.max(1, 1.55 / camera.aspect);
  }
  window.addEventListener('resize', resize);
  resize();

  // adaptive resolution: average frame time over a window decides whether to step the pixel ratio down or up
  const load = { sum: 0, n: 0, sec: 0, calm: 0, held: false };
  function adapt(dt) {
    if (!opts.adaptive || !A || load.held || dt <= 0 || dt > 0.25) return; // a hidden tab's long gaps say nothing about speed
    load.sum += dt; load.n++; load.sec += dt;
    if (load.sec < A.downSec) return;
    const ms = (load.sum / load.n) * 1000;
    load.calm = ms < A.upMs ? load.calm + load.sec : 0;
    load.sum = 0; load.n = 0; load.sec = 0;
    if (ms > A.downMs && step + 1 < steps.length) { step++; load.calm = 0; resize(); }
    else if (load.calm >= A.upSec && step > 0) { step--; load.calm = 0; resize(); }
  }

  return {
    renderer, scene, camera, controls, canvas,
    resize,
    /** Keeps the picture size fixed for a while (a video recording cannot change size half way). */
    holdResolution(on) { load.held = !!on; load.sum = 0; load.n = 0; load.sec = 0; load.calm = 0; },
    /** The pixel ratio in use right now (it steps down under load). */
    get pixelRatio() { return ratioNow(); },
    /**
     * Moves the camera to a named shot.
     * @param {keyof typeof SHOTS} name
     * @param {number} [sec] Real seconds the move takes.
     */
    setShot(name, sec = 1.4) {
      const s = SHOTS[name] ?? SHOTS.wide;
      shot.freeFrom = shot.free; shot.free = false;
      shot.from = { pos: camera.position.clone(), target: controls.target.clone(), fov: camera.fov };
      const target = new Vector3(...s.target);
      const pos = new Vector3(...s.pos).sub(target).multiplyScalar(shot.widen).add(target);
      pos.z = Math.min(pos.z, MAX_CAMERA_Z);
      shot.to = { pos, target, fov: baseFov };
      shot.k = sec <= 0 ? 1 : 0;
      shot.duration = Math.max(1e-3, sec);
      if (sec <= 0) { camera.position.copy(pos); controls.target.copy(target); setFov(baseFov); }
    },
    /**
     * Moves the camera to an exact place and lens (the art's title shot, which frames the whole room itself).
     * @param {{pos: number[], target: number[], fov?: number}} s
     * @param {number} [sec] Real seconds the move takes; 0 cuts.
     */
    shotTo(s, sec = 1.4) {
      shot.freeFrom = shot.free; shot.free = !!s.free;
      shot.from = { pos: camera.position.clone(), target: controls.target.clone(), fov: camera.fov };
      shot.to = { pos: new Vector3(...s.pos), target: new Vector3(...s.target), fov: s.fov ?? baseFov };
      shot.k = sec <= 0 ? 1 : 0;
      shot.duration = Math.max(1e-3, sec);
      if (sec <= 0) { camera.position.copy(shot.to.pos); controls.target.copy(shot.to.target); setFov(shot.to.fov); }
    },
    /**
     * Moves the camera to look at a spot on the floor (two creatures meeting there).
     * @param {number} x
     * @param {number} z
     * @param {number} [sec] Real seconds the move takes.
     */
    focusOn(x, z, sec = 1.2) {
      shot.freeFrom = shot.free; shot.free = false;
      shot.from = { pos: camera.position.clone(), target: controls.target.clone(), fov: camera.fov };
      // aim low so the pair sits in the upper half, clear of the cards at the bottom
      const target = new Vector3(x, 0.35, z);
      const pos = new Vector3(x * 0.85 + 0.2, 1.0, z + 5.6).sub(target).multiplyScalar(shot.widen).add(target);
      pos.z = Math.min(pos.z, MAX_CAMERA_Z);
      shot.to = { pos, target, fov: baseFov };
      shot.k = 0;
      shot.duration = Math.max(1e-3, sec);
    },
    /** Finishes the current camera move at once (scripted runs stop on a settled picture). */
    settleShot() {
      if (!shot.to) return;
      shot.k = 1;
      camera.position.copy(shot.to.pos);
      controls.target.copy(shot.to.target);
      setFov(shot.to.fov);
    },
    /** Advances camera moves and renders one frame. */
    render(realDt) {
      adapt(realDt);
      if (shot.to && shot.k < 1) {
        shot.k = Math.min(1, shot.k + realDt / shot.duration);
        const e = shot.k * shot.k * (3 - 2 * shot.k);
        camera.position.copy(tmpA.copy(shot.from.pos).lerp(shot.to.pos, e));
        controls.target.copy(tmpB.copy(shot.from.target).lerp(shot.to.target, e));
        setFov(shot.from.fov + (shot.to.fov - shot.from.fov) * e);
      }
      const free = shot.free || (shot.freeFrom && shot.k < 1);
      controls.enabled = !free;
      if (free) camera.lookAt(controls.target);
      else controls.update();
      if (grade) grade.uniforms.uTime.value = (grade.uniforms.uTime.value + 0.37) % 1000;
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
