/**
 * First-person walker: arrow keys walk and turn (WASD and optional pointer-lock look too), circle-vs-rectangle collision
 * against the current place, and stepping through doorways.
 */
import * as THREE from 'three';
import { EYE } from './kit.js';

const BODY = 0.3;
const _prev = new THREE.Vector3();
const _next = new THREE.Vector3();

export class Player {
  /**
   * @param {import('./world.js').World} world
   * @param {HTMLElement} dom element that takes pointer lock
   * @param {{walk: number, run: number, sensitivity: number}} tuning
   */
  constructor(world, dom, tuning) {
    this.world = world;
    this.dom = dom;
    this.tuning = tuning;
    /** Feet position, world coordinates. */
    this.position = new THREE.Vector3();
    this.yaw = 0; this.pitch = 0;
    this.velocity = new THREE.Vector3();
    this.keys = new Set();
    this.locked = false;
    /** When true a click captures the mouse for looking; otherwise the game is keyboard-first. */
    this.mouseLook = false;
    this.enabled = true;
    this.bob = 0;
    /** Called after the player steps through a doorway: (from, to) => void */
    this.onCross = null;
    /** Distance walked, for footsteps. */
    this.stride = 0;
    this.onStep = null;

    document.addEventListener('keydown', (e) => { if (!e.repeat) this.keys.add(e.code); });
    document.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.keys.clear());
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === dom;
      if (!this.locked) this.keys.clear();
    });
    document.addEventListener('mousemove', (e) => {
      if (!this.locked || !this.enabled) return;
      this.look(e.movementX, e.movementY);
    });
  }

  look(dx, dy) {
    const s = this.tuning.sensitivity;
    this.yaw -= dx * s;
    this.pitch = THREE.MathUtils.clamp(this.pitch - dy * s, -1.45, 1.45);
  }

  lock() { try { this.dom.requestPointerLock?.()?.catch?.(() => {}); } catch { /* not available: drag to look */ } }

  /** Puts the player at a place-local position, looking along `yaw`. */
  place(placeDef, x, z, yaw) {
    this.position.set(placeDef.origin.x + x, 0, placeDef.origin.z + z);
    this.yaw = yaw; this.pitch = 0; this.velocity.set(0, 0, 0);
    this.world.setCurrent(placeDef.id);
    this.syncCamera();
  }

  #collide(pos) {
    const place = this.world.current; const o = place.origin;
    let x = pos.x - o.x, z = pos.z - o.z;
    // inside an open doorway the player is narrower and the outer bounds do not apply
    const threshold = this.world.inDoorway(pos);
    const RADIUS = threshold ? 0.2 : BODY;
    for (let pass = 0; pass < 2; pass++) {
      for (const c of place.colliders) {
        if (c.enabled === false) continue;
        const nx = Math.max(c.minX, Math.min(x, c.maxX)), nz = Math.max(c.minZ, Math.min(z, c.maxZ));
        const dx = x - nx, dz = z - nz; const d2 = dx * dx + dz * dz;
        if (d2 >= RADIUS * RADIUS) continue;
        if (d2 > 1e-9) {
          const d = Math.sqrt(d2); x = nx + (dx / d) * RADIUS; z = nz + (dz / d) * RADIUS;
        } else {
          // centre is inside the rectangle: push out through the nearest edge
          const l = x - c.minX, r = c.maxX - x, n = z - c.minZ, f = c.maxZ - z; const m = Math.min(l, r, n, f);
          if (m === l) x = c.minX - RADIUS; else if (m === r) x = c.maxX + RADIUS; else if (m === n) z = c.minZ - RADIUS; else z = c.maxZ + RADIUS;
        }
      }
    }
    const b = place.bounds;
    if (b && !threshold) { x = Math.max(b.minX + BODY, Math.min(x, b.maxX - BODY)); z = Math.max(b.minZ + BODY, Math.min(z, b.maxZ - BODY)); }
    pos.x = x + o.x; pos.z = z + o.z;
  }

  update(dt) {
    const k = this.keys; const t = this.tuning;
    let f = 0, s = 0;
    if (this.enabled) {
      f = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
      s = (k.has('KeyD') ? 1 : 0) - (k.has('KeyA') ? 1 : 0);
      // arrow keys turn, so the game can be played without a mouse
      const turn = (k.has('ArrowLeft') ? 1 : 0) - (k.has('ArrowRight') ? 1 : 0);
      if (turn) this.yaw += turn * (t.turn ?? 2.1) * dt;
      if (!this.locked && (turn || f || s)) this.pitch += (0 - this.pitch) * (1 - Math.exp(-dt * 4));
    }
    const speed = k.has('ShiftLeft') || k.has('ShiftRight') ? t.run : t.walk;
    const len = Math.hypot(f, s) || 1;
    const sin = Math.sin(this.yaw), cos = Math.cos(this.yaw);
    const tx = ((-sin * f + cos * s) / len) * speed, tz = ((-cos * f - sin * s) / len) * speed;
    const a = 1 - Math.exp(-dt * 11);
    this.velocity.x += (tx - this.velocity.x) * a; this.velocity.z += (tz - this.velocity.z) * a;

    _prev.copy(this.position);
    _next.copy(this.position).addScaledVector(this.velocity, dt);

    const hop = this.world.crossing(_prev, _next);
    if (hop) {
      this.position.copy(hop.position); this.position.y = 0;
      this.yaw += hop.dyaw;
      const c = Math.cos(hop.dyaw), sn = Math.sin(hop.dyaw);
      const vx = this.velocity.x, vz = this.velocity.z;
      this.velocity.x = vx * c + vz * sn; this.velocity.z = -vx * sn + vz * c;
      this.world.setCurrent(hop.to.place.id);
      this.onCross?.(hop.from, hop.to);
    } else {
      this.#collide(_next);
      this.position.copy(_next);
    }

    const moved = Math.hypot(this.position.x - _prev.x, this.position.z - _prev.z);
    if (!hop && moved < 2) {
      this.stride += moved; this.bob += moved * 3.3;
      if (this.stride > 0.72) { this.stride = 0; this.onStep?.(); }
    }
    this.syncCamera();
  }

  syncCamera() {
    const cam = this.world.camera;
    cam.position.set(this.position.x, EYE + Math.sin(this.bob) * 0.018, this.position.z);
    cam.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
    cam.updateMatrixWorld(true);
  }

  /** Position relative to the current place's origin. */
  get local() {
    const o = this.world.current.origin;
    return { x: this.position.x - o.x, z: this.position.z - o.z };
  }
}
