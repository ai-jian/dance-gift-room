/**
 * Approach A: the favourite object grows small arms and legs on a shared
 * humanoid skeleton. Every creature uses the same bone names, so any
 * captured dance plays on any creature: teaching a dance is swapping a clip.
 * The skeleton is the mocap skeleton with chibi bone lengths; rotations come
 * straight from the capture.
 */
import { AnimationMixer, CapsuleGeometry, Group, Quaternion, SphereGeometry, Vector3 } from 'three';
import { buildRig, restHipHeight } from '../motion/mocap.js';
import { applySample, createActions } from '../motion/splice.js';
import { createDeformUniforms, disposeTree, makeToonMesh } from '../engine/toon.js';

const LIMBS = [
  ['LeftUpLeg', 'LeftLeg'], ['LeftLeg', 'LeftFoot'],
  ['RightUpLeg', 'RightLeg'], ['RightLeg', 'RightFoot'],
  ['LeftArm', 'LeftForeArm'], ['LeftForeArm', 'LeftHand'],
  ['RightArm', 'RightForeArm'], ['RightForeArm', 'RightHand'],
];
const FEET = [['LeftFoot', 'LeftToeBase'], ['RightFoot', 'RightToeBase']];
const HANDS = [['LeftHand', 'LeftHandIndex1'], ['RightHand', 'RightHandIndex1']];
const GROUND_JOINTS = ['LeftFoot', 'LeftToeBase', 'RightFoot', 'RightToeBase'];
const Y = new Vector3(0, 1, 0);

/** A capsule spanning from a bone's origin to `tip` (in that bone's frame). */
function segment(tip, radius, opts) {
  const len = tip.length();
  const geo = new CapsuleGeometry(radius, Math.max(1e-3, len), 4, 10);
  geo.translate(0, len / 2, 0); // capsule is centred: move its base to the joint
  const g = makeToonMesh(geo, opts);
  g.quaternion.setFromUnitVectors(Y, tip.clone().normalize());
  return g;
}

/**
 * A body on the shared dance skeleton: plays prepared clips, exaggerates
 * them, keeps the feet on the floor, and poses itself between dances.
 * Subclasses build the rig and hang meshes on its bones, then call `initRig`.
 */
export class RigBody {
  /**
   * @param {object} p
   * @param {import('three').Bone} p.root
   * @param {Record<string, import('three').Bone>} p.bones
   * @param {number} p.legLength Hip-to-sole distance used to scale captured hip travel.
   * @param {number} p.footHalf Distance from a foot joint to the sole.
   * @param {number} p.hipHeight Rest hip height.
   * @param {{groundSnapRiseSec: number, beatPulse: number}} p.cfg
   * @param {object} [p.bodyUniforms] Deform uniforms of the main body mesh (for the beat squash).
   */
  initRig({ root, bones, legLength, footHalf, hipHeight, cfg, bodyUniforms = null }) {
    this.root = root;
    this.bones = bones;
    this.legLength = legLength;
    this.footHalf = footHalf;
    this.hipHeight = hipHeight;
    this.cfg = cfg;
    this.bodyUniforms = bodyUniforms;
    this.mixer = new AnimationMixer(root);
    this.actions = [];
    this.smoothed = new Map();
    this.groundOffset = 0;
    this.tmp = new Vector3();
    this.tmpQ = new Quaternion();
  }

  /** Squashes the body a little on the beat. */
  pulse(k) {
    if (!this.bodyUniforms) return;
    this.bodyUniforms.uScaleY.value = 1 + k;
    this.bodyUniforms.uScaleXZ.value = 1 - k * 0.5;
  }

  /** Rig description used to prepare clips for this body. */
  get rig() { return { legLength: this.legLength, hipHeight: this.hipHeight }; }

  /** Cache key for clips prepared for these proportions. */
  get rigKey() { return 'chibi'; }

  /** Replaces the playlist clips (one per sequencer entry). */
  setClips(clips) {
    this.mixer.stopAllAction();
    for (const a of this.actions) this.mixer.uncacheAction(a.getClip());
    this.actions = createActions(this.mixer, clips);
    this.smoothed.clear();
    this.groundOffset = 0;
  }

