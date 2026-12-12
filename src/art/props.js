/**
 * The laundromat's furniture, which has feelings. Everything breathes on the
 * beat; a click gets a reaction: the old TV on its AV cart goes shy and turns
 * away (ids keep their first names: it is still "lamp"), the laundry cart
 * squashes and springs (still "sofa": it bounces whoever is near), the
 * boombox on the folding table wiggles and throws notes (still "jukebox": it
 * changes the song), the plant shakes and grows a flower.
 * Under "zero-g starlight" they all drift off the floor.
 *
 * They also notice the creatures: the lamp turns its head to watch two of
 * them meeting, the sofa sinks when one stands at it, the plant rustles and
 * the jukebox jingles as one walks past, and they all hop hello in turn when
 * somebody new arrives.
 *
 * Each prop starts as a simple shape built in code and swaps to its V2Fun
 * model when that has loaded; both go through the same toon material and
 * bend / squash shader.
 *
 * Implements design/art/art-bible.md, "Shape Language" (props breathe by no
 * more than 5 % on the beat; a clicked prop may move more, and is back in
 * place within 1.5 s).
 */
import {
  AdditiveBlending, BoxGeometry, Color, ConeGeometry, CylinderGeometry, Euler, Float32BufferAttribute, Group, Matrix4,
  Mesh, MeshBasicMaterial, Quaternion, SphereGeometry, TorusGeometry, Vector3,
} from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { createDeformUniforms, disposeTree, makeToonMesh } from '../engine/toon.js';
import { solid, Spring } from './kit.js';

/** One coloured piece of a code-built prop: geometry, colour, placement. */
function piece(geometry, hex, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1 } = {}) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  if (g.attributes.uv) g.deleteAttribute('uv');
  g.applyMatrix4(new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromEuler(new Euler(rx, ry, rz)), new Vector3(sx, sy, sz)));
  const c = new Color(hex);
  const n = g.attributes.position.count;
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) colors.set([c.r, c.g, c.b], i * 3);
  g.setAttribute('color', new Float32BufferAttribute(colors, 3));
  return g;
}

