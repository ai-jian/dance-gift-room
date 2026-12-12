/**
 * Residents — figures of light.
 * Implements design/art-bible.md §8 "Residents (figures of light)" and §2 "Palette":
 * a 1.70 m capsule figure, unlit additive, brighter at the silhouette, no face,
 * no real light, an additive floor decal under the feet, 1.2 s arrival.
 *
 * Conventions: origin at the feet on y = 0, facing +Z, the figure's left is +X.
 * Joint angles are raw Euler radians on a tiny forward-kinematics rig:
 *  - X rotation on an upward bone (spine, chest, head) leans it FORWARD when positive;
 *  - X rotation on a hanging bone (arm, leg) swings it BACKWARD when positive
 *    (so hip flexion / raising an arm forward / bending the elbow are negative,
 *    knee flexion and going up on the toes are positive);
 *  - Z rotation on a hanging bone moves it toward +X when positive.
 */
import * as THREE from 'three';

/* ------------------------------------------------------------------ */
/* Tuning (single place for every number a designer may want to touch) */
/* ------------------------------------------------------------------ */

/** Body proportions in metres. They sum to a 1.70 m standing figure. */
const BODY = {
  ankle: 0.06, // ankle joint above the floor, foot flat
  toeLever: 0.13, // ankle to ball of foot; how much a tiptoe lifts the ankle
  shank: 0.42,
  thigh: 0.42,
  hipHalf: 0.09,
  spine: 0.24, // pelvis joint to chest joint
  chest: 0.28, // chest joint to neck joint
  shoulderHalf: 0.19,
  shoulderDrop: 0.04, // shoulders sit this far below the neck joint
  upperArm: 0.28,
  foreArm: 0.25,
  hand: 0.09,
  foot: 0.17,
  headUp: 0.165, // neck joint to head centre
  headRx: 0.092,
  headRy: 0.115,
  headRz: 0.1,
};

/** Capsule radii in metres (art bible: 0.045–0.09). */
const RADIUS = {
  pelvis: 0.09, spine: 0.085, chest: 0.09, shoulders: 0.06, neck: 0.045,
  thigh: 0.075, shank: 0.058, foot: 0.045, upperArm: 0.052, foreArm: 0.046, hand: 0.045,
};

/** Look of the light. */
const LOOK = {
  opacity: 0.55, // art bible §8
  gain: 1.6, // colour multiplier > 1 so bloom catches the figure
  core: 0.45, // brightness facing the camera
  rim: 1.25, // extra brightness at the silhouette (fresnel)
  shimmer: 0.02, // ±2 %
  decalSize: 1.2,
  decalOpacity: 0.25,
  appearSeconds: 1.2,
  appearScaleFrom: 0.82,
  smoothing: 14, // 1/s, how quickly the rig follows the pose
  maxDt: 0.1,
};

/** Target figure height in metres. */
const HEIGHT = 1.7;

/** Head beat of the bench nod, seconds (the motion period is four beats). */
const NOD_BEAT = 1.8;

/**
 * Loop length in seconds of every procedural motion.
 * `poseAt(m, t)` equals `poseAt(m, t + PERIODS[m])`.
 */
export const PERIODS = Object.freeze({
  'nod-on-bench': NOD_BEAT * 4,
  'warm-hands': 8,
  'crouch-look': 8,
  'hang-clothes': 8,
  idle: 6,
});

/** Maps a content.json wish place id to a procedural motion name. */
export const MOTION_FOR_PLACE = {
  laundromat: 'nod-on-bench',
  platform: 'warm-hands',
  konbini: 'crouch-look',
  rooftop: 'hang-clothes',
};

/**
 * Names of the numeric fields of a pose, in a fixed order.
 * `pelvisX/Y/Z` are metres (pelvis joint position relative to the feet origin),
 * everything else is radians.
 */
export const POSE_KEYS = Object.freeze([
  'pelvisX', 'pelvisY', 'pelvisZ', 'pelvisYaw', 'pelvisRoll',
  'spineX', 'spineZ', 'chestX', 'chestY',
  'headX', 'headY', 'headZ',
  'lShoulderX', 'lShoulderZ', 'lElbowX', 'lElbowZ',
  'rShoulderX', 'rShoulderZ', 'rElbowX', 'rElbowZ',
  'lHipX', 'lHipZ', 'lKneeX', 'lAnkleX',
  'rHipX', 'rHipZ', 'rKneeX', 'rAnkleX',
]);

/* ------------------------------------------------------------------ */
/* Pose functions (pure)                                               */
/* ------------------------------------------------------------------ */

