// PROTOTYPE - NOT FOR PRODUCTION
// Question: which body approach lets a favourite object dance best?
// Date: 2026-12-08

/**
 * Reads the "feel" of a dance from a human-proportioned driver rig, frame by
 * frame, for approach B (an object with no limbs). Everything is expressed in
 * the dancer's own heading frame and in leg lengths, so it does not depend on
 * where the dancer faces or how tall the performer was.
 */
import { Vector3 } from 'three';

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const follow = (cur, target, dt, tau) => cur + (target - cur) * (1 - Math.exp(-dt / Math.max(1e-4, tau)));

export class DanceFeatures {
  /**
   * @param {Record<string, import('three').Bone>} bones Driver rig bones.
   * @param {import('three').Object3D} space Object whose local frame the rig dances in.
   * @param {number} legLength Driver leg length in that frame.
   * @param {{lowpassSec: number, handSpeedSmoothingSec: number}} cfg
   */
  constructor(bones, space, legLength, cfg) {
    this.bones = bones;
    this.space = space;
    this.L = legLength;
    this.cfg = cfg;
    this.v = { hips: new Vector3(), neck: new Vector3(), lh: new Vector3(), rh: new Vector3(), tmp: new Vector3() };
    this.reset();
  }

  /** Forgets history (call after a jump in time or a change of dance). */
  reset() {
    this.initialised = false;
    this.hipsYLow = 0;
    this.yaw = 0;
    this.yawLow = 0;
    this.leanLowX = 0;
    this.leanLowZ = 0;
    this.prevL = new Vector3();
    this.prevR = new Vector3();
    this.handSpeed = 0;
    /** Latest values, all dimensionless. */
    this.out = { bounce: 0, leanX: 0, leanZ: 0, raise: 0, spread: 1, handSpeed: 0, sway: 0, yaw: 0, twist: 0 };
  }

  local(bone, target) {
    bone.getWorldPosition(target);
    return this.space.worldToLocal(target);
  }

  /**
   * Samples the driver's current pose.
   * @param {number} dt Seconds since the last sample.
   */
  update(dt) {
    const { hips, neck, lh, rh } = this.v;
    const b = this.bones;
    this.local(b.Hips, hips);
    this.local(b.Neck1, neck);
    this.local(b.LeftHand, lh);
    this.local(b.RightHand, rh);
    const f = this.v.tmp.set(0, 0, 1).applyQuaternion(b.Hips.quaternion);
    const yawRaw = Math.atan2(f.x, f.z);

    if (!this.initialised) {
      this.hipsYLow = hips.y;
      this.yaw = yawRaw;
      this.yawLow = yawRaw;
      this.prevL.copy(lh).sub(hips);
      this.prevR.copy(rh).sub(hips);
      const sp = { x: neck.x - hips.x, y: neck.y - hips.y, z: neck.z - hips.z };
      const len = Math.hypot(sp.x, sp.y, sp.z) || 1;
      const c0 = Math.cos(-yawRaw), s0 = Math.sin(-yawRaw);
      this.leanLowX = (sp.x * c0 + sp.z * s0) / len;
      this.leanLowZ = (-sp.x * s0 + sp.z * c0) / len;
      this.initialised = true;
    }
    this.yaw += wrap(yawRaw - this.yaw);
    this.yawLow = follow(this.yawLow, this.yaw, dt, this.cfg.lowpassSec);
    this.hipsYLow = follow(this.hipsYLow, hips.y, dt, this.cfg.lowpassSec);

    // heading frame: rotate offsets by -yaw
    const c = Math.cos(-this.yaw), s = Math.sin(-this.yaw);
    const toHeading = (v) => ({ x: v.x * c + v.z * s, y: v.y, z: -v.x * s + v.z * c });
    const spine = toHeading({ x: neck.x - hips.x, y: neck.y - hips.y, z: neck.z - hips.z });
    const spineLen = Math.hypot(spine.x, spine.y, spine.z) || 1;
    const hipsH = toHeading(hips);

    const relL = this.v.tmp.copy(lh).sub(hips);
    const speedL = relL.distanceTo(this.prevL);
    this.prevL.copy(relL);
    const relR = this.v.tmp.copy(rh).sub(hips);
    const speedR = relR.distanceTo(this.prevR);
    this.prevR.copy(relR);
    const instSpeed = dt > 0 ? (speedL + speedR) / dt / this.L : 0;
    this.handSpeed = follow(this.handSpeed, instSpeed, dt, this.cfg.handSpeedSmoothingSec);

    const o = this.out;
    o.bounce = (hips.y - this.hipsYLow) / this.L;
    // lean: mostly the change from the dancer's usual posture, plus a little of the posture itself
    const lx = spine.x / spineLen, lz = spine.z / spineLen;
    this.leanLowX = follow(this.leanLowX, lx, dt, this.cfg.lowpassSec);
    this.leanLowZ = follow(this.leanLowZ, lz, dt, this.cfg.lowpassSec);
    const keep = this.cfg.staticLean ?? 0.25;
    o.leanX = lx - this.leanLowX * (1 - keep);
    o.leanZ = lz - this.leanLowZ * (1 - keep);
    o.raise = ((lh.y + rh.y) / 2 - neck.y) / this.L;
    o.spread = Math.hypot(lh.x - rh.x, lh.z - rh.z) / this.L;
    o.handSpeed = this.handSpeed;
    o.sway = hipsH.x / this.L;
    o.yaw = this.yaw;
    o.twist = wrap(this.yaw - this.yawLow);
    return o;
  }
}
