/**
 * World fragments: the piece of their own world every resident tapes into
 * the room. A fragment is one of three things (a window on a wall, a patch of
 * floor, a floating piece of ceiling) showing one of six worlds (sea, stars,
 * forest, desert, snow, candy). Each has a torn white paper edge and a strip
 * of tape in its resident's colour, and each lets a little of its world leak
 * into the room: water runs out of the sea window, stars hang on strings
 * under the star ceiling, mushrooms grow between the planks.
 *
 * Implements design/art/art-bible.md, "Visual Identity Statement" P1 (every
 * impossible thing is signed) and "Shape Language" (torn edges belong to
 * fragments only).
 */
import {
  BoxGeometry, CircleGeometry, Color, ConeGeometry, CylinderGeometry, DoubleSide, ExtrudeGeometry, Group, Mesh,
  MeshBasicMaterial, PlaneGeometry, RingGeometry, ShaderMaterial, Shape, ShapeGeometry, SphereGeometry, TorusGeometry,
} from 'three';
import { glow, hashOf, rng, solid, Spring, toon } from './kit.js';
import { LAYOUT } from './shell.js';
import { makeWorldView } from './worldView.js';

export const WORLD_TYPES = ['sea', 'stars', 'forest', 'desert', 'snow', 'candy'];
export const FRAGMENT_KINDS = ['window', 'floor', 'ceiling', 'garment'];

const LOOK_WORLD = { fish: 'sea', drop: 'sea', star: 'stars', moon: 'stars', ghost: 'stars', mushroom: 'forest', cat: 'forest', orange: 'desert', cloud: 'snow', heart: 'candy' };
const MODEL_WORLD = { dango: 'candy', mug: 'desert', carton: 'snow' };
/** The kind of fragment each world looks best as; used first when a slot of that kind is free. */
const PREFERRED_KIND = { sea: 'window', stars: 'ceiling', forest: 'floor', desert: 'window', snow: 'ceiling', candy: 'floor' };
const GROUND = { sea: '#8fd6e8', stars: '#3b3480', forest: '#8fcf7a', desert: '#f2c078', snow: '#f3f9ff', candy: '#ffc4d6' };
const PAPER = '#fffaf0';

/**
 * Which world a resident brings. A `world` field on the row (or in its
 * parts) wins; otherwise it follows what the resident looks like, and
 * failing that its id.
 * @param {{id?: string, world?: string, parts?: {world?: string, look?: string, model?: string}}} row
 * @returns {'sea'|'stars'|'forest'|'desert'|'snow'|'candy'}
 */
export function worldTypeFor(row) {
  const named = row?.world ?? row?.parts?.world;
  if (WORLD_TYPES.includes(named)) return named;
  const byLook = LOOK_WORLD[row?.parts?.look] ?? MODEL_WORLD[row?.parts?.model];
  if (byLook) return byLook;
  return WORLD_TYPES[hashOf(row?.id ?? '') % WORLD_TYPES.length];
}

/**
 * Where fragments can go, most visible first. In the laundromat every resident
 * brings one special garment made of its world and hangs it on a hook: `at`
 * is the hook [x, y, z] on a wall, `rotY` the way the wall faces, `size` the
 * garment [width, length].
 */
export const FRAGMENT_SLOTS = [
  // slot 0 is kept for the player's own creature (see addResident)
  { kind: 'garment', at: [3.3, 5.35, LAYOUT.backZ + 0.02], rotY: 0, size: [1.15, 1.15] },
  { kind: 'garment', at: [5.15, 5.2, LAYOUT.backZ + 0.02], rotY: 0, size: [1.0, 1.2] },
  { kind: 'garment', at: [LAYOUT.leftX + 0.02, 5.2, -0.7], rotY: Math.PI / 2, size: [1.15, 1.25] },
  { kind: 'garment', at: [LAYOUT.leftX + 0.02, 5.2, 3.8], rotY: Math.PI / 2, size: [1.15, 1.25] },
  { kind: 'garment', at: [LAYOUT.rightX - 0.02, 5.35, 0.2], rotY: -Math.PI / 2, size: [1.1, 1.2] },
  { kind: 'garment', at: [LAYOUT.rightX - 0.02, 5.35, 4.8], rotY: -Math.PI / 2, size: [1.1, 1.2] },
];

/** Which garment each world makes. */
export const GARMENT_CUT = { sea: 'tee', forest: 'tee', snow: 'sweater', candy: 'dress', stars: 'cape', desert: 'cape' };

/**
 * The outline of a garment hanging from its top centre (0, 0) down to y = -h.
 * @param {'tee'|'sweater'|'dress'|'cape'} cut
 */
