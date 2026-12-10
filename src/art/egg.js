/**
 * The egg a creature hatches from. The player's own drawing is stuck on the
 * front of the shell like a sticker, held by a strip of tape in their colour.
 * While the creature is being made, cracks creep across the shell: first a
 * zigzag around it, then branches. At the end the shell breaks along that
 * same zigzag: the lid flies off and the cup sinks away.
 *
 * It stands in for creatures/egg.js: `buildEgg(render)` and `update(t,
 * excitement)` work as before; the picture, the cracks and the hatching are
 * extra.
 *
 * Implements design/art/art-bible.md, "Character Design Direction" (the
 * player's drawing is the hero: it is on the egg before it is on the creature).
 */
import {
  BufferGeometry, CanvasTexture, ConeGeometry, DoubleSide, Float32BufferAttribute, Group, Mesh, SRGBColorSpace, TorusGeometry,
} from 'three';
import { createDeformUniforms, disposeTree, makeToonMesh } from '../engine/toon.js';
import { clamp01, rng, smooth, Spring, toon } from './kit.js';

/** The egg's shape, how its cracks grow, and how long the hatching takes. */
export const EGG = {
  radius: 0.42,
  tall: 1.25,          // height / width
  centreY: 0.52,
  seam: 0.34,          // where the shell will break, as a share of the way down from the top
  tooth: 0.03,         // half the height of one zigzag tooth, same unit
  teeth: 12,
  crackSteps: 16,      // the cracks are redrawn this many times between none and all
  seamBy: 0.7,         // crack amount at which the zigzag has gone all the way round
  tapCrack: 0.012,     // how much one tap adds
  tapCrackMax: 0.12,   // most that tapping can add
  growPerSec: 0.55,    // how fast the cracks catch up with their target
  hatchSec: 0.9,
  sticker: { u: 0.25, v: 0.59, w: 272, h: 214, tilt: -0.05 },
  gain: 1.16,          // the shell's texture is lifted a little: paper comes out grey under the toon ramp
  texture: [1024, 512],
};

const PAPER = '#fff3df';
const INK = '#3a2a24';
const DOTS = ['#ff9aa8', '#9ad1c8', '#ffd24d', '#b9a3ff', '#ff8f6b'];

/** The zigzag the shell breaks along: how far down from the top it is at column `i`. */
const seamAt = (i) => EGG.seam + (i % 2 ? EGG.tooth : -EGG.tooth);

/**
 * Half of the shell: the lid above the zigzag or the cup below it. The two
 * meet exactly, and share the texture.
 * @param {boolean} top
 * @param {number} offsetY The geometry is moved down by this much (the lid turns about its rim).
 */