const TAU = Math.PI * 2;

function smoother(a, b, x) {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * k * (k * (k * 6 - 15) + 10);
}

/** Eased window on a 0..1 phase: rises a→b, holds, falls c→d. Zero at both ends. */
function win(ph, a, b, c, d) {
  return smoother(a, b, ph) * (1 - smoother(c, d, ph));
}

/** Height of the hip joint above the floor for one leg, from its joint angles. */
function legHeight(hip, hipZ, knee, ankle) {
  const footPitch = hip + knee + ankle;
  return BODY.thigh * Math.cos(hip) * Math.cos(hipZ) + BODY.shank * Math.cos(hip + knee) * Math.cos(hipZ)
    + BODY.ankle + BODY.toeLever * Math.sin(Math.max(0, Math.min(1.2, footPitch)));
}

/** Side-to-side weight shift: pelvis slides by dx, rolls a little, legs and spine compensate. */
function weightShift(p, dx, roll) {
  p.pelvisX = dx;
  p.pelvisRoll = roll;
  const z = -dx / (BODY.thigh + BODY.shank) - roll;
  p.lHipZ = z;
  p.rHipZ = z;
  p.spineZ = -roll * 1.2;
}

function writeIdle(p, ph) {
  const s = Math.sin(TAU * ph);
  weightShift(p, 0.028 * s, 0.03 * s);
  p.lKneeX = 0.09 + 0.06 * s;
  p.rKneeX = 0.09 - 0.06 * s;
  p.lHipX = -p.lKneeX / 2;
  p.rHipX = -p.rKneeX / 2;
  p.spineX = 0.02;
  p.chestX = 0.03 + 0.012 * Math.sin(TAU * 2 * ph);
  p.headX = 0.04;
  p.headY = 0.14 * Math.sin(TAU * ph + 1.1);
  p.lShoulderX = 0.04 + 0.02 * s;
  p.rShoulderX = 0.04 - 0.02 * s;
  p.lShoulderZ = 0.09;
  p.rShoulderZ = -0.09;
  p.lElbowX = -0.16;
  p.rElbowX = -0.16;
}

function writeNod(p, ph, t) {
  const b = t / NOD_BEAT - Math.floor(t / NOD_BEAT);
  const dip = 0.5 - 0.5 * Math.cos(TAU * b); // 0 between beats, 1 on the beat
  const groove = 1 + 0.25 * Math.sin(TAU * ph);
  const hip = -(Math.PI / 2 + 0.05);
  p.lHipX = hip;
  p.rHipX = hip;
  p.lKneeX = -hip; // shanks vertical: knees at 90°
  p.rKneeX = -hip;
  p.lHipZ = 0.07;
  p.rHipZ = -0.07;
  p.pelvisZ = -BODY.thigh; // hips sit behind the feet; the seat is at z ≈ -0.42
  p.spineX = 0.1 + 0.02 * dip;
  p.spineZ = 0.03 * Math.sin(TAU * 2 * ph);
  p.chestX = 0.1 + 0.03 * dip * groove;
  p.headX = 0.06 + 0.17 * dip * dip * groove;
  p.headY = 0.1 * Math.sin(TAU * ph);
  p.headZ = 0.05 * Math.sin(TAU * 2 * ph + 0.6);
  p.lShoulderX = -0.42;
  p.rShoulderX = -0.42;
  p.lShoulderZ = 0.04;
  p.rShoulderZ = -0.04;
  p.lElbowX = -0.95;
  p.rElbowX = -0.95 - 0.06 * dip; // right hand pats the thigh very slightly
  // right foot taps: heel planted, toe lifts between beats and lands on the beat
  const toe = 0.5 + 0.5 * Math.cos(TAU * b);
  p.rAnkleX = -0.34 * toe * toe;
  p.lAnkleX = 0;
}

function writeWarm(p, ph) {
  const s = Math.sin(TAU * ph);
  const blow = win(ph, 0.1, 0.18, 0.3, 0.38) + win(ph, 0.6, 0.68, 0.8, 0.88);
  weightShift(p, 0.03 * s, 0.03 * s);
  p.lKneeX = 0.08 + 0.05 * s;
  p.rKneeX = 0.08 - 0.05 * s;
  p.lHipX = -p.lKneeX / 2;
  p.rHipX = -p.rKneeX / 2;
  p.spineX = 0.06 + 0.03 * blow;
  p.chestX = 0.08 + 0.05 * blow;
  p.headX = 0.1 + 0.22 * blow;
  p.headY = 0.05 * Math.sin(TAU * ph + 0.8);
  const lift = 0.08 * blow + 0.015 * Math.sin(TAU * 2 * ph);
  p.lShoulderX = -0.78 - lift;
  p.rShoulderX = -0.78 - lift;
  p.lShoulderZ = 0.02;
  p.rShoulderZ = -0.02;
  p.lElbowX = -2.0;
  p.rElbowX = -2.0;
  p.lElbowZ = -0.6; // forearms converge: hands together around the cup
  p.rElbowZ = 0.6;
}