const STAND_INS = {
  /** The "lamp": a CRT TV on a rolling AV cart, left on all night. Its screen is the glowing head. */
  lamp() {
    const steel = '#9aa1a8';
    const parts = [];
    for (const x of [-0.5, 0.5]) for (const z of [-0.36, 0.36]) {
      parts.push(piece(new CylinderGeometry(0.035, 0.035, 1.62, 8), steel, { x, y: 0.93, z }));
      parts.push(piece(new SphereGeometry(0.07, 8, 6), '#2a2a2e', { x, y: 0.07, z }));
    }
    parts.push(piece(new BoxGeometry(1.12, 0.06, 0.84), '#5a6068', { y: 0.42 }));
    parts.push(piece(new BoxGeometry(1.12, 0.06, 0.84), '#5a6068', { y: 1.72 }));
    parts.push(piece(new BoxGeometry(0.7, 0.18, 0.5), '#3a3a3e', { y: 0.54 })); // a VCR on the lower shelf
    parts.push(piece(new BoxGeometry(1.08, 0.9, 0.86), '#6b4a33', { y: 2.2 }));  // wood-grain cabinet
    parts.push(piece(new BoxGeometry(0.78, 0.62, 0.05), '#cbbcf2', { x: -0.1, y: 2.22, z: 0.43 }));
    parts.push(piece(new BoxGeometry(0.16, 0.62, 0.04), '#3a2a20', { x: 0.4, y: 2.22, z: 0.43 }));
    for (const y of [2.38, 2.14]) parts.push(piece(new CylinderGeometry(0.045, 0.045, 0.06, 10), '#d8d0c0', { x: 0.4, y, z: 0.46, rx: Math.PI / 2 }));
    parts.push(piece(new CylinderGeometry(0.012, 0.012, 0.75, 6), steel, { x: -0.18, y: 2.9, z: -0.1, rz: 0.45 }));
    parts.push(piece(new CylinderGeometry(0.012, 0.012, 0.75, 6), steel, { x: 0.18, y: 2.9, z: -0.1, rz: -0.45 }));
    parts.push(piece(new SphereGeometry(0.08, 10, 8), '#3a3a3e', { y: 2.66, z: -0.1 }));
    return mergeGeometries(parts);
  },
  /** The "sofa": a wheeled laundry cart heaped with warm clothes, with its hanger rail. Bouncy. */
  sofa() {
    const chrome = '#c3c8cc';
    const parts = [];
    for (const x of [-0.62, 0.62]) for (const z of [-0.4, 0.4]) {
      parts.push(piece(new CylinderGeometry(0.03, 0.03, 0.9, 8), chrome, { x, y: 0.55, z }));
      parts.push(piece(new SphereGeometry(0.08, 8, 6), '#2a2a2e', { x, y: 0.08, z }));
    }
    parts.push(piece(new BoxGeometry(1.3, 0.05, 0.86), chrome, { y: 0.98 }));            // basket floor
    parts.push(piece(new BoxGeometry(1.3, 0.62, 0.04), '#d7dbde', { y: 1.3, z: 0.42 }));   // wire sides
    parts.push(piece(new BoxGeometry(1.3, 0.62, 0.04), '#d7dbde', { y: 1.3, z: -0.42 }));
    parts.push(piece(new BoxGeometry(0.04, 0.62, 0.86), '#d7dbde', { x: 0.64, y: 1.3 }));
    parts.push(piece(new BoxGeometry(0.04, 0.62, 0.86), '#d7dbde', { x: -0.64, y: 1.3 }));
    parts.push(piece(new BoxGeometry(1.34, 0.05, 0.9), chrome, { y: 1.62 }).translate(0, 0, 0));
    for (const x of [-0.62, 0.62]) parts.push(piece(new CylinderGeometry(0.03, 0.03, 1.1, 8), chrome, { x, y: 2.15, z: -0.4 }));
    parts.push(piece(new CylinderGeometry(0.03, 0.03, 1.28, 8), chrome, { y: 2.7, z: -0.4, rz: Math.PI / 2 }));
    const heap = [['#e8893a', -0.35, 1.62, 0.1, 0.34], ['#7d5bd6', 0.2, 1.66, -0.05, 0.36], ['#f6c79b', 0.42, 1.58, 0.18, 0.26], ['#ecebe6', -0.05, 1.78, 0.12, 0.28], ['#6fcf9a', -0.4, 1.72, -0.2, 0.25]];
    for (const [c, x, y, z, r] of heap) parts.push(piece(new SphereGeometry(r, 14, 10), c, { x, y, z, sy: 0.7 }));
    return mergeGeometries(parts);
  },
  /** The "jukebox": somebody's boombox left playing on a folding table. */
  jukebox() {
    const parts = [];
    parts.push(piece(new BoxGeometry(2.0, 0.08, 1.0), '#e9e2d0', { y: 1.96 }));
    for (const x of [-0.92, 0.92]) for (const z of [-0.42, 0.42]) parts.push(piece(new CylinderGeometry(0.03, 0.03, 1.92, 8), '#8e959b', { x, y: 0.96, z }));
    parts.push(piece(new BoxGeometry(1.3, 0.66, 0.4), '#3a3940', { x: 0.25, y: 2.33 }));
    for (const x of [-0.13, 0.63]) {
      parts.push(piece(new CylinderGeometry(0.24, 0.24, 0.05, 24), '#2a2a2e', { x, y: 2.3, z: 0.2, rx: Math.PI / 2 }));
      parts.push(piece(new CylinderGeometry(0.1, 0.1, 0.06, 16), '#6a6a72', { x, y: 2.3, z: 0.22, rx: Math.PI / 2 }));
    }
    parts.push(piece(new BoxGeometry(0.3, 0.2, 0.04), '#3a3a3e', { x: 0.25, y: 2.36, z: 0.21 }));
    for (const [x, c] of [[0.05, '#e8893a'], [0.17, '#f6c79b'], [0.29, '#3fae74'], [0.41, '#7d5bd6']]) parts.push(piece(new BoxGeometry(0.08, 0.05, 0.06), c, { x, y: 2.6, z: 0.12 }));
    parts.push(piece(new TorusGeometry(0.42, 0.035, 8, 20, Math.PI), '#8e959b', { x: 0.25, y: 2.66 }));
    // a folded stack of laundry beside it
    for (const [y, c] of [[2.04, '#a58cf0'], [2.12, '#ecebe6'], [2.2, '#e8893a'], [2.28, '#6fcf9a']]) parts.push(piece(new BoxGeometry(0.62, 0.08, 0.5), c, { x: -0.65, y, z: 0.05 }));
    return mergeGeometries(parts);
  },
  plant() {
    const parts = [piece(new CylinderGeometry(0.26, 0.19, 0.42, 20), '#e07a5f', { y: 0.21 })];
    for (const [x, y, z, r] of [[0, 0.62, 0, 0.3], [0.2, 0.8, 0.06, 0.21], [-0.18, 0.76, -0.05, 0.23], [0.03, 0.98, 0.02, 0.18]]) {
      parts.push(piece(new SphereGeometry(r, 14, 10), '#6fbf73', { x, y, z }));
    }
    return mergeGeometries(parts);
  },
};

