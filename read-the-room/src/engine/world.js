/**
 * World: owns the renderer, the single scene that holds every place (far
 * apart), the doorways that link them, and the frame pipeline:
 *
 *   for each open doorway in view → render the linked place from the mirrored
 *   camera into that doorway's render target → render the current place →
 *   bloom + haze/grain → tone map.
 *
 * Only one place is visible in any pass, so each place pays for its own
 * lights only, and the ambient term / fog are swapped per pass.
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { DOOR, PAL, mat, glow } from './kit.js';

const PLACE_SPACING = 400;
const ROT180 = new THREE.Matrix4().makeRotationY(Math.PI);
const _m = new THREE.Matrix4();
const _inv = new THREE.Matrix4();
const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _frustum = new THREE.Frustum();
const _box = new THREE.Box3();

const PortalShader = {
  uniforms: { map: { value: null }, res: { value: new THREE.Vector2(1, 1) }, tint: { value: new THREE.Color(1, 1, 1) }, mixAmt: { value: 0 } },
  vertexShader: 'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `
    uniform sampler2D map; uniform vec2 res; uniform vec3 tint; uniform float mixAmt;
    void main(){
      vec3 c = texture2D(map, gl_FragCoord.xy / res).rgb;
      gl_FragColor = vec4(mix(c, tint, mixAmt), 1.0);
    }`,
};

/** Dreamcore finishing pass: soft chromatic fringe, haze lift, grain, vignette. */
const HazeShader = {
  uniforms: { tDiffuse: { value: null }, time: { value: 0 }, grain: { value: 0.055 }, vignette: { value: 0.42 }, fringe: { value: 0.0016 }, lift: { value: new THREE.Color('#0b0714') } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `
    uniform sampler2D tDiffuse; uniform float time, grain, vignette, fringe; uniform vec3 lift; varying vec2 vUv;
    float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    void main(){
      vec2 d = vUv - 0.5; float r2 = dot(d, d);
      vec2 off = d * r2 * fringe * 8.0 + d * fringe;
      vec3 c = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      c += lift * (1.0 - smoothstep(0.0, 0.6, dot(c, vec3(0.33))));
      c *= 1.0 - vignette * smoothstep(0.12, 0.62, r2);
      float n = hash(vUv * vec2(1920.0, 1080.0) + fract(time) * 91.7) - 0.5;
      c += n * grain * (0.6 + 0.8 * (1.0 - dot(c, vec3(0.33))));
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`,
};

/**
 * One side of a link between two places: a door-sized hole with a frame, an
 * optional hinged leaf, and the surface that shows the linked place.
 */
export class Doorway {
  /**
   * @param {object} o
   * @param {string} o.id
   * @param {object} o.place PlaceDef this doorway stands in
   * @param {{position: THREE.Vector3, yaw: number, w: number, h: number}} o.anchor
   * @param {number} [o.swing] radians the leaf opens (sign = direction)
   * @param {boolean} [o.frame] build the standard door frame (default true)
   * @param {boolean} [o.leafless] no leaf of its own: it is as open as the doorway it links to (the far side of a real door)
   * @param {string} [o.leafColor]
   */
  constructor(o) {
    this.id = o.id;
    this.place = o.place;
    this.w = o.anchor.w; this.h = o.anchor.h;
    this.swing = o.swing ?? -1.9;
    /** 0 closed … 1 open */
    this.open = 0;
    this.wantOpen = false;
    /** @type {Doorway | null} */
    this.link = null;
    this.locked = false;
    this.leafless = !!o.leafless;

    this.frame = new THREE.Object3D();
    this.frame.position.copy(o.anchor.position);
    this.frame.rotation.y = o.anchor.yaw;
    o.place.group.add(this.frame);

    // The view surface sits at the far end of the jamb so the camera never clips it.
    this.material = new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.clone(PortalShader.uniforms),
      vertexShader: PortalShader.vertexShader, fragmentShader: PortalShader.fragmentShader,
    });
    this.material.uniforms.tint.value.set(PAL.n.ink); this.material.uniforms.mixAmt.value = 1;
    this.surface = new THREE.Mesh(new THREE.PlaneGeometry(this.w + 0.02, this.h + 0.02), this.material);
    this.surface.position.set(0, this.h / 2, -DOOR.wallT + 0.015);
    this.surface.frustumCulled = false;
    this.frame.add(this.surface);

    if (o.frame ?? true) this.#buildFrame();
    if (this.leafless) this.pivot = new THREE.Object3D();
    else this.#buildLeaf(o.leafColor);

    // Blocks the hole while the leaf is shut.
    const n = new THREE.Vector3(Math.sin(o.anchor.yaw), 0, Math.cos(o.anchor.yaw));
    const c = o.anchor.position.clone().addScaledVector(n, -DOOR.wallT / 2);
    const hx = Math.abs(n.z) > 0.5 ? this.w / 2 : DOOR.wallT / 2, hz = Math.abs(n.z) > 0.5 ? DOOR.wallT / 2 : this.w / 2;
    this.blocker = { minX: c.x - hx, maxX: c.x + hx, minZ: c.z - hz, maxZ: c.z + hz, tag: `door:${this.id}`, enabled: true };
    o.place.colliders.push(this.blocker);
    // Always stops the player half a metre behind the threshold (the portal takes them first).
    const s = c.clone().addScaledVector(n, -0.6);
    o.place.colliders.push({ minX: s.x - hx - 0.3, maxX: s.x + hx + 0.3, minZ: s.z - hz - 0.3, maxZ: s.z + hz + 0.3, tag: 'door-stop', enabled: true });

    this.targets = [];
    this.flip = 0;
    this.hasView = false;
  }

  #buildFrame() {
    const m = mat({ color: PAL.n.dusk, rough: 0.6 });
    const t = 0.07, d = DOOR.wallT + 0.04;
    const add = (w, h, x, y) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
      b.position.set(x, y, -DOOR.wallT / 2); b.castShadow = true; this.frame.add(b);
    };
    add(t, this.h + t, -this.w / 2 - t / 2, (this.h + t) / 2);
    add(t, this.h + t, this.w / 2 + t / 2, (this.h + t) / 2);
    add(this.w + 2 * t, t, 0, this.h + t / 2);
  }

  #buildLeaf(color = '#5a4a3e') {
    this.pivot = new THREE.Object3D();
    this.pivot.position.set(-this.w / 2, 0, 0.02);
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(this.w, this.h, 0.045), mat({ color, rough: 0.55 }));
    leaf.position.set(this.w / 2, this.h / 2, 0); leaf.castShadow = true; leaf.receiveShadow = true;
    const inset = mat({ color: new THREE.Color(color).multiplyScalar(0.8), rough: 0.6 });
    for (const y of [0.55, 1.45]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(this.w - 0.24, 0.68, 0.012), inset);
      p.position.set(this.w / 2, y, 0.025); this.pivot.add(p);
    }
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), mat({ color: PAL.orange.mid, metal: 0.9, rough: 0.3 }));
    knob.position.set(this.w - 0.09, 1.0, 0.06);
    this.pivot.add(leaf, knob);
    this.leaf = leaf;
    this.frame.add(this.pivot);
  }

  /** Meshes the player can click to open / close this door. */
  get handles() {
    if (this.leafless) return [this.surface];
    const out = [];
    this.pivot.traverse((o) => { if (o.isMesh) out.push(o); });
    return out;
  }

  update(dt) {
    if (this.leafless) {
      this.open = this.link ? this.link.open : 0;
      this.blocker.enabled = this.open < 0.55;
      return;
    }
    const target = this.wantOpen && !this.locked ? 1 : 0;
    const speed = target > this.open ? 1.6 : 2.6;
    this.open = THREE.MathUtils.clamp(this.open + Math.sign(target - this.open) * speed * dt, 0, 1);
    const e = this.open * this.open * (3 - 2 * this.open);
    this.pivot.rotation.y = this.swing * e;
    this.blocker.enabled = this.open < 0.55 || !this.link;
  }

  /** Player position (world) in this doorway's frame: z > 0 is inside the room. */
  toLocal(worldPos, out) { return this.frame.worldToLocal(out.copy(worldPos)); }
}