function writeCrouch(p, ph) {
  const reach = win(ph, 0.15, 0.32, 0.5, 0.68);
  const bob = Math.sin(TAU * ph);
  const hip = -2.0 - 0.02 * bob;
  const knee = 2.4 + 0.03 * bob;
  p.lHipX = hip;
  p.rHipX = hip;
  p.lKneeX = knee;
  p.rKneeX = knee;
  p.lHipZ = 0.16;
  p.rHipZ = -0.16;
  p.lAnkleX = 0.45 - (hip + knee); // heels off the floor, weight on the balls of the feet
  p.rAnkleX = p.lAnkleX;
  p.pelvisZ = -0.2 + 0.03 * reach;
  p.spineX = 0.35;
  p.chestX = 0.25 + 0.08 * reach;
  p.headX = -0.25 + 0.06 * Math.sin(TAU * ph + 2.0);
  p.headY = 0.16 * Math.sin(TAU * ph + Math.PI / 2);
  p.headZ = 0.22 * Math.sin(TAU * ph);
  // left forearm rests across the knee; right hand reaches to the shelf and comes back
  p.lShoulderX = -1.1;
  p.lShoulderZ = 0.1;
  p.lElbowX = -0.9;
  p.lElbowZ = -0.25;
  p.rShoulderX = -1.1 - 0.75 * reach;
  p.rShoulderZ = -0.1;
  p.rElbowX = -0.9 + 0.75 * reach;
  p.rElbowZ = 0.25 * (1 - reach);
}

function writeHang(p, ph) {
  const bend = win(ph, 0.02, 0.1, 0.14, 0.22);
  const up = win(ph, 0.26, 0.36, 0.5, 0.58) + win(ph, 0.64, 0.74, 0.88, 0.97);
  const upR = win(ph, 0.28, 0.39, 0.5, 0.59) + win(ph, 0.66, 0.77, 0.88, 0.98); // right arm follows
  const peg = Math.sin(TAU * 8 * ph); // small pegging movement while held up
  const knee = 0.06 + 0.55 * bend;
  p.lKneeX = knee;
  p.rKneeX = knee;
  p.lHipX = -knee / 2;
  p.rHipX = -knee / 2;
  p.lAnkleX = -knee / 2 + 0.55 * up; // tiptoe
  p.rAnkleX = p.lAnkleX;
  p.pelvisZ = -0.1 * bend;
  p.spineX = 0.02 + 0.6 * bend - 0.06 * up;
  p.chestX = 0.03 + 0.4 * bend - 0.05 * up;
  p.headX = 0.03 + 0.15 * bend - 0.35 * up;
  p.headY = 0.08 * Math.sin(TAU * ph);
  p.lShoulderX = 0.05 - 2.95 * up - 1.35 * bend;
  p.rShoulderX = 0.05 - 2.95 * upR - 1.35 * bend;
  p.lShoulderZ = 0.08 + 0.1 * up;
  p.rShoulderZ = -0.08 - 0.1 * upR;
  p.lElbowX = -0.15 - 0.1 * up * (1 + peg) - 0.15 * bend;
  p.rElbowX = -0.15 - 0.1 * upR * (1 - peg) - 0.15 * bend;
}

/**
 * Writes the pose of `motion` at time `t` into `out` without allocating.
 * @param {string} motion
 * @param {number} t seconds
 * @param {object} out
 * @returns {object} out
 */
