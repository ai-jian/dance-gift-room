/**
 * laundromat — 凌晨三点的自助洗衣房
 *
 * Dominant green (tube light on tile, chairs, bulkhead), secondary orange
 * (drum windows, laminate, the detergent machine far away), accent violet
 * (reversed neon in the shopfront, the CRT in the far corner).
 *
 * Plan (local metres, floor y = 0, ceiling 2.80):
 *   x -3 … +3 (6 m wide), z 0 … -28 (the room goes on four times too long).
 *   Door in the z = 0 wall at x = -1.4, looking down the machine aisle (-z).
 *   Left wall: 40 washers with 40 dryers stacked above (module 0.65 m).
 *   Centre line: six folding tables, one tiled pier carrying the wish sign.
 *   Right wall: bolted bucket chairs, the shopfront with its half-lowered shutter.
 *   Far wall: detergent vending machine (the one warm light), change machine, CRT.
 *
 * Anomaly: every machine holds the same single sock, turning in step.
 * Wear: one dead troffer (row A, seventh fitting), one table out of line (the fourth).
 */
import * as THREE from 'three';
import { PAL, TEX, mat, glow, sign, canvasTexture, rng, PlaceBuilder } from '../engine/kit.js';

const HAND = '"Kaiti SC","STKaiti","KaiTi",serif';

/** M2 wall tile, 100 mm squares over a 1.5 m square, with tide mark and hand-height grime baked in. */
function wainscotTexture() {
  return canvasTexture(512, (ctx, s) => {
    const r = rng(41); const n = 15; const c = s / n;
    ctx.fillStyle = PAL.n.concrete; ctx.fillRect(0, 0, s, s);
    const base = new THREE.Color(PAL.n.tile);
    const k = new THREE.Color();
    const missing = (r() * n * n) | 0;
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const odd = r() < 1 / 40;
      k.copy(base).offsetHSL(0, 0, (r() - 0.5) * 0.03 + (odd ? -0.06 : 0));
      ctx.fillStyle = y * n + x === missing ? PAL.n.asphalt : `#${k.getHexString()}`;
      ctx.fillRect(x * c + 1, y * c + 1, c - 2, c - 2);
      const g = ctx.createLinearGradient(x * c, y * c, x * c + c, y * c + c);
      g.addColorStop(0, 'rgba(234,223,215,0.16)'); g.addColorStop(1, 'rgba(18,15,21,0.10)');
      ctx.fillStyle = g; ctx.fillRect(x * c + 1, y * c + 1, c - 2, c - 2);
    }
    // hand-height grime band (0.9–1.3 m of a 1.5 m panel; canvas top is the top of the wall)
    const band = ctx.createLinearGradient(0, s * 0.1, 0, s * 0.44);
    band.addColorStop(0, 'rgba(37,45,41,0)'); band.addColorStop(0.5, 'rgba(37,45,41,0.16)'); band.addColorStop(1, 'rgba(37,45,41,0)');
    ctx.fillStyle = band; ctx.fillRect(0, s * 0.1, s, s * 0.34);
    // tide mark at the floor
    const tide = ctx.createLinearGradient(0, s * 0.82, 0, s);
    tide.addColorStop(0, 'rgba(37,45,41,0)'); tide.addColorStop(1, 'rgba(37,45,41,0.38)');
    ctx.fillStyle = tide; ctx.fillRect(0, s * 0.82, s, s * 0.18);
    // a few drip streaks
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = `rgba(37,45,41,${0.04 + r() * 0.05})`;
      ctx.fillRect(r() * s, s * (0.2 + r() * 0.3), 3 + r() * 8, s);
    }
  });
}

/** M3 terrazzo over a 1.8 m square: putty base, chips, brass strips every 0.9 m. */
function terrazzoTexture(repeat) {
  return canvasTexture(512, (ctx, s) => {
    const r = rng(77);
    ctx.fillStyle = PAL.n.putty; ctx.fillRect(0, 0, s, s);
    const chips = [PAL.n.paper, PAL.n.paper, PAL.n.paper, PAL.n.paper, PAL.n.paper, PAL.n.concrete, PAL.n.concrete, PAL.n.concrete, PAL.n.concrete, PAL.green.mid];
    for (let i = 0; i < 3200; i++) {
      ctx.fillStyle = chips[(r() * chips.length) | 0];
      ctx.globalAlpha = 0.25 + r() * 0.5;
      ctx.beginPath(); ctx.arc(r() * s, r() * s, 0.6 + r() * 1.6, 0, Math.PI * 2); ctx.fill();
    }
    // scuffs and mop arcs
    ctx.globalAlpha = 1;
    for (let i = 0; i < 10; i++) {
      const g = ctx.createRadialGradient(r() * s, r() * s, 2, r() * s, r() * s, 60 + r() * 90);
      g.addColorStop(0, 'rgba(37,45,41,0.07)'); g.addColorStop(1, 'rgba(37,45,41,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
    }
    ctx.fillStyle = PAL.orange.mid; ctx.globalAlpha = 0.75;
    for (const p of [0, s / 2]) { ctx.fillRect(p, 0, 2.5, s); ctx.fillRect(0, p, s, 2.5); }
    ctx.globalAlpha = 0.25; ctx.fillStyle = PAL.n.ink;
    for (const p of [0, s / 2]) { ctx.fillRect(p + 2.5, 0, 1.5, s); ctx.fillRect(0, p + 2.5, s, 1.5); }
    ctx.globalAlpha = 1;
  }, repeat);
}

/** Open wire grid with transparent cells (carts, baskets). */
function wireTexture() {
  return canvasTexture(128, (ctx, s) => {
    ctx.clearRect(0, 0, s, s);
    ctx.strokeStyle = PAL.n.tile; ctx.lineWidth = 5;
    for (let i = 0; i <= 4; i++) {
      const p = (i * s) / 4;
      ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, s); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(s, p); ctx.stroke();
    }
  }, [3, 2]);
}

