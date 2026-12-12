import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import { createResident, poseAt, MOTION_FOR_PLACE, PERIODS, POSE_KEYS } from '../../src/game/resident.js';

const MOTIONS = ['nod-on-bench', 'warm-hands', 'crouch-look', 'hang-clothes', 'idle'];
const COLOR = '#FFB370';
const DT = 1 / 60;
const FRAMES = 600;
const EPS = 1e-6;
const SAMPLES = 97; // samples per loop
const SEATED_MAX = 0.6;
const MIN_PERIOD = 4;
const MAX_PERIOD = 8;
const FIGURE_HEIGHT = 1.7;

/** Builds a BVH-like { skeleton, clip } from [name, parentIndex, x, y, z] rows. */
function makeBvh(rows) {
  const bones = rows.map(([name, , x, y, z]) => {
    const b = new THREE.Bone();
    b.name = name;
    b.position.set(x, y, z);
    return b;
  });
  rows.forEach(([, parent], i) => { if (parent >= 0) bones[parent].add(bones[i]); });
  const root = rows[0];
  const clip = new THREE.AnimationClip('animation', -1, [
    new THREE.VectorKeyframeTrack(`${root[0]}.position`, [0, 1, 2], [0, root[3], 0, 30, root[3], 10, 0, root[3], 0]),
    new THREE.QuaternionKeyframeTrack(`${rows[1][0]}.quaternion`, [0, 1, 2], [0, 0, 0, 1, 0.1, 0, 0, 0.995, 0, 0, 0, 1]),
  ]);
  return { skeleton: new THREE.Skeleton(bones), clip };
}

/** A humanoid in centimetres, Mixamo-style names. */
const HUMANOID = [
  ['Hips', -1, 0, 95, 0],
  ['Spine', 0, 0, 12, 0],
  ['Spine1', 1, 0, 14, 0],
  ['Neck', 2, 0, 24, 0],
  ['Head', 3, 0, 8, 0],
  ['LeftShoulder', 2, 6, 20, 0],
  ['LeftArm', 5, 13, 0, 0],
  ['LeftForeArm', 6, 28, 0, 0],
  ['LeftHand', 7, 26, 0, 0],
  ['LeftHandIndex1', 8, 8, 0, 0],
  ['RightShoulder', 2, -6, 20, 0],
  ['RightArm', 10, -13, 0, 0],
  ['RightForeArm', 11, -28, 0, 0],
  ['RightHand', 12, -26, 0, 0],
  ['LeftUpLeg', 0, 9, 0, 0],
  ['LeftLeg', 14, 0, -44, 0],
  ['LeftFoot', 15, 0, -44, 0],
  ['LeftToeBase', 16, 0, -6, 14],
  ['RightUpLeg', 0, -9, 0, 0],
  ['RightLeg', 18, 0, -44, 0],
  ['RightFoot', 19, 0, -44, 0],
  ['RightToeBase', 20, 0, -6, 14],
];

const UNRELATED = [
  ['alpha', -1, 0, 1, 0],
  ['beta', 0, 0, 1, 0],
  ['gamma', 1, 0, 1, 0],
  ['delta', 2, 1, 0, 0],
];

function expectFiniteMatrices(group) {
  group.updateMatrixWorld(true);
  let meshes = 0;
  group.traverse((obj) => {
    if (obj.isMesh) meshes++;
    for (const e of obj.matrixWorld.elements) expect(Number.isFinite(e)).toBe(true);
  });
  return meshes;
}

function worldY(group, name) {
  return group.getObjectByName(name).getWorldPosition(new THREE.Vector3()).y;
}