function writePose(motion, t, out) {
  const m = Object.prototype.hasOwnProperty.call(PERIODS, motion) ? motion : 'idle';
  const period = PERIODS[m];
  const time = Number.isFinite(t) ? t : 0;
  const ph = time / period - Math.floor(time / period);
  for (let i = 0; i < POSE_KEYS.length; i++) out[POSE_KEYS[i]] = 0;
  out.period = period;
  // feet flat unless a motion says otherwise: NaN marks "derive from the leg"
  out.lAnkleX = NaN;
  out.rAnkleX = NaN;
  if (m === 'nod-on-bench') writeNod(out, ph, time - Math.floor(time / period) * period);
  else if (m === 'warm-hands') writeWarm(out, ph);
  else if (m === 'crouch-look') writeCrouch(out, ph);
  else if (m === 'hang-clothes') writeHang(out, ph);
  else writeIdle(out, ph);
  if (Number.isNaN(out.lAnkleX)) out.lAnkleX = -(out.lHipX + out.lKneeX);
  if (Number.isNaN(out.rAnkleX)) out.rAnkleX = -(out.rHipX + out.rKneeX);
  // keep the supporting foot on the floor
  out.pelvisY = Math.max(
    legHeight(out.lHipX, out.lHipZ + out.pelvisRoll, out.lKneeX, out.lAnkleX),
    legHeight(out.rHipX, out.rHipZ + out.pelvisRoll, out.rKneeX, out.rAnkleX),
  );
  return out;
}

/**
 * Pure pose function: joint angles (radians) and the pelvis offset (metres) of a
 * procedural motion at time `t`. Loops seamlessly with period `pose.period`
 * (see `PERIODS`). Unknown motions fall back to 'idle'.
 * @param {'nod-on-bench'|'warm-hands'|'crouch-look'|'hang-clothes'|'idle'} motion
 * @param {number} t seconds
 * @returns {Record<string, number>} a new object with every key of `POSE_KEYS` plus `period`
 */
export function poseAt(motion, t) {
  return writePose(motion, t, {});
}

/* ------------------------------------------------------------------ */
/* Material and decal                                                  */
/* ------------------------------------------------------------------ */

const VERT = /* glsl */ `
uniform float uTime;
uniform float uShimmer;
varying vec3 vN;
varying vec3 vV;
varying float vShimmer;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  vec4 w = modelMatrix * vec4(position, 1.0);
  vShimmer = 1.0 + uShimmer * sin(uTime * 7.3 + w.y * 23.0 + w.x * 11.0);
  gl_Position = projectionMatrix * mv;
}`;

const FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;
uniform float uCore;
uniform float uRim;
varying vec3 vN;
varying vec3 vV;
varying float vShimmer;
void main() {
  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0);
  gl_FragColor = vec4(uColor * (uCore + uRim * f) * vShimmer, uOpacity);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

function lightMaterial(color) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(color).multiplyScalar(LOOK.gain) },
      uOpacity: { value: 0 },
      uCore: { value: LOOK.core },
      uRim: { value: LOOK.rim },
      uTime: { value: 0 },
      uShimmer: { value: LOOK.shimmer },
    },
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
}

function floorDecal(color) {
  const m = new THREE.MeshBasicMaterial({
    color: new THREE.Color(color),
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false,
  });
  // Node (tests) has no DOM: fall back to a plain colour disc.
  if (typeof document !== 'undefined') {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const ctx = c.getContext('2d');
    if (ctx) {
      const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.35, 'rgba(255,255,255,0.45)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      m.map = tex;
    }
  }
  const mesh = new THREE.Mesh(new THREE.CircleGeometry(LOOK.decalSize / 2, 32), m);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.012;
  mesh.renderOrder = 1;
  mesh.name = 'floor-decal';
  return mesh;
}

/* ------------------------------------------------------------------ */
/* Rig                                                                 */
/* ------------------------------------------------------------------ */

function joint(name, parent, x, y, z) {
  const j = new THREE.Object3D();
  j.name = name;
  j.position.set(x, y, z);
  parent.add(j);
  return j;
}

/** Capsule whose total length (caps included) is `len`, running along Y, centred. */
function capsuleGeo(radius, len) {
  return new THREE.CapsuleGeometry(radius, Math.max(0.001, len - radius * 2), 4, 10);
}

function limb(name, parent, material, radius, len, dir) {
  // dir: 'down' | 'up' | 'fwd' | 'side'
  const mesh = new THREE.Mesh(capsuleGeo(radius, len + radius * 2), material);
  mesh.name = name;
  if (dir === 'down') mesh.position.y = -len / 2;
  else if (dir === 'up') mesh.position.y = len / 2;
  else if (dir === 'fwd') mesh.rotation.x = Math.PI / 2;
  else if (dir === 'side') mesh.rotation.z = Math.PI / 2;
  parent.add(mesh);
  return mesh;
}