function shellHalf(top, offsetY) {
  const W = EGG.teeth * 2;
  const H = top ? 8 : 14;
  const R = EGG.radius;
  const RY = R * EGG.tall;
  const pos = [];
  const nor = [];
  const uv = [];
  for (let j = 0; j <= H; j++) {
    for (let i = 0; i <= W; i++) {
      const u = i / W;
      const vs = seamAt(i % W);
      const v = top ? (j / H) * vs : vs + (j / H) * (1 - vs);
      const th = v * Math.PI;
      const ph = u * Math.PI * 2;
      const x = -R * Math.cos(ph) * Math.sin(th);
      const y = RY * Math.cos(th);
      const z = R * Math.sin(ph) * Math.sin(th);
      pos.push(x, y + EGG.centreY - offsetY, z);
      const n = [x / (R * R), y / (RY * RY), z / (R * R)];
      const len = Math.hypot(...n) || 1;
      nor.push(n[0] / len, n[1] / len, n[2] / len);
      uv.push(u, 1 - v);
    }
  }
  const idx = [];
  for (let j = 0; j < H; j++) {
    for (let i = 0; i < W; i++) {
      const a = (W + 1) * j + i + 1;
      const b = (W + 1) * j + i;
      const c = (W + 1) * (j + 1) + i;
      const d = (W + 1) * (j + 1) + i + 1;
      if (!(top && j === 0)) idx.push(a, b, d);
      if (!(!top && j === H - 1)) idx.push(b, c, d);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

/**
 * The cracks, as lines in the shell's (u, v): the zigzag in order from the
 * front round to the back, and the branches that grow off it.
 * @param {number} seed
 * @returns {Array<{pts: number[][], from: number, to: number}>} Each line is drawn from crack amount `from` to `to`.
 */
export function crackLines(seed = 7) {
  const W = EGG.teeth * 2;
  const rand = rng(seed * 31 + 5);
  const lines = [];
  const front = Math.round(EGG.sticker.u * W);
  // the zigzag opens at the front and runs both ways round to the back
  for (const dir of [1, -1]) {
    const pts = [];
    for (let s = 0; s <= W / 2; s++) {
      const i = front + dir * s;
      pts.push([i / W, seamAt(((i % W) + W) % W)]);
    }
    lines.push({ pts, from: 0, to: EGG.seamBy });
  }
  // branches: up into the lid anywhere, down the sides where the drawing is not
  const st = EGG.sticker;
  const clear = st.w / 2 / EGG.texture[0] + 0.035;
  for (let n = 0; n < 9; n++) {
    const up = n % 3 !== 0;
    let step;
    do { step = Math.round((rand() - 0.5) * W * 0.8); } while (!up && Math.abs(step / W) < clear);
    const i = front + step;
    let u = i / W;
    let v = seamAt(((i % W) + W) % W);
    const pts = [[u, v]];
    const segs = 3 + Math.floor(rand() * 3);
    for (let s = 0; s < segs; s++) {
      u += (rand() - 0.5) * 0.05;
      v += (up ? -1 : 1) * (0.035 + rand() * 0.045);
      pts.push([u, Math.max(0.06, Math.min(0.9, v))]);
    }
    // a branch starts when the zigzag has reached its root
    const from = (Math.abs(step) / (W / 2)) * EGG.seamBy * 0.9 + 0.08;
    lines.push({ pts, from, to: Math.min(1, from + 0.3) });
  }
  return lines;
}

/** Draws `lines` as far as crack amount `k` has got. */
function drawCracks(g, W, H, lines, k) {
  const wrap = (pts) => pts.map(([u, v]) => [u * W, v * H]);
  const stroke = (pts, share, dx, dy, style, width) => {
    const lens = [];
    let total = 0;
    for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); lens.push(l); total += l; }
    let left = total * share;
    g.beginPath();
    g.moveTo(pts[0][0] + dx, pts[0][1] + dy);
    for (let i = 1; i < pts.length && left > 0; i++) {
      const f = Math.min(1, left / lens[i - 1]);
      g.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f + dx, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f + dy);
      left -= lens[i - 1];
    }
    g.strokeStyle = style; g.lineWidth = width; g.stroke();
  };
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (const line of lines) {
    const share = clamp01((k - line.from) / (line.to - line.from));
    if (share <= 0) continue;
    // the same line again a whole turn to each side, so a crack that leaves one edge of the picture comes in at the other
    for (const turn of [-1, 0, 1]) {
      const pts = wrap(line.pts.map(([u, v]) => [u + turn, v]));
      if (pts.every(([x]) => x < -20 || x > W + 20)) continue;
      stroke(pts, share, 2.5, 3, 'rgba(255,255,255,0.85)', 4);
      stroke(pts, share, 0, 0, INK, 5.5);
    }
  }
}

/** Paints the clean shell: paper, a few dots of colour, and the player's drawing stuck on the front. */
function drawShell(g, W, H, picture, color, seed) {
  g.fillStyle = PAPER;
  g.fillRect(0, 0, W, H);
  const rand = rng(seed + 11);
  const st = EGG.sticker;
  const cx = st.u * W;
  const cy = st.v * H;
  // dots of colour, kept clear of the drawing and of the very top and bottom (where the picture pinches)
  for (let n = 0; n < 26; n++) {
    const x = rand() * W;
    const y = H * (0.14 + rand() * 0.66);
    const r = 13 + rand() * 13;
    if (Math.abs(x - cx) < st.w / 2 + 40 && Math.abs(y - cy) < st.h / 2 + 40) continue;
    const squeeze = 1 / Math.max(0.35, Math.sin((y / H) * Math.PI)); // wider near the poles, so it lands round on the egg
    g.beginPath(); g.ellipse(x, y, r * squeeze, r, 0, 0, Math.PI * 2);
    g.fillStyle = DOTS[n % DOTS.length]; g.fill();
    if (x < 60) { g.beginPath(); g.ellipse(x + W, y, r * squeeze, r, 0, 0, Math.PI * 2); g.fill(); }
  }
  if (!picture) return;
  // the drawing: a paper sticker with an ink edge, a little crooked, taped on in the player's colour
  g.save();
  g.translate(cx, cy);
  g.rotate(st.tilt);
  g.fillStyle = 'rgba(58,42,36,0.25)';
  g.beginPath(); g.roundRect(-st.w / 2 + 5, -st.h / 2 + 8, st.w, st.h, 16); g.fill();
  g.fillStyle = '#ffffff'; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.roundRect(-st.w / 2, -st.h / 2, st.w, st.h, 16); g.fill(); g.stroke();
  const pw = picture.naturalWidth || picture.videoWidth || picture.width;
  const ph = picture.naturalHeight || picture.videoHeight || picture.height;
  if (pw && ph) {
    const pad = 7;
    const s = Math.min((st.w - pad * 2) / pw, (st.h - pad * 2) / ph);
    g.drawImage(picture, (-pw * s) / 2, (-ph * s) / 2, pw * s, ph * s);
  }
  g.rotate(-st.tilt * 3);
  g.globalAlpha = 0.86;
  g.fillStyle = color;
  g.fillRect(-46, -st.h / 2 - 15, 92, 28);
  g.globalAlpha = 0.5;
  g.fillStyle = '#ffffff';
  for (let x = -40; x < 46; x += 14) g.fillRect(x, -st.h / 2 - 15, 5, 28);
  g.restore();
}