function garmentShape(cut, w, h) {
  const a = w / 2, b = w * 0.31;
  const s = new Shape();
  s.moveTo(-0.15 * w, 0);
  s.quadraticCurveTo(0, -0.13 * h, 0.15 * w, 0);
  if (cut === 'dress') {
    s.lineTo(0.24 * w, -0.04 * h); s.lineTo(0.2 * w, -0.4 * h); s.lineTo(a, -h);
    s.quadraticCurveTo(0, -h * 1.05, -a, -h);
    s.lineTo(-0.2 * w, -0.4 * h); s.lineTo(-0.24 * w, -0.04 * h);
  } else if (cut === 'cape') {
    s.lineTo(0.22 * w, -0.05 * h); s.lineTo(a, -h);
    s.quadraticCurveTo(0, -h * 1.08, -a, -h);
    s.lineTo(-0.22 * w, -0.05 * h);
  } else if (cut === 'sweater') {
    s.lineTo(a * 0.86, -0.1 * h); s.lineTo(a, -0.86 * h); s.lineTo(a - 0.17 * w, -0.88 * h); s.lineTo(b, -0.32 * h);
    s.lineTo(b, -h); s.lineTo(-b, -h); s.lineTo(-b, -0.32 * h);
    s.lineTo(-a + 0.17 * w, -0.88 * h); s.lineTo(-a, -0.86 * h); s.lineTo(-a * 0.86, -0.1 * h);
  } else {
    s.lineTo(a, -0.1 * h); s.lineTo(a, -0.33 * h); s.lineTo(b, -0.28 * h);
    s.lineTo(b, -h); s.lineTo(-b, -h); s.lineTo(-b, -0.28 * h);
    s.lineTo(-a, -0.33 * h); s.lineTo(-a, -0.1 * h);
  }
  s.closePath();
  return s;
}

/** A ShapeGeometry whose UVs run 0..1 over its bounding box, so a world view fills it. */
function filledShape(shape) {
  const g = new ShapeGeometry(shape, 6);
  g.computeBoundingBox();
  const { min, max } = g.boundingBox;
  const pos = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) - min.x) / (max.x - min.x), (pos.getY(i) - min.y) / (max.y - min.y));
  uv.needsUpdate = true;
  return g;
}

/**
 * Chooses a free slot for a world: one of the kind that suits it if there is one, else the first free.
 * @param {string} world
 * @param {Set<number>} taken Indices into FRAGMENT_SLOTS already used.
 * @returns {number} Slot index, or -1 when the room is full.
 */
export function pickSlot(world, taken) {
  const free = FRAGMENT_SLOTS.map((s, i) => i).filter((i) => !taken.has(i));
  if (!free.length) return -1;
  return free.find((i) => FRAGMENT_SLOTS[i].kind === PREFERRED_KIND[world]) ?? free[0];
}

// ---------- shared pieces ----------

/** A shape with a hand-torn edge around a rectangle (or an ellipse when `round`). */
function tornShape(w, h, rand, jag, round = false) {
  const pts = [];
  const n = Math.max(18, Math.round(((w + h) * 2) / 0.16));
  for (let i = 0; i < n; i++) {
    const k = i / n;
    let x, y;
    if (round) {
      const a = k * Math.PI * 2;
      x = Math.cos(a) * w / 2; y = Math.sin(a) * h / 2;
    } else {
      const p = k * 2 * (w + h);
      if (p < w) { x = -w / 2 + p; y = -h / 2; }
      else if (p < w + h) { x = w / 2; y = -h / 2 + (p - w); }
      else if (p < 2 * w + h) { x = w / 2 - (p - w - h); y = h / 2; }
      else { x = -w / 2; y = h / 2 - (p - 2 * w - h); }
    }
    const len = Math.hypot(x, y) || 1;
    const out = (rand() - 0.25) * jag;
    pts.push([x + (x / len) * out, y + (y / len) * out]);
  }
  const s = new Shape();
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return s;
}

function paper(w, h, rand, round = false) {
  const m = new Mesh(new ShapeGeometry(tornShape(w, h, rand, 0.09, round)), toon(PAPER, { side: DoubleSide }));
  m.receiveShadow = true;
  return m;
}

/** A strip of tape in the resident's colour, with two lighter stripes so it also reads without colour. */
function tape(color, len = 0.42) {
  const g = new Group();
  const c = new Color(color);
  const strip = new Mesh(new PlaneGeometry(len, 0.12), new MeshBasicMaterial({ color: c, transparent: true, opacity: 0.92, side: DoubleSide }));
  g.add(strip);
  for (const x of [-len * 0.22, len * 0.22]) {
    const s = new Mesh(new PlaneGeometry(0.03, 0.12), new MeshBasicMaterial({ color: c.clone().lerp(new Color('#ffffff'), 0.55), side: DoubleSide }));
    s.position.set(x, 0, 0.001);
    g.add(s);
  }
  return g;
}

function starGeometry(r, depth = 0.05) {
  const s = new Shape();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.5 : r;
    const x = Math.cos(a) * rr, y = -Math.sin(a) * rr;
    if (i) s.lineTo(x, y); else s.moveTo(x, y);
  }
  s.closePath();
  const g = new ExtrudeGeometry(s, { depth, bevelEnabled: false });
  g.translate(0, 0, -depth / 2);
  return g;
}