function buildRig(material) {
  const B = BODY;
  const R = RADIUS;
  const root = new THREE.Group();
  root.name = 'rig';
  const j = {};
  j.pelvis = joint('pelvis', root, 0, B.ankle + B.shank + B.thigh, 0);
  limb('pelvis-mesh', j.pelvis, material, R.pelvis, B.hipHalf * 2 - 0.02, 'side');
  j.spine = joint('spine', j.pelvis, 0, 0, 0);
  limb('spine-mesh', j.spine, material, R.spine, B.spine, 'up');
  j.chest = joint('chest', j.spine, 0, B.spine, 0);
  limb('chest-mesh', j.chest, material, R.chest, B.chest - R.chest, 'up');
  const sh = limb('shoulders-mesh', j.chest, material, R.shoulders, B.shoulderHalf * 2, 'side');
  sh.position.y = B.chest - B.shoulderDrop;
  j.head = joint('neck', j.chest, 0, B.chest, 0);
  limb('neck-mesh', j.head, material, R.neck, 0.07, 'up');
  const head = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), material);
  head.name = 'head';
  head.scale.set(B.headRx, B.headRy, B.headRz);
  head.position.y = B.headUp;
  j.head.add(head);

  for (const [s, sx] of [['l', 1], ['r', -1]]) {
    const shoulder = joint(`${s}-shoulder`, j.chest, sx * B.shoulderHalf, B.chest - B.shoulderDrop, 0);
    limb(`${s}-upperarm`, shoulder, material, R.upperArm, B.upperArm, 'down');
    const elbow = joint(`${s}-elbow`, shoulder, 0, -B.upperArm, 0);
    limb(`${s}-forearm`, elbow, material, R.foreArm, B.foreArm, 'down');
    const hand = limb(`hand-${s}`, elbow, material, R.hand, B.hand - R.hand, 'down');
    hand.position.y = -B.foreArm - (B.hand - R.hand) / 2;

    const hip = joint(`${s}-hip`, j.pelvis, sx * B.hipHalf, 0, 0);
    limb(`${s}-thigh`, hip, material, R.thigh, B.thigh, 'down');
    const knee = joint(`${s}-knee`, hip, 0, -B.thigh, 0);
    limb(`${s}-shank`, knee, material, R.shank, B.shank, 'down');
    const ankle = joint(`${s}-ankle`, knee, 0, -B.shank, 0);
    const foot = limb(`foot-${s}`, ankle, material, R.foot, B.foot - R.foot * 2, 'fwd');
    foot.position.set(0, R.foot - B.ankle, (B.foot - R.foot * 2) / 2 + 0.01);

    j[`${s}Shoulder`] = shoulder;
    j[`${s}Elbow`] = elbow;
    j[`${s}Hip`] = hip;
    j[`${s}Knee`] = knee;
    j[`${s}Ankle`] = ankle;
  }
  return { root, j };
}

function applyPose(j, p) {
  j.pelvis.position.set(p.pelvisX, p.pelvisY, p.pelvisZ);
  j.pelvis.rotation.set(0, p.pelvisYaw, p.pelvisRoll);
  j.spine.rotation.set(p.spineX, 0, p.spineZ);
  j.chest.rotation.set(p.chestX, p.chestY, 0);
  j.head.rotation.set(p.headX, p.headY, p.headZ);
  j.lShoulder.rotation.set(p.lShoulderX, 0, p.lShoulderZ);
  j.rShoulder.rotation.set(p.rShoulderX, 0, p.rShoulderZ);
  j.lElbow.rotation.set(p.lElbowX, 0, p.lElbowZ);
  j.rElbow.rotation.set(p.rElbowX, 0, p.rElbowZ);
  j.lHip.rotation.set(p.lHipX, 0, p.lHipZ);
  j.rHip.rotation.set(p.rHipX, 0, p.rHipZ);
  j.lKnee.rotation.x = p.lKneeX;
  j.rKnee.rotation.x = p.rKneeX;
  j.lAnkle.rotation.x = p.lAnkleX;
  j.rAnkle.rotation.x = p.rAnkleX;
}

/* ------------------------------------------------------------------ */
/* Motion-capture path (isolated; only used when setClip succeeds)     */
/* ------------------------------------------------------------------ */

const FINGERS = ['thumb', 'index', 'middle', 'ring', 'pinky', 'finger'];
const hasAny = (n, list) => list.some((k) => n.includes(k));