/** Where the furniture stands, how tall it is, and how it behaves. */
export const PROP_DEFS = {
  jukebox: { at: [1.15, -2.55], height: 3.08, model: 'boombox', withModel: { base: 1.55, height: 0.8 }, face: 0, floatLift: 0.55, breath: 0.04, reach: 1.5, watchBend: 0, watchTurn: 0 },
  sofa: { at: [-2.3, -2.45], height: 2.72, model: 'cart', withModel: { height: 2.1 }, face: 0, floatLift: 0.9, breath: 0.035, reach: 1.35, watchBend: 0, watchTurn: 0 },
  lamp: { at: [4.75, -2.6], height: 3.1, model: 'tv', withModel: { height: 2.7 }, face: -0.4, floatLift: 0.7, breath: 0.02, reach: 1.6, watchBend: 0.15, watchTurn: 1 },
  plant: { at: [-0.6, -2.6], height: 1.5, model: 'plant', face: 0.5, floatLift: 1.1, breath: 0.03, gain: 1.7, reach: 1.4, watchBend: 0.05, watchTurn: 0.5 },
};

/** The furthest each of a prop's springs may go: squash is height (1 = at rest), hop is a quarter of the jump's height in room units. */
export const PROP_LIMITS = { squash: [0.5, 1.45], bend: [-0.45, 0.45], twist: [-1.4, 1.4], hop: [-0.6, 3], shake: [-2, 2], pop: [0, 1.5] };

/** How the furniture notices creatures: seconds before the same prop reacts again, how much further away "gone" is than "here", and how long the lamp's glance lasts. */
export const NOTICE = { coolSec: 3.5, leave: 1.35, glanceSec: 1.8, helloGapSec: 0.11 };

class Prop {
  constructor(id, def, o) {
    this.id = id;
    this.def = def;
    this.o = o;
    this.group = new Group();
    this.group.position.set(def.at[0], def.base ?? 0, def.at[1]);
    this.tilt = new Group();
    this.tilt.rotation.y = def.face;
    this.group.add(this.tilt);
    this.height = def.height;
    this.uniforms = createDeformUniforms(def.height);
    this.body = null;
    this.setObject({ geometry: STAND_INS[id](), height: def.height });
    // every spring has limits: whatever kicks arrive, a prop never stretches into a pillar or leaves the room
    const L = PROP_LIMITS;
    this.squash = new Spring(1, 190, 10).limit(...L.squash);
    this.bend = new Spring(0, 60, 9).limit(...L.bend);   // towards the camera
    this.lean = new Spring(0, 60, 9).limit(...L.bend);   // sideways
    this.twist = new Spring(0, 90, 8).limit(...L.twist);
    this.hop = new Spring(0, 120, 9).limit(...L.hop);
    this.shake = new Spring(0, 260, 9).limit(...L.shake);
    this.pop = new Spring(1, 150, 12).limit(...L.pop);
    this.face = new Spring(def.face, 46, 10); // which way it is turned
    this.nod = new Spring(0, 50, 9);          // leaning in to watch something
    this.watch = null;   // {x, z}: something it keeps looking at (two creatures meeting)
    this.glance = null;  // {x, z, t}: a passer-by it looks at for a moment
    this.close = false;  // a creature is standing at it
    this.cool = 0;       // seconds before it notices a passer-by again
    this.hello = -1;     // seconds until its hop of welcome
    this.phase = id.length * 1.7;
    this.mood = 0;       // per-prop state timer (the lamp's shyness, the sofa's rebound)
    this.pokes = 0;
    this.extras = [];
  }

