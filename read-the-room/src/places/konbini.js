/**
 * konbini — 不打烊的便利店. A 24-hour convenience store with nobody in it.
 * High key; orange dominant (ceiling panels, shelf edges, fascia), green secondary
 * (drinks fridges, far chiller wall), violet accent (street, ATM, zapper, far 24H sign).
 *
 * Plan (metres, local): the shop is 7 wide (x -3.5..3.5) and far deeper than a real one
 * (z 4.88 at the door wall down to -44.4 at the chiller wall). Two gondola rows of
 * 5 runs x 8 bays repeat to the vanishing point. The portal door is in the front wall
 * (z = 5) looking down the central aisle; the glazed shopfront with the sliding door is
 * the left wall near the front and shows a sealed diorama of a dark violet street.
 *
 * The one anomaly: every price tag reads ¥3.47 and every best-before is today, 03:47.
 * Wear: hand-height grime band and floor tracks, one dead ceiling panel, one dangler askew.
 */
import * as THREE from 'three';
import { PAL, TEX, mat, glow, sign, canvasTexture, rng, PlaceBuilder } from '../engine/kit.js';

const H = 2.7;            // ceiling height
const ZF = 4.88;          // inner face of the door wall
const ZB = -44.4;         // inner face of the back wall
const CHILL_Z = -43.7;    // front of the far chiller
const BAY = 0.9;          // shelf module
const RUN_STARTS = [-1.5, -9.9, -18.3, -26.7, -35.1]; // 8 bays each, 1.2 m cross aisles between
const RUN_BAYS = 8;
const ROWS_X = [-1.0, 1.0]; // gondola centre lines; central aisle is 1.10 wide
/** Self-illumination standing in for baked bounce light, so the depth stays high key. */
const BAKE = 0.14;
const KAITI = '"Kaiti SC","STKaiti","KaiTi",serif';

const unitBox = new THREE.BoxGeometry(1, 1, 1);
const unitCyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 8);
const unitPlane = new THREE.PlaneGeometry(1, 1);