/** Backlit front of the detergent machine: rows of identical unbranded bottles. */
function vendingTexture() {
  return canvasTexture(256, (ctx, s) => {
    const r = rng(9);
    ctx.fillStyle = PAL.orange.deep; ctx.fillRect(0, 0, s, s);
    const tones = [PAL.orange.glow, PAL.orange.bright, PAL.n.paper, PAL.orange.mid];
    for (let row = 0; row < 5; row++) {
      const y0 = 10 + row * 49;
      ctx.fillStyle = PAL.orange.glow; ctx.globalAlpha = 0.5; ctx.fillRect(8, y0 + 40, s - 16, 4);
      for (let i = 0; i < 6; i++) {
        ctx.globalAlpha = 0.75 + r() * 0.25;
        ctx.fillStyle = tones[row % tones.length];
        ctx.fillRect(16 + i * 39, y0 + 8, 26, 32);
        ctx.fillRect(24 + i * 39, y0, 10, 9);
        ctx.fillStyle = PAL.orange.deep; ctx.globalAlpha = 0.6;
        ctx.fillRect(19 + i * 39, y0 + 18, 20, 10);
      }
    }
    ctx.globalAlpha = 1;
  });
}

/** One sock in the plane of a porthole (normal +x), authored a little off-centre so it tumbles. */
function sockGeometry() {
  const s = new THREE.Shape();
  s.moveTo(-0.06, 0.12);
  s.lineTo(0.012, 0.12);
  s.lineTo(0.016, -0.005);
  s.quadraticCurveTo(0.07, -0.012, 0.105, -0.035);
  s.quadraticCurveTo(0.135, -0.075, 0.095, -0.095);
  s.lineTo(-0.02, -0.1);
  s.quadraticCurveTo(-0.068, -0.095, -0.064, -0.04);
  s.lineTo(-0.06, 0.12);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.024, bevelEnabled: false, curveSegments: 5 });
  g.translate(0, 0, -0.012);
  g.rotateY(Math.PI / 2);
  return g;
}

