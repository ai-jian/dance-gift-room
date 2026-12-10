/**
 * A creature in the room: one body (limbs on the shared skeleton, or a
 * whole-body morph), plus walking, facing, procedural idle/wave/cheer poses
 * and dance playback. The player's creature and every friend are Creatures,
 * so any dance plays on any of them: teaching a dance is handing over a
 * playlist.
 *
 * Implements design/game-brief.md, Your systems: "四种身体类型".
 */
import { AnimationMixer, Color, Group, Mesh, MeshBasicMaterial, RingGeometry, SphereGeometry } from 'three';
import { LimbBody } from './limbBody.js';
import { MorphBody } from './morphBody.js';
import { ShapeBody } from './shapeBody.js';
import { buildRig, restHipHeight } from '../motion/mocap.js';
import { Sequencer, applySample, createActions } from '../motion/splice.js';
import { DanceFeatures } from '../motion/features.js';

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/** Human-proportioned hidden rig a morph body reads a dance from. */
export class Driver {
  constructor(library, morphCfg) {
    const s = 1 / library.legLength;
    const rig = buildRig(library.skeleton, (_n, len) => len * s);
    this.root = rig.root;
    this.bones = rig.bones;
    this.legLength = rig.bones.LeftLeg.position.length() + rig.bones.LeftFoot.position.length();
    this.hipHeight = restHipHeight(rig.bones, 0.02);
    this.space = new Group();
    this.space.add(this.root);
    this.mixer = new AnimationMixer(this.root);
    this.actions = [];
    this.features = new DanceFeatures(this.bones, this.space, this.legLength, morphCfg);
  }
  setClips(clips) {
    this.mixer.stopAllAction();
    for (const a of this.actions) this.mixer.uncacheAction(a.getClip());
    this.actions = createActions(this.mixer, clips);
    this.features.reset();
  }
  sample(samples, dt) {
    applySample(this.mixer, this.actions, samples);
    this.space.updateMatrixWorld(true);
    return this.features.update(Math.max(1e-3, dt));
  }
}

const NEUTRAL = () => ({ bounce: 0, leanX: 0, leanZ: 0, raise: 0, spread: 1, handSpeed: 0, sway: 0, yaw: 0, twist: 0 });

export class Creature {
  /**
   * @param {object} p
   * @param {string} p.id
   * @param {string} p.name
   * @param {'limb'|'rigged'|'quad'|'morph'} p.bodyType
   * @param {{geometry: object, height: number, halfWidthAt: (y:number)=>number, map?: object, color?: string}} p.object
   * @param {import('../motion/library.js').DanceLibrary} p.library
   * @param {object} p.config Whole game config.
   * @param {object[]} [p.shapes] Collage pieces: when given (and the body is not a morph), each piece hangs on its own bone.
   * @param {number} [p.scale]
   */
  constructor({ id, name, bodyType, object, shapes, library, config, scale = 1 }) {
    this.id = id;
    this.name = name;
    this.bodyType = bodyType;
    this.library = library;
    this.config = config;
    this.group = new Group();
    this.group.scale.setScalar(scale);
    this.lift = new Group();
    this.group.add(this.lift);
    this.kind = bodyType === 'morph' ? 'morph' : 'limb';
    if (this.kind === 'morph') {
      this.body = new MorphBody({ object, morph: config.morph, render: config.render });
      this.driver = new Driver(library, config.morph);
      this.height = object.height * config.morph.scale;
    } else if (shapes) {
      this.body = new ShapeBody({ skeleton: library.skeleton, shapes, cfg: config.shapesBody, chibi: config.chibi, render: config.render });
      this.height = this.body.height;
    } else {
      // a creature that "uses its own limbs" gets limbs in its own colour
      const own = bodyType === 'rigged' || bodyType === 'quad';
      const chibi = own && object.color
        ? { ...config.chibi, limbColor: object.color, handColor: object.color, footColor: object.color }
        : config.chibi;
      this.body = new LimbBody({ skeleton: library.skeleton, object, chibi, render: config.render });
      this.height = this.body.hipHeight - config.chibi.bodyBaseBelowHips + object.height;
    }
    this.lift.add(this.body.group);
    this.mode = 'idle';
    this.t = Math.random() * 10;
    this.dance = null;
    this.walk = null;
    this.faceTarget = 0;
    this.item = null;
    /** Dance speed relative to the tempo the moves were prepared for (follows the song). */
    this.tempo = 1;
    this.ring = null;
    this.note = null;
  }