  /**
   * Gives the prop a body: a merged geometry with its base at y = 0.
   * @param {{geometry: object, height: number, map?: object|null}} object
   */
  setObject(object) {
    if (this.body) { this.tilt.remove(this.body); this.hit.material.map?.dispose(); disposeTree(this.body); }
    // scale so the body is `def.height` tall whatever the source was
    object.geometry.computeBoundingBox();
    const s = this.def.height / Math.max(1e-4, object.geometry.boundingBox.max.y);
    if (Math.abs(s - 1) > 1e-3) object.geometry.scale(s, s, s);
    this.uniforms.uHeight.value = this.def.height;
    this.body = makeToonMesh(object.geometry, {
      map: object.map ?? null, uniforms: this.uniforms,
      outlineWidth: this.o.outlineWidth, outlineColor: this.o.outlineColor,
    });
    this.tilt.add(this.body);
    this.hit = this.body.userData.mesh;
    if (object.map) this.hit.material.color.setScalar(this.def.gain ?? 1.12); // generated textures come out a little dull under the toon ramp
    this.hit.userData.artTarget = this;
  }

  /** A jump (the vibe wave reaching the prop). */
  kick(v = 4) { this.hop.kick(v); this.squash.kick(2.5); }

  /** Holds its breath before a vibe change (0..1). */
  crouch(k) { this.squash.target = 1 - 0.16 * k; }

  update(t, dt, env) {
    const u = this.uniforms;
    const breath = this.def.breath * env.pulse;
    const sq = this.squash.step(dt);
    const hop = Math.max(0, this.hop.step(dt));
    const sh = this.shake.step(dt);
    u.uTime.value = t;
    u.uScaleY.value = sq * (1 - breath);
    u.uScaleXZ.value = (1 / Math.sqrt(Math.max(0.4, sq))) * (1 + breath * 0.6);
    u.uTwist.value = this.twist.step(dt) + sh * 0.25;
    const sway = env.sway * 0.05 * Math.sin(t * 0.9 + this.phase);
    // what it is looking at, if anything: a meeting first, then a passer-by; never while it has a mood of its own
    if (this.glance && (this.glance.t -= dt) <= 0) this.glance = null;
    this.cool = Math.max(0, this.cool - dt);
    if (this.hello >= 0 && (this.hello -= dt) < 0) { this.kick(3.4); this.onHello?.(); }
    const look = this.mood > 0 ? null : this.watch ?? this.glance;
    const dx = look ? look.x - this.group.position.x : 0;
    const dz = look ? look.z - this.group.position.z : 1;
    this.face.target = look ? this.def.face + (Math.atan2(dx, Math.max(0.3, dz)) - this.def.face) * this.def.watchTurn : this.def.face;
    this.nod.target = look ? this.def.watchBend : 0;
    const nod = this.nod.step(dt);
    u.uBend.value.set(sway + sh * 0.06 + this.lean.step(dt), this.bend.step(dt) + nod + env.sway * 0.03 * Math.cos(t * 0.7 + this.phase));
    u.uWobble.value = Math.abs(sh) * 0.02;
    const lift = env.float * this.def.floatLift * (1 + 0.12 * Math.sin(t * 0.6 + this.phase));
    this.group.position.y = (this.def.base ?? 0) + hop * 0.25 + lift;
    this.tilt.rotation.z = env.float * 0.16 * Math.sin(t * 0.37 + this.phase);
    this.tilt.rotation.x = env.float * 0.12 * Math.cos(t * 0.31 + this.phase);
    this.tilt.rotation.y = this.face.step(dt) + env.float * 0.5 * Math.sin(t * 0.13 + this.phase);
    this.group.scale.setScalar(Math.max(0.001, this.pop.step(dt)));
    this.tick?.(t, dt, env);
  }
}