/** @returns {object} PlaceDef (see design/place-contract.md) */
export function build() {
  const b = new PlaceBuilder('laundromat');

  /* ---------------------------------------------------------------- */
  /* Dimensions                                                        */
  /* ---------------------------------------------------------------- */
  const HX = 3;          // half width (inner faces at x = ±3)
  const LEN = 28;        // inner length (z 0 … -28)
  const H = 2.8;         // ceiling
  const WT = 0.24;       // wall thickness
  const DOOR_X = -1.4;   // door centre, centre of the machine aisle
  const TILE_H = 1.5;    // M2 tile height
  const MOD = 0.65;      // machine module
  const N_MACH = 40;     // machines per tier
  const ROW_Z0 = -1.2;   // start of the machine row
  const FRONT_X = -2.2;  // front plane of the machines
  const TABLE_X = -0.2;  // centre line of the folding tables
  const TABLE_TOP = 0.86;
  const SHOP_Z0 = -11, SHOP_Z1 = -16; // shopfront opening in the right wall

  /* ---------------------------------------------------------------- */
  /* Shared geometry and materials (each created once)                 */
  /* ---------------------------------------------------------------- */
  const BOX = new THREE.BoxGeometry(1, 1, 1);
  const CYL = new THREE.CylinderGeometry(1, 1, 1, 18);
  const DISC = new THREE.CircleGeometry(1, 24);
  const dummy = new THREE.Object3D();

  const plasterTex = TEX.plaster({ base: PAL.n.paper, stain: PAL.n.putty, seed: 31 });
  const mPlasterLong = mat({ map: PlaceBuilder.tiled(plasterTex, 14, 1.4), rough: 0.9 });
  const mPlasterMid = mat({ map: PlaceBuilder.tiled(plasterTex, 6, 1.4), rough: 0.9 });
  const mPlasterShort = mat({ map: PlaceBuilder.tiled(plasterTex, 2.5, 1.4), rough: 0.9 });
  const mPlasterPlain = mat({ color: PAL.n.paper, rough: 0.9 });

  const tileTex = wainscotTexture();
  const tileMats = new Map();
  /** Tile material whose repeat matches a run of `len` metres. */
  const tileMat = (len) => {
    const key = Math.round(len * 10);
    if (!tileMats.has(key)) tileMats.set(key, mat({ map: PlaceBuilder.tiled(tileTex, len / 1.5, 1), rough: 0.35 }));
    return tileMats.get(key);
  };

  const mFloor = mat({ map: terrazzoTexture([(2 * HX + WT) / 1.8, (LEN + WT) / 1.8]), rough: 0.5 });
  const mCeil = mat({ map: TEX.tiles({ base: PAL.n.tile, grout: PAL.n.concrete, n: 3, vary: 0.03, seed: 8 }), rough: 0.95 });
  mCeil.map.repeat.set((2 * HX + WT) / 1.8, (LEN + WT) / 1.8);

  const mEnamel = mat({ color: PAL.n.tile, rough: 0.3, metal: 0.1 });
  const mEnamelPale = mat({ color: PAL.n.paper, rough: 0.35, metal: 0.05 });
  const mSteel = mat({ color: PAL.n.tile, rough: 0.35, metal: 0.9 });
  const mDark = mat({ color: PAL.n.concrete, rough: 0.6, metal: 0.2 });
  const mInk = mat({ color: PAL.n.asphalt, rough: 0.8 });
  const mGreenMid = mat({ color: PAL.green.mid, rough: 0.55 });
  const mGreenDeep = mat({ color: PAL.green.deep, rough: 0.6 });
  const mLaminate = mat({ map: TEX.wood({ base: PAL.orange.mid, dark: PAL.orange.deep, planks: 3, seed: 4 }), rough: 0.6 });
  const mEdge = mat({ color: PAL.n.putty, rough: 0.7 });
  const mCloth = mat({ color: PAL.n.paper, rough: 1 });
  const mClothGreen = mat({ color: PAL.green.mid, rough: 1 });
  const mVendBody = mat({ color: PAL.orange.deep, rough: 0.35, metal: 0.1 });
  const mGlass = mat({ color: PAL.n.tile, rough: 0.15, opacity: 0.2 });
  const mPortGlass = mat({ color: PAL.n.tile, rough: 0.1, opacity: 0.16 });
  mPortGlass.depthWrite = false;
  const mWire = mat({ map: wireTexture(), rough: 0.4, metal: 0.7, transparent: true, side: THREE.DoubleSide });
  mWire.alphaTest = 0.4; mWire.transparent = false;
  const mStain = mat({ color: PAL.n.asphalt, rough: 0.9, opacity: 0.14 });
  mStain.depthWrite = false; mStain.polygonOffset = true; mStain.polygonOffsetFactor = -2; mStain.polygonOffsetUnits = -2;
  const shutterTex = TEX.ribbed({ base: PAL.n.concrete, n: 20 });
  shutterTex.center.set(0.5, 0.5); shutterTex.rotation = Math.PI / 2; shutterTex.repeat.set(2, 2);
  const mShutter = mat({ map: shutterTex, rough: 0.4, metal: 0.8 });
  const mAsphalt = mat({ map: TEX.asphalt({ base: PAL.n.asphalt }), rough: 0.95 });
  mAsphalt.map.repeat.set(2, 8);
  const mStreet = mat({ map: TEX.concrete({ base: PAL.n.asphalt, seed: 12 }), rough: 0.95 });
  mStreet.map.repeat.set(6, 1);

  const gTube = glow(PAL.green.glow, 2.3);
  const gDisplay = glow(PAL.green.glow, 1.7);
  const gVend = glow(PAL.orange.glow, 1.9, vendingTexture());
  const gClock = glow(PAL.n.paper, 1.15);
  const screenBase = new THREE.Color(PAL.violet.glow).multiplyScalar(1.8);
  const gScreen = glow(PAL.violet.glow, 1.8);
  const gDrum = new THREE.MeshBasicMaterial({ color: '#ffffff' });

  /** Non-colliding detail box. */
  const P = (size, pos, m, o = {}) => b.box({ size, pos, mat: m, collide: false, shadow: false, ...o });
  /** Raw mesh from a shared geometry, added to `parent` (default: the place). */
  const mk = (geo, m, scale, pos, parent = b.group) => {
    const o = new THREE.Mesh(geo, m);
    o.scale.set(scale[0], scale[1], scale[2]); o.position.set(pos[0], pos[1], pos[2]);
    parent.add(o); return o;
  };
  /** InstancedMesh added to the place. */
  const inst = (geo, m, count) => {
    const im = new THREE.InstancedMesh(geo, m, count);
    im.frustumCulled = false;
    return b.add(im);
  };
  const put = (im, i, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) => {
    dummy.position.set(x, y, z); dummy.scale.set(sx, sy, sz); dummy.rotation.set(rx, ry, rz);
    dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix);
  };

  /* ---------------------------------------------------------------- */
  /* Shell: floor, ceiling, walls, door                                */
  /* ---------------------------------------------------------------- */
  const WX = HX + WT / 2;        // wall centre lines
  const FAR_Z = -LEN - WT / 2;
  b.floor(2 * HX + WT, LEN + WT, mFloor, { cx: 0, cz: -LEN / 2 });
  b.ceiling(2 * HX + WT, LEN + WT, mCeil, { y: H, cx: 0, cz: -LEN / 2 });

  b.wall(-WX, 0.12, -WX, FAR_Z - 0.12, H, mPlasterLong);                 // left (behind the machines)
  b.wall(WX, 0.12, WX, SHOP_Z0, H, mPlasterMid);                          // right, door side of the shopfront
  b.wall(WX, SHOP_Z1, WX, FAR_Z - 0.12, H, mPlasterMid);                  // right, far side
  b.wall(-WX, FAR_Z, WX, FAR_Z, H, mPlasterShort);                        // far wall
  const door = b.doorWall({ at: [DOOR_X, 0], facing: 'z-', span: [-WX, WX], h: H, mat: mPlasterShort });
  const Z0 = -WT / 2;            // inner face of the door wall

  /** Tile wainscot with a green capping line. Runs along z on a side wall, or along x on an end wall. */
  const wainscotZ = (x, zA, zB) => {
    const len = Math.abs(zA - zB), mid = (zA + zB) / 2, s = Math.sign(x);
    P([0.03, TILE_H, len], [x - s * 0.015, TILE_H / 2, mid], tileMat(len));
    P([0.04, 0.035, len], [x - s * 0.02, TILE_H + 0.0175, mid], mGreenMid);
  };
  const wainscotX = (z, xA, xB, s) => {
    const len = Math.abs(xA - xB), mid = (xA + xB) / 2;
    P([len, TILE_H, 0.03], [mid, TILE_H / 2, z + s * 0.015], tileMat(len));
    P([len, 0.035, 0.04], [mid, TILE_H + 0.0175, z + s * 0.02], mGreenMid);
  };
  wainscotZ(HX, Z0, SHOP_Z0);
  wainscotZ(HX, SHOP_Z1, -LEN);
  wainscotZ(-HX, Z0, ROW_Z0);
  wainscotZ(-HX, ROW_Z0 - N_MACH * MOD, -LEN);
  wainscotX(-LEN, -HX, HX, 1);
  wainscotX(Z0, -HX, DOOR_X - 0.53, -1);
  wainscotX(Z0, DOOR_X + 0.53, HX, -1);

  /* ---------------------------------------------------------------- */
  /* Ceiling: two troffer rows, vents, fan                             */
  /* ---------------------------------------------------------------- */
  const ROW_A = DOOR_X, ROW_B = 1.0, N_TROF = 11;
  const trofZ = (k) => -2.4 - 2.4 * k;
  const DEAD_ROW_A = 6; // the one failed fitting
  const housings = inst(BOX, mDark, N_TROF * 2);
  const tubes = inst(BOX, gTube, N_TROF * 2 - 1);
  let ti = 0;
  for (let k = 0; k < N_TROF; k++) {
    for (const [row, x] of [[0, ROW_A], [1, ROW_B]]) {
      put(housings, k * 2 + row, x, H - 0.012, trofZ(k), 0.38, 0.03, 1.28);
      if (row === 0 && k === DEAD_ROW_A) P([0.3, 0.02, 1.2], [x, H - 0.03, trofZ(k)], mDark);
      else put(tubes, ti++, x, H - 0.03, trofZ(k), 0.3, 0.02, 1.2);
    }
  }
  for (const z of [-7.2, -16.8, -24.0]) P([0.55, 0.02, 0.55], [-0.2, H - 0.01, z], mDark); // air grilles

  // slow ceiling fan between the rows, just inside the door
  const fan = new THREE.Group();
  fan.position.set(-0.15, 0, -3.6);
  b.add(fan);
  mk(CYL, mDark, [0.018, 0.3, 0.018], [0, H - 0.15, 0], fan);
  mk(CYL, mEnamelPale, [0.09, 0.09, 0.09], [0, H - 0.33, 0], fan);
  const rotor = new THREE.Group(); rotor.position.set(0, H - 0.34, 0); fan.add(rotor);
  for (let i = 0; i < 3; i++) {
    const arm = new THREE.Group(); arm.rotation.y = (i * Math.PI * 2) / 3; rotor.add(arm);
    const blade = mk(BOX, mEnamelPale, [0.5, 0.008, 0.13], [0.34, 0, 0], arm);
    blade.rotation.x = 0.16;
  }

  /* ---------------------------------------------------------------- */
  /* The wall of machines: washers below, dryers above                 */
  /* ---------------------------------------------------------------- */
  const ROW_Z1 = ROW_Z0 - N_MACH * MOD;         // -27.2
  const BODY_D = 0.78, BODY_H = 0.93;
  const bodyX = FRONT_X - BODY_D / 2;
  const TIER_Y = [0.1, 1.05];                   // bottom of washer / dryer bodies
  const DOOR_CY = [0.5, 1.45];                  // porthole centres
  const N_ALL = N_MACH * 2;

  // dark carcass behind the fronts (toe kick, gaps), and the whole row's collider
  P([BODY_D - 0.03, 2.0, N_MACH * MOD - 0.02], [-HX + (BODY_D - 0.03) / 2, 1.0, (ROW_Z0 + ROW_Z1) / 2], mDark);
  b.collider(-HX - 0.1, FRONT_X + 0.03, ROW_Z1, ROW_Z0, 'machines');
  // painted bulkhead over the dryers, and the exhaust duct above it
  P([BODY_D + 0.02, 0.45, N_MACH * MOD], [bodyX + 0.01, 2.225, (ROW_Z0 + ROW_Z1) / 2], mGreenMid);
  const duct = mk(CYL, mSteel, [0.13, LEN - 0.02, 0.13], [-2.62, 2.63, -LEN / 2]);
  duct.rotation.x = Math.PI / 2;
  const collars = inst(BOX, mDark, 10);
  for (let i = 0; i < 10; i++) put(collars, i, -2.62, 2.63, -2.0 - i * 2.6, 0.3, 0.3, 0.03);

  const bodies = inst(BOX, mEnamel, N_ALL);
  const strips = inst(BOX, mDark, N_ALL);
  const displays = inst(BOX, gDisplay, N_ALL);
  const knobs = inst(CYL, mSteel, N_ALL);
  const rings = inst(new THREE.TorusGeometry(0.2, 0.034, 10, 28), mSteel, N_ALL);
  const drums = inst(DISC, gDrum, N_ALL);
  const panes = inst(DISC, mPortGlass, N_ALL);
  const plates = inst(BOX, mEnamelPale, N_MACH);
  const socks = inst(sockGeometry(), mCloth, N_ALL);
  bodies.castShadow = true; bodies.receiveShadow = true;
  const sockPos = new Float32Array(N_ALL * 3);
  const drumDryer = new THREE.Color(PAL.orange.bright).multiplyScalar(0.95);
  const drumWasher = new THREE.Color(PAL.orange.mid).multiplyScalar(0.55);
  for (let i = 0; i < N_MACH; i++) {
    const zc = ROW_Z0 - MOD / 2 - i * MOD;
    for (let tier = 0; tier < 2; tier++) {
      const n = i * 2 + tier, y0 = TIER_Y[tier], cy = DOOR_CY[tier];
      put(bodies, n, bodyX, y0 + BODY_H / 2, zc, BODY_D, BODY_H, MOD - 0.02);
      put(strips, n, FRONT_X + 0.004, y0 + BODY_H - 0.07, zc, 0.012, 0.1, MOD - 0.08);
      put(displays, n, FRONT_X + 0.011, y0 + BODY_H - 0.07, zc + 0.17, 0.006, 0.034, 0.11);
      put(knobs, n, FRONT_X + 0.022, y0 + BODY_H - 0.07, zc - 0.17, 0.03, 0.03, 0.03, 0, 0, Math.PI / 2);
      put(rings, n, FRONT_X + 0.04, cy, zc, 1, 1, 1, 0, Math.PI / 2, 0);
      put(drums, n, FRONT_X + 0.004, cy, zc, 0.19, 0.19, 1, 0, Math.PI / 2, 0);
      put(panes, n, FRONT_X + 0.07, cy, zc, 0.19, 0.19, 1, 0, Math.PI / 2, 0);
      drums.setColorAt(n, tier ? drumDryer : drumWasher);
      sockPos[n * 3] = FRONT_X + 0.034; sockPos[n * 3 + 1] = cy; sockPos[n * 3 + 2] = zc;
      put(socks, n, sockPos[n * 3], cy, zc);
    }
    put(plates, i, FRONT_X + 0.034, 2.2, zc, 0.006, 0.09, 0.14); // number plates, left blank
  }
  socks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

  // lit tier signs on the bulkhead (one texture, three placements)
  const tierSign = sign([{ text: '烘干 ↑ 洗衣 ↓', size: 78, weight: 700 }, { text: 'D R Y  ·  W A S H', size: 34, weight: 500 }],
    { width: 1.2, height: 0.3, lit: true, strength: 1.35, bg: PAL.green.deep, color: PAL.n.paper });
  for (const z of [-4.45, -14.2, -23.95]) {
    const s = new THREE.Mesh(tierSign.geometry, tierSign.material); s.position.set(FRONT_X + 0.036, 2.225, z); s.rotation.y = Math.PI / 2; b.add(s);
  }

  // wear in front of the machines: a darker path and two floor drains
  b.floor(0.5, N_MACH * MOD, mStain, { y: 0.004, cx: FRONT_X + 0.28, cz: (ROW_Z0 + ROW_Z1) / 2 });
  b.floor(0.9, 1.5, mStain, { y: 0.005, cx: FRONT_X + 0.5, cz: -12.4 });
  for (const z of [-7.0, -20.0]) P([0.18, 0.006, 0.18], [FRONT_X + 0.35, 0.003, z], mInk);

  // bin in the corner beside the door
  mk(CYL, mDark, [0.19, 0.62, 0.19], [-2.62, 0.31, -0.62]);
  mk(CYL, mInk, [0.175, 0.02, 0.175], [-2.62, 0.625, -0.62]);
  b.collider(-2.82, -2.42, -0.82, -0.42, 'bin');

  /* ---------------------------------------------------------------- */
  /* Folding tables down the centre, and the pier with the wish        */
  /* ---------------------------------------------------------------- */
  const TABLE_Z = [-4.0, -7.5, -11.0, -14.5, -18.0, -21.5]; // near end of each 1.8 m table
  const OUT_OF_LINE = 3;
  TABLE_Z.forEach((z0, i) => {
    const g = new THREE.Group();
    g.position.set(TABLE_X + (i === OUT_OF_LINE ? 0.09 : 0), 0, z0 - 0.9);
    if (i === OUT_OF_LINE) g.rotation.y = 0.075;
    b.add(g);
    const top = mk(BOX, mLaminate, [0.8, 0.03, 1.8], [0, TABLE_TOP - 0.015, 0], g);
    top.castShadow = true; top.receiveShadow = true;
    mk(BOX, mEdge, [0.82, 0.022, 1.82], [0, TABLE_TOP - 0.034, 0], g);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) mk(BOX, mSteel, [0.035, TABLE_TOP - 0.045, 0.035], [sx * 0.34, (TABLE_TOP - 0.045) / 2, sz * 0.82], g);
    mk(BOX, mSteel, [0.03, 0.03, 1.62], [0, 0.22, 0], g);
    b.collider(TABLE_X - 0.42, TABLE_X + 0.42 + (i === OUT_OF_LINE ? 0.16 : 0), z0 - 1.82, z0 + 0.02, 'table');
  });

  // tiled-and-painted pier at the head of the second table: carries the wish sign, faces the door
  const PIER_Z = -9.3, PIER_D = 0.4, PIER_W = 1.1;
  b.box({ size: [PIER_W, H - 1.1, PIER_D], pos: [TABLE_X, 1.1 + (H - 1.1) / 2, PIER_Z - PIER_D / 2], mat: mPlasterPlain, collide: false });
  b.box({ size: [PIER_W + 0.02, 1.1, PIER_D + 0.02], pos: [TABLE_X, 0.55, PIER_Z - PIER_D / 2], mat: mGreenMid });
  P([PIER_W + 0.04, 0.1, PIER_D + 0.04], [TABLE_X, 0.05, PIER_Z - PIER_D / 2], mDark);
  // conduit and a socket on the pier's back, so it reads as a service riser
  P([0.025, H - 1.2, 0.025], [TABLE_X + 0.3, 1.2 + (H - 1.2) / 2, PIER_Z - PIER_D - 0.013], mSteel);
  P([0.09, 0.09, 0.02], [TABLE_X + 0.3, 1.2, PIER_Z - PIER_D - 0.011], mEnamelPale);

  // things left on the tables (never on the thing spot or the wish spot)
  P([0.3, 0.05, 0.24], [TABLE_X - 0.1, TABLE_TOP + 0.025, -12.3], mCloth, { rotY: 0.12 });
  P([0.29, 0.045, 0.23], [TABLE_X - 0.1, TABLE_TOP + 0.0725, -12.3], mClothGreen, { rotY: 0.05 });
  P([0.28, 0.04, 0.22], [TABLE_X - 0.09, TABLE_TOP + 0.115, -12.3], mCloth, { rotY: 0.2 });
  P([0.5, 0.2, 0.36], [TABLE_X + 0.05, TABLE_TOP + 0.1, -18.6], mGreenDeep, { rotY: -0.2 });
  P([0.44, 0.02, 0.3], [TABLE_X + 0.05, TABLE_TOP + 0.2, -18.6], mCloth, { rotY: -0.2 });
  mk(CYL, mEnamelPale, [0.035, 0.09, 0.035], [TABLE_X + 0.2, TABLE_TOP + 0.045, -22.1]);

  /* ---------------------------------------------------------------- */
  /* Right wall: bolted bucket chairs                                  */
  /* ---------------------------------------------------------------- */
  const GANGS = [-3.2, -6.0, -8.8, -17.0, -19.8, -22.6]; // near end of each 4-seat gang
  const SEAT_X = 2.56;
  const seats = inst(BOX, mGreenMid, GANGS.length * 4);
  const backs = inst(BOX, mGreenMid, GANGS.length * 4);
  seats.castShadow = true;
  GANGS.forEach((z0, gi) => {
    for (let j = 0; j < 4; j++) {
      const z = z0 - 0.25 - 0.5 * j;
      put(seats, gi * 4 + j, SEAT_X, 0.435, z, 0.42, 0.05, 0.44);
      put(backs, gi * 4 + j, SEAT_X + 0.235, 0.66, z, 0.045, 0.42, 0.44, 0, 0, -0.16);
    }
    P([0.07, 0.06, 2.0], [SEAT_X + 0.02, 0.38, z0 - 1], mSteel);
    for (const dz of [0.3, 1.7]) {
      P([0.05, 0.35, 0.05], [SEAT_X + 0.02, 0.175, z0 - dz], mSteel);
      P([0.36, 0.015, 0.1], [SEAT_X + 0.02, 0.0075, z0 - dz], mSteel);
    }
    b.collider(2.33, HX, z0 - 2.0, z0, 'chairs');
  });

  // lost-and-found basket in the gap between the first two gangs, clock above it
  const LF_Z = -5.6;
  P([0.36, 0.3, 0.5], [2.74, 0.17, LF_Z], mWire);
  P([0.3, 0.1, 0.4], [2.74, 0.08, LF_Z], mCloth, { rotY: 0.1 });
  P([0.2, 0.08, 0.22], [2.72, 0.16, LF_Z + 0.06], mClothGreen, { rotY: -0.3 });
  b.collider(2.54, HX, LF_Z - 0.27, LF_Z + 0.27, 'basket');
  b.sign([{ text: '失物招领', size: 84, weight: 700 }, { text: 'L O S T  &  F O U N D', size: 36, weight: 500 }],
    { width: 0.5, height: 0.2, bg: PAL.green.mid, color: PAL.n.paper, pos: [HX - 0.034, 0.92, LF_Z], rotY: -Math.PI / 2 });

  const clock = mk(CYL, mDark, [0.17, 0.04, 0.17], [HX - 0.02, 2.15, LF_Z]);
  clock.rotation.z = Math.PI / 2;
  const face = mk(DISC, gClock, [0.15, 0.15, 1], [HX - 0.042, 2.15, LF_Z]);
  face.rotation.y = -Math.PI / 2;
  P([0.006, 0.11, 0.01], [HX - 0.046, 2.205, LF_Z], mInk);          // minute hand at 12
  P([0.006, 0.012, 0.075], [HX - 0.046, 2.15, LF_Z + 0.037], mInk); // hour hand at 3

  // rules board and fuse box near the door
  P([0.03, 1.06, 0.76], [HX - 0.045, 1.75, -2.0], mDark);
  b.sign([
    { text: '使用须知', size: 88, weight: 700 },
    { text: 'L A U N D R Y   R U L E S', size: 30, weight: 500 },
    { text: ' ', size: 20 },
    { text: '一、衣物请自行看管', size: 40, weight: 500 },
    { text: '二、洗衣前请清空口袋', size: 40, weight: 500 },
    { text: '三、烘干结束请及时取走', size: 40, weight: 500 },
    { text: '四、请勿洗涤鞋类', size: 40, weight: 500 },
    { text: '五、本店不设找零', size: 40, weight: 500 },
    { text: ' ', size: 20 },
    { text: '袜子请成双带走', size: 44, font: HAND, weight: 400 },
  ], { width: 0.7, height: 1.0, bg: PAL.n.paper, color: PAL.n.ink, align: 'left', pad: 36, pos: [HX - 0.062, 1.75, -2.0], rotY: -Math.PI / 2 });
  P([0.1, 0.46, 0.34], [HX - 0.05, 1.95, -0.75], mDark);
  P([0.025, H - 2.18, 0.025], [HX - 0.013, 2.18 + (H - 2.18) / 2, -0.75], mSteel);

  // utility sink toward the far end
  b.box({ size: [0.45, 0.22, 0.6], pos: [HX - 0.255, 0.78, -25.6], mat: mEnamelPale });
  P([0.36, 0.02, 0.5], [HX - 0.255, 0.885, -25.6], mInk);
  P([0.04, 0.67, 0.04], [HX - 0.25, 0.335, -25.6], mSteel);
  P([0.14, 0.03, 0.03], [HX - 0.1, 1.08, -25.6], mSteel);

  /* ---------------------------------------------------------------- */
  /* Shopfront: glass, half-lowered shutter, the street behind         */
  /* ---------------------------------------------------------------- */
  const SHOP_LEN = SHOP_Z0 - SHOP_Z1, SHOP_MID = (SHOP_Z0 + SHOP_Z1) / 2;
  b.wall(WX, SHOP_Z0, WX, SHOP_Z1, 0.5, mPlasterMid);                                   // stall riser (collides)
  b.wall(WX, SHOP_Z0, WX, SHOP_Z1, 0.3, mPlasterMid, { y0: 2.5, collide: false });      // head
  const riserTex = PlaceBuilder.tiled(tileTex, SHOP_LEN / 1.5, 1 / 3); // bottom five courses only
  P([0.03, 0.5, SHOP_LEN], [HX - 0.015, 0.25, SHOP_MID], mat({ map: riserTex, rough: 0.35 }));
  P([0.34, 0.04, SHOP_LEN], [WX - 0.03, 0.52, SHOP_MID], mEdge);
  P([0.016, 1.96, SHOP_LEN], [WX, 1.52, SHOP_MID], mGlass);
  for (let i = 0; i <= 4; i++) P([0.07, 1.96, 0.06], [WX, 1.52, SHOP_Z0 - (i * SHOP_LEN) / 4], mSteel);
  P([0.07, 0.05, SHOP_LEN], [WX, 2.02, SHOP_MID], mSteel);
  // roller shutter outside the glass, stuck halfway
  P([0.04, 1.55, SHOP_LEN + 0.6], [WX + 0.3, 2.05, SHOP_MID], mShutter);
  P([0.07, 0.07, SHOP_LEN + 0.6], [WX + 0.3, 1.26, SHOP_MID], mSteel);
  // the street seen under it: wet asphalt, a blank wall opposite, closed at both ends
  b.floor(3.0, 18, mAsphalt, { y: -0.02, cx: WX + 1.5, cz: SHOP_MID });
  P([0.2, 3.4, 18], [WX + 3.0, 1.7, SHOP_MID], mStreet);
  P([3.0, 3.4, 0.2], [WX + 1.5, 1.7, SHOP_MID + 9], mStreet);
  P([3.0, 3.4, 0.2], [WX + 1.5, 1.7, SHOP_MID - 9], mStreet);
  b.ceiling(3.0, 18, mInk, { y: 3.4, cx: WX + 1.5, cz: SHOP_MID });
  P([0.25, 0.14, 18], [WX + 1.0, 0.05, SHOP_MID], mDark); // kerb

  // the fascia neon, read from the wrong side
  const NEON = [HX - 0.02, 2.1, SHOP_MID];
  const neon = b.sign([{ text: '自助洗衣', size: 70, weight: 700 }, { text: 'L A U N D R Y   2 4 H', size: 31, weight: 500 }],
    { width: 1.6, height: 0.4, lit: true, strength: 2.1, color: PAL.violet.glow, pos: NEON, rotY: -Math.PI / 2 });
  neon.scale.x = -1;
  neon.material.side = THREE.DoubleSide;
  for (const dy of [-0.2, 0.2]) P([0.015, 0.015, 1.7], [NEON[0] + 0.02, NEON[1] + dy, NEON[2]], mDark);
  P([0.06, 0.1, 0.22], [NEON[0] + 0.03, NEON[1] + 0.31, NEON[2] - 0.7], mDark);

  /* ---------------------------------------------------------------- */
  /* Hanging sign over the machine aisle                               */
  /* ---------------------------------------------------------------- */
  const HANG_Z = -6.5;
  P([1.56, 0.44, 0.07], [DOOR_X, 2.44, HANG_Z], mDark);
  b.sign([{ text: '自助洗衣', size: 76, weight: 700 }, { text: 'S E L F - S E R V I C E   L A U N D R Y', size: 30, weight: 500 }],
    { width: 1.5, height: 0.38, lit: true, strength: 1.45, bg: PAL.green.mid, color: PAL.n.paper, pos: [DOOR_X, 2.44, HANG_Z + 0.037], rotY: 0 });
  P([1.5, 0.012, 0.002], [DOOR_X, 2.275, HANG_Z + 0.039], mat({ color: PAL.orange.bright, rough: 0.6 })); // fascia stripe
  for (const dx of [-0.6, 0.6]) P([0.015, H - 2.66, 0.015], [DOOR_X + dx, 2.66 + (H - 2.66) / 2, HANG_Z], mSteel);

  /* ---------------------------------------------------------------- */
  /* Wire laundry carts                                                */
  /* ---------------------------------------------------------------- */
  const cart = (x, z, rotY) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = rotY; b.add(g);
    mk(BOX, mWire, [0.5, 0.42, 0.72], [0, 0.56, 0], g);
    mk(BOX, mSteel, [0.54, 0.025, 0.76], [0, 0.34, 0], g);
    for (const sx of [-1, 1]) {
      mk(BOX, mSteel, [0.02, 0.02, 0.76], [sx * 0.26, 0.78, 0], g);
      for (const sz of [-1, 1]) {
        mk(BOX, mSteel, [0.022, sz > 0 ? 1.62 : 0.7, 0.022], [sx * 0.26, 0.1 + (sz > 0 ? 0.81 : 0.35), sz * 0.37], g);
        const w = mk(CYL, mInk, [0.045, 0.03, 0.045], [sx * 0.26, 0.045, sz * 0.37], g);
        w.rotation.z = Math.PI / 2;
      }
    }
    for (const sz of [-1, 1]) mk(BOX, mSteel, [0.54, 0.02, 0.02], [0, 0.78, sz * 0.37], g);
    mk(BOX, mSteel, [0.54, 0.022, 0.022], [0, 1.7, 0.37], g); // hanging rail
    b.collider(x - 0.4, x + 0.4, z - 0.4, z + 0.4, 'cart');
  };
  cart(-1.78, -10.7, 0.12);
  cart(1.6, -13.6, -0.5);
  cart(0.95, -20.6, 1.35);

  /* ---------------------------------------------------------------- */
  /* Far wall: detergent machine (the warm light), change machine, CRT */
  /* ---------------------------------------------------------------- */
  const VEND_Z = -LEN + 0.37;
  b.box({ size: [0.95, 1.86, 0.72], pos: [DOOR_X, 0.93, VEND_Z], mat: mVendBody });
  const VF = VEND_Z + 0.362; // front plane
  mk(BOX, gVend, [0.62, 1.12, 0.006], [DOOR_X - 0.12, 1.12, VF]);
  b.sign([{ text: '洗衣液', size: 60, weight: 700 }, { text: 'D E T E R G E N T', size: 27, weight: 500 }],
    { width: 0.86, height: 0.16, lit: true, strength: 1.7, bg: PAL.orange.mid, color: PAL.n.paper, pos: [DOOR_X, 1.76, VF + 0.002], rotY: 0 });
  P([0.2, 1.12, 0.008], [DOOR_X + 0.33, 1.12, VF], mInk);
  P([0.1, 0.04, 0.006], [DOOR_X + 0.33, 1.5, VF + 0.006], gDisplay);
  P([0.03, 0.07, 0.01], [DOOR_X + 0.33, 1.3, VF + 0.006], mSteel);
  P([0.7, 0.2, 0.01], [DOOR_X, 0.36, VF], mInk);

  const CHG_X = 0.6;
  b.box({ size: [0.5, 0.75, 0.22], pos: [CHG_X, 1.2, -LEN + 0.14], mat: mEnamel });
  P([0.2, 0.012, 0.006], [CHG_X, 1.38, -LEN + 0.253], gDisplay);            // note slot
  P([0.3, 0.1, 0.07], [CHG_X, 0.92, -LEN + 0.28], mSteel);                  // coin cup
  P([0.36, 0.16, 0.004], [CHG_X, 1.15, -LEN + 0.252], mInk);
  b.sign([{ text: '兑币', size: 96, weight: 700 }, { text: 'C H A N G E', size: 42, weight: 500 }],
    { width: 0.5, height: 0.22, lit: true, strength: 1.3, bg: PAL.green.mid, color: PAL.n.paper, pos: [CHG_X, 1.76, -LEN + 0.012], rotY: 0 });

  // wall-bracket CRT in the far right corner, showing nothing in particular
  const TV = [2.55, 2.25, -27.55];
  const tvYaw = -Math.PI / 4; const tnx = Math.sin(tvYaw), tnz = Math.cos(tvYaw);
  P([0.52, 0.42, 0.44], TV, mDark, { rotY: tvYaw });
  const screen = mk(new THREE.PlaneGeometry(1, 1), gScreen, [0.4, 0.3, 1], [TV[0] + tnx * 0.224, TV[1], TV[2] + tnz * 0.224]);
  screen.rotation.y = tvYaw;
  P([0.3, 0.03, 0.3], [2.75, 2.03, -27.75], mSteel, { rotY: tvYaw });
  P([0.04, H - 2.03, 0.04], [2.86, 2.03 + (H - 2.03) / 2, -27.86], mSteel);

  /* ---------------------------------------------------------------- */
  /* Real lights (6, one shadow): each at its visible source           */
  /* ---------------------------------------------------------------- */
  // 1 troffer row A, second fitting: the key, straight down onto the machine aisle
  b.spot(PAL.green.glow, 16, [ROW_A, H - 0.06, trofZ(1)], [ROW_A, 0, trofZ(1) - 0.6], { angle: 1.1, penumbra: 0.85, distance: 16, decay: 1.5, shadow: true });
  // 2 troffer row B, fifth fitting: over the tables and the chairs
  b.point(PAL.green.glow, 13, [ROW_B, H - 0.08, trofZ(4)], { distance: 20, decay: 1.5 });
  // 3 dryer drum bulbs
  b.point(PAL.orange.glow, 6.5, [FRONT_X + 0.14, DOOR_CY[1], ROW_Z0 - MOD / 2 - 12 * MOD], { distance: 7, decay: 1.8 });
  // 4 detergent machine front
  b.point(PAL.orange.bright, 4, [DOOR_X - 0.12, 1.2, VF + 0.12], { distance: 7, decay: 1.8 });
  // 5 reversed neon in the shopfront
  const neonLight = b.point(PAL.violet.bright, 4.2, [NEON[0] - 0.1, NEON[1], NEON[2]], { distance: 7, decay: 1.8 });
  // 6 the CRT
  const tvLight = b.point(PAL.violet.glow, 2.4, [TV[0] + tnx * 0.3, TV[1], TV[2] + tnz * 0.3], { distance: 5, decay: 1.8 });

  /* ---------------------------------------------------------------- */
  /* Animation: socks in step, the fan, the CRT, the neon              */
  /* ---------------------------------------------------------------- */
  b.onUpdate((dt, t) => {
    const a = t * 0.8;
    dummy.scale.set(1, 1, 1);
    dummy.rotation.set(a, 0, 0);
    for (let i = 0; i < N_ALL; i++) {
      dummy.position.set(sockPos[i * 3], sockPos[i * 3 + 1], sockPos[i * 3 + 2]);
      dummy.updateMatrix();
      socks.setMatrixAt(i, dummy.matrix);
    }
    socks.instanceMatrix.needsUpdate = true;

    rotor.rotation.y = t * 0.9;

    const f = 0.78 + 0.14 * Math.sin(t * 7.3) * Math.sin(t * 2.1) + 0.08 * Math.sin(t * 23.0 + Math.sin(t * 1.3) * 4);
    gScreen.color.copy(screenBase).multiplyScalar(f);
    tvLight.intensity = 2.4 * f;
    neonLight.intensity = 4.2 * (1 + 0.035 * Math.sin(t * 41.0));
  });

  /* ---------------------------------------------------------------- */
  /* Anchors                                                           */
  /* ---------------------------------------------------------------- */
  const wishSpot = [TABLE_X, TABLE_TOP, PIER_Z + 0.38]; // on the second table, 0.38 m in front of the pier
  const resident = [1.4, 0, -7.0];
  return b.finish({
    env: {
      fog: '#2D523E', fogDensity: 0.03,
      ambient: PAL.green.mid, ambientGround: PAL.green.deep, ambientIntensity: 0.5,
      background: '#2D523E',
    },
    door,
    bounds: { minX: -HX, maxX: HX, minZ: -LEN, maxZ: 0 },
    thingSpots: [
      { pos: [TABLE_X, TABLE_TOP, -4.9] },   // first folding table
      { pos: [SEAT_X, 0.46, -9.55] },        // a seat in the third gang of chairs
    ],
    wish: { signPos: [TABLE_X, 1.55, PIER_Z + 0.012], signRotY: 0, spot: wishSpot },
    resident: { pos: resident, yaw: Math.atan2(wishSpot[0] - resident[0], wishSpot[2] - resident[2]) },
  });
}