export class World {
  /** @param {HTMLCanvasElement} canvas */
  constructor(canvas) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.localClippingEnabled = false;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(PAL.n.ink, 0.03);
    this.scene.background = new THREE.Color(PAL.n.ink);
    this.ambient = new THREE.HemisphereLight('#ffffff', '#000000', 0.4);
    this.scene.add(this.ambient);
    /** Stands in for the sky in open places (env.sky); off indoors. */
    this.sky = new THREE.DirectionalLight('#ffffff', 0);
    this.scene.add(this.sky, this.sky.target);

    this.camera = new THREE.PerspectiveCamera(68, 1, 0.05, 260);
    this.camera.rotation.order = 'YXZ';
    this.scene.add(this.camera);
    this.vcam = this.camera.clone();
    this.vcam.matrixAutoUpdate = false;

    /** Things held in the hand live here: drawn in the main pass only. */
    this.handGroup = new THREE.Group();
    this.camera.add(this.handGroup);

    /** @type {Map<string, object>} */
    this.places = new Map();
    /** @type {Doorway[]} */
    this.doorways = [];
    this.current = null;
    this.clip = new THREE.Plane();
    this.time = 0;
    this.maxPortalsPerFrame = 2;

    const size = new THREE.Vector2();
    this.renderer.getDrawingBufferSize(size);
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(this.renderer, rt);
    this.renderPass = new RenderPass(this.scene, this.camera);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x, size.y), 0.38, 0.7, 0.9);
    this.haze = new ShaderPass(HazeShader);
    this.composer.addPass(this.renderPass);
    this.composer.addPass(this.bloom);
    this.composer.addPass(this.haze);
    this.composer.addPass(new OutputPass());
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.composer.setSize(w, h);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    this.bufferSize = size;
    for (const d of this.doorways) this.#sizeTargets(d);
  }

  /** Changes the render resolution (device pixels per CSS pixel); used by the adaptive quality step in main.js. */
  setPixelRatio(r) {
    this.renderer.setPixelRatio(r); this.composer.setPixelRatio(r); this.resize();
  }

  #sizeTargets(d) {
    const s = this.bufferSize;
    for (const t of d.targets) {
      t.setSize(Math.round(s.x * 0.8), Math.round(s.y * 0.8));
      t.texture.type = THREE.HalfFloatType;
    }
  }

  /** Registers a place; it is parked far from every other place. */
  addPlace(def) {
    const i = this.places.size;
    def.origin = new THREE.Vector3((i % 4) * PLACE_SPACING, 0, Math.floor(i / 4) * PLACE_SPACING);
    def.group.position.copy(def.origin);
    def.group.visible = false;
    def.group.updateMatrixWorld(true);
    this.scene.add(def.group);
    this.places.set(def.id, def);
    return def;
  }

  /** Creates a doorway in a place (see Doorway). */
  addDoorway(o) {
    const d = new Doorway(o);
    d.targets = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 0 }));
    this.#sizeTargets(d);
    this.doorways.push(d);
    o.place.group.updateMatrixWorld(true);
    return d;
  }

  setCurrent(id) { this.current = this.places.get(id); }

  #applyEnv(place) {
    const e = place.env;
    this.scene.fog.color.set(e.fog); this.scene.fog.density = e.fogDensity;
    this.scene.background.set(e.background ?? e.fog);
    this.ambient.color.set(e.ambient); this.ambient.groundColor.set(e.ambientGround ?? e.fog);
    this.ambient.intensity = e.ambientIntensity;
    if (e.sky) {
      this.sky.color.set(e.sky.color); this.sky.intensity = e.sky.intensity;
      this.sky.target.position.copy(place.origin);
      this.sky.position.copy(place.origin).add(_v.set(...e.sky.from));
      this.sky.target.updateMatrixWorld(); this.sky.updateMatrixWorld();
    } else this.sky.intensity = 0;
  }

  #showOnly(place) {
    for (const p of this.places.values()) p.group.visible = p === place;
  }

  /** Mirrored camera matrix: what `cam` sees through `from` appears as seen from behind `to`. */
  static through(from, to, matrixWorld, out) {
    _inv.copy(from.frame.matrixWorld).invert();
    return out.copy(to.frame.matrixWorld).multiply(ROT180).multiply(_inv).multiply(matrixWorld);
  }

  #renderDoorway(d) {
    const to = d.link;
    World.through(d, to, this.camera.matrixWorld, this.vcam.matrixWorld);
    this.vcam.matrixWorldInverse.copy(this.vcam.matrixWorld).invert();
    this.vcam.projectionMatrix.copy(this.camera.projectionMatrix);
    this.vcam.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse);

    // Clip everything behind the destination doorway (walls, furniture the camera is inside of).
    _v.set(0, 0, 1).transformDirection(to.frame.matrixWorld);
    to.frame.getWorldPosition(_v2);
    this.clip.setFromNormalAndCoplanarPoint(_v, _v2);
    this.clip.constant += 0.02;
    this.renderer.clippingPlanes = [this.clip];

    this.#showOnly(to.place);
    this.#applyEnv(to.place);
    this.handGroup.visible = false;
    const write = d.targets[d.flip];
    // A doorway that looks onto itself must not sample the target it is drawing to.
    const selfView = to.place === d.place;
    if (selfView) d.material.uniforms.map.value = d.targets[1 - d.flip].texture;
    this.renderer.setRenderTarget(write);
    this.renderer.render(this.scene, this.vcam);
    this.renderer.setRenderTarget(null);
    this.renderer.clippingPlanes = [];
    d.material.uniforms.map.value = write.texture;
    d.flip = 1 - d.flip;
    d.hasView = true;
    this.handGroup.visible = true;
  }

  /** Advances door animation. */
  update(dt) {
    this.time += dt;
    for (const d of this.doorways) d.update(dt);
    for (const p of this.places.values()) p.update?.(dt, this.time, this.state);
  }

  render() {
    const place = this.current;
    if (!place) return;
    this.camera.updateMatrixWorld(true);
    _m.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse);
    _frustum.setFromProjectionMatrix(_m);

    // Which doorways in this place need a fresh view?
    const candidates = [];
    for (const d of this.doorways) {
      if (d.place !== place) continue;
      const u = d.material.uniforms;
      u.res.value.copy(this.bufferSize);
      const live = d.link && d.open > 0.01;
      u.mixAmt.value = live && d.hasView ? 0 : 1;
      if (!live) { d.hasView = false; continue; }
      d.toLocal(this.camera.position, _v);
      if (_v.z < -0.3) continue; // behind it
      _box.setFromObject(d.surface);
      if (!_frustum.intersectsBox(_box)) continue;
      candidates.push([_v.lengthSq(), d]);
    }
    candidates.sort((a, b) => a[0] - b[0]);
    for (let i = 0; i < Math.min(this.maxPortalsPerFrame, candidates.length); i++) this.#renderDoorway(candidates[i][1]);

    this.#showOnly(place);
    this.#applyEnv(place);
    this.haze.uniforms.time.value = this.time;
    this.renderer.toneMappingExposure += ((place.env.exposure ?? 1) * 1.05 - this.renderer.toneMappingExposure) * 0.08;
    this.composer.render();
  }

  /** Is this world position on the threshold of an open, linked doorway of the current place? */
  inDoorway(worldPos) {
    for (const d of this.doorways) {
      if (d.place !== this.current || !d.link || d.open < 0.55) continue;
      const l = d.toLocal(worldPos, _v);
      if (Math.abs(l.x) < d.w / 2 && l.z < 0.5 && l.z > -0.45) return true;
    }
    return false;
  }

  /**
   * Moves a point of view through doorway `d` if the step from `prev` to `next`
   * (world positions) crosses its threshold. Returns the transform to apply, or null.
   */
  crossing(prev, next) {
    for (const d of this.doorways) {
      if (d.place !== this.current || !d.link || d.open < 0.55) continue;
      const a = d.toLocal(prev, _v), az = a.z;
      const b = d.toLocal(next, _v2);
      if (az > 0 && b.z <= 0 && Math.abs(b.x) < d.w / 2 + 0.05) {
        const to = d.link;
        const out = new THREE.Vector3(-b.x, b.y, Math.max(0.02, -b.z + 0.02));
        to.frame.localToWorld(out);
        const dyaw = to.frame.rotation.y + Math.PI - d.frame.rotation.y;
        return { from: d, to, position: out, dyaw };
      }
    }
    return null;
  }
}

export { mat, glow };