describe('poseAt', () => {
  it.each(MOTIONS)('%s loops seamlessly and stays finite', (motion) => {
    const period = PERIODS[motion];
    expect(period).toBeGreaterThanOrEqual(MIN_PERIOD);
    expect(period).toBeLessThanOrEqual(MAX_PERIOD);
    for (let i = 0; i < SAMPLES; i++) {
      const t = (i / SAMPLES) * period * 3;
      const a = poseAt(motion, t);
      const b = poseAt(motion, t + period);
      expect(a.period).toBe(period);
      for (const key of POSE_KEYS) {
        expect(Number.isFinite(a[key])).toBe(true);
        expect(Math.abs(a[key] - b[key])).toBeLessThan(EPS);
      }
    }
  });

  it.each(MOTIONS)('%s has no jump across the loop seam', (motion) => {
    const period = PERIODS[motion];
    const before = poseAt(motion, period - 1e-4);
    const after = poseAt(motion, period + 1e-4);
    for (const key of POSE_KEYS) expect(Math.abs(before[key] - after[key])).toBeLessThan(1e-2);
  });

  it('nod-on-bench is seated with knees at about 90 degrees', () => {
    for (let i = 0; i < SAMPLES; i++) {
      const p = poseAt('nod-on-bench', (i / SAMPLES) * PERIODS['nod-on-bench']);
      expect(p.pelvisY).toBeLessThan(SEATED_MAX);
      expect(p.pelvisY).toBeGreaterThan(0.35);
      expect(p.lKneeX).toBeCloseTo(Math.PI / 2, 0);
    }
  });

  it('standing motions keep the hips at standing height, the crouch stays low', () => {
    for (let i = 0; i < SAMPLES; i++) {
      expect(poseAt('idle', (i / SAMPLES) * PERIODS.idle).pelvisY).toBeGreaterThan(0.85);
      expect(poseAt('warm-hands', (i / SAMPLES) * PERIODS['warm-hands']).pelvisY).toBeGreaterThan(0.85);
      expect(poseAt('crouch-look', (i / SAMPLES) * PERIODS['crouch-look']).pelvisY).toBeLessThan(0.5);
    }
  });

  it('unknown motions fall back to idle', () => {
    expect(poseAt('moonwalk', 1.25)).toEqual(poseAt('idle', 1.25));
  });

  it('maps every wish place to a known motion', () => {
    expect(Object.keys(MOTION_FOR_PLACE).sort()).toEqual(['konbini', 'laundromat', 'platform', 'rooftop']);
    for (const m of Object.values(MOTION_FOR_PLACE)) expect(MOTIONS).toContain(m);
  });
});