/** Builds one InstancedMesh from `{p, s, c?, ry?}` items (unit geometry scaled per instance). */
function instances(b, geo, material, items, { cast = false } = {}) {
  const mesh = new THREE.InstancedMesh(geo, material, items.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  const p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
  items.forEach((it, i) => {
    p.set(it.p[0], it.p[1], it.p[2]); s.set(it.s[0], it.s[1], it.s[2]);
    q.setFromEuler(e.set(0, it.ry ?? 0, 0));
    mesh.setMatrixAt(i, m4.compose(p, q, s));
    mesh.setColorAt(i, c.set(it.c ?? '#ffffff'));
  });
  mesh.castShadow = cast; mesh.receiveShadow = true;
  return b.add(mesh);
}

/** Bilingual sign: Chinese large, English at 45 % below it. */
function bi(zh, en, width, height, o = {}) {
  const hpx = Math.max(64, Math.round((512 * height) / width));
  const zs = Math.round(hpx * 0.46);
  const lines = [{ text: zh, size: zs, weight: 700, font: o.font }];
  if (en) lines.push({ text: en, size: Math.round(zs * 0.45), weight: 500 });
  return sign(lines, { width, height, ...o });
}

/** Shares a sign's geometry and material without Mesh.clone(), which would serialise the canvas held in userData. */
const dup = (m) => new THREE.Mesh(m.geometry, m.material);

/** Weighted product colours: orange family leads, green follows, violet is rare. */
const GOODS = [
  PAL.orange.mid, PAL.orange.bright, PAL.orange.mid, '#D98A4A', PAL.orange.deep, PAL.orange.bright, '#C97B38', PAL.orange.mid, PAL.orange.bright,
  PAL.n.paper, PAL.n.paper, PAL.n.tile, PAL.n.putty, PAL.n.paper, PAL.n.tile,
  PAL.green.mid, PAL.green.bright, PAL.green.mid, PAL.green.deep,
  PAL.violet.mid,
];
const pick = (r) => GOODS[(r() * GOODS.length) | 0];

/** @returns {PlaceDef} */
export function build() {
  const b = new PlaceBuilder('konbini');

  /* ---------------------------------------------------------------- */
  /* Textures and materials (each created once)                        */
  /* ---------------------------------------------------------------- */
  const floorTex = TEX.tiles({ base: PAL.n.paper, grout: PAL.n.putty, n: 4, vary: 0.05, seed: 31 });
  floorTex.repeat.set(7.48 / 1.8, 49.76 / 1.8);
  const ceilTex = TEX.tiles({ base: PAL.n.paper, grout: PAL.n.tile, n: 4, vary: 0.03, seed: 37 });
  ceilTex.repeat.set(7.48 / 2.4, 49.76 / 2.4);
  // M1 plaster, one repeat = 2.7 m square: mottle, roller streaks, hand-height grime band, tide mark.
  const wallTex = canvasTexture(512, (ctx, s) => {
    const r = rng(41);
    ctx.fillStyle = PAL.n.paper; ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 2200; i++) {
      ctx.fillStyle = r() < 0.5 ? PAL.n.putty : PAL.orange.glow;
      ctx.globalAlpha = 0.04 + r() * 0.08;
      ctx.fillRect(r() * s, r() * s, 1 + r() * 2, 1 + r() * 2);
    }
    ctx.globalAlpha = 0.05; ctx.fillStyle = PAL.n.putty;
    for (let i = 0; i < 40; i++) ctx.fillRect(r() * s, 0, 2 + r() * 5, s);
    ctx.globalAlpha = 1;
    const y0 = s * (1 - 1.35 / H), y1 = s * (1 - 0.85 / H);
    const g = ctx.createLinearGradient(0, y0, 0, y1);
    g.addColorStop(0, 'rgba(87,54,25,0)'); g.addColorStop(0.5, 'rgba(87,54,25,0.16)'); g.addColorStop(1, 'rgba(87,54,25,0)');
    ctx.fillStyle = g; ctx.fillRect(0, y0, s, y1 - y0);
    for (let i = 0; i < 26; i++) { // smears inside the band
      ctx.fillStyle = `rgba(81,75,88,${0.03 + r() * 0.05})`;
      ctx.fillRect(r() * s, y0 + r() * (y1 - y0), 20 + r() * 60, 3 + r() * 8);
    }
    const t = ctx.createLinearGradient(0, s - 34, 0, s);
    t.addColorStop(0, 'rgba(37,45,41,0)'); t.addColorStop(1, 'rgba(37,45,41,0.22)');
    ctx.fillStyle = t; ctx.fillRect(0, s - 34, s, 34);
    const u = ctx.createLinearGradient(0, 0, 0, 28);
    u.addColorStop(0, 'rgba(37,45,41,0.15)'); u.addColorStop(1, 'rgba(37,45,41,0)');
    ctx.fillStyle = u; ctx.fillRect(0, 0, s, 28);
  });
  const woodTex = TEX.wood({ base: PAL.orange.mid, dark: PAL.orange.deep, planks: 4, seed: 43 });
  const asphaltTex = TEX.asphalt({ base: '#241a36', seed: 47 });
  asphaltTex.repeat.set(3, 4);
  const cityTex = TEX.windows({ cols: 6, rows: 5, lit: 0.26, colors: [PAL.violet.bright, PAL.violet.glow, PAL.violet.mid, PAL.green.mid], dark: '#150f22', seed: 53 });
  cityTex.repeat.set(2, 1);
  // Shelf-edge strip: one price tag per 0.3 m. The canvas is stretched 6.67:1, so glyphs are drawn tall.
  const priceTex = canvasTexture(256, (ctx, s) => {
    ctx.fillStyle = PAL.orange.bright; ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = PAL.n.paper; ctx.fillRect(34, 22, s - 68, s - 44);
    ctx.fillStyle = PAL.orange.mid; ctx.fillRect(34, 22, 10, s - 44);
    ctx.save(); ctx.scale(1, 6.67);
    ctx.font = '700 27px "PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = PAL.n.ink; ctx.fillText('¥3.47', s / 2 + 5, s / 2 / 6.67 + 1);
    ctx.restore();
  }, [3, 1]);
  // Soft blot with alpha: floor wear when tinted dark, steam when tinted pale.
  const smudgeTex = canvasTexture(128, (ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, 2, s / 2, s / 2, s / 2);
    g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.6, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  });

  const bake = { emissive: PAL.orange.glow, emissiveIntensity: BAKE };
  const floorMat = mat({ map: floorTex, emissiveMap: floorTex, rough: 0.34, ...bake });
  const ceilMat = mat({ map: ceilTex, emissiveMap: ceilTex, rough: 0.9, ...bake, emissiveIntensity: BAKE * 1.2 });
  const wallOf = (rx) => { const t = PlaceBuilder.tiled(wallTex, rx, 1); return mat({ map: t, emissiveMap: t, rough: 0.9, ...bake, emissiveIntensity: BAKE * 0.85 }); };
  const wallLong = wallOf(49.76 / H), wallSeg = wallOf(3.05 / H), wallPier = wallOf(0.2);
  const plainWall = mat({ color: PAL.n.paper, rough: 0.9, ...bake, emissiveIntensity: BAKE * 0.6 });
  const enamel = mat({ color: PAL.n.paper, rough: 0.32, metal: 0.1, ...bake, emissiveIntensity: BAKE * 0.7 });
  const enamelInst = mat({ color: '#ffffff', rough: 0.36, metal: 0.1, ...bake, emissiveIntensity: BAKE * 0.5 });
  const goodsInst = mat({ color: '#ffffff', rough: 0.55, ...bake, emissiveIntensity: BAKE * 0.5 });
  const canInst = mat({ color: '#ffffff', rough: 0.3, metal: 0.35, emissive: PAL.green.glow, emissiveIntensity: 0.1 });
  const laminate = mat({ map: woodTex, rough: 0.6 });
  const laminateDeep = mat({ color: PAL.orange.deep, rough: 0.6 });
  const steel = mat({ color: PAL.n.tile, rough: 0.35, metal: 0.85 });
  const alu = mat({ color: PAL.n.concrete, rough: 0.42, metal: 0.6 });
  const dark = mat({ color: PAL.n.asphalt, rough: 0.6, metal: 0.1 });
  const ink = mat({ color: PAL.n.ink, rough: 0.25, metal: 0.2 });
  const putty = mat({ color: PAL.n.putty, rough: 0.7 });
  const greenPaint = mat({ color: PAL.green.mid, rough: 0.55 });
  const greenDeep = mat({ color: PAL.green.deep, rough: 0.8 });
  const orangePlastic = mat({ color: PAL.orange.bright, rough: 0.45 });
  const violetCloth = mat({ color: PAL.violet.mid, rough: 0.8 });
  const paperMat = mat({ color: PAL.n.paper, rough: 0.85 });
  const glass = mat({ color: PAL.n.tile, rough: 0.06, opacity: 0.13 }); glass.depthWrite = false;
  const fridgeGlass = mat({ color: PAL.green.glow, rough: 0.06, opacity: 0.1 }); fridgeGlass.depthWrite = false;
  const broth = mat({ color: PAL.orange.deep, rough: 0.08 });
  const panelGlow = glow(PAL.orange.glow, 2.1);
  const deadGlow = glow(PAL.orange.glow, 0.5);
  const greenGlowSoft = glow(PAL.green.glow, 0.95);
  const greenGlowHard = glow(PAL.green.glow, 2.2);
  const violetScreen = glow(PAL.violet.bright, 1.7);
  const zapGlow = glow(PAL.violet.glow, 2.4);
  const stripGlow = glow(PAL.n.paper, 1.25, priceTex);
  const wearMat = new THREE.MeshBasicMaterial({ map: smudgeTex, color: new THREE.Color(PAL.n.concrete), transparent: true, opacity: 0.3, depthWrite: false });
  const wetMat = mat({ color: PAL.n.putty, rough: 0.03, metal: 0.2, opacity: 0.55, map: smudgeTex }); wetMat.depthWrite = false;
  const steamMat = new THREE.MeshBasicMaterial({ map: smudgeTex, color: new THREE.Color(PAL.n.paper), transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide });

  /** Non-colliding detail box. */
  const deco = (size, pos, material, o = {}) => b.box({ size, pos, mat: material, collide: false, shadow: o.shadow ?? false, rotY: o.rotY });
  /** Raw unit-geometry mesh for tilted or round pieces. */
  const raw = (geo, material, pos, scale, rot) => {
    const m = new THREE.Mesh(geo, material);
    m.position.set(pos[0], pos[1], pos[2]); m.scale.set(scale[0], scale[1], scale[2]);
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    m.receiveShadow = true;
    return b.add(m);
  };
  const place = (mesh, pos, rotY = 0) => { mesh.position.set(pos[0], pos[1], pos[2]); mesh.rotation.y = rotY; return b.add(mesh); };

  /* ---------------------------------------------------------------- */
  /* Shell                                                             */
  /* ---------------------------------------------------------------- */
  const ZMID = (5.12 - 44.64) / 2, ZLEN = 49.76;
  b.floor(7.48, ZLEN, floorMat, { cz: ZMID });
  b.ceiling(7.48, ZLEN, ceilMat, { y: H, cz: ZMID });
  const door = b.doorWall({ at: [0, 5], facing: 'z-', span: [-3.5, 3.5], h: H, mat: wallSeg });
  b.wall(3.62, 5.12, 3.62, -44.64, H, wallLong);            // right wall
  b.wall(-3.74, -44.52, 3.74, -44.52, H, wallSeg);          // back wall (behind the chiller)
  b.wall(-3.62, -44.64, -3.62, -2.0, H, wallLong);          // left wall, solid part
  // Left wall, glazed shopfront: sill + window (z -2..2), pier, sliding door (z 2.4..4.4), pier.
  b.wall(-3.62, -2.0, -3.62, 2.0, 0.6, plainWall);
  b.wall(-3.62, 2.0, -3.62, 2.4, H, wallPier);
  b.wall(-3.62, 4.4, -3.62, 5.12, H, wallPier);
  b.wall(-3.62, -2.0, -3.62, 2.0, 0.4, plainWall, { y0: 2.3, collide: false });
  b.wall(-3.62, 2.4, -3.62, 4.4, 0.4, plainWall, { y0: 2.3, collide: false });
  b.collider(-3.76, -3.5, -2.0, 5.12, 'shopfront');
  // window frame and glass
  deco([0.02, 1.7, 4.0], [-3.56, 1.45, 0], glass);
  deco([0.07, 0.05, 4.0], [-3.56, 0.625, 0], alu);
  deco([0.07, 0.05, 4.0], [-3.56, 2.275, 0], alu);
  for (const z of [-1.975, -0.67, 0.67, 1.975]) deco([0.07, 1.7, 0.05], [-3.56, 1.45, z], alu);
  deco([0.2, 0.03, 4.0], [-3.46, 0.615, 0], putty); // inner sill board
  // sliding door: two leaves, shut
  deco([0.02, 2.3, 2.0], [-3.56, 1.15, 3.4], glass);
  for (const z of [2.43, 3.37, 3.43, 4.37]) deco([0.06, 2.3, 0.05], [-3.56, 1.15, z], alu);
  deco([0.06, 0.06, 2.0], [-3.56, 2.27, 3.4], alu);
  deco([0.06, 0.1, 2.0], [-3.56, 0.05, 3.4], alu);
  deco([0.025, 0.07, 1.9], [-3.545, 1.02, 3.4], mat({ color: PAL.orange.bright, rough: 0.5, opacity: 0.7 })); // safety band
  deco([0.05, 0.3, 0.03], [-3.52, 1.1, 3.33], steel);
  deco([0.05, 0.3, 0.03], [-3.52, 1.1, 3.47], steel);
  deco([1.0, 0.012, 1.7], [-2.95, 0.006, 3.4], greenDeep); // entrance mat
  // chime sensor above the door, with a patient green LED
  deco([0.07, 0.07, 0.16], [-3.46, 2.24, 3.4], dark);
  const sensorLed = b.lamp(PAL.green.glow, [0.012, 0.012, 0.012], [-3.422, 2.24, 3.36], 2.6);
  const exitSign = bi('出口', 'EXIT', 0.5, 0.22, { lit: true, bg: PAL.green.mid, color: PAL.n.paper, strength: 1.7 });
  place(exitSign, [-3.495, 2.5, 2.75], Math.PI / 2);

  // skirting on the plain front wall
  deco([3.05, 0.1, 0.02], [-1.975, 0.05, ZF - 0.01], alu);
  deco([3.05, 0.1, 0.02], [1.975, 0.05, ZF - 0.01], alu);

  /* ---------------------------------------------------------------- */
  /* The street behind the glass: a sealed diorama, unlit, violet      */
  /* ---------------------------------------------------------------- */
  const streetGround = glow('#4a3668', 0.55, asphaltTex);
  const streetHaze = glow(PAL.violet.deep, 0.55);
  b.floor(6.8, 8.7, streetGround, { y: -0.04, cx: -7.14, cz: 0.7 });
  raw(unitPlane, glow(PAL.n.paper, 0.75, cityTex), [-10.5, 3.5, 0.7], [8.7, 7, 1], [0, Math.PI / 2, 0]);   // far facade
  raw(unitPlane, streetHaze, [-7.14, 3.5, -3.6], [6.8, 7, 1]);                                               // street running off, fogged
  raw(unitPlane, streetHaze, [-7.14, 3.5, 5.0], [6.8, 7, 1], [0, Math.PI, 0]);
  raw(unitPlane, glow(PAL.violet.deep, 0.4), [-7.14, 7, 0.7], [6.8, 8.7, 1], [Math.PI / 2, 0, 0]);          // sky
  deco([0.14, 0.012, 8.7], [-6.6, -0.03, 0.7], glow(PAL.violet.mid, 0.5));                                   // lane line
  deco([1.6, 0.16, 8.7], [-9.7, 0.04, 0.7], glow('#2a1d40', 0.7));                                           // far kerb
  deco([6.8, 0.5, 0.2], [-7.14, 2.9, -3.5], glow('#1c1330', 0.8));                                           // awning shapes in the haze
  const neon = sign([{ text: '招待所', size: 110, weight: 700, color: PAL.violet.glow }, { text: 'GUEST HOUSE', size: 46, weight: 500, color: PAL.violet.bright }],
    { width: 1.5, height: 0.75, lit: true, bg: PAL.n.ink, strength: 2.0 });
  place(neon, [-10.44, 3.3, -0.6], Math.PI / 2);
  // the puddle the neon falls into
  raw(unitPlane, new THREE.MeshBasicMaterial({ map: smudgeTex, color: new THREE.Color(PAL.violet.bright), transparent: true, opacity: 0.35, depthWrite: false }),
    [-7.6, -0.03, -0.6], [3.4, 1.5, 1], [-Math.PI / 2, 0, 0]);

  /* ---------------------------------------------------------------- */
  /* Ceiling: a ladder of light panels to the vanishing point          */
  /* ---------------------------------------------------------------- */
  const DEAD = 6; // the one failed fitting
  const panels = []; let deadZ = 0;
  for (let i = 0; i < 20; i++) {
    const z = 3.4 - 2.4 * i;
    if (i === DEAD) { deadZ = z; continue; }
    panels.push({ p: [0, H - 0.012, z], s: [6, 0.02, 0.6] });
  }
  instances(b, unitBox, panelGlow, panels);
  const deadPanel = raw(unitBox, deadGlow, [0, H - 0.012, deadZ], [6, 0.02, 0.6]);
  const deadBase = new THREE.Color(PAL.orange.glow);
  // CCTV dome
  raw(new THREE.SphereGeometry(0.09, 12, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), ink, [1.55, H, 2.2], [1, 1, 1]);
  // fascia stripes run the whole length of both side walls
  b.lamp(PAL.orange.bright, [0.02, 0.1, 42.4], [-3.49, 2.53, -23.2], 1.25);
  b.lamp(PAL.orange.bright, [0.02, 0.1, 49.2], [3.49, 2.53, -19.76], 1.25);
  b.lamp(PAL.green.bright, [0.02, 0.03, 42.4], [-3.49, 2.44, -23.2], 0.9);
  b.lamp(PAL.green.bright, [0.02, 0.03, 49.2], [3.49, 2.44, -19.76], 0.9);

  /* ---------------------------------------------------------------- */
  /* Instanced shelving: metalwork, price strips, products             */
  /* ---------------------------------------------------------------- */
  /** @type {{p:number[], s:number[], c?:string, ry?:number}[]} */
  const metal = [], strips = [], goods = [], cans = [];
  const N5 = PAL.n.paper, N4 = PAL.n.tile, N2 = PAL.n.concrete;

  // Gondolas: 2 rows x 5 runs x 8 bays. Every run stocks exactly what the first run stocks.
  const G_LEVELS = [0.15, 0.4625, 0.7625, 1.0625]; // product resting heights
  ROWS_X.forEach((cx, row) => {
    RUN_STARTS.forEach((zs, run) => {
      for (let k = 0; k < RUN_BAYS; k++) {
        const z = zs - BAY * k - BAY / 2;
        metal.push({ p: [cx, 0.075, z], s: [0.9, 0.15, BAY], c: N2 });
        metal.push({ p: [cx, 0.75, z], s: [0.03, 1.2, BAY], c: N4 });
        for (const y of [0.45, 0.75, 1.05]) metal.push({ p: [cx, y, z], s: [0.88, 0.025, BAY - 0.01], c: N5 });
        metal.push({ p: [cx, 1.35, z], s: [0.3, 0.03, BAY], c: N5 });
        for (const side of [-1, 1]) {
          G_LEVELS.forEach((y, lv) => {
            strips.push({ p: [cx + side * 0.448, lv === 0 ? 0.125 : y - 0.0125, z], s: [0.012, 0.045, BAY] });
            const r = rng(1000 + row * 101 + k * 37 + lv * 7 + (side + 1) * 3);
            const c = pick(r), h = 0.13 + r() * 0.12, w = 0.17 + r() * 0.03;
            for (let f = 0; f < 4; f++) {
              goods.push({ p: [cx + side * 0.27, y + h / 2, z + 0.3375 - f * 0.225], s: [0.3, h, w], c: r() < 0.15 ? pick(r) : c });
            }
          });
        }
      }
      // end panels (the first right-hand end is the wish endcap, built below)
      if (!(row === 1 && run === 0)) metal.push({ p: [cx, 0.675, zs + 0.012], s: [0.9, 1.35, 0.025], c: PAL.orange.mid });
      metal.push({ p: [cx, 0.675, zs - BAY * RUN_BAYS - 0.012], s: [0.9, 1.35, 0.025], c: PAL.orange.mid });
      b.collider(cx - 0.45, cx + 0.45, zs - BAY * RUN_BAYS - 0.03, zs + 0.03, 'gondola');
    });
  });

  // Right wall shelving, 47 bays.
  const W_LEVELS = [0.15, 0.5125, 0.8625, 1.2125, 1.5625];
  const WALL_BAYS = 47, WALL_Z0 = -1.3;
  for (let k = 0; k < WALL_BAYS; k++) {
    const z = WALL_Z0 - BAY * k - BAY / 2;
    metal.push({ p: [3.275, 0.075, z], s: [0.45, 0.15, BAY], c: N2 });
    for (const y of [0.5, 0.85, 1.2, 1.55]) metal.push({ p: [3.275, y, z], s: [0.44, 0.025, BAY - 0.01], c: N5 });
    metal.push({ p: [3.065, 0.95, z + BAY / 2], s: [0.03, 1.9, 0.03], c: N4 });
    W_LEVELS.forEach((y, lv) => {
      strips.push({ p: [3.044, lv === 0 ? 0.125 : y - 0.0125, z], s: [0.012, 0.045, BAY] });
      const r = rng(5000 + (k % RUN_BAYS) * 41 + lv * 13);
      const c = pick(r), h = 0.14 + r() * 0.14, w = 0.17 + r() * 0.03;
      for (let f = 0; f < 4; f++) goods.push({ p: [3.25, y + h / 2, z + 0.3375 - f * 0.225], s: [0.3, h, w], c: r() < 0.15 ? pick(r) : c });
    });
  }
  const WALL_LEN = WALL_BAYS * BAY, WALL_MID = WALL_Z0 - WALL_LEN / 2;
  deco([0.02, 1.9, WALL_LEN], [3.49, 0.95, WALL_MID], enamel);
  deco([0.46, 0.06, WALL_LEN], [3.27, 1.93, WALL_MID], enamel);
  deco([0.04, 0.3, WALL_LEN], [3.07, 2.11, WALL_MID], laminate);
  deco([0.03, 1.9, 0.45], [3.275, 0.95, WALL_Z0 + 0.015], enamel);
  b.collider(3.05, 3.5, CHILL_Z, WALL_Z0 + 0.03, 'wall-shelves');

  // Left wall: glass-door drinks fridges, 43 bays, green from within.
  const F_BAYS = 43, F_Z0 = -5.0, F_LEN = F_BAYS * BAY, F_MID = F_Z0 - F_LEN / 2;
  const F_LEVELS = [0.27, 0.62, 0.97, 1.32, 1.67];
  const mullions = [];
  for (let k = 0; k <= F_BAYS; k++) mullions.push({ p: [-2.93, 1.125, F_Z0 - BAY * k], s: [0.035, 1.75, 0.035] });
  for (let k = 0; k < F_BAYS; k++) {
    const z0 = F_Z0 - BAY * k;
    metal.push({ p: [-2.912, 1.1, z0 - 0.09], s: [0.02, 0.4, 0.02], c: N4 });
    F_LEVELS.forEach((y, lv) => {
      metal.push({ p: [-3.2, y, z0 - BAY / 2], s: [0.5, 0.02, BAY - 0.04], c: N5 });
      const r = rng(9000 + (k % RUN_BAYS) * 29 + lv * 11);
      const tall = r() < 0.4, h = tall ? 0.21 : 0.12, c = pick(r), c2 = pick(r);
      for (let i = 0; i < 6; i++) {
        cans.push({ p: [-3.03, y + 0.01 + h / 2, z0 - 0.1 - 0.14 * i], s: [0.066, h, 0.066], c: i < 3 ? c : c2 });
        cans.push({ p: [-3.14, y + 0.01 + h / 2, z0 - 0.1 - 0.14 * i], s: [0.066, h, 0.066], c: i < 3 ? c : c2 });
      }
    });
  }
  deco([0.57, 0.35, F_LEN], [-3.215, 2.175, F_MID], enamel);
  deco([0.57, 0.25, F_LEN], [-3.215, 0.125, F_MID], dark);
  deco([0.57, 2.0, 0.04], [-3.215, 1.0, F_Z0 + 0.02], enamel);
  raw(unitPlane, greenGlowSoft, [-3.46, 1.125, F_MID], [F_LEN, 1.75, 1], [0, Math.PI / 2, 0]);
  deco([0.01, 1.75, F_LEN], [-2.94, 1.125, F_MID], fridgeGlass);
  b.lamp(PAL.green.glow, [0.03, 0.03, F_LEN], [-2.93, 1.99, F_MID], 1.6);
  b.lamp(PAL.green.glow, [0.03, 0.03, F_LEN], [-2.93, 0.265, F_MID], 1.2);
  instances(b, unitBox, greenGlowHard, mullions);
  b.collider(-3.5, -2.91, CHILL_Z, F_Z0 + 0.04, 'fridges');
  const coldSign = bi('冷饮', 'COLD DRINKS', 1.4, 0.26, { lit: true, bg: PAL.green.mid, color: PAL.n.paper, strength: 1.4 });
  for (let i = 0; i < 5; i++) place(i ? dup(coldSign) : coldSign, [-2.925, 2.175, -6.8 - 8.4 * i], Math.PI / 2);

  // Far wall: the open chiller, 49 m from the door, and the one violet light beyond everything.
  const C_DECKS = [0.3, 0.65, 1.0, 1.35, 1.7];
  deco([7, 0.3, 0.7], [0, 0.15, -44.05], enamel);
  deco([7, 0.35, 0.7], [0, 2.175, -44.05], enamel);
  raw(unitPlane, glow(PAL.green.glow, 1.5), [0, 1.15, -44.36], [7, 1.7, 1]);
  b.lamp(PAL.green.glow, [6.8, 0.03, 0.06], [0, 1.985, -43.76], 3.0);
  C_DECKS.forEach((y, lv) => {
    metal.push({ p: [0, y, -44.08], s: [7, 0.025, 0.52], c: N5 });
    for (let i = 0; i < 7; i++) strips.push({ p: [-2.7 + i * 0.9, y - 0.012, -43.814], s: [0.9, 0.045, 0.012] });
    for (let i = 0; i < 34; i++) {
      const r = rng(13000 + lv * 17 + (i >> 2) * 5);
      const c = pick(r), h = 0.12 + r() * 0.13;
      goods.push({ p: [-3.3 + i * 0.2, y + 0.0125 + h / 2, -44.0], s: [0.17, h, 0.3], c });
    }
  });
  b.collider(-3.5, 3.5, ZB, CHILL_Z, 'chiller');
  const farSign = sign([{ text: '二十四小时营业', size: 44, weight: 700, color: PAL.violet.glow }, { text: 'OPEN 24H', size: 20, weight: 500, color: PAL.violet.bright }],
    { width: 2.6, height: 0.3, lit: true, bg: PAL.n.ink, strength: 2.6 });
  place(farSign, [0, 2.52, -43.69]);
  const chillNote = bi('保质期至：今日 03:47', 'BEST BEFORE: TODAY 03:47', 1.6, 0.22, { bg: PAL.orange.mid, color: PAL.n.paper });
  place(chillNote, [-1.9, 2.175, -43.695]);

  /* ---------------------------------------------------------------- */
  /* Aisle signs and danglers                                          */
  /* ---------------------------------------------------------------- */
  const aisleSigns = [
    bi('零食', 'SNACKS', 0.9, 0.32, { lit: true, bg: PAL.orange.mid, color: PAL.n.paper, strength: 1.5 }),
    bi('饮料', 'DRINKS', 0.9, 0.32, { lit: true, bg: PAL.orange.mid, color: PAL.n.paper, strength: 1.5 }),
  ];
  ROWS_X.forEach((cx, row) => {
    RUN_STARTS.forEach((zs, run) => {
      const z = zs - 0.25;
      place(run ? dup(aisleSigns[row]) : aisleSigns[row], [cx, 2.2, z + 0.021]);
      metal.push({ p: [cx, 2.2, z], s: [0.94, 0.36, 0.04], c: PAL.orange.deep });
      metal.push({ p: [cx - 0.4, 2.54, z], s: [0.012, 0.32, 0.012], c: N2 });
      metal.push({ p: [cx + 0.4, 2.54, z], s: [0.012, 0.32, 0.012], c: N2 });
      metal.push({ p: [cx, 2.027, z + 0.021], s: [0.94, 0.014, 0.004], c: PAL.green.bright }); // fascia stripe in the secondary
    });
  });
  // ceiling vents between panels, every fourth gap
  for (let i = 0; i < 5; i++) metal.push({ p: [0, H - 0.015, -0.2 - 9.6 * i], s: [0.6, 0.03, 0.6], c: N4 });

  // promo danglers over the first run; they breathe in the air-conditioning, except the one hanging askew
  const danglerSign = bi('促销', 'SALE ¥3.47', 0.3, 0.4, { bg: PAL.orange.bright, color: PAL.n.ink });
  const stringMat = mat({ color: PAL.n.tile, rough: 0.6 });
  const danglers = [];
  let dn = 0;
  for (const cx of ROWS_X) for (const z of [-3.5, -5.3, -7.1]) {
    const g = new THREE.Group(); g.position.set(cx, H - 0.01, z);
    const front = dn ? dup(danglerSign) : danglerSign; front.position.set(0, -0.62, 0.002);
    const back = dup(danglerSign); back.position.set(0, -0.62, -0.002); back.rotation.y = Math.PI;
    const str = new THREE.Mesh(unitBox, stringMat); str.scale.set(0.004, 0.42, 0.004); str.position.set(0, -0.21, 0);
    g.add(front, back, str); b.add(g);
    if (cx > 0 && z === -5.3) { g.rotation.z = 0.24; g.rotation.y = 0.5; } // the one object out of line
    else danglers.push(g);
    dn++;
  }

  /* ---------------------------------------------------------------- */
  /* Wish endcap (right gondola, front end) and the dump bin opposite  */
  /* ---------------------------------------------------------------- */
  b.box({ size: [0.94, 2.0, 0.05], pos: [1.0, 1.0, -1.475], mat: laminateDeep });
  b.box({ size: [0.9, 0.8, 0.36], pos: [1.0, 0.4, -1.27], mat: laminate });
  b.box({ size: [0.94, 0.05, 0.42], pos: [1.0, 0.825, -1.26], mat: enamel, collide: false }); // ledge, top at 0.85
  deco([0.94, 0.045, 0.012], [1.0, 0.8, -1.045], stripGlow);
  deco([0.94, 0.03, 0.02], [1.0, 1.985, -1.44], greenPaint);
  // dump bin at the left endcap
  b.box({ size: [0.7, 0.55, 0.6], pos: [-1.0, 0.275, -1.14], mat: alu });
  deco([0.012, 0.3, 0.012], [-1.0, 0.72, -1.4], steel);
  const binSign = dup(danglerSign); place(binSign, [-1.0, 1.02, -1.39]);
  deco([0.32, 0.42, 0.01], [-1.0, 1.02, -1.397], orangePlastic);
  {
    const r = rng(77);
    for (let i = 0; i < 14; i++) {
      goods.push({ p: [-1.26 + r() * 0.52, 0.56 + r() * 0.08, -1.36 + r() * 0.44], s: [0.16, 0.07, 0.11], c: pick(r), ry: r() * 3 });
    }
  }

  /* ---------------------------------------------------------------- */
  /* Counter: till, hot-food cabinet, oden, the wall of blank packets  */
  /* ---------------------------------------------------------------- */
  b.box({ size: [0.6, 0.86, 4.0], pos: [2.15, 0.43, 1.4], mat: laminate });
  deco([0.66, 0.04, 4.04], [2.15, 0.88, 1.4], putty, { shadow: true });        // counter top, y = 0.90
  deco([0.012, 0.06, 4.0], [1.846, 0.74, 1.4], greenPaint);
  deco([0.012, 0.1, 4.0], [1.846, 0.05, 1.4], dark);
  b.box({ size: [1.05, 0.9, 0.6], pos: [2.975, 0.45, -0.3], mat: laminate });   // return to the wall
  b.box({ size: [0.6, 0.04, 1.48], pos: [2.15, 0.88, 4.14], mat: putty });      // lift-up flap, down
  b.box({ size: [0.04, 0.74, 1.4], pos: [1.9, 0.47, 4.14], mat: laminate });    // staff gate
  b.box({ size: [0.45, 0.9, 4.6], pos: [3.275, 0.45, 2.3], mat: laminateDeep }); // back counter
  // till
  deco([0.3, 0.09, 0.34], [2.17, 0.945, 1.2], dark);
  raw(unitBox, dark, [2.25, 1.12, 1.2], [0.03, 0.22, 0.28], [0, 0, -0.3]);
  raw(unitBox, glow(PAL.green.bright, 0.9), [2.268, 1.125, 1.2], [0.004, 0.18, 0.24], [0, 0, -0.3]);
  deco([0.02, 0.22, 0.02], [1.98, 1.01, 1.02], dark);
  deco([0.04, 0.08, 0.2], [1.98, 1.15, 1.02], dark);
  const tillDisp = sign([{ text: '¥ 3.47', size: 120, weight: 700, color: PAL.green.glow, font: '"Courier New",monospace' }],
    { width: 0.17, height: 0.06, lit: true, bg: PAL.n.ink, strength: 2.4, h: 180 });
  place(tillDisp, [1.958, 1.15, 1.02], -Math.PI / 2);
  deco([0.12, 0.08, 0.14], [2.3, 0.94, 0.86], dark);                             // receipt printer
  raw(unitBox, paperMat, [2.28, 1.0, 0.86], [0.002, 0.1, 0.07], [0, 0, 0.5]);   // the receipt nobody tore off
  deco([0.2, 0.014, 0.14], [2.02, 0.907, 0.78], dark);                           // coin tray
  deco([0.28, 0.12, 0.2], [2.2, 0.96, -0.32], orangePlastic);                    // gum display
  // hot-food cabinet with its heat lamp
  deco([0.5, 0.06, 0.7], [2.15, 0.93, 2.9], steel);
  deco([0.48, 0.46, 0.68], [2.15, 1.19, 2.9], glass);
  deco([0.46, 0.012, 0.66], [2.15, 1.17, 2.9], steel);
  deco([0.52, 0.07, 0.72], [2.15, 1.455, 2.9], laminateDeep, { shadow: true });
  for (const [dx, dz] of [[-0.24, -0.34], [-0.24, 0.34], [0.24, -0.34], [0.24, 0.34]]) deco([0.02, 0.46, 0.02], [2.15 + dx, 1.19, 2.9 + dz], steel);
  b.lamp(PAL.orange.glow, [0.3, 0.02, 0.5], [2.15, 1.412, 2.9], 3.2);
  {
    const r = rng(91);
    for (let i = 0; i < 9; i++) {
      const upper = i > 4;
      goods.push({ p: [2.02 + (i % 3) * 0.13, (upper ? 1.176 : 0.96) + 0.025, 2.66 + ((i * 7) % 5) * 0.12], s: [0.09, 0.05, 0.07], c: r() < 0.5 ? PAL.orange.mid : PAL.orange.deep });
    }
  }
  const hotSign = bi('热食', 'HOT FOOD ¥3.47', 0.7, 0.07, { lit: true, bg: PAL.orange.mid, color: PAL.n.paper, strength: 1.4, h: 96 });
  place(hotSign, [1.888, 1.455, 2.9], -Math.PI / 2);
  const note = sign([{ text: '本柜食品保质期至', size: 46, weight: 500, font: KAITI, color: PAL.n.ink }, { text: '今日 03:47', size: 84, weight: 700, font: KAITI, color: PAL.n.ink }, { text: 'BEST BEFORE TODAY 03:47', size: 26, weight: 500, color: PAL.n.concrete }],
    { width: 0.32, height: 0.2, bg: PAL.n.paper });
  note.rotation.z = 0.03;
  place(note, [1.838, 0.56, 2.9], -Math.PI / 2);
  deco([0.004, 0.03, 0.07], [1.838, 0.665, 2.78], mat({ color: PAL.n.putty, opacity: 0.6 })); // tape
  deco([0.004, 0.03, 0.07], [1.838, 0.665, 3.02], mat({ color: PAL.n.putty, opacity: 0.6 }));
  // oden pot, still steaming for nobody
  deco([0.36, 0.13, 0.32], [2.15, 0.965, 2.05], steel);
  deco([0.32, 0.01, 0.28], [2.15, 1.027, 2.05], broth);
  deco([0.32, 0.02, 0.008], [2.15, 1.03, 2.05], steel);
  deco([0.008, 0.02, 0.28], [2.15, 1.03, 2.05], steel);
  deco([0.2, 0.012, 0.32], [2.3, 1.04, 2.05], steel, { rotY: 0.12 });            // lid pushed half off
  {
    const r = rng(93);
    for (let i = 0; i < 7; i++) goods.push({ p: [2.03 + r() * 0.16, 1.07, 1.93 + r() * 0.24], s: [0.006, 0.12, 0.006], c: PAL.n.putty });
  }
  const steam = [];
  for (let i = 0; i < 3; i++) steam.push(raw(unitPlane, steamMat, [2.1 + i * 0.04, 1.15, 2.0 + i * 0.05], [0.16, 0.22, 1], [0, -Math.PI / 2 + i * 0.6, 0]));
  // cashier sign over the counter
  const cashier = bi('收银台', 'CASHIER', 1.2, 0.3, { lit: true, bg: PAL.orange.mid, color: PAL.n.paper, strength: 1.5 });
  place(cashier, [1.83, 2.25, 1.4], -Math.PI / 2);
  deco([0.04, 0.34, 1.24], [1.852, 2.25, 1.4], laminateDeep);
  deco([0.012, 0.28, 0.012], [1.852, 2.56, 0.9], alu);
  deco([0.012, 0.28, 0.012], [1.852, 2.56, 1.9], alu);
  // the wall of blank cigarette packets
  deco([0.1, 1.0, 3.8], [3.44, 1.65, 2.3], dark);
  for (let i = 0; i < 6; i++) {
    metal.push({ p: [3.37, 1.2 + i * 0.16, 2.3], s: [0.06, 0.012, 3.8], c: N2 });
    for (let j = 0; j < 41; j++) goods.push({ p: [3.378, 1.272 + i * 0.16, 0.5 + j * 0.09], s: [0.022, 0.13, 0.075], c: (i + j) % 2 ? N5 : '#E2D6CD' });
  }
  const fascia = sign([{ text: '便利店', size: 58, weight: 700, color: PAL.n.paper }, { text: '24H CONVENIENCE STORE', size: 24, weight: 500, color: PAL.n.paper }],
    { width: 2.4, height: 0.22, lit: true, bg: PAL.orange.mid, strength: 1.4, h: 110 });
  place(fascia, [3.485, 2.29, 2.3], -Math.PI / 2);
  // coffee machine and microwave on the back counter
  deco([0.3, 0.5, 0.34], [3.22, 1.15, 0.5], dark);
  b.lamp(PAL.green.glow, [0.008, 0.022, 0.022], [3.068, 1.3, 0.42], 2.6);
  b.lamp(PAL.orange.glow, [0.008, 0.022, 0.022], [3.068, 1.3, 0.5], 2.4);
  b.lamp(PAL.orange.glow, [0.008, 0.022, 0.022], [3.068, 1.3, 0.58], 2.4);
  raw(unitCyl, paperMat, [3.12, 0.95, 0.5], [0.07, 0.09, 0.07]);
  deco([0.3, 0.26, 0.46], [3.22, 1.03, 3.95], enamel);
  deco([0.006, 0.2, 0.3], [3.067, 1.03, 3.89], ink);
  b.lamp(PAL.green.glow, [0.006, 0.03, 0.08], [3.067, 1.1, 4.12], 2.2);

  /* ---------------------------------------------------------------- */
  /* Shopfront furniture                                               */
  /* ---------------------------------------------------------------- */
  // magazine rack under the window
  deco([0.03, 1.15, 3.8], [-3.47, 0.575, 0], alu);
  [0.25, 0.55, 0.85].forEach((y, t) => {
    const x = -3.3 + t * -0.045;
    metal.push({ p: [x, y, 0], s: [0.3 - t * 0.06, 0.02, 3.8], c: N2 });
    metal.push({ p: [x + 0.15 - t * 0.03, y + 0.04, 0], s: [0.012, 0.08, 3.8], c: N2 });
    const r = rng(300 + t);
    for (let i = 0; i < 15; i++) goods.push({ p: [x + 0.06, y + 0.15, -1.72 + i * 0.245], s: [0.02, 0.28, 0.21], c: pick(r) });
  });
  b.collider(-3.5, -3.12, -1.9, 1.9, 'magazines');
  // umbrella stand by the sliding door
  b.box({ size: [0.3, 0.45, 0.3], pos: [-3.27, 0.225, 2.2], mat: alu });
  raw(unitCyl, violetCloth, [-3.3, 0.55, 2.15], [0.035, 0.8, 0.035], [0.08, 0, 0.05]);
  raw(unitCyl, greenDeep, [-3.22, 0.55, 2.25], [0.035, 0.8, 0.035], [-0.07, 0, -0.06]);
  raw(unitCyl, paperMat, [-3.25, 0.52, 2.18], [0.03, 0.75, 0.03], [0.02, 0, -0.1]);
  // basket stack and bin against the front wall
  for (let i = 0; i < 5; i++) goods.push({ p: [-3.15, 0.13 + i * 0.07, 4.6], s: [0.44, 0.24, 0.3], c: i % 2 ? PAL.orange.bright : '#E0883A' });
  b.collider(-3.4, -2.92, 4.43, 4.77, 'baskets');
  b.box({ size: [0.4, 0.75, 0.32], pos: [-2.3, 0.375, 4.7], mat: greenDeep });
  deco([0.3, 0.02, 0.06], [-2.3, 0.62, 4.535], ink);
  // wet-floor sign in the first cross aisle, and the patch it is about
  raw(unitBox, orangePlastic, [-0.15, 0.3, -9.23], [0.3, 0.62, 0.015], [-0.22, 0, 0]);
  raw(unitBox, orangePlastic, [-0.15, 0.3, -9.37], [0.3, 0.62, 0.015], [0.22, 0, 0]);
  const wet = bi('小心地滑', 'CAUTION WET FLOOR', 0.26, 0.4, { bg: PAL.orange.bright, color: PAL.n.ink });
  wet.rotation.x = -0.22; place(wet, [-0.15, 0.32, -9.218]);
  b.collider(-0.3, 0.0, -9.42, -9.18, 'wet-sign');
  raw(unitPlane, wetMat, [0.5, 0.004, -9.3], [1.5, 0.9, 1], [-Math.PI / 2, 0, 0.3]);
  // ATM and copier on the left wall, their screens the near violet
  b.box({ size: [0.55, 1.6, 0.6], pos: [-3.225, 0.8, -3.1], mat: alu });
  deco([0.012, 0.26, 0.34], [-2.945, 1.22, -3.1], violetScreen);
  deco([0.05, 0.03, 0.3], [-2.93, 0.98, -3.1], dark);
  b.lamp(PAL.green.glow, [0.01, 0.012, 0.08], [-2.945, 0.86, -3.1], 2.2);
  const atmSign = bi('自助取款', 'ATM', 0.5, 0.16, { lit: true, bg: PAL.violet.mid, color: PAL.n.paper, strength: 1.3 });
  place(atmSign, [-2.944, 1.5, -3.1], Math.PI / 2);
  b.box({ size: [0.6, 0.95, 0.8], pos: [-3.2, 0.475, -4.2], mat: enamel });
  deco([0.62, 0.05, 0.82], [-3.2, 0.975, -4.2], putty, { shadow: true });        // copier lid, top at 1.0
  raw(unitBox, dark, [-2.93, 0.9, -3.95], [0.02, 0.12, 0.22], [0, 0, 0.5]);
  raw(unitBox, violetScreen, [-2.918, 0.905, -3.95], [0.004, 0.08, 0.14], [0, 0, 0.5]);
  deco([0.3, 0.02, 0.4], [-2.8, 0.55, -4.25], enamel);                           // output tray
  deco([0.2, 0.004, 0.28], [-2.8, 0.563, -4.25], paperMat);                      // one copy left in it
  const copySign = bi('复印', 'COPY ¥3.47', 0.5, 0.2, { bg: PAL.orange.mid, color: PAL.n.paper });
  place(copySign, [-3.495, 1.55, -4.2], Math.PI / 2);

  // insect zapper over the entrance
  deco([0.1, 0.12, 0.5], [-3.15, 2.4, 3.4], dark);
  const zapTube = b.lamp(PAL.violet.glow, [0.03, 0.03, 0.44], [-3.15, 2.36, 3.4], 2.4);
  zapTube.material = zapGlow;
  deco([0.008, 0.24, 0.008], [-3.15, 2.58, 3.2], alu);
  deco([0.008, 0.24, 0.008], [-3.15, 2.58, 3.6], alu);

  /* ---------------------------------------------------------------- */
  /* Wear on the floor                                                 */
  /* ---------------------------------------------------------------- */
  const wear = (x, z, w, d) => raw(unitPlane, wearMat, [x, 0.003, z], [w, d, 1], [-Math.PI / 2, 0, 0]);
  wear(0, -12, 0.95, 34);      // the track down the central aisle
  wear(0.4, 2.2, 2.6, 5.0);    // door to counter
  wear(-2.6, 3.4, 1.6, 2.2);   // inside the sliding door
  wear(1.5, 1.2, 0.9, 1.6);    // where a customer stands at the till

  /* ---------------------------------------------------------------- */
  /* Flush the instanced batches                                       */
  /* ---------------------------------------------------------------- */
  instances(b, unitBox, enamelInst, metal, { cast: true });
  instances(b, unitBox, stripGlow, strips);
  instances(b, unitBox, goodsInst, goods);
  instances(b, unitCyl, canInst, cans);

  /* ---------------------------------------------------------------- */
  /* Lights: six, each at its source                                   */
  /* ---------------------------------------------------------------- */
  b.spot(PAL.orange.glow, 20, [0, H - 0.05, 1.0], [0, 0, 0.4], { angle: 1.2, penumbra: 0.7, distance: 13, shadow: true }); // ceiling panel row A
  b.point(PAL.orange.glow, 16, [0, H - 0.15, -6.2], { distance: 14 });                                                       // ceiling panel row B
  b.point(PAL.green.glow, 7, [-2.8, 1.4, -7.7], { distance: 9 });                                                           // lit drinks fridges
  b.spot(PAL.orange.bright, 7, [2.15, 1.4, 2.9], [2.15, 0.9, 2.9], { angle: 0.7, penumbra: 0.5, distance: 4 });              // heat lamp
  const zapLight = b.point(PAL.violet.bright, 3.6, [-3.15, 2.33, 3.4], { distance: 6 });                                     // zapper
  b.point(PAL.green.bright, 2.2, [1.93, 1.15, 1.02], { distance: 3.5 });                                                    // till display

  /* ---------------------------------------------------------------- */
  /* Small life                                                        */
  /* ---------------------------------------------------------------- */
  const zapBase = new THREE.Color(PAL.violet.glow);
  b.onUpdate((dt, t) => {
    // dead panel: mostly dark, sometimes it tries
    const tr = Math.sin(t * 1.3) * Math.sin(t * 7.1 + 1.7);
    const k = tr > 0.86 ? 1.5 : 0.32 + 0.05 * Math.sin(t * 31);
    deadGlow.color.copy(deadBase).multiplyScalar(k);
    // zapper buzz
    const z = 1 + 0.06 * Math.sin(t * 47) + (Math.sin(t * 2.3) > 0.97 ? -0.35 : 0);
    zapGlow.color.copy(zapBase).multiplyScalar(2.4 * z);
    zapLight.intensity = 3.6 * z;
    // chime sensor LED
    sensorLed.visible = (t % 2.4) < 2.2;
    // danglers in the air-conditioning
    for (let i = 0; i < danglers.length; i++) danglers[i].rotation.z = Math.sin(t * 0.7 + i * 1.9) * 0.035;
    // steam off the oden
    for (let i = 0; i < steam.length; i++) {
      const u = (t * 0.22 + i / 3) % 1;
      steam[i].position.y = 1.1 + u * 0.42;
      const sc = 0.12 + u * 0.16; steam[i].scale.set(sc, sc * 1.5, 1);
    }
    steamMat.opacity = 0.1 + 0.03 * Math.sin(t * 0.9);
  });

  return b.finish({
    env: { fog: '#694D35', fogDensity: 0.02, ambient: '#AE6729', ambientGround: '#573619', ambientIntensity: 0.5, background: '#694D35' },
    door,
    bounds: { minX: -3.5, maxX: 3.5, minZ: ZB, maxZ: ZF },
    thingSpots: [
      { pos: [2.12, 0.9, 0.2] },    // bare counter top beside the till (the hot canned coffee)
      { pos: [-3.15, 1.0, -4.3] },  // on the copier lid
    ],
    wish: { signPos: [1.0, 1.6, -1.445], signRotY: 0, spot: [1.0, 0.85, -1.24] },
    resident: { pos: [0.9, 0, 1.2], yaw: Math.PI / 2 }, // a customer of light, waiting at the till
  });
}