const WATER_FRAG = /* glsl */`
varying vec2 vUv; uniform float uTime; uniform vec3 uColor;
void main() {
  float s = sin(vUv.x * 26.0 + sin(vUv.y * 5.0 + uTime * 2.0) * 1.2) * 0.5 + 0.5;
  float streak = step(0.72, fract(vUv.y * 2.2 + uTime * 1.1 + s * 0.35));
  vec3 col = mix(uColor, vec3(1.0), streak * 0.75);
  float edge = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x);
  gl_FragColor = vec4(col, 0.88 * edge);
}`;
const UV_VERT = /* glsl */`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

// ---------- what leaks out of a window ----------

function windowLeak(world, w, h, sillY, floorDrop, o, rand, clock) {
  const g = new Group();
  const anim = [];
  if (world === 'sea') {
    // the sea pours over the sill and pools on the floor
    const fall = new Mesh(new PlaneGeometry(w * 0.55, floorDrop), new ShaderMaterial({
      vertexShader: UV_VERT, fragmentShader: WATER_FRAG, transparent: true, depthWrite: false,
      uniforms: { uTime: clock.uTime, uColor: { value: new Color('#7fd6ea') } },
    }));
    fall.position.set(0, sillY - floorDrop / 2, 0.16);
    g.add(fall);
    const pool = new Mesh(new CircleGeometry(w * 0.5, 28), new MeshBasicMaterial({ color: '#8fe0f0', transparent: true, opacity: 0.85 }));
    pool.rotation.x = -Math.PI / 2;
    pool.scale.set(1, 0.6, 1);
    pool.position.set(0, sillY - floorDrop + 0.016, 0.42);
    g.add(pool);
    const rings = [0, 1].map((i) => {
      const r = new Mesh(new RingGeometry(0.9, 1, 28), new MeshBasicMaterial({ color: '#ffffff', transparent: true }));
      r.rotation.x = -Math.PI / 2;
      r.position.set(0, sillY - floorDrop + 0.02, 0.42);
      g.add(r);
      return r;
    });
    anim.push((t) => rings.forEach((r, i) => {
      const k = (t * 0.5 + i * 0.5) % 1;
      r.scale.set(w * 0.5 * k, w * 0.3 * k, 1);
      r.material.opacity = 0.8 * (1 - k);
    }));
  } else if (world === 'stars') {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      const s = new Mesh(starGeometry(0.07 + rand() * 0.04), glow('#fff2a8', 1.5));
      g.add(s);
      stars.push({ s, phase: i / 5, x: (rand() - 0.5) * w * 0.8, sway: rand() * 6 });
    }
    anim.push((t) => stars.forEach((st) => {
      const k = (t * 0.09 + st.phase) % 1;
      st.s.position.set(st.x + Math.sin(t * 0.8 + st.sway) * 0.12, (rand() * 0) + (k - 0.3) * h * 0.9, 0.1 + k * 1.1);
      st.s.rotation.z = t * 0.8 + st.sway;
      st.s.scale.setScalar(Math.sin(k * Math.PI));
    }));
  } else if (world === 'forest') {
    for (let v = 0; v < 4; v++) {
      const x = -w / 2 + 0.12 + (v / 3) * (w - 0.24);
      const len = 3 + Math.floor(rand() * 4);
      const vine = new Group();
      for (let i = 0; i < len; i++) {
        const leaf = solid(new SphereGeometry(0.075, 10, 8), i % 2 ? '#6fbf73' : '#4fa866', o);
        leaf.scale.set(1, 0.6, 0.5);
        leaf.position.set((i % 2 ? 1 : -1) * 0.05, -0.12 * i - 0.05, 0);
        leaf.rotation.z = (i % 2 ? -1 : 1) * 0.6;
        vine.add(leaf);
      }
      if (v % 2) {
        const flower = solid(new SphereGeometry(0.06, 10, 8), '#ff9ec7', o);
        flower.position.set(0, -0.12 * len - 0.03, 0.02);
        vine.add(flower);
      }
      vine.position.set(x, sillY - 0.02, 0.22);
      g.add(vine);
      const ph = rand() * 6;
      anim.push((t, beat) => { vine.rotation.z = Math.sin(t * 1.1 + ph) * 0.1 + beat * 0.05 * (v % 2 ? 1 : -1); });
    }
  } else if (world === 'desert') {
    const pile = solid(new ConeGeometry(0.3, 0.2, 14), '#f2c078', o);
    pile.position.set(-w * 0.15, sillY + 0.14, 0.12);
    g.add(pile);
    const heap = solid(new ConeGeometry(0.42, 0.24, 16), '#f2c078', o);
    heap.position.set(w * 0.2, sillY - floorDrop + 0.12, 0.42);
    g.add(heap);
    const stream = new Mesh(new PlaneGeometry(0.07, floorDrop - 0.15), new ShaderMaterial({
      vertexShader: UV_VERT, fragmentShader: WATER_FRAG, transparent: true, depthWrite: false,
      uniforms: { uTime: clock.uTime, uColor: { value: new Color('#f6cf8f') } },
    }));
    stream.position.set(w * 0.2, sillY - floorDrop / 2 + 0.05, 0.3);
    g.add(stream);
    const cactus = solid(new CylinderGeometry(0.07, 0.08, 0.34, 10), '#5fae7b', o);
    cactus.position.set(w * 0.32, sillY + 0.2, 0.14);
    g.add(cactus);
  } else if (world === 'snow') {
    for (const [x, y, sx] of [[0, h / 2 + 0.2, w * 0.55], [-w * 0.2, sillY + 0.12, w * 0.3], [w * 0.25, sillY + 0.1, w * 0.22]]) {
      const cap = solid(new SphereGeometry(1, 14, 10), '#ffffff', o);
      cap.scale.set(sx, 0.09, 0.16);
      cap.position.set(x, y, 0.12);
      g.add(cap);
    }
    const flakes = [];
    for (let i = 0; i < 9; i++) {
      const f = new Mesh(new SphereGeometry(0.03, 6, 5), new MeshBasicMaterial({ color: '#ffffff' }));
      g.add(f);
      flakes.push({ f, phase: i / 9, x: (rand() - 0.5) * (w + 0.5), z: 0.15 + rand() * 0.5, sw: rand() * 6 });
    }
    anim.push((t) => flakes.forEach((fl) => {
      const k = (t * 0.16 + fl.phase) % 1;
      fl.f.position.set(fl.x + Math.sin(t + fl.sw) * 0.08, sillY + 0.3 - k * (floorDrop + 0.2), fl.z);
    }));
  } else {
    // candy: icing drips over the top of the frame
    for (let i = 0; i < 6; i++) {
      const len = 0.12 + rand() * 0.3;
      const drip = solid(new CylinderGeometry(0.055, 0.065, len, 10), i % 2 ? '#ff9ec7' : '#fff0f6', o);
      drip.position.set(-w / 2 + 0.1 + (i / 5) * (w - 0.2), h / 2 + 0.1 - len / 2, 0.12);
      g.add(drip);
      const blob = solid(new SphereGeometry(0.068, 10, 8), i % 2 ? '#ff9ec7' : '#fff0f6', o);
      blob.position.set(drip.position.x, h / 2 + 0.1 - len, 0.12);
      g.add(blob);
      const ph = rand() * 6;
      anim.push((t, beat) => { blob.scale.setScalar(1 + Math.sin(t * 2 + ph) * 0.08 + beat * 0.15); });
    }
  }
  return { group: g, anim };
}

// ---------- what grows on a floor patch ----------

function floorProps(world, r, o, rand) {
  const g = new Group();
  const anim = [];
  const add = (mesh, x, y, z) => { mesh.position.set(x, y, z); g.add(mesh); return mesh; };
  if (world === 'sea') {
    for (const [x, z, hgt, c] of [[-0.3, -0.25, 0.6, '#ff8fa3'], [0.08, -0.4, 0.8, '#ff6f91'], [0.4, -0.15, 0.45, '#ffb3c1']]) {
      const coral = add(solid(new CylinderGeometry(0.045, 0.1, hgt, 8), c, o), x * r / 0.8, hgt / 2, z * r / 0.8);
      for (const s of [-1, 1]) {
        const arm = solid(new CylinderGeometry(0.03, 0.045, hgt * 0.45, 8), c, o);
        arm.position.set(s * 0.12, hgt * 0.18, 0);
        arm.rotation.z = -s * 0.7;
        coral.add(arm);
      }
      const ph = rand() * 6;
      anim.push((t) => { coral.rotation.z = Math.sin(t * 1.2 + ph) * 0.08; });
    }
    add(solid(new SphereGeometry(0.17, 14, 10), '#fff3df', o), 0.42 * r, 0.1, 0.35 * r).scale.set(1, 0.55, 0.9);
    for (let i = 0; i < 6; i++) {
      const b = new Mesh(new SphereGeometry(0.035 + (i % 3) * 0.015, 10, 8), new MeshBasicMaterial({ color: '#e6fbff', transparent: true, opacity: 0.75 }));
      g.add(b);
      anim.push((t) => {
        const k = (t * 0.25 + i / 6) % 1;
        b.position.set(Math.sin(i * 2.4) * 0.5 * r + Math.sin(t * 1.3 + i) * 0.05, 0.2 + k * 1.8, Math.cos(i * 1.7) * 0.4 * r);
        b.material.opacity = 0.8 * (1 - k);
      });
    }
  } else if (world === 'stars') {
    const rocket = new Group();
    const body = solid(new CylinderGeometry(0.11, 0.13, 0.36, 12), '#fff3df', o);
    body.position.y = 0.3;
    const nose = solid(new ConeGeometry(0.11, 0.22, 12), '#ff8f6b', o);
    nose.position.y = 0.59;
    rocket.add(body, nose);
    for (const s of [-1, 1]) {
      const fin = solid(new BoxGeometry(0.1, 0.16, 0.03), '#ff8f6b', o);
      fin.position.set(s * 0.15, 0.16, 0);
      fin.rotation.z = s * 0.4;
      rocket.add(fin);
    }
    rocket.position.set(0.25 * r, 0, -0.2 * r);
    rocket.rotation.z = -0.12;
    g.add(rocket);
    const planet = add(solid(new SphereGeometry(0.16, 16, 12), '#ff9ad5', o), -0.4 * r, 0.9, 0.1 * r);
    const ring = new Mesh(new TorusGeometry(0.25, 0.022, 8, 30), glow('#ffe9a8', 1.3));
    ring.rotation.x = 1.25;
    planet.add(ring);
    anim.push((t) => { planet.position.y = 0.9 + Math.sin(t * 1.2) * 0.07; planet.rotation.y = t * 0.5; });
    for (let i = 0; i < 9; i++) {
      const s = new Mesh(new CircleGeometry(0.022 + (i % 3) * 0.008, 6), glow('#fff6c8', 1.2));
      s.rotation.x = -Math.PI / 2;
      const a = rand() * 6.28, d = Math.sqrt(rand()) * r * 0.85;
      s.position.set(Math.cos(a) * d, 0.03, Math.sin(a) * d);
      g.add(s);
      anim.push((t) => { s.material.color.set('#fff6c8').multiplyScalar(0.9 + 0.8 * Math.sin(t * 3 + i * 1.3) ** 2); });
    }
  } else if (world === 'forest') {
    for (const [x, z, s, c] of [[-0.3, -0.2, 1, '#ff6b6b'], [0.3, -0.35, 0.7, '#ff9f43'], [0.05, 0.3, 0.55, '#ff6b6b']]) {
      const m = new Group();
      const stem = solid(new CylinderGeometry(0.06, 0.08, 0.24, 10), '#fff6e6', o);
      stem.position.y = 0.12;
      const cap = solid(new SphereGeometry(0.19, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), c, o);
      cap.position.y = 0.22;
      m.add(stem, cap);
      for (const [dx, dy, dz] of [[0.08, 0.36, 0.07], [-0.09, 0.33, 0.06], [0, 0.4, -0.04]]) {
        const dot = new Mesh(new SphereGeometry(0.03, 8, 6), toon('#ffffff'));
        dot.position.set(dx, dy, dz);
        m.add(dot);
      }
      m.scale.setScalar(s);
      m.position.set(x * r / 0.8, 0, z * r / 0.8);
      g.add(m);
      const ph = rand() * 6;
      anim.push((t, beat) => { m.scale.set(s * (1 + beat * 0.06), s * (1 - beat * 0.08 + Math.sin(t * 2 + ph) * 0.02), s * (1 + beat * 0.06)); });
    }
    for (let i = 0; i < 8; i++) {
      const a = rand() * 6.28, d = (0.3 + rand() * 0.6) * r;
      const tuft = solid(new ConeGeometry(0.04, 0.16 + rand() * 0.12, 5), i % 2 ? '#6fbf73' : '#4fa866', o);
      tuft.position.set(Math.cos(a) * d, 0.08, Math.sin(a) * d);
      g.add(tuft);
    }
    for (let i = 0; i < 4; i++) {
      const f = new Mesh(new SphereGeometry(0.025, 6, 5), glow('#fff27a', 1.8));
      g.add(f);
      anim.push((t) => f.position.set(Math.sin(t * 0.7 + i * 2) * 0.5 * r, 0.5 + Math.sin(t * 1.1 + i) * 0.25, Math.cos(t * 0.6 + i * 1.7) * 0.45 * r));
    }
  } else if (world === 'desert') {
    const cactus = add(solid(new CylinderGeometry(0.13, 0.15, 0.8, 12), '#6fbf73', o), -0.25 * r, 0.4, -0.25 * r);
    for (const [s, y] of [[-1, 0.05], [1, 0.18]]) {
      const arm = solid(new CylinderGeometry(0.065, 0.065, 0.32, 10), '#6fbf73', o);
      arm.position.set(s * 0.21, y, 0);
      cactus.add(arm);
    }
    const bloom = solid(new SphereGeometry(0.06, 10, 8), '#ff8fa3', o);
    bloom.position.y = 0.44;
    cactus.add(bloom);
    add(solid(new CylinderGeometry(0.26, 0.26, 0.05, 20), '#fff3df', o), 0.35 * r, 0.42, 0.1);
    add(solid(new CylinderGeometry(0.025, 0.025, 1.25, 8), '#8a6a55', o), 0.35 * r, 0.62, 0.1);
    const parasol = add(solid(new ConeGeometry(0.52, 0.26, 8), '#ff8f6b', o), 0.35 * r, 1.32, 0.1);
    anim.push((t, beat) => { parasol.rotation.y = t * 0.4; cactus.scale.y = 1 + beat * 0.05; });
  } else if (world === 'snow') {
    const tree = new Group();
    const trunk = solid(new CylinderGeometry(0.06, 0.08, 0.26, 8), '#8a6a55', o);
    trunk.position.y = 0.13;
    tree.add(trunk);
    for (const [y, rr] of [[0.44, 0.32], [0.72, 0.25], [0.97, 0.17]]) {
      const tier = solid(new ConeGeometry(rr, 0.4, 10), '#5fae7b', o);
      tier.position.y = y;
      tree.add(tier);
      const snow = solid(new ConeGeometry(rr * 0.55, 0.18, 10), '#ffffff', o);
      snow.position.y = y + 0.13;
      tree.add(snow);
    }
    tree.position.set(-0.3 * r, 0, -0.25 * r);
    g.add(tree);
    const sm = new Group();
    for (const [y, rr] of [[0.18, 0.2], [0.45, 0.14]]) {
      const ball = solid(new SphereGeometry(rr, 16, 12), '#ffffff', o);
      ball.position.y = y;
      sm.add(ball);
    }
    const nose = solid(new ConeGeometry(0.028, 0.11, 8), '#ff8a5c', o);
    nose.position.set(0, 0.45, 0.16);
    nose.rotation.x = Math.PI / 2;
    sm.add(nose);
    sm.position.set(0.35 * r, 0, 0.25 * r);
    g.add(sm);
    anim.push((t, beat) => { sm.rotation.z = Math.sin(t * 1.5) * 0.06; sm.scale.y = 1 - beat * 0.06; });
    for (let i = 0; i < 8; i++) {
      const f = new Mesh(new SphereGeometry(0.022, 6, 5), new MeshBasicMaterial({ color: '#ffffff' }));
      g.add(f);
      anim.push((t) => {
        const k = (t * 0.18 + i / 8) % 1;
        f.position.set(Math.sin(i * 2.1) * 0.7 * r + Math.sin(t + i) * 0.08, 1.9 - k * 1.9, Math.cos(i * 1.3) * 0.55 * r);
      });
    }
  } else {
    const stick = add(solid(new CylinderGeometry(0.02, 0.02, 0.7, 8), '#ffffff', o), -0.25 * r, 0.35, -0.2 * r);
    const pop = solid(new CylinderGeometry(0.2, 0.2, 0.07, 24), '#ff6b8a', o);
    pop.rotation.x = Math.PI / 2;
    pop.position.y = 0.48;
    stick.add(pop);
    const swirl = new Mesh(new TorusGeometry(0.1, 0.025, 6, 20), toon('#fff0f6'));
    swirl.position.set(0, 0.48, 0.04);
    stick.add(swirl);
    const donut = add(solid(new TorusGeometry(0.17, 0.085, 10, 22), '#f2c078', o), 0.32 * r, 0.1, 0.2 * r);
    donut.rotation.x = Math.PI / 2;
    const icing = solid(new TorusGeometry(0.17, 0.07, 8, 22), '#ff9ec7', o);
    icing.position.z = -0.035;
    donut.add(icing);
    const cup = add(solid(new CylinderGeometry(0.14, 0.1, 0.18, 14), '#9ad1c8', o), 0.1 * r, 0.09, -0.4 * r);
    const cream = solid(new SphereGeometry(0.15, 14, 10), '#fff6e6', o);
    cream.position.y = 0.14;
    cream.scale.y = 0.8;
    cup.add(cream);
    const cherry = solid(new SphereGeometry(0.045, 10, 8), '#ff4d6d', o);
    cherry.position.y = 0.28;
    cup.add(cherry);
    anim.push((t, beat) => { stick.rotation.z = Math.sin(t * 1.4) * 0.08; pop.rotation.y = t; donut.position.y = 0.1 + beat * 0.08; });
  }
  return { group: g, anim };
}

// ---------- what hangs under a piece of ceiling ----------

function hangerShape(world, i, o) {
  if (world === 'stars') {
    if (i === 1) {
      const moon = new Group();
      const m = new Mesh(new SphereGeometry(0.14, 16, 12), glow('#fff2a8', 1.35));
      m.scale.z = 0.4;
      moon.add(m);
      return moon;
    }
    return new Mesh(starGeometry(0.11), glow('#ffe27a', 1.5));
  }
  if (world === 'sea') {
    const fish = new Group();
    const body = solid(new SphereGeometry(0.1, 12, 10), ['#ff9f43', '#ffd24d', '#ff8fc7'][i % 3], o);
    body.scale.set(1.3, 0.9, 0.6);
    const tail = solid(new ConeGeometry(0.07, 0.1, 4), ['#ff9f43', '#ffd24d', '#ff8fc7'][i % 3], o);
    tail.rotation.z = -Math.PI / 2;
    tail.position.x = -0.16;
    fish.add(body, tail);
    return fish;
  }
  if (world === 'forest') {
    const leaf = solid(new SphereGeometry(0.1, 10, 8), i % 2 ? '#6fbf73' : '#ff9f43', o);
    leaf.scale.set(0.7, 1.2, 0.3);
    return leaf;
  }
  if (world === 'desert') {
    if (i === 1) return new Mesh(new SphereGeometry(0.12, 16, 12), glow('#ffd27a', 1.6));
    const lantern = solid(new CylinderGeometry(0.07, 0.09, 0.16, 8), '#ff8f6b', o);
    return lantern;
  }
  if (world === 'snow') {
    const flake = new Group();
    for (let k = 0; k < 3; k++) {
      const bar = new Mesh(new BoxGeometry(0.24, 0.035, 0.035), toon('#ffffff'));
      bar.rotation.z = (k * Math.PI) / 3;
      flake.add(bar);
    }
    return flake;
  }
  const candy = new Group();
  const c = ['#ff6b8a', '#9ad1c8', '#ffd24d'][i % 3];
  candy.add(solid(new SphereGeometry(0.08, 12, 10), c, o));
  for (const s of [-1, 1]) {
    const wrap = solid(new ConeGeometry(0.06, 0.09, 6), c, o);
    wrap.rotation.z = s * Math.PI / 2;
    wrap.position.x = s * 0.12;
    candy.add(wrap);
  }
  return candy;
}

/**
 * Builds one world fragment.
 * @param {'window'|'floor'|'ceiling'} kind
 * @param {'sea'|'stars'|'forest'|'desert'|'snow'|'candy'} world
 * @param {object} p
 * @param {string} p.color The resident's colour (the tape).
 * @param {number[]} p.size Window and ceiling: [width, height]; floor: [radius].
 * @param {number} [p.floorDrop] Window only: how far below the sill the floor is.
 * @param {number} [p.seed]
 * @param {{outlineWidth: number, outlineColor: string}} p.o
 * @param {{uTime: {value: number}, uBeat: {value: number}}} p.clock
 * @returns {{group: Group, kind: string, world: string, view: ShaderMaterial|null, hit: Mesh, update: (t: number, dt: number, env: {pulse: number, float: number, dim: number}) => void, show: () => void, hide: () => void, poke: () => void, kick: (v?: number) => void}}
 */
export function buildFragment(kind, world, { color, size, floorDrop = 1.6, seed = 1, o, clock }) {
  const rand = rng(seed * 7919 + kind.length * 31);
  const group = new Group();
  const inner = new Group();
  group.add(inner);
  const anim = [];
  let view = null;
  let hit;

  if (kind === 'garment') {
    const [w, h] = size;
    // a chrome hook on the wall, a wire hanger on it, and the garment, cut from its world
    const peg = solid(new CylinderGeometry(0.035, 0.035, 0.24, 8), '#bdbfc2', o);
    peg.rotation.x = Math.PI / 2;
    peg.position.z = 0.12;
    inner.add(peg);
    const swing = new Group();
    swing.position.set(0, 0, 0.22);
    inner.add(swing);
    const wire = '#c6c8cb';
    const crook = solid(new TorusGeometry(0.065, 0.013, 6, 14, Math.PI * 1.3), wire, o);
    crook.rotation.z = -Math.PI * 0.15;
    crook.position.y = -0.04;
    swing.add(crook);
    for (const sgn of [-1, 1]) {
      const len = Math.hypot(w * 0.46, 0.2);
      const arm = solid(new CylinderGeometry(0.012, 0.012, len, 5), wire, o);
      arm.position.set(sgn * w * 0.23, -0.2, 0);
      arm.rotation.z = sgn * Math.atan2(w * 0.46, 0.2);
      swing.add(arm);
    }
    const cut = GARMENT_CUT[world] ?? 'tee';
    const rim = new Mesh(filledShape(garmentShape(cut, w + 0.1, h + 0.08)), toon(color, { side: DoubleSide }));
    rim.position.set(0, -0.22, -0.004);
    swing.add(rim);
    view = makeWorldView(world, { width: w, height: h, seed });
    view.side = DoubleSide;
    const cloth = new Mesh(filledShape(garmentShape(cut, w, h)), view);
    cloth.position.set(0, -0.26, 0.004);
    swing.add(cloth);
    hit = cloth;
    // a little name label sewn in at the collar, in its owner's colour
    const label = new Mesh(new PlaneGeometry(0.15, 0.11), new MeshBasicMaterial({ color: new Color(color).lerp(new Color('#ffffff'), 0.25), side: DoubleSide }));
    label.position.set(0, -0.4, 0.012);
    swing.add(label);
    const ph = rand() * 6;
    anim.push((t, beat) => {
      swing.rotation.z = Math.sin(t * 1.1 + ph) * 0.05 + beat * 0.02;
      swing.rotation.x = 0.04 + Math.sin(t * 0.8 + ph) * 0.03;
    });
  } else if (kind === 'window') {
    const [w, h] = size;
    const back = paper(w + 0.36, h + 0.36, rand);
    back.position.z = 0.012;
    inner.add(back);
    view = makeWorldView(world, { width: w, height: h, seed });
    const pane = new Mesh(new PlaneGeometry(w, h), view);
    pane.position.z = 0.03;
    inner.add(pane);
    hit = pane;
    const bar = (bw, bh, x, y) => { const b = solid(new BoxGeometry(bw, bh, 0.07), '#fff6ea', o); b.position.set(x, y, 0.06); inner.add(b); };
    bar(w + 0.14, 0.07, 0, h / 2); bar(w + 0.14, 0.07, 0, -h / 2);
    bar(0.07, h, -w / 2, 0); bar(0.07, h, w / 2, 0); bar(0.045, h, 0, 0);
    const sill = solid(new BoxGeometry(w + 0.3, 0.07, 0.2), '#fff6ea', o);
    sill.position.set(0, -h / 2 - 0.07, 0.11);
    inner.add(sill);
    const t = tape(color);
    t.position.set(-w / 2 - 0.08, h / 2 + 0.13, 0.11);
    t.rotation.z = 0.3 + rand() * 0.25;
    inner.add(t);
    const t2 = tape(color, 0.34);
    t2.position.set(w / 2 + 0.1, -h / 2 - 0.02, 0.11);
    t2.rotation.z = -0.9 - rand() * 0.3;
    inner.add(t2);
    const leak = windowLeak(world, w, h, -h / 2 - 0.07, floorDrop, o, rand, clock);
    // the leak stays put when the window wobbles
    group.add(leak.group);
    anim.push(...leak.anim);
  } else if (kind === 'floor') {
    const [r] = size;
    const back = paper(r * 2 + 0.3, r * 2 + 0.3, rand, true);
    back.rotation.x = -Math.PI / 2;
    back.position.y = 0.012;
    inner.add(back);
    const ground = new Mesh(new ShapeGeometry(tornShape(r * 2, r * 2, rand, 0.05, true)), toon(GROUND[world]));
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0.02;
    ground.receiveShadow = true;
    inner.add(ground);
    hit = ground;
    const t = tape(color, 0.5);
    t.rotation.x = -Math.PI / 2;
    t.rotation.z = 0.5 + rand() * 0.4;
    t.position.set(-r * 0.78, 0.03, r * 0.72);
    inner.add(t);
    const props = floorProps(world, r, o, rand);
    inner.add(props.group);
    anim.push(...props.anim);
  } else {
    const [w, d] = size;
    const tilt = -0.95;
    const slab = new Group();
    slab.rotation.x = tilt;
    slab.add(solid(new BoxGeometry(w, 0.13, d), '#f7e3c7', o));
    const beam = solid(new BoxGeometry(w + 0.1, 0.09, 0.14), '#c98f5e', o);
    beam.position.set(0, 0.1, 0);
    slab.add(beam);
    const back = paper(w - 0.04, d - 0.04, rand);
    back.rotation.x = Math.PI / 2;
    back.position.y = -0.071;
    slab.add(back);
    view = makeWorldView(world, { width: w - 0.3, height: d - 0.26, seed });
    const pane = new Mesh(new PlaneGeometry(w - 0.3, d - 0.26), view);
    pane.rotation.x = Math.PI / 2;
    pane.position.y = -0.078;
    slab.add(pane);
    hit = pane;
    const t = tape(color, 0.46);
    t.rotation.x = Math.PI / 2;
    t.rotation.z = 0.35;
    t.position.set(-w / 2 + 0.12, -0.085, d / 2 - 0.1);
    slab.add(t);
    inner.add(slab);
    // things on strings hang straight down from the tilted underside
    const cos = Math.cos(tilt), sin = Math.sin(tilt);
    for (let i = 0; i < 3; i++) {
      const lx = -w * 0.3 + i * w * 0.3;
      const lz = (i === 1 ? 0.1 : -0.12) * d;
      const top = [lx, -0.08 * cos - lz * sin, -0.08 * sin + lz * cos];
      const len = 0.45 + ((i * 37 + seed * 13) % 30) / 60;
      const pivot = new Group();
      pivot.position.set(top[0], top[1], top[2]);
      const string = new Mesh(new CylinderGeometry(0.006, 0.006, len, 4), new MeshBasicMaterial({ color: o.outlineColor }));
      string.position.y = -len / 2;
      pivot.add(string);
      const shape = hangerShape(world, i, o);
      shape.position.y = -len - 0.08;
      pivot.add(shape);
      inner.add(pivot);
      const ph = rand() * 6;
      anim.push((t, beat) => {
        pivot.rotation.z = Math.sin(t * 1.3 + ph) * 0.14;
        pivot.rotation.x = Math.cos(t * 1.1 + ph) * 0.08;
        shape.rotation.y = Math.sin(t * 0.7 + ph) * 0.9;
        pivot.scale.y = 1 + beat * 0.07;
      });
    }
    const ph = rand() * 6;
    anim.push((t) => { slab.position.y = Math.sin(t * 0.7 + ph) * 0.06; slab.rotation.z = Math.sin(t * 0.45 + ph) * 0.04; });
  }

  group.visible = false;
  const pop = new Spring(0, 130, 11);
  const wobble = new Spring(0, 220, 9);
  const state = { shown: false, floatPhase: rand() * 6 };
  hit.userData.artTarget = null; // set by the room so a click finds this fragment
  return {
    group, kind, world, view, hit,
    get shown() { return state.shown; },
    /** Pops the fragment into the room. */
    show() { state.shown = true; group.visible = true; pop.target = 1; },
    /** Takes it out again. */
    hide() { state.shown = false; pop.target = 0; pop.x = 0; pop.v = 0; group.visible = false; },
    /** A small jump (the vibe wave passing, a click). */
    kick(v = 5) { wobble.kick(v); },
    /** Clicked: wobble and let the room know. */
    poke() { wobble.kick(9); },
    update(t, dt, env) {
      if (!state.shown) return;
      const k = Math.max(0.001, pop.step(dt));
      const wv = wobble.step(dt);
      group.scale.setScalar(k);
      inner.scale.set(1 + wv * 0.05, 1 - wv * 0.05, 1 + wv * 0.05);
      inner.rotation.z = kind === 'floor' ? 0 : wv * 0.03;
      if (kind === 'floor') inner.rotation.y = wv * 0.05;
      if (kind === 'ceiling') inner.position.y = env.float * (0.25 + 0.12 * Math.sin(t * 0.5 + state.floatPhase));
      if (view) view.uniforms.uDim.value = env.dim;
      for (const fn of anim) fn(t, env.pulse);
    },
  };
}