  /**
   * Poses the body.
   * @param {ReturnType<import('../motion/splice.js').Sequencer['sample']>} samples
   * @param {number} dt Seconds since the last pose.
   * @param {{exaggeration: number, beatPulse: number, smoothingSec: number}} o
   */
  update(samples, dt, o) {
    applySample(this.mixer, this.actions, samples);
    if (this.hipLift) this.bones.Hips.position.y += this.hipLift;
    if (o.exaggeration > 1.001) this.exaggerate(o.exaggeration, dt, o.smoothingSec);
    else this.smoothed.clear();
    this.snapToGround(dt);
    this.pulse(o.beatPulse * this.cfg.beatPulse);
  }

  /** Pushes each joint further from its recent average pose (exaggerates motion, not the rest pose). */
  exaggerate(k, dt, tau) {
    const a = 1 - Math.exp(-dt / Math.max(1e-3, tau));
    for (const [name, bone] of Object.entries(this.bones)) {
      if (name === 'Hips') continue;
      let avg = this.smoothed.get(name);
      if (!avg) { avg = bone.quaternion.clone(); this.smoothed.set(name, avg); }
      avg.slerp(bone.quaternion, a);
      const delta = this.tmpQ.copy(avg).invert().multiply(bone.quaternion);
      if (delta.w < 0) { delta.x *= -1; delta.y *= -1; delta.z *= -1; delta.w *= -1; }
      const angle = 2 * Math.acos(Math.min(1, delta.w));
      if (angle < 1e-4) continue;
      const s = Math.sin(angle / 2);
      const axis = this.tmp.set(delta.x / s, delta.y / s, delta.z / s);
      delta.setFromAxisAngle(axis, Math.min(Math.PI * 0.9, angle * k));
      bone.quaternion.copy(avg).multiply(delta);
    }
    const hy = this.smoothed.get('__hipsY') ?? { v: this.bones.Hips.position.y };
    hy.v += (this.bones.Hips.position.y - hy.v) * a;
    this.smoothed.set('__hipsY', hy);
    this.bones.Hips.position.y = hy.v + (this.bones.Hips.position.y - hy.v) * k;
  }

  /** Keeps feet out of the floor; lets small hops show by settling back slowly. */
  snapToGround(dt) {
    this.root.updateMatrixWorld(true);
    let minY = Infinity;
    for (const name of GROUND_JOINTS) {
      this.bones[name].getWorldPosition(this.tmp);
      this.group.worldToLocal(this.tmp);
      minY = Math.min(minY, this.tmp.y);
    }
    const target = this.footHalf - minY;
    const rise = 1 - Math.exp(-dt / this.cfg.groundSnapRiseSec);
    if (target > this.groundOffset) this.groundOffset = target;
    else this.groundOffset += (target - this.groundOffset) * rise;
    this.bones.Hips.position.y += this.groundOffset;
  }

  /**
   * Poses the body without mocap, for the moments between dances.
   * @param {'idle'|'walk'|'wave'|'cheer'|'watch'} kind
   * @param {number} t Seconds (drives the cycle).
   * @param {number} dt Seconds since the last pose.
   * @param {number} pulse 0..1 beat pulse.
   */
  poseProcedural(kind, t, dt, pulse) {
    for (const a of this.actions) a.setEffectiveWeight(0);
    const b = this.bones;
    for (const bone of Object.values(b)) bone.quaternion.identity();
    b.Hips.position.set(0, this.hipHeight, 0);
    this.smoothed.clear();
    // rest pose is a T: left arm along +X, right along -X; arms hang by turning about Z
    const hang = this.armHang ?? 1.2;
    let armL = -hang + Math.sin(t * 2.1) * 0.06, armR = hang - Math.sin(t * 2.1 + 1) * 0.06;
    let bob = Math.sin(t * 3) * 0.012;
    if (kind === 'walk') {
      const p = t * Math.PI * 2 * 2.4;
      b.LeftUpLeg.rotation.x = Math.sin(p) * 0.75;
      b.RightUpLeg.rotation.x = -Math.sin(p) * 0.75;
      b.LeftLeg.rotation.x = Math.max(0, Math.cos(p)) * 0.7;
      b.RightLeg.rotation.x = Math.max(0, -Math.cos(p)) * 0.7;
      b.LeftArm.rotation.y = Math.sin(p) * 0.5;
      b.RightArm.rotation.y = Math.sin(p) * 0.5;
      armL = -hang * 0.85; armR = hang * 0.85;
      b.LowerBack.rotation.x = 0.08;
    } else if (kind === 'wave') {
      armR = -0.9 + Math.sin(t * 11) * 0.35;
      b.RightForeArm.rotation.z = Math.sin(t * 11) * 0.5;
      b.LowerBack.rotation.z = -0.08;
      bob = Math.abs(Math.sin(t * 5.5)) * 0.03;
    } else if (kind === 'cheer') {
      armL = 0.9 + pulse * 0.35; armR = -0.9 - pulse * 0.35;
      bob = pulse * 0.07;
      b.LeftUpLeg.rotation.z = 0.12; b.RightUpLeg.rotation.z = -0.12;
    } else if (kind === 'watch') {
      bob = -pulse * 0.035;
      b.LowerBack.rotation.z = Math.sin(t * 1.7) * 0.06;
      b.LeftLeg.rotation.x = pulse * 0.25; b.LeftUpLeg.rotation.x = -pulse * 0.12;
      b.RightLeg.rotation.x = pulse * 0.25; b.RightUpLeg.rotation.x = -pulse * 0.12;
    }
    b.LeftArm.rotation.z = armL;
    b.RightArm.rotation.z = armR;
    b.Hips.position.y += bob;
    this.groundOffset = 0;
    if (kind !== 'cheer' && kind !== 'wave') this.snapToGround(dt);
    this.pulse(pulse * this.cfg.beatPulse);
  }