/** 'l', 'r' or '' for a bone name such as "LeftArm", "rShoulder", "hip_L". */
function sideOf(name) {
  const n = name.toLowerCase();
  if (n.includes('left')) return 'l';
  if (n.includes('right')) return 'r';
  let m = /^([lr])[_\-.\s:]/.exec(n) || /[_\-.\s:]([lr])$/.exec(n);
  if (m) return m[1];
  m = /^([LR])[A-Z]/.exec(name)
    || /^([lr])(shoulder|elbow|wrist|hip|knee|ankle|arm|forearm|hand|upleg|leg|foot|thigh|shin|collar|toe)/.exec(n);
  return m ? m[1].toLowerCase() : '';
}

/** Ordered matchers per limb joint: earlier entries win over later ones. */
const SIDED = {
  Shoulder: [
    (n) => (n.includes('arm') && !n.includes('forearm') && !n.includes('lowerarm')),
    (n) => n.includes('shoulder'),
  ],
  Elbow: [(n) => n.includes('forearm') || n.includes('lowerarm') || n.includes('elbow')],
  Wrist: [(n) => (n.includes('hand') || n.includes('wrist')) && !hasAny(n, FINGERS)],
  Hip: [
    (n) => n.includes('upleg') || n.includes('upperleg') || n.includes('thigh'),
    (n) => n.includes('hip'),
  ],
  Knee: [
    (n) => n.includes('knee') || n.includes('lowerleg') || n.includes('shin') || n.includes('calf'),
    (n) => n.includes('leg') && !n.includes('upleg') && !n.includes('upperleg'),
  ],
  Ankle: [(n) => (n.includes('foot') || n.includes('ankle')) && !n.includes('toe')],
  Toe: [(n) => n.includes('toe')],
};

const REQUIRED = [
  'hips', 'chest', 'head',
  'lShoulder', 'lElbow', 'lWrist', 'rShoulder', 'rElbow', 'rWrist',
  'lHip', 'lKnee', 'lAnkle', 'rHip', 'rKnee', 'rAnkle',
];
const MIN_MATCHED = 9;

/**
 * Finds the joints the capsule figure needs among BVH bones.
 * @param {THREE.Bone[]} bones
 * @returns {{map: Record<string, THREE.Object3D>, count: number}}
 */
function matchJoints(bones) {
  const map = {};
  const named = [];
  for (const b of bones) {
    if (!b || typeof b.name !== 'string' || !b.name) continue;
    const n = b.name.toLowerCase();
    if (n === 'endsite' || n.endsWith('_end') || n.endsWith('end')) continue;
    named.push({ b, n, side: sideOf(b.name) });
  }
  for (const side of ['l', 'r']) {
    for (const key of Object.keys(SIDED)) {
      for (const test of SIDED[key]) {
        const hit = named.find((e) => e.side === side && test(e.n));
        if (hit) { map[side + key] = hit.b; break; }
      }
    }
  }
  const mid = named.filter((e) => e.side === '');
  const hips = mid.find((e) => e.n.includes('hips') || e.n.includes('pelvis'))
    || mid.find((e) => e.n.includes('hip'));
  if (hips) map.hips = hips.b;
  const spines = mid.filter((e) => e.n.includes('spine') || e.n.includes('chest'));
  if (spines.length) map.chest = spines[spines.length - 1].b; // the highest spine bone
  const head = mid.find((e) => e.n.includes('head'));
  if (head) map.head = head.b;
  const neck = mid.find((e) => e.n.includes('neck'));
  if (neck) map.neck = neck.b;
  let count = 0;
  for (const k of REQUIRED) if (map[k]) count++;
  return { map, count };
}

const UP = new THREE.Vector3(0, 1, 0);
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();
const _d = new THREE.Vector3();

/**
 * Builds the mocap-driven figure. Throws if the data is unusable; the caller catches.
 * @returns {{root: THREE.Group, update(dt: number): void}|null}
 */
