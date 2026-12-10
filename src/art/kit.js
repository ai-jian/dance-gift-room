/**
 * Small building blocks the art modules share: toon materials, outlined
 * meshes, deterministic random numbers, springs and colour helpers.
 *
 * Implements design/art/art-bible.md, "Asset Standards" (one toon ramp, one
 * outline colour for everything in the room).
 */
import {
  BackSide, CanvasTexture, Color, Group, Mesh, MeshBasicMaterial, MeshToonMaterial, SRGBColorSpace,
} from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { getGradientMap, makeToonMesh } from '../engine/toon.js';

/** A toon material on the shared light ramp. */
export function toon(color, extra = {}) {
  return new MeshToonMaterial({ color: new Color(color), gradientMap: getGradientMap(), ...extra });
}

/** An unlit material whose colour can go above 1 so bloom picks it up. */
export function glow(color, gain = 1, extra = {}) {
  return new MeshBasicMaterial({ color: new Color(color).multiplyScalar(gain), ...extra });
}

/**
 * An inverted-hull outline for a static mesh (walls, frames, slabs).
 * @param {import('three').BufferGeometry} geometry
 * @param {number} width Outline thickness in world units.
 * @param {string} color
 */
export function outlineOf(geometry, width, color) {
  const g = geometry.clone();
  for (const name of Object.keys(g.attributes)) if (name !== 'position') g.deleteAttribute(name);
  const merged = mergeVertices(g, 1e-4);
  merged.computeVertexNormals();
  const material = new MeshBasicMaterial({ color: new Color(color), side: BackSide });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uOutlineW = { value: width };
    shader.vertexShader = `uniform float uOutlineW;\n${shader.vertexShader}`.replace(
      '#include <begin_vertex>',
      'vec3 transformed = vec3( position ) + normalize( normal ) * uOutlineW;',
    );
  };
  material.customProgramCacheKey = () => 'art-outline';
  return new Mesh(merged, material);
}

/**
 * A toon mesh with an outline that does not deform (cheaper than makeToonMesh).
 * @returns {Group} with `.userData.mesh`.
 */
export function solid(geometry, color, o, extra = {}) {
  const group = new Group();
  const mesh = new Mesh(geometry, toon(color, extra));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh, outlineOf(geometry, o.outlineWidth, o.outlineColor));
  group.userData.mesh = mesh;
  return group;
}

/** A deformable toon mesh (bend, squash, twist), from engine/toon.js. */
export function soft(geometry, color, o, extra = {}) {
  return makeToonMesh(geometry, { color, outlineWidth: o.outlineWidth, outlineColor: o.outlineColor, ...extra });
}

/** Deterministic random numbers from a seed (mulberry32). */
export function rng(seed) {
  let a = (seed >>> 0) || 1;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A stable number from a string (ids, names). */
export function hashOf(s) {
  let h = 2166136261;
  for (const ch of String(s)) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0;
  return h;
}

/** A damped spring on one number. */
export class Spring {
  /**
   * @param {number} value Rest value.
   * @param {number} [stiffness]
   * @param {number} [damping]
   */
  constructor(value = 0, stiffness = 160, damping = 12) {
    this.x = value; this.v = 0; this.target = value; this.k = stiffness; this.c = damping;
    this.min = -Infinity; this.max = Infinity;
  }

  /** Pushes the spring (adds velocity). */
  kick(v) { this.v += v; return this; }

  /**
   * Keeps the value between two numbers whatever pushes it: at a limit it
   * stops dead, like hitting a wall.
   * @param {number} min
   * @param {number} max
   */
  limit(min, max) { this.min = min; this.max = max; return this; }

  /**
   * Advances by `dt` seconds and returns the value. A `dt` that is not a
   * positive number does nothing: the first frame of a page can report a time
   * before the clock it is compared with, and stepping a spring backwards
   * makes it fly apart.
   */
  step(dt) {
    if (!(dt > 0)) return this.x;
    // two half steps keep a stiff spring stable at 30 fps
    const h = Math.min(dt, 0.05) / 2;
    for (let i = 0; i < 2; i++) {
      this.v += (this.k * (this.target - this.x) - this.c * this.v) * h;
      this.x += this.v * h;
    }
    if (this.x > this.max) { this.x = this.max; this.v = Math.min(0, this.v); }
    else if (this.x < this.min) { this.x = this.min; this.v = Math.max(0, this.v); }
    return this.x;
  }
}

/** Draws on a canvas and returns it as a colour texture. */
export function canvasTexture(width, height, draw) {
  const c = document.createElement('canvas');
  c.width = width; c.height = height;
  draw(c.getContext('2d'), width, height);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}

/**
 * Frees everything under `root` that the art made: geometries, materials, and
 * the textures those materials hold (their colour map and any texture among a
 * shader's uniforms). The engine's disposeTree leaves textures alone; this is
 * the one to use on a piece of the room that is going away.
 *
 * Textures used by more than one thing are kept: the toon ramp (never touched
 * here), and any texture marked `userData.shared = true` (the badge cache).
 * A sprite's geometry belongs to three.js and is kept too.
 * @param {import('three').Object3D} root
 * @returns {{geometries: number, materials: number, textures: number}} How many of each were freed.
 */
export function disposeDeep(root) {
  const seen = new Set();
  const freed = { geometries: 0, materials: 0, textures: 0 };
  const texture = (t) => {
    if (!t?.isTexture || t.userData?.shared || seen.has(t)) return;
    seen.add(t); t.dispose(); freed.textures++;
  };
  root.traverse((o) => {
    if (o.geometry && !o.isSprite && !seen.has(o.geometry)) { seen.add(o.geometry); o.geometry.dispose(); freed.geometries++; }
    for (const m of [o.material, o.customDepthMaterial].flat()) {
      if (!m || seen.has(m)) continue;
      seen.add(m);
      texture(m.map);
      texture(m.alphaMap);
      for (const u of Object.values(m.uniforms ?? {})) texture(u?.value);
      m.dispose(); freed.materials++;
    }
  });
  return freed;
}

const tmp = new Color();
/** Moves colour `c` towards `hex` by `k` (0..1). */
export function lerpTo(c, hex, k) { return c.lerp(tmp.set(hex), k); }

export const clamp01 = (x) => Math.max(0, Math.min(1, x));
export const smooth = (x) => { const k = clamp01(x); return k * k * (3 - 2 * k); };
export const backOut = (k) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