/**
 * Builds the egg.
 * @param {{outlineWidth: number, outlineColor: string}} render
 * @param {object} [opts]
 * @param {HTMLCanvasElement|HTMLImageElement|ImageBitmap|string|null} [opts.picture] The player's drawing (a canvas, an image, or a URL). Without one the shell is plain.
 * @param {string} [opts.color] The player's identity colour, for the tape.
 * @param {number} [opts.seed] Changes where the cracks and dots fall.
 * @returns {{group: Group, update: (t: number, excitement: number) => void, crack: (k: number) => number, tap: () => number, hatch: () => number, setPicture: (picture: any) => void, dispose: () => void, readonly cracks: number, readonly hatching: boolean, readonly gone: boolean}}
 */
export function buildEgg(render, { picture = null, color = '#ff8a5c', seed = 7 } = {}) {
  const o = { outlineWidth: render.outlineWidth, outlineColor: render.outlineColor };
  const [TW, TH] = EGG.texture;
  const group = new Group();
  const body = new Group(); // everything that wobbles
  group.add(body);

  // ---- the texture: a clean copy, and the one on the shell with cracks drawn over it ----
  const clean = document.createElement('canvas');
  clean.width = TW; clean.height = TH;
  const canvas = document.createElement('canvas');
  canvas.width = TW; canvas.height = TH;
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  const lines = crackLines(seed);
  let drawn = -1;
  const paint = (step) => {
    const g = canvas.getContext('2d');
    g.drawImage(clean, 0, 0);
    if (step > 0) drawCracks(g, TW, TH, lines, step / EGG.crackSteps);
    map.needsUpdate = true;
    drawn = step;
  };
  const setPicture = (pic) => {
    if (typeof pic === 'string') {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => setPicture(img);
      img.src = pic;
      pic = null;
    }
    drawShell(clean.getContext('2d'), TW, TH, pic, color, seed);
    paint(Math.max(0, drawn));
  };

  // ---- the shell, in two halves that meet along the zigzag ----
  const uniforms = createDeformUniforms(EGG.centreY + EGG.radius * EGG.tall);
  const seamY = EGG.centreY + EGG.radius * EGG.tall * Math.cos(EGG.seam * Math.PI);
  const cup = makeToonMesh(shellHalf(false, 0), { ...o, map, uniforms });
  const lidMesh = makeToonMesh(shellHalf(true, seamY), { ...o, map, uniforms: createDeformUniforms(0.3) });
  for (const m of [cup, lidMesh]) {
    m.userData.mesh.material.side = DoubleSide; // the inside shows once it is open
    m.userData.mesh.material.color.setScalar(EGG.gain);
  }
  const lid = new Group();
  lid.position.y = seamY;
  lid.add(lidMesh);
  const tuft = makeToonMesh(new ConeGeometry(0.08, 0.16, 10), { ...o, color: '#ff8a5c' });
  tuft.position.y = EGG.centreY + EGG.radius * EGG.tall - seamY + 0.07;
  lid.add(tuft);
  body.add(cup, lid);
  const nest = makeToonMesh(new TorusGeometry(0.4, 0.1, 10, 28), { ...o, color: '#d9a877' });
  nest.rotation.x = Math.PI / 2;
  nest.position.y = 0.07;
  group.add(nest);

  // ---- bits of shell for the moment it breaks ----
  const rand = rng(seed + 3);
  const shards = [];
  for (let n = 0; n < 10; n++) {
    const tri = new BufferGeometry();
    const r = 0.06 + rand() * 0.05;
    tri.setAttribute('position', new Float32BufferAttribute([-r, -r * 0.6, 0, r, -r * 0.5, 0, r * 0.1, r, 0], 3));
    tri.computeVertexNormals();
    const shard = new Mesh(tri, toon(n % 3 ? PAPER : DOTS[n % DOTS.length], { side: DoubleSide }));
    const a = (n / 10) * Math.PI * 2 + rand();
    shard.userData.v = [Math.cos(a) * (1.4 + rand()), 2.2 + rand() * 1.6, Math.sin(a) * (1.0 + rand()) + 0.5];
    shard.userData.spin = [(rand() - 0.5) * 16, (rand() - 0.5) * 16];
    shard.visible = false;
    group.add(shard);
    shards.push(shard);
  }

  setPicture(picture);

  const jolt = new Spring(0, 240, 9);
  let lastT = null;
  let wanted = 0;      // crack amount asked for
  let tapped = 0;      // what tapping has added
  let amount = 0;      // crack amount drawn
  let hatchT = -1;
  let gone = false;

  return {
    group,
    /** 0..1: how cracked the shell is right now. */
    get cracks() { return amount; },
    get hatching() { return hatchT >= 0; },
    /** True once the hatching has played out and the egg can be removed. */
    get gone() { return gone; },
    /**
     * Asks for the shell to be cracked this much; the cracks grow there over
     * about a second. They never heal: a lower number is ignored.
     * @param {number} k 0 (whole) .. 1 (about to break).
     * @returns {number} The amount now asked for.
     */
    crack(k) { wanted = Math.max(wanted, clamp01(k)); jolt.kick(3); return wanted; },
    /**
     * The player tapped the egg: it jolts, and the cracks creep on a little.
     * @returns {number} The crack amount now asked for.
     */
    tap() { tapped = Math.min(EGG.tapCrackMax, tapped + EGG.tapCrack); jolt.kick(5); return Math.min(1, wanted + tapped); },
    /**
     * Breaks the shell: the lid flies off, bits scatter and the cup sinks
     * away. Keep calling `update` meanwhile; remove the egg when `gone` is true.
     * @returns {number} Seconds the hatching takes.
     */
    hatch() {
      if (hatchT < 0) {
        hatchT = 0;
        paint(EGG.crackSteps);
        for (const s of shards) { s.visible = true; s.position.set(0, seamY, 0); }
      }
      return EGG.hatchSec;
    },
    /** Sticks a different drawing on the shell. */
    setPicture,
    /**
     * @param {number} t Seconds.
     * @param {number} excitement 0..1 how close to hatching (the egg shakes harder).
     */
    update(t, excitement) {
      const dt = lastT == null ? 0 : Math.max(0, Math.min(0.1, t - lastT));
      lastT = t;
      const j = jolt.step(dt);
      if (hatchT < 0) {
        const f = 5 + excitement * 16;
        body.rotation.z = Math.sin(t * f) * (0.03 + excitement * 0.12) + j * 0.05;
        uniforms.uScaleY.value = 1 + Math.sin(t * f * 0.5) * 0.03 * (1 + excitement * 2) + j * 0.03;
        uniforms.uScaleXZ.value = 1 - Math.sin(t * f * 0.5) * 0.02 * (1 + excitement * 2) - j * 0.02;
        // the lid starts to lift as the zigzag closes round
        lid.position.y = seamY + smooth((amount - EGG.seamBy) / (1 - EGG.seamBy)) * 0.035 * (1 + Math.sin(t * f));
        const target = Math.min(1, wanted + tapped);
        amount = Math.min(target, amount + EGG.growPerSec * dt);
        const step = Math.round(amount * EGG.crackSteps);
        if (step !== drawn) paint(step);
        return;
      }
      hatchT += dt;
      const h = hatchT;
      body.rotation.z *= 0.8;
      uniforms.uScaleY.value = 1; uniforms.uScaleXZ.value = 1;
      // the lid: up, over and away to the left
      lid.position.set(-1.1 * h, seamY + 3.4 * h - 5.2 * h * h, -0.4 * h);
      lid.rotation.set(-1.5 * h, 0, 3.2 * h);
      lid.scale.setScalar(Math.max(0.001, 1 - smooth((h - 0.45) / 0.4)));
      // the cup and the nest: a squash, then gone into the floor
      const sink = smooth((h - 0.3) / 0.5);
      const pop = h < 0.18 ? 1 + Math.sin((h / 0.18) * Math.PI) * 0.14 : 1;
      cup.scale.set(pop * (1 - sink), Math.max(0.001, (2 - pop) * (1 - sink)), pop * (1 - sink));
      nest.scale.setScalar(Math.max(0.001, 1 - sink));
      for (const s of shards) {
        const [vx, vy, vz] = s.userData.v;
        s.position.set(vx * h, Math.max(0.03, seamY + vy * h - 4.6 * h * h), vz * h);
        s.rotation.set(s.userData.spin[0] * h, s.userData.spin[1] * h, 0);
        s.scale.setScalar(Math.max(0.001, 1 - smooth((h - 0.5) / 0.4)));
      }
      if (h >= EGG.hatchSec) { gone = true; group.visible = false; }
    },
    /** Frees the egg's geometry, materials and texture. */
    dispose() { map.dispose(); disposeTree(group); },
  };
}