  /**
   * Puts a coloured ring on the floor under the creature, so the eye can follow it in a crowd.
   * @param {string|null} color Null removes it.
   * @param {number} [radius]
   * @param {boolean} [bold] A wider ring (the player's own creature, friends).
   */
  setRing(color, radius = 0.34, bold = false) {
    if (this.ring) { this.group.remove(this.ring); this.ring.geometry.dispose(); this.ring.material.dispose(); this.ring = null; }
    if (!color) return this;
    const inv = 1 / this.group.scale.x;
    this.ring = new Mesh(new RingGeometry(radius * (bold ? 0.62 : 0.8) * inv, radius * inv, 40), new MeshBasicMaterial({ color: new Color(color), transparent: true, opacity: 0.9 }));
    this.ring.rotation.x = -Math.PI / 2;
    this.ring.position.y = 0.014;
    this.ring.userData.base = new Color(color);
    this.group.add(this.ring);
    return this;
  }

  /**
   * Floats a small coloured ball over the head: "this one is dancing a move it learned" (null removes it).
   * @param {string|null} color
   */
  setNote(color) {
    if (this.note) { this.group.remove(this.note); this.note.geometry.dispose(); this.note.material.dispose(); this.note = null; }
    if (!color) return this;
    const inv = 1 / this.group.scale.x;
    this.note = new Mesh(new SphereGeometry(0.07 * inv, 12, 8), new MeshBasicMaterial({ color: new Color(color).multiplyScalar(1.3) }));
    this.group.add(this.note);
    return this;
  }

  /** Places the creature. */
  setPosition(x, z) { this.group.position.set(x, 0, z); return this; }

  /** Turns to face an angle (0 = towards the camera). */
  face(angle) { this.faceTarget = angle; return this; }

  /** Turns to look at a point on the floor, by `amount` (0..1) of the way from facing the camera. */
  lookAt(x, z, amount = 0.6) {
    const a = Math.atan2(x - this.group.position.x, z - this.group.position.z);
    this.faceTarget = wrap(a) * amount;
    return this;
  }

  /** Sets the between-dances pose. */
  setMode(mode) { if (!this.walk) this.mode = mode; this.restMode = mode; return this; }

  /**
   * Starts dancing a playlist (loops).
   * @param {{dance: string, start: number, length: number}[]} segments
   * @param {{time?: number, exaggeration?: number, crossfade?: number}} [o]
   */
  startDance(segments, o = {}) {
    const pb = this.config.playback;
    const entries = segments.length === 1 ? [segments[0], { ...segments[0] }] : segments;
    const crossfade = o.crossfade ?? (segments.length === 1 ? pb.loopCrossfadeSec : pb.crossfadeSec);
    const sequencer = new Sequencer(entries.map((e) => ({ duration: e.length, label: e.dance })), crossfade);
    if (this.kind === 'limb') {
      this.body.setClips(entries.map((e) => this.library.clip(e, this.body.rigKey, this.body.rig)));
    } else {
      this.driver.setClips(entries.map((e) => this.library.clip(e, 'driver', this.driver)));
      this.body.reset();
    }
    this.dance = { sequencer, time: o.time ?? 0, exaggeration: o.exaggeration ?? pb.exaggeration };
    this.mode = 'dance';
    return this;
  }

  /** Stops dancing and returns to a rest pose. */
  stopDance(mode = 'idle') {
    this.dance = null;
    this.mode = this.restMode = mode;
    if (this.kind === 'morph') this.body.pivot.rotation.y = 0;
    return this;
  }

  /**
   * Walks (hops) to a spot.
   * @param {number} x
   * @param {number} z
   * @returns {Promise<void>} Resolves on arrival.
   */
  walkTo(x, z) {
    return new Promise((resolve) => {
      this.walk?.resolve();
      this.walk = { x, z, resolve };
      this.dance = null;
      this.mode = 'walk';
    });
  }

