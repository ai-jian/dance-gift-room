// PROTOTYPE - NOT FOR PRODUCTION
// Question: which body approach lets a favourite object dance best?
// Date: 2026-12-08

/**
 * Approach B: the object keeps its own shape and has no limbs. The dance is
 * read as features (bounce, lean, arm raise, hand energy, hip sway, turning)
 * and turned into whole-body cartoon motion: hop, squash and stretch, bend,
 * twist and wobble. Springs give it follow-through, like jelly.
 */
import { Group } from 'three';
import { createDeformUniforms, disposeTree, makeToonMesh } from '../toon.js';

/** A damped spring that follows a target (underdamped = jiggle). */
class Spring {
  constructor(value = 0) { this.x = value; this.v = 0; }
  step(target, dt, k, c) {
    const n = Math.max(1, Math.ceil(dt / (1 / 240)));
    const h = dt / n;
    for (let i = 0; i < n; i++) {
      this.v += (k * (target - this.x) - c * this.v) * h;
      this.x += this.v * h;
    }
    return this.x;
  }
  set(value) { this.x = value; this.v = 0; }
}

export class MorphBody {
  /**
   * @param {object} p
   * @param {{geometry: import('three').BufferGeometry, height: number}} p.object
   * @param {object} p.morph `config.morph`
   * @param {object} p.render `config.render`
   */
  constructor({ object, morph, render }) {
    this.cfg = morph;
    this.height = object.height;
    this.group = new Group();
    this.pivot = new Group();
    this.pivot.scale.setScalar(morph.scale);
    this.group.add(this.pivot);
    this.uniforms = createDeformUniforms(object.height);
    this.uniforms.uWobbleFreq.value = morph.gains.wobbleFreq;
    this.body = makeToonMesh(object.geometry.clone(), {
      outlineWidth: render.outlineWidth / morph.scale,
      outlineColor: render.outlineColor,
      uniforms: this.uniforms,
    });
    this.pivot.add(this.body);
    this.springs = { bendX: new Spring(), bendZ: new Spring(), stretch: new Spring(1), widen: new Spring(1), twist: new Spring(), sway: new Spring() };
    this.held = null;
    this.time = 0;
  }

  /** Clears spring state (after a change of dance or object). */
  reset() {
    for (const [k, s] of Object.entries(this.springs)) s.set(k === 'stretch' || k === 'widen' ? 1 : 0);
    this.held = null;
  }

  /**
   * Turns dance features into body targets.
   * @param {object} f Output of DanceFeatures.update.
   * @param {number} k Exaggeration.
   * @param {number} beatPulse 0..1 pulse on each beat.
   */
  targets(f, k, beatPulse) {
    const g = this.cfg.gains;
    const L = this.cfg.limits;
    const clamp = (v, m) => Math.max(-m, Math.min(m, v));
    const squash = Math.max(0, -f.bounce) * g.squash * k;
    const stretch = 1 + g.stretch * f.raise * k - squash + g.beatPulse * beatPulse;
    const widen = 1 + g.spread * Math.max(-1, Math.min(1.5, f.spread - 1)) * k;
    return {
      hop: Math.min(L.hopMax, Math.max(0, f.bounce) * g.hop * k * this.height),
      stretch: Math.max(L.stretchMin, Math.min(L.stretchMax, stretch)),
      widen,
      bendX: clamp(f.leanX * g.bend * k, L.bendMax),
      bendZ: clamp(f.leanZ * g.bend * k, L.bendMax),
      twist: clamp(f.twist * g.twist * k, L.twistMax),
      sway: clamp(f.sway * g.sway * k * this.height, L.swayMax),
      wobble: f.handSpeed * g.wobble * k,
      yaw: f.yaw * this.cfg.followHeading,
    };
  }

  /**
   * Updates the body.
   * @param {object} features Output of DanceFeatures.update.
   * @param {number} dt Seconds since last update.
   * @param {{exaggeration: number, beatPulse: number, stepped: boolean, stepChanged: boolean}} o
   *   In stepped (stop-motion) mode targets are held between steps and springs are bypassed.
   */
  update(features, dt, o) {
    this.time += dt;
    let t = this.targets(features, o.exaggeration, o.beatPulse);
    let v;
    if (o.stepped) {
      if (o.stepChanged || !this.held) this.held = t;
      v = this.held;
      for (const key of Object.keys(this.springs)) this.springs[key].set(v[key]);
    } else {
      this.held = null;
      const { stiffness: ks, damping: c } = this.cfg.spring;
      v = { ...t };
      for (const key of Object.keys(this.springs)) v[key] = this.springs[key].step(t[key], dt, ks, c);
    }
    const u = this.uniforms;
    u.uScaleY.value = v.stretch;
    u.uScaleXZ.value = v.widen / Math.sqrt(v.stretch);
    u.uBend.value.set(v.bendX, v.bendZ);
    u.uTwist.value = v.twist;
    u.uWobble.value = o.stepped ? 0 : v.wobble;
    u.uTime.value = this.time;

    this.pivot.rotation.y = v.yaw;
    this.pivot.position.set(Math.cos(v.yaw) * v.sway, v.hop, -Math.sin(v.yaw) * v.sway);
  }

  dispose() {
    this.group.removeFromParent();
    disposeTree(this.group);
  }
}