function buildMocap(bvh, material) {
  const bones = bvh.skeleton.bones;
  const { map, count } = matchJoints(bones);
  if (count < MIN_MATCHED) return null;

  // Sample through an AnimationMixer on the BVH bones (track names are "<bone>.position" etc.).
  const rootBone = bones[0];
  let mixRoot = rootBone;
  if (!rootBone.parent) {
    mixRoot = new THREE.Object3D();
    mixRoot.skeleton = bvh.skeleton; // lets ".bones[name]" style tracks resolve as well
    mixRoot.add(rootBone);
  }
  const mixer = new THREE.AnimationMixer(mixRoot);
  mixer.clipAction(bvh.clip).play();
  mixer.update(0);
  mixRoot.updateMatrixWorld(true);

  const wp = (key, out) => (map[key] ? out.setFromMatrixPosition(map[key].matrixWorld) : null);
  const dist = (ka, kb) => (wp(ka, _a) && wp(kb, _b) ? _a.distanceTo(_b) : 0);

  // Pose-independent size: leg bones + torso bones stand for 1.38 m of our 1.70 m figure.
  const legs = [dist('lHip', 'lKnee') + dist('lKnee', 'lAnkle'), dist('rHip', 'rKnee') + dist('rKnee', 'rAnkle')]
    .filter((v) => v > 1e-6);
  const leg = legs.length ? legs.reduce((s, v) => s + v, 0) / legs.length : 0;
  const top = map.neck ? 'neck' : 'head';
  const torso = map.hips && map.chest ? dist('hips', 'chest') + dist('chest', top) : dist('hips', top);
  const ours = (leg > 0 ? BODY.thigh + BODY.shank : 0) + (torso > 0 ? BODY.spine + BODY.chest : 0);
  const theirs = leg + torso;
  if (!(theirs > 1e-6) || !Number.isFinite(theirs)) return null;
  const scale = ours / theirs;

  const root = new THREE.Group();
  root.name = 'mocap';
  const segs = [];
  const seg = (name, a, b, radius, extend = 0) => {
    if (!map[a] || !map[b]) return;
    const mesh = new THREE.Mesh(capsuleGeo(radius, 1), material);
    mesh.name = name;
    root.add(mesh);
    segs.push({ mesh, a, b, radius, extend });
  };
  const R = RADIUS;
  seg('pelvis-mesh', 'lHip', 'rHip', R.pelvis);
  seg('spine-mesh', 'hips', 'chest', R.spine);
  seg('chest-mesh', 'chest', top, R.chest);
  seg('shoulders-mesh', 'lShoulder', 'rShoulder', R.shoulders);
  for (const s of ['l', 'r']) {
    seg(`${s}-upperarm`, `${s}Shoulder`, `${s}Elbow`, R.upperArm);
    seg(`${s}-forearm`, `${s}Elbow`, `${s}Wrist`, R.foreArm, BODY.hand);
    seg(`${s}-thigh`, `${s}Hip`, `${s}Knee`, R.thigh);
    seg(`${s}-shank`, `${s}Knee`, `${s}Ankle`, R.shank);
    seg(`foot-${s}`, `${s}Ankle`, `${s}Toe`, R.foot);
  }
  let head = null;
  if (map.head) {
    head = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), material);
    head.name = 'head';
    head.scale.set(BODY.headRx, BODY.headRy, BODY.headRz);
    root.add(head);
  }
  const headFrom = map.neck ? 'neck' : (map.chest ? 'chest' : 'hips');
  const origin = map.hips || rootBone;

  /** World position of a BVH joint → figure space (root XZ removed, scaled, feet on floor). */
  let ox = 0; let oz = 0; let floor = 0;
  const local = (key, out) => {
    out.setFromMatrixPosition(map[key].matrixWorld);
    out.set((out.x - ox) * scale, (out.y - floor) * scale + BODY.ankle, (out.z - oz) * scale);
    return out;
  };

  function update(dt) {
    mixer.update(dt);
    mixRoot.updateMatrixWorld(true);
    _a.setFromMatrixPosition(origin.matrixWorld);
    ox = _a.x;
    oz = _a.z;
    let lo = Infinity;
    if (map.lAnkle) lo = Math.min(lo, map.lAnkle.matrixWorld.elements[13]);
    if (map.rAnkle) lo = Math.min(lo, map.rAnkle.matrixWorld.elements[13]);
    if (!Number.isFinite(lo)) lo = _a.y - (BODY.thigh + BODY.shank) / scale;
    floor = lo;

    for (let i = 0; i < segs.length; i++) {
      const s = segs[i];
      local(s.a, _a);
      local(s.b, _b);
      _c.subVectors(_b, _a);
      const len = _c.length();
      if (!(len > 1e-5) || !Number.isFinite(len)) { s.mesh.visible = false; continue; }
      s.mesh.visible = true;
      _c.multiplyScalar(1 / len);
      const total = len + s.extend;
      s.mesh.position.copy(_a).addScaledVector(_c, total / 2);
      s.mesh.quaternion.setFromUnitVectors(UP, _c);
      s.mesh.scale.set(1, total + s.radius * 2, 1); // geometry is 1 m long including caps
    }
    if (head) {
      local('head', _a);
      local(headFrom, _b);
      _d.subVectors(_a, _b);
      const len = _d.length();
      if (len > 1e-5 && Number.isFinite(len)) {
        _d.multiplyScalar(1 / len);
        head.position.copy(_a).addScaledVector(_d, BODY.headRy);
        head.quaternion.setFromUnitVectors(UP, _d);
      }
    }
  }

  update(0);
  return { root, update };
}

