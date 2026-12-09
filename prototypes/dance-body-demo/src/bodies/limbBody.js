// PROTOTYPE - NOT FOR PRODUCTION
// Question: which body approach lets a favourite object dance best?
// Date: 2026-12-08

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
import { createDeformUniforms, disposeTree, makeToonMesh } from '../toon.js';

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

export class LimbBody {
  /**
   * @param {object} p
   * @param {import('three').Skeleton} p.skeleton Any loaded mocap skeleton (topology source).
   * @param {{geometry: import('three').BufferGeometry, height: number, halfWidthAt: (y:number)=>number}} p.object
   * @param {object} p.chibi `config.chibi`
   * @param {object} p.render `config.render`
   */
  constructor({ skeleton, object, chibi, render }) {
    this.cfg = chibi;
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
    this.root = root;
    this.bones = bones;
    this.legLength = chibi.boneLengths.LeftLeg + chibi.boneLengths.LeftFoot;
    this.footHalf = chibi.footSize[1] / 2;
    this.hipHeight = restHipHeight(bones, this.footHalf);
    this.group.add(root);

    // body: the object itself, riding on the lower spine
    this.bodyUniforms = createDeformUniforms(object.height);
    const body = makeToonMesh(object.geometry.clone(), { ...toonOpts, uniforms: this.bodyUniforms });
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

    this.mixer = new AnimationMixer(root);
    this.actions = [];
    this.smoothed = new Map();
    this.groundOffset = 0;
    this.tmp = new Vector3();
    this.tmpQ = new Quaternion();
  }

  /** Rig description used to prepare clips for this body. */
  get rig() { return { legLength: this.legLength, hipHeight: this.hipHeight }; }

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
    if (o.exaggeration > 1.001) this.exaggerate(o.exaggeration, dt, o.smoothingSec);
    else this.smoothed.clear();
    this.snapToGround(dt);
    const p = o.beatPulse * this.cfg.beatPulse;
    this.bodyUniforms.uScaleY.value = 1 + p;
    this.bodyUniforms.uScaleXZ.value = 1 - p * 0.5;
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

  dispose() {
    this.mixer.stopAllAction();
    for (const a of this.actions) this.mixer.uncacheAction(a.getClip());
    this.mixer.uncacheRoot(this.root);
    this.group.removeFromParent();
    disposeTree(this.group);
  }
}
