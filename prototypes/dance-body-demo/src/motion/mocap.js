// PROTOTYPE - NOT FOR PRODUCTION
// Question: which body approach lets a favourite object dance best?
// Date: 2026-12-08

/**
 * Mocap loading and preparation. A BVH is loaded once; each rig (the
 * human-proportioned driver and the chibi A body) gets its own copy of each
 * dance segment, cut to length, turned to face the camera, with travel
 * removed (dancing in place) and hip height mapped to that rig's legs.
 */
import { AnimationClip, Quaternion, QuaternionKeyframeTrack, Vector3, VectorKeyframeTrack } from 'three';
import { BVHLoader } from 'three/addons/loaders/BVHLoader.js';

const UP = new Vector3(0, 1, 0);
const LEG_CHAIN = ['LeftUpLeg', 'LeftLeg', 'LeftFoot', 'LeftToeBase'];

/**
 * Loads and parses a BVH file.
 * @param {string} url
 * @returns {Promise<{skeleton: import('three').Skeleton, clip: AnimationClip, legLength: number, baselineY: number}>}
 */
export async function loadDance(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Could not load ${url}: ${res.status}`);
  const { skeleton, clip } = new BVHLoader().parse(await res.text());
  const byName = Object.fromEntries(skeleton.bones.map((b) => [b.name, b]));
  // Leg length = thigh + shin, from the joint offsets (an offset is the parent's bone).
  const legLength = byName.LeftLeg.position.length() + byName.LeftFoot.position.length();
  const hipsTrack = clip.tracks.find((t) => t.name === 'Hips.position');
  const ys = [];
  for (let i = 1; i < hipsTrack.values.length; i += 3) ys.push(hipsTrack.values[i]);
  ys.sort((a, b) => a - b);
  return { skeleton, clip, legLength, baselineY: ys[Math.floor(ys.length / 2)] };
}

/**
 * Clones a BVH bone hierarchy with new bone lengths.
 * @param {import('three').Skeleton} skeleton Source skeleton (rest pose = zero rotations).
 * @param {(name: string, length: number) => number} lengthFor New length for the bone ending at `name`.
 * @returns {{root: import('three').Bone, bones: Record<string, import('three').Bone>}}
 */
export function buildRig(skeleton, lengthFor) {
  const root = skeleton.bones[0].clone(true);
  const bones = {};
  root.traverse((b) => {
    if (!b.isBone) return;
    if (b.name !== 'ENDSITE') bones[b.name] = b;
    if (b === root) return;
    const len = b.position.length();
    if (len > 1e-6) b.position.setLength(lengthFor(b.name === 'ENDSITE' ? `${b.parent.name}:end` : b.name, len));
  });
  root.position.set(0, 0, 0);
  return { root, bones };
}

/**
 * Hip height of a rig standing in its rest pose with feet on the floor.
 * @param {Record<string, import('three').Bone>} bones
 * @param {number} footHalfHeight Distance from the foot joint to the sole.
 */
export function restHipHeight(bones, footHalfHeight) {
  let y = 0;
  for (const name of LEG_CHAIN) y += bones[name].position.y;
  return -y + footHalfHeight;
}

/** Cuts [start, start+length] out of a track, rebasing times to 0. */
function cutTrack(track, start, length) {
  const { times, values } = track;
  const size = values.length / times.length;
  const end = start + length;
  let i0 = 0;
  while (i0 < times.length - 1 && times[i0 + 1] <= start) i0++;
  let i1 = i0;
  while (i1 < times.length - 1 && times[i1] < end) i1++;
  const outTimes = new Float32Array(i1 - i0 + 1);
  const outValues = new Float32Array((i1 - i0 + 1) * size);
  for (let i = i0; i <= i1; i++) {
    outTimes[i - i0] = Math.max(0, times[i] - start);
    for (let k = 0; k < size; k++) outValues[(i - i0) * size + k] = values[i * size + k];
  }
  return { times: outTimes, values: outValues };
}

/** Facing angle (around Y) of a hips rotation; forward is +Z in the BVH rest pose. */
function yawOf(q) {
  const f = new Vector3(0, 0, 1).applyQuaternion(q);
  return Math.atan2(f.x, f.z);
}

/**
 * Prepares one dance segment for one rig.
 * @param {{clip: AnimationClip, baselineY: number, legLength: number}} dance
 * @param {{start: number, length: number}} segment Seconds into the source clip.
 * @param {object} rig
 * @param {number} rig.legLength Thigh + shin of the target rig.
 * @param {number} rig.hipHeight Rest hip height of the target rig.
 * @param {number} highPassSec Window for removing travel.
 * @param {number} horizontalGain How much of the remaining hip sway to keep.
 * @returns {AnimationClip}
 */
export function prepareSegment(dance, segment, rig, highPassSec, horizontalGain) {
  const tracks = [];
  const scale = rig.legLength / dance.legLength;
  let yaw0 = 0;
  const hipsRot = dance.clip.tracks.find((t) => t.name === 'Hips.quaternion');
  const cutRot = cutTrack(hipsRot, segment.start, segment.length);
  yaw0 = yawOf(new Quaternion().fromArray(cutRot.values, 0));
  const turn = new Quaternion().setFromAxisAngle(UP, -yaw0);

  for (const track of dance.clip.tracks) {
    const isHipsPos = track.name === 'Hips.position';
    if (track.name.endsWith('.position') && !isHipsPos) continue; // keep the rig's own bone lengths
    const { times, values } = cutTrack(track, segment.start, segment.length);
    if (track.name === 'Hips.quaternion') {
      const q = new Quaternion();
      for (let i = 0; i < values.length; i += 4) {
        q.fromArray(values, i).premultiply(turn).toArray(values, i);
      }
      tracks.push(new QuaternionKeyframeTrack(track.name, times, values));
    } else if (isHipsPos) {
      const n = times.length;
      const x0 = values[0], z0 = values[2];
      const v = new Vector3();
      const xs = new Float32Array(n), zs = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        v.set(values[i * 3] - x0, 0, values[i * 3 + 2] - z0).applyAxisAngle(UP, -yaw0);
        xs[i] = v.x; zs[i] = v.z;
      }
      // remove travel: subtract a centred moving average
      const dt = n > 1 ? (times[n - 1] - times[0]) / (n - 1) : 1 / 120;
      const half = Math.max(1, Math.round(highPassSec / dt / 2));
      const out = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        let sx = 0, sz = 0, c = 0;
        for (let j = Math.max(0, i - half); j <= Math.min(n - 1, i + half); j++) { sx += xs[j]; sz += zs[j]; c++; }
        out[i * 3] = (xs[i] - sx / c) * scale * horizontalGain;
        out[i * 3 + 1] = rig.hipHeight + (values[i * 3 + 1] - dance.baselineY) * scale;
        out[i * 3 + 2] = (zs[i] - sz / c) * scale * horizontalGain;
      }
      tracks.push(new VectorKeyframeTrack(track.name, times, out));
    } else {
      tracks.push(new QuaternionKeyframeTrack(track.name, times, values));
    }
  }
  return new AnimationClip(`${segment.dance ?? 'seg'}@${segment.start}`, segment.length, tracks);
}