/* ------------------------------------------------------------------ */
/* Public factory                                                      */
/* ------------------------------------------------------------------ */

/**
 * Creates a resident: a 1.70 m figure of light busy with an everyday motion.
 * The figure starts invisible; call `appear()` to fade it in over 1.2 s.
 * Origin is at the feet (y = 0), facing +Z. For 'nod-on-bench' the hips sit
 * 0.42 m behind the origin at ≈0.48 m, so place the seat there.
 *
 * @param {object} o
 * @param {'nod-on-bench'|'warm-hands'|'crouch-look'|'hang-clothes'|'idle'} o.motion  procedural motion to play
 * @param {string} o.color  hex, the figure's light colour (the place's secondary hue, Emissive step)
 * @returns {{ group: THREE.Group, update(dt: number, t: number): void, appear(): void, setClip(bvh: {skeleton: THREE.Skeleton, clip: THREE.AnimationClip}): boolean, visible: boolean }}
 */
export function createResident(o = {}) {
  const motion = Object.prototype.hasOwnProperty.call(PERIODS, o.motion) ? o.motion : 'idle';
  const color = o.color ?? '#FFB370';

  const group = new THREE.Group();
  group.name = `resident:${motion}`;
  group.visible = false;

  const material = lightMaterial(color);
  const decal = floorDecal(color);
  group.add(decal);

  const body = new THREE.Group(); // scaled during arrival, so callers may scale `group` freely
  body.name = 'body';
  group.add(body);

  const rig = buildRig(material);
  body.add(rig.root);

  const target = writePose(motion, 0, {});
  const current = writePose(motion, 0, {});
  applyPose(rig.j, current);

  let mocap = null;
  let fade = 0; // 0..1
  let appearing = false;
  let primed = false;

  function setFade(f) {
    fade = f;
    const e = 1 - (1 - f) * (1 - f) * (1 - f);
    material.uniforms.uOpacity.value = LOOK.opacity * f;
    decal.material.opacity = LOOK.decalOpacity * f;
    body.scale.setScalar(LOOK.appearScaleFrom + (1 - LOOK.appearScaleFrom) * e);
  }
  setFade(0);

  return {
    group,

    /** True once `appear()` has been called. */
    get visible() {
      return group.visible;
    },

    /**
     * Advances the figure. Allocation-free.
     * @param {number} dt seconds since the last frame
     * @param {number} t absolute time in seconds (drives the loop and the shimmer)
     */
    update(dt, t) {
      const step = Number.isFinite(dt) ? Math.min(Math.max(dt, 0), LOOK.maxDt) : 0;
      const time = Number.isFinite(t) ? t : 0;
      material.uniforms.uTime.value = time;

      if (appearing) {
        const f = Math.min(1, fade + step / LOOK.appearSeconds);
        setFade(f);
        if (f >= 1) appearing = false;
      }

      if (mocap) {
        mocap.update(step);
        return;
      }
      writePose(motion, time, target);
      const k = primed ? 1 - Math.exp(-step * LOOK.smoothing) : 1;
      primed = true;
      for (let i = 0; i < POSE_KEYS.length; i++) {
        const key = POSE_KEYS[i];
        current[key] += (target[key] - current[key]) * k;
      }
      applyPose(rig.j, current);
    },

    /** Starts the 1.2 s arrival (fade and scale in). Safe to call again to replay it. */
    appear() {
      group.visible = true;
      appearing = true;
      setFade(0);
    },

    /**
     * Replaces the procedural motion with a motion-capture clip (three's BVHLoader result).
     * The capsules are placed between the world positions of the matching BVH joints,
     * normalised to 1.70 m, feet on the floor, root XZ translation removed.
     * @param {{skeleton: THREE.Skeleton, clip: THREE.AnimationClip}} bvh
     * @returns {boolean} false (procedural motion kept) if fewer than 9 joints match or the data is unusable
     */
    setClip(bvh) {
      try {
        if (!bvh || !bvh.clip || !bvh.skeleton || !Array.isArray(bvh.skeleton.bones) || !bvh.skeleton.bones.length) {
          return false;
        }
        const next = buildMocap(bvh, material);
        if (!next) return false;
        if (mocap) body.remove(mocap.root);
        mocap = next;
        rig.root.visible = false;
        body.add(mocap.root);
        return true;
      } catch {
        return false;
      }
    },
  };
}