describe('createResident', () => {
  it.each(MOTIONS)('%s builds and runs 600 frames with finite matrices', (motion) => {
    const r = createResident({ motion, color: COLOR });
    expect(r.group.isGroup).toBe(true);
    r.appear();
    for (let f = 0; f < FRAMES; f++) {
      r.update(DT, f * DT);
      if (f % 60 === 0) expectFiniteMatrices(r.group);
    }
    expect(expectFiniteMatrices(r.group)).toBeGreaterThan(15);
  });

  it('starts invisible and appears over 1.2 s', () => {
    const r = createResident({ motion: 'idle', color: COLOR });
    const mat = r.group.getObjectByName('head').material;
    expect(r.visible).toBe(false);
    expect(mat.uniforms.uOpacity.value).toBe(0);
    r.appear();
    expect(r.visible).toBe(true);
    for (let f = 0; f < 36; f++) r.update(DT, f * DT); // 0.6 s
    const half = mat.uniforms.uOpacity.value;
    expect(half).toBeGreaterThan(0.2);
    expect(half).toBeLessThan(0.35);
    for (let f = 36; f < 80; f++) r.update(DT, f * DT);
    expect(mat.uniforms.uOpacity.value).toBeCloseTo(0.55, 6);
    expect(r.group.getObjectByName('body').scale.x).toBeCloseTo(1, 6);
  });

  it('uses an unlit additive material that ignores fog and depth writes', () => {
    const r = createResident({ motion: 'idle', color: COLOR });
    const mat = r.group.getObjectByName('head').material;
    expect(mat.blending).toBe(THREE.AdditiveBlending);
    expect(mat.depthWrite).toBe(false);
    expect(mat.fog).toBe(false);
    const decal = r.group.getObjectByName('floor-decal').material;
    expect(decal.blending).toBe(THREE.AdditiveBlending);
    expect(decal.fog).toBe(false);
  });

  it('stands 1.70 m tall with its feet on the floor', () => {
    const r = createResident({ motion: 'idle', color: COLOR });
    r.appear();
    for (let f = 0; f < 120; f++) r.update(DT, f * DT);
    r.group.updateMatrixWorld(true);
    const box = new THREE.Box3();
    r.group.getObjectByName('rig').traverse((obj) => { if (obj.isMesh) box.expandByObject(obj); });
    expect(box.max.y).toBeGreaterThan(FIGURE_HEIGHT - 0.06);
    expect(box.max.y).toBeLessThan(FIGURE_HEIGHT + 0.02);
    expect(Math.abs(box.min.y)).toBeLessThan(0.03);
  });

  it('hang-clothes reaches both hands above the head at its peak', () => {
    const r = createResident({ motion: 'hang-clothes', color: COLOR });
    r.appear();
    let peakL = -Infinity;
    let peakR = -Infinity;
    let lowest = Infinity;
    for (let f = 0; f < PERIODS['hang-clothes'] / DT + 120; f++) {
      r.update(DT, f * DT);
      r.group.updateMatrixWorld(true);
      const headTop = worldY(r.group, 'head') + 0.115;
      peakL = Math.max(peakL, worldY(r.group, 'hand-l') - headTop);
      peakR = Math.max(peakR, worldY(r.group, 'hand-r') - headTop);
      lowest = Math.min(lowest, worldY(r.group, 'hand-l'));
    }
    expect(peakL).toBeGreaterThan(0.1);
    expect(peakR).toBeGreaterThan(0.1);
    expect(lowest).toBeLessThan(0.7); // and bends down to the basket
  });

  it('warm-hands brings the hands together in front of the face', () => {
    const r = createResident({ motion: 'warm-hands', color: COLOR });
    r.appear();
    for (let f = 0; f < 90; f++) r.update(DT, 0); // finish the arrival scale-in, pose held at t = 0
    r.group.updateMatrixWorld(true);
    const l =r.group.getObjectByName('hand-l').getWorldPosition(new THREE.Vector3());
    const rr = r.group.getObjectByName('hand-r').getWorldPosition(new THREE.Vector3());
    expect(l.distanceTo(rr)).toBeLessThan(0.14);
    expect(l.y).toBeGreaterThan(1.25);
    expect(l.y).toBeLessThan(1.6);
    expect(l.z).toBeGreaterThan(0.15);
  });
});

describe('setClip', () => {
  it('returns false for a skeleton with unrelated bone names and keeps the procedural motion', () => {
    const r = createResident({ motion: 'idle', color: COLOR });
    expect(r.setClip(makeBvh(UNRELATED))).toBe(false);
    expect(r.group.getObjectByName('rig').visible).toBe(true);
    expect(r.group.getObjectByName('mocap')).toBeUndefined();
  });

  it('returns false for missing or malformed input', () => {
    const r = createResident({ motion: 'idle', color: COLOR });
    expect(r.setClip(null)).toBe(false);
    expect(r.setClip({})).toBe(false);
    expect(r.setClip({ skeleton: { bones: [] }, clip: null })).toBe(false);
  });

  it('drives the capsules from a humanoid clip, normalised and grounded', () => {
    const r = createResident({ motion: 'idle', color: COLOR });
    expect(r.setClip(makeBvh(HUMANOID))).toBe(true);
    expect(r.group.getObjectByName('rig').visible).toBe(false);
    r.appear();
    for (let f = 0; f < 150; f++) r.update(DT, f * DT);
    expectFiniteMatrices(r.group);
    const box = new THREE.Box3();
    r.group.getObjectByName('mocap').traverse((obj) => { if (obj.isMesh) box.expandByObject(obj); });
    expect(box.max.y).toBeGreaterThan(1.5);
    expect(box.max.y).toBeLessThan(1.9);
    expect(box.min.y).toBeGreaterThan(-0.08);
    expect(box.min.y).toBeLessThan(0.08);
    // root XZ translation (30 cm in the clip) is removed
    expect(Math.abs((box.min.x + box.max.x) / 2)).toBeLessThan(0.05);
  });
});