/**
 * Builds the interactive furniture.
 * @param {{outlineWidth: number, outlineColor: string}} o
 * @param {{lamp: import('three').PointLight}} lights The room's lamp light, which follows the lamp's head.
 * @param {{emit: Function}} bursts Glyph particles for reactions.
 * @param {(event: object) => void} say Reports a reaction to whoever listens (sound, gameplay).
 */
export function buildProps(o, lights, bursts, say) {
  const props = {};
  for (const [id, def] of Object.entries(PROP_DEFS)) props[id] = new Prop(id, def, o);
  const { lamp, sofa, jukebox, plant } = props;
  const top = (p, k = 1) => [p.group.position.x, p.group.position.y + p.height * k, p.group.position.z + 0.2];

  // ---- the shy lamp ----
  const bulb = new Mesh(new SphereGeometry(0.34, 16, 12), new MeshBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: 0.32, blending: AdditiveBlending, depthWrite: false }));
  lamp.tilt.add(bulb);
  const lampColor = new Color('#9b7dff');
  const blush = new Color('#ff7fa8');
  lamp.shy = 0;
  lamp.tick = (t, dt, env) => {
    if (lamp.mood > 0) {
      lamp.mood -= dt;
      if (lamp.mood <= 0) {
        // peeks back up
        lamp.bend.target = 0; lamp.lean.target = 0; lamp.twist.target = 0; lamp.squash.target = 1; lamp.shy = 0; lamp.pokes = 0;
        bursts.emit({ at: top(lamp, 0.95), count: 3, glyph: '♥', colors: ['#ff9ec7'], speed: 0.5, up: 1.2, gravity: 0.6, size: 0.26 });
        say({ id: 'lamp', kind: 'peek', x: lamp.group.position.x, z: lamp.group.position.z });
      }
    }
    const shy = lamp.shy;
    const head = lamp.height * 0.72; // the TV screen
    const bx = lamp.uniforms.uBend.value.x;
    const bz = lamp.uniforms.uBend.value.y;
    bulb.position.set(bx * head * 0.75 - 0.1, head * lamp.uniforms.uScaleY.value, bz * head * 0.75 + 0.42);
    bulb.material.color.copy(lampColor).lerp(blush, shy);
    const keen = lamp.nod.x / lamp.def.watchBend; // 0..1 while it leans in to watch
    bulb.material.opacity = 0.34 * env.lampGain * (1 - shy * 0.5) * (1 + 0.5 * keen) + env.pulse * 0.05;
    env.lampKeen = keen;
    lights.lamp.position.set(lamp.group.position.x - 0.1 + bx * head * 0.7, lamp.group.position.y + head, lamp.group.position.z + 0.35 + bz * head * 0.7);
    env.lampShy = shy;
  };
  lamp.poke = () => {
    lamp.pokes = Math.min(3, lamp.pokes + 1);
    lamp.shy = Math.min(1, 0.5 + lamp.pokes * 0.2);
    // turns its head away towards the open side of the room and shrinks a little
    lamp.lean.target = 0.16 + lamp.pokes * 0.05;
    lamp.bend.target = 0.06;
    lamp.twist.target = -0.5 - lamp.pokes * 0.15;
    lamp.squash.target = 0.9;
    lamp.squash.kick(-1.6);
    lamp.mood = 1.3;
    return { id: 'lamp', kind: 'shy', level: lamp.pokes };
  };

  // ---- the bouncy sofa ----
  sofa.tick = (t, dt) => {
    if (sofa.mood > 0) {
      sofa.mood -= dt;
      if (sofa.mood <= 0) {
        sofa.squash.target = 1;
        sofa.squash.kick(7);
        sofa.hop.kick(5.5);
        const [x, , z] = top(sofa, 0.8);
        bursts.emit({ at: [x, 0.7, z + 0.3], count: 8, glyph: '★', colors: ['#ffd24d', '#ff9aa8', '#fffaf0'], speed: 1.8, up: 3.2 });
        say({ id: 'sofa', kind: 'bounce', x: sofa.group.position.x, z: sofa.group.position.z + 0.7, radius: 1.6, strength: 1 });
      }
    }
  };
  sofa.poke = () => {
    // squash down, then spring
    sofa.squash.target = 0.62;
    sofa.mood = 0.16;
    return { id: 'sofa', kind: 'squash' };
  };

  // ---- the jukebox ----
  jukebox.neon = ['#ff8f6b', '#ffd24d', '#9ad1c8'];
  jukebox.beat = (n) => {
    jukebox.squash.kick(0.9);
    if (n % 2 === 0) bursts.emit({ at: top(jukebox, 1.0), count: 1, glyph: n % 4 ? '♪' : '♫', colors: [jukebox.neon[(n / 2) % 3 | 0]], speed: 0.5, up: 1.3, gravity: 0.3, life: 1.8, size: 0.3 });
  };
  jukebox.poke = () => {
    jukebox.shake.kick(14);
    jukebox.squash.kick(3);
    bursts.emit({ at: top(jukebox, 0.9), count: 7, glyph: '♪', colors: jukebox.neon, speed: 1.3, up: 2.4, gravity: 1.2, size: 0.32 });
    return { id: 'jukebox', kind: 'jukebox' };
  };

  // ---- the plant ----
  const flowerSpots = [[0.05, 1.0, 0.1], [-0.25, 0.86, 0.14], [0.27, 0.84, 0.12], [-0.08, 1.08, -0.05], [0.18, 1.02, -0.08], [-0.3, 0.98, -0.02]];
  const flowers = [];
  plant.water = () => {
    if (flowers.length >= flowerSpots.length) {
      // full: shed them all in a puff and start again
      for (const f of flowers) { plant.tilt.remove(f.g); disposeTree(f.g); }
      flowers.length = 0;
      bursts.emit({ at: top(plant, 0.9), count: 9, glyph: '✦', colors: ['#ff9ec7', '#ffd24d', '#fffaf0'], speed: 1.4, up: 2.0 });
      return;
    }
    const k = plant.height / 1.25;
    const [x, y, z] = flowerSpots[flowers.length];
    const g = new Group();
    const colors = ['#ff9ec7', '#fff0f6', '#ffd24d', '#ff8f6b'];
    const petals = solid(new SphereGeometry(0.085, 10, 8), colors[flowers.length % 4], o);
    petals.scale.z = 0.55;
    const heart = new Mesh(new SphereGeometry(0.04, 8, 6), new MeshBasicMaterial({ color: '#ffd24d' }));
    heart.position.z = 0.04;
    g.add(petals, heart);
    g.position.set(x * k, y * k, z * k + 0.12);
    plant.tilt.add(g);
    flowers.push({ g, s: new Spring(0, 170, 9) });
    flowers[flowers.length - 1].s.target = 1;
  };
  plant.tick = (t, dt, env) => {
    for (const f of flowers) f.g.scale.setScalar(Math.max(0.001, f.s.step(dt)) * (1 + env.pulse * 0.12));
  };
  plant.beat = (n) => { plant.bend.kick(n % 2 ? 0.5 : -0.5); };
  plant.poke = () => {
    plant.shake.kick(16);
    plant.water();
    bursts.emit({ at: top(plant, 0.85), count: 4, glyph: '✦', colors: ['#6fbf73', '#b4d335'], speed: 1.0, up: 1.6 });
    return { id: 'plant', kind: 'bloom', flowers: flowers.length };
  };

  // ---- noticing the creatures ----
  sofa.meet = () => { if (sofa.mood <= 0) { sofa.squash.target = 0.9; sofa.squash.kick(-1.2); } };
  sofa.part = () => { if (sofa.mood <= 0) { sofa.squash.target = 1; sofa.squash.kick(2.6); } };
  plant.meet = () => {
    plant.shake.kick(8);
    bursts.emit({ at: top(plant, 0.8), count: 3, glyph: '✦', colors: ['#6fbf73', '#b4d335'], speed: 0.9, up: 1.3, size: 0.24 });
  };
  jukebox.meet = () => {
    jukebox.shake.kick(6);
    bursts.emit({ at: top(jukebox, 0.95), count: 3, glyph: '♪', colors: jukebox.neon, speed: 0.8, up: 1.7, gravity: 0.6, life: 1.6, size: 0.28 });
  };
  lamp.meet = (pt) => { lamp.glance = { x: pt.x, z: pt.z, t: NOTICE.glanceSec }; };
  lamp.onHello = () => bursts.emit({ at: top(lamp, 0.95), count: 2, glyph: '♥', colors: ['#ff9ec7'], speed: 0.4, up: 1.1, gravity: 0.5, size: 0.24 });
  plant.onHello = () => plant.water();

  const list = Object.values(props);
  return {
    props, list,
    /**
     * Makes the furniture that can turn its head watch a spot (two creatures
     * meeting), or stop watching.
     * @param {null|{x: number, z: number}} point
     */
    watch(point) { for (const p of list) p.watch = point ? { x: point.x, z: point.z } : null; },
    /**
     * Tells the furniture where the creatures are. A prop reacts once when a
     * creature comes up to it, and again when the last one leaves.
     * @param {Array<{x: number, z: number}>} points Creature positions on the floor.
     * @returns {string[]} Ids of the props that noticed someone just now.
     */
    crowd(points) {
      const noticed = [];
      for (const p of list) {
        const px = p.def.at[0];
        const pz = p.def.at[1] + 0.5; // the spot in front of it
        let best = null;
        let bestD = Infinity;
        for (const pt of points) {
          const d = Math.hypot(pt.x - px, pt.z - pz);
          if (d < bestD) { bestD = d; best = pt; }
        }
        if (!p.close && bestD < p.def.reach) {
          p.close = true;
          if (p.cool <= 0) { p.cool = NOTICE.coolSec; p.meet?.(best); noticed.push(p.id); }
        } else if (p.close && bestD > p.def.reach * NOTICE.leave) {
          p.close = false;
          p.part?.();
        }
      }
      return noticed;
    },
    /**
     * Somebody new has arrived at (x, z): each prop hops hello, nearest first,
     * and the lamp has a look.
     * @param {number} x
     * @param {number} z
     */
    greet(x, z) {
      const order = [...list].sort((a, b) => Math.hypot(a.def.at[0] - x, a.def.at[1] - z) - Math.hypot(b.def.at[0] - x, b.def.at[1] - z));
      order.forEach((p, i) => { p.hello = 0.15 + i * NOTICE.helloGapSec * 2; });
      lamp.glance = { x, z, t: NOTICE.glanceSec + 0.8 };
      plant.glance = { x, z, t: NOTICE.glanceSec + 0.8 };
    },
    /** Meshes a click can land on. */
    get hits() { return list.map((p) => p.hit); },
    /**
     * Swaps the code-built stand-ins for loaded models.
     * @param {(name: string, height: number) => Promise<{geometry: object, height: number, map: object|null}>} load
     * @returns {Promise<string[]>} Ids of the props that now wear their model.
     */
    async loadModels(load) {
      const done = [];
      await Promise.all(list.map(async (p) => {
        try {
          const sized = { ...p.def, ...p.def.withModel };
          const object = await load(p.def.model, sized.height);
          if (!object) return;
          // a V2Fun model may stand differently from its stand-in (the boombox sits on a table)
          p.def = sized;
          p.height = sized.height;
          p.setObject(object);
          p.kick(2);
          done.push(p.id);
        } catch (err) {
          console.warn(`prop model "${p.def.model}" not used:`, err?.message ?? err);
        }
      }));
      return done;
    },
    /** Tells every prop a new beat has started. */
    beat(n) { for (const p of list) { if (p.beat) p.beat(n); } },
    update(t, dt, env) { for (const p of list) p.update(t, dt, env); },
  };
}