  dispose() {
    this.mixer.stopAllAction();
    for (const a of this.actions) this.mixer.uncacheAction(a.getClip());
    this.mixer.uncacheRoot(this.root);
    this.group.removeFromParent();
    disposeTree(this.group);
  }
}

export class LimbBody extends RigBody {
  /**
   * @param {object} p
   * @param {import('three').Skeleton} p.skeleton Any loaded mocap skeleton (topology source).
   * @param {{geometry: import('three').BufferGeometry, height: number, halfWidthAt: (y:number)=>number}} p.object
   * @param {object} p.chibi `config.chibi`
   * @param {object} p.render `config.render`
   */
  constructor({ skeleton, object, chibi, render }) {
    super();
    this.group = new Group();
    const toonOpts = { outlineWidth: render.outlineWidth, outlineColor: render.outlineColor };

    // Arms leave the body at its side, at shoulder height.
    const shoulderLocalY = chibi.bodyBaseBelowHips + chibi.boneLengths.Spine + chibi.boneLengths.Spine1;
    const shoulderX = object.halfWidthAt(shoulderLocalY) + chibi.limbRadius * 0.3;
    const lengthFor = (name, len) => {
      if (chibi.boneLengths[name] !== undefined) return chibi.boneLengths[name];
      if (name === 'LeftArm' || name === 'RightArm') return null;
      return len * chibi.defaultBoneScale;
    };
    const { root, bones } = buildRig(skeleton, (name, len) => lengthFor(name, len) ?? len * chibi.defaultBoneScale);
    for (const side of ['LeftArm', 'RightArm']) {
      const p = bones[side].position;
      const dir = p.clone().normalize();
      p.copy(dir.multiplyScalar(shoulderX / Math.max(0.2, Math.abs(dir.x))));
      p.y = 0;
      p.z = 0;
    }
    const footHalf = chibi.footSize[1] / 2;
    this.group.add(root);

    // body: the object itself, riding on the lower spine
    this.bodyUniforms = createDeformUniforms(object.height);
    const body = makeToonMesh(object.geometry.clone(), { ...toonOpts, uniforms: this.bodyUniforms, map: object.map });
    body.position.y = -chibi.bodyBaseBelowHips;
    bones.LowerBack.add(body);
    this.body = body;

    for (const [from, to] of LIMBS) {
      bones[from].add(segment(bones[to].position, chibi.limbRadius, { ...toonOpts, color: chibi.limbColor }));
    }
    for (const [from, to] of FEET) {
      const tip = bones[to].position.clone();
      const foot = makeToonMesh(new SphereGeometry(0.5, 20, 14), { ...toonOpts, color: chibi.footColor });
      const [w, h, l] = chibi.footSize;
      foot.scale.set(w, h, l);
      foot.position.copy(tip).multiplyScalar(0.5);
      foot.position.y -= h * 0.15;
      bones[from].add(foot);
    }
    for (const [from, to] of HANDS) {
      const hand = makeToonMesh(new SphereGeometry(chibi.handRadius, 18, 12), { ...toonOpts, color: chibi.handColor });
      hand.position.copy(bones[to].position).multiplyScalar(0.6);
      bones[from].add(hand);
    }

    this.initRig({
      root, bones, legLength: chibi.boneLengths.LeftLeg + chibi.boneLengths.LeftFoot, footHalf,
      hipHeight: restHipHeight(bones, footHalf), cfg: chibi, bodyUniforms: this.bodyUniforms,
    });
  }
}