  /** Attaches a small object that floats above the head (or removes it with null). */
  setItem(object3d) {
    if (this.item) this.group.remove(this.item);
    this.item = object3d;
    if (object3d) this.group.add(object3d);
  }

  /** World position of a point just above the head. */
  headPosition(target) {
    return target.set(this.group.position.x, (this.height + 0.12) * this.group.scale.y + this.lift.position.y + this.group.position.y, this.group.position.z);
  }

  /**
   * Advances the creature.
   * @param {number} dt Seconds.
   * @param {number} pulse 0..1 beat pulse.
   */
  update(dt, pulse) {
    this.t += dt;
    const cfg = this.config.creature;
    let hop = 0;
    if (this.walk) {
      const p = this.group.position;
      const dx = this.walk.x - p.x, dz = this.walk.z - p.z;
      const d = Math.hypot(dx, dz);
      const step = cfg.walkSpeed * dt;
      if (d <= step) {
        p.x = this.walk.x; p.z = this.walk.z;
        const done = this.walk.resolve;
        this.walk = null;
        this.mode = this.restMode ?? 'idle';
        done();
      } else {
        p.x += (dx / d) * step; p.z += (dz / d) * step;
        this.faceTarget = Math.atan2(dx, dz);
        hop = Math.abs(Math.sin(this.t * Math.PI * cfg.hopsPerSec)) * cfg.hopHeight;
      }
    }
    const turn = 1 - Math.exp(-dt / cfg.turnSec);
    this.group.rotation.y += wrap(this.faceTarget - this.group.rotation.y) * turn;
    this.lift.position.y = hop + (this.mode === 'dance' ? pulse * 0.03 : 0);

    if (this.mode === 'dance' && this.dance) {
      this.dance.time += dt * this.tempo;
      const samples = this.dance.sequencer.sample(this.dance.time);
      if (this.kind === 'limb') {
        this.body.update(samples, dt, { exaggeration: this.dance.exaggeration, beatPulse: pulse, smoothingSec: this.config.playback.exaggerationSmoothingSec });
      } else {
        const f = this.driver.sample(samples, dt);
        this.body.update(f, dt, { exaggeration: this.dance.exaggeration * this.config.morph.danceGain, beatPulse: pulse, stepped: false, stepChanged: true });
      }
    } else if (this.kind === 'limb') {
      this.body.poseProcedural(this.mode, this.t, dt, pulse);
    } else {
      const f = NEUTRAL();
      const t = this.t;
      if (this.mode === 'walk') { f.bounce = Math.abs(Math.sin(t * Math.PI * cfg.hopsPerSec)) * 0.22 - 0.08; f.leanZ = 0.18; }
      else if (this.mode === 'wave') { f.leanX = Math.sin(t * 9) * 0.3; f.raise = 0.5; f.bounce = Math.abs(Math.sin(t * 4.5)) * 0.08; }
      else if (this.mode === 'cheer') { f.bounce = pulse * 0.22; f.raise = 0.9; f.handSpeed = 1.5; }
      else if (this.mode === 'watch') { f.bounce = -pulse * 0.05; f.leanX = Math.sin(t * 1.7) * 0.1; }
      else { f.bounce = Math.sin(t * 3) * 0.025; }
      this.body.update(f, dt, { exaggeration: 1, beatPulse: pulse, stepped: false, stepChanged: true });
    }
    if (this.ring) {
      this.ring.material.color.copy(this.ring.userData.base).multiplyScalar(0.85 + pulse * 0.5);
      this.ring.rotation.z = -this.group.rotation.y;
    }
    if (this.note) this.note.position.set(0, this.height + 0.22 + pulse * 0.06, 0);
    if (this.item) {
      this.item.position.set(0, this.height + 0.3 + Math.sin(this.t * 2.5) * 0.04 + hop, 0);
      this.item.rotation.y += dt * 1.2;
    }
  }

  dispose() {
    this.walk?.resolve();
    this.setRing(null); this.setNote(null);
    this.group.removeFromParent();
    this.body.dispose();
  }
}
