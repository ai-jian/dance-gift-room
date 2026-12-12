/**
 * rooftop — 水箱天台. The roof of an apartment block at a dusk that never ends.
 *
 * Plan (local metres): the roof is 18 × 26, x −9 (west) … +9 (east), z +13 (south) … −13 (north),
 * inside a 1.10 m parapet. The stair hut stands on the south edge; its door looks north (−z) along
 * the roof at the back of a neon sign on scaffolding. West half: clothes lines, A/C row, solar
 * racks. East half: vent stacks, two water tanks, the antenna mast. The city is 32 m below.
 *
 * Palette: violet dominant (sky, fog, neon), orange secondary (sodium, bulkhead lamp, windows),
 * green accent (pump indicator, A/C LEDs, plants). Anomaly: every lit window of the five nearest
 * towers shows the same lamp on the same console.
 */
import * as THREE from 'three';
import { PAL, TEX, mat, glow, sign, canvasTexture, rng, PlaceBuilder } from '../engine/kit.js';

const HX = 9, HZ = 13;          // roof half extents
const GROUND = -32;             // street level below the roof
const FOG = '#3F255E', FOG_D = 0.016;
const KAITI = '"Kaiti SC","STKaiti","KaiTi",serif';

/** @returns {PlaceDef} */
export function build() {
  const b = new PlaceBuilder('rooftop');
  const r = rng(968);

  /* ---------------------------------------------------------------- */
  /* Shared geometry and small helpers                                 */
  /* ---------------------------------------------------------------- */
  const unitBox = new THREE.BoxGeometry(1, 1, 1);
  const cylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 20);
  const coneGeo = new THREE.ConeGeometry(0.5, 1, 20);
  const tuftGeo = new THREE.ConeGeometry(0.5, 1, 5);
  const potGeo = new THREE.CylinderGeometry(0.5, 0.36, 1, 12);
  const discGeo = new THREE.CircleGeometry(0.5, 20);
  const UP = new THREE.Vector3(0, 1, 0);
  const _p1 = new THREE.Vector3(), _p2 = new THREE.Vector3(), _dir = new THREE.Vector3();
  const _d = new THREE.Object3D();

  /** Non-colliding box (decoration). */
  const deco = (size, pos, material, o = {}) => b.box({ size, pos, mat: material, collide: false, ...o });
  /** Colliding box. */
  const solid = (size, pos, material, o = {}) => b.box({ size, pos, mat: material, collide: true, ...o });
  /** Upright (or tilted) cylinder: radius, height, centre. */
  const cyl = (rad, h, pos, material, rot = null, geo = cylGeo) => {
    const m = new THREE.Mesh(geo, material);
    m.scale.set(rad * 2, h, rad * 2); m.position.set(...pos);
    if (rot) m.rotation.set(...rot);
    m.castShadow = true; m.receiveShadow = true;
    return b.add(m);
  };
  /** A straight member between two points (brace, pipe, wire). */
  const bar = (a, c, t, material, round = false) => {
    _p1.set(...a); _p2.set(...c); _dir.subVectors(_p2, _p1);
    const len = _dir.length();
    const m = new THREE.Mesh(round ? cylGeo : unitBox, material);
    m.scale.set(t, len, t);
    m.position.copy(_p1).addScaledVector(_dir, 0.5);
    m.quaternion.setFromUnitVectors(UP, _dir.normalize());
    m.castShadow = t > 0.02; m.receiveShadow = true;
    return b.add(m);
  };
  /** One draw call for a repeated module. items: [{ p, s?, r? }] */
  const inst = (geo, material, items, shadow = false) => {
    const m = new THREE.InstancedMesh(geo, material, items.length);
    items.forEach((it, i) => {
      _d.position.set(...it.p);
      _d.rotation.set(...(it.r ?? [0, 0, 0]));
      _d.scale.set(...(it.s ?? [1, 1, 1]));
      _d.updateMatrix(); m.setMatrixAt(i, _d.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
    m.castShadow = shadow; m.receiveShadow = shadow; m.frustumCulled = false;
    return b.add(m);
  };

  /* ---------------------------------------------------------------- */
  /* Materials (each created once)                                     */
  /* ---------------------------------------------------------------- */
  const texConcrete = TEX.concrete({ base: '#4c4654', seed: 41 });
  const roofMat = mat({ map: PlaceBuilder.tiled(texConcrete, 4.5, 6.5), rough: 0.95 });
  const parLongMat = mat({ map: PlaceBuilder.tiled(texConcrete, 13, 0.55), color: '#cfc6cf', rough: 0.95 });
  const parShortMat = mat({ map: PlaceBuilder.tiled(texConcrete, 8, 0.55), color: '#cfc6cf', rough: 0.95 });
  const copingMat = mat({ color: '#7d7068', rough: 0.9 });
  const feltMat = mat({ map: PlaceBuilder.tiled(TEX.asphalt({ base: '#231f2b', seed: 43 }), 3, 1), rough: 1 });
  const hutMat = mat({ map: TEX.plaster({ base: '#8a7c72', stain: '#4a4350', seed: 47 }), rough: 0.9 });
  const slabMat = mat({ color: '#5a5360', rough: 0.95 });
  const steelMat = mat({ color: PAL.n.concrete, rough: 0.5, metal: 0.45 });
  const darkSteelMat = mat({ color: '#2c2833', rough: 0.6, metal: 0.4 });
  const ribTex = TEX.ribbed({ base: PAL.n.tile, n: 24 });
  ribTex.rotation = Math.PI / 2; ribTex.repeat.set(2, 2);
  const tankMat = mat({ map: ribTex, color: '#e6ece8', rough: 0.38, metal: 0.35 });
  const tankCapMat = mat({ color: '#8f9a95', rough: 0.4, metal: 0.35 });
  const awningMat = mat({ map: TEX.ribbed({ base: '#5b5464', n: 32 }), rough: 0.6, metal: 0.3 });
  const enamelMat = mat({ color: '#c9bfb6', rough: 0.4, metal: 0.1 });
  const brickMat = mat({ color: PAL.orange.deep, rough: 0.95 });
  const woodMat = mat({ color: '#6a5340', rough: 0.8 });
  const bambooMat = mat({ color: PAL.n.putty, rough: 0.7 });
  const plasticOrangeMat = mat({ color: PAL.orange.mid, rough: 0.45 });
  const plasticVioletMat = mat({ color: PAL.violet.mid, rough: 0.45 });
  const foamMat = mat({ color: '#b9b0aa', rough: 1 });
  const soilMat = mat({ color: '#2a211c', rough: 1 });
  const leafMat = mat({ color: PAL.green.mid, rough: 0.8 });
  const glassTubeMat = mat({ color: PAL.violet.deep, rough: 0.15, metal: 0.2 });
  const jarMat = mat({ color: PAL.n.tile, rough: 0.15, opacity: 0.45 });
  const wireMat = mat({ color: PAL.n.ink, rough: 0.7 });
  const puddleMat = mat({ color: PAL.n.ink, rough: 0.06, metal: 0.2, opacity: 0.72 });
  const stainMat = mat({ color: PAL.n.ink, rough: 1, opacity: 0.35 });
  const sheetMats = [
    mat({ color: '#d8cdc6', rough: 0.95, side: THREE.DoubleSide }),
    mat({ color: '#7a55a6', rough: 0.95, side: THREE.DoubleSide }),
    mat({ color: '#a9b5ae', rough: 0.95, side: THREE.DoubleSide }),
    mat({ color: PAL.orange.mid, rough: 0.95, side: THREE.DoubleSide }),
  ];

  /* ---------------------------------------------------------------- */
  /* Sky dome, ground, skyline                                         */
  /* ---------------------------------------------------------------- */
  const skyTex = canvasTexture(512, (ctx, s) => {
    // v = 1 (canvas top) is the zenith; the horizon sits at half height.
    const g = ctx.createLinearGradient(0, 0, 0, s);
    g.addColorStop(0.0, PAL.n.ink);
    g.addColorStop(0.2, '#1c1230');
    g.addColorStop(0.34, PAL.violet.deep);
    g.addColorStop(0.435, '#5b3688');
    g.addColorStop(0.468, '#77627a');
    g.addColorStop(0.492, '#a5642c');
    g.addColorStop(0.5, '#8a5630');
    g.addColorStop(0.512, FOG);
    g.addColorStop(1, FOG);
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
    // The brightest band of the dusk: in the west (u = 0 and u = 1, so the seam is seamless).
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, s, s * 0.5); ctx.clip();
    for (const cx of [0, s]) {
      const w = ctx.createRadialGradient(cx, s * 0.49, 2, cx, s * 0.49, s * 0.2);
      w.addColorStop(0, 'rgba(240,147,66,0.55)'); w.addColorStop(0.45, 'rgba(174,103,41,0.22)'); w.addColorStop(1, 'rgba(174,103,41,0)');
      ctx.fillStyle = w; ctx.fillRect(cx - s * 0.25, 0, s * 0.5, s * 0.5);
    }
    // faint cloud bars
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = `rgba(18,15,21,${0.10 + r() * 0.12})`;
      ctx.fillRect(0, s * (0.30 + r() * 0.17), s, 1 + r() * 4);
    }
    ctx.restore();
  }, [1, 1]);
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(185, 40, 24),
    new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false, depthWrite: false }),
  );
  dome.renderOrder = -10; dome.frustumCulled = false;
  b.add(dome);

  // The street level and the block we are standing on.
  b.floor(560, 560, mat({ color: '#1b1922', rough: 1 }), { y: GROUND });
  deco([HX * 2 + 0.24, -GROUND, HZ * 2 + 0.24], [0, GROUND / 2 - 0.02, 0], mat({ color: '#3a3346', rough: 0.95 }), { shadow: false });

  // Window maps: 85 % orange, 10 % green, 5 % violet.
  const O = PAL.orange, winColors = [O.bright, O.glow, O.bright, O.mid, O.bright, O.glow, O.bright, O.glow, O.bright, O.bright,
    O.glow, O.bright, O.mid, O.bright, O.glow, O.bright, O.bright, PAL.green.glow, PAL.green.glow, PAL.violet.glow];
  const winA = TEX.windows({ cols: 8, rows: 16, lit: 0.3, colors: winColors, dark: '#07060b', seed: 61 });
  const winB = TEX.windows({ cols: 8, rows: 16, lit: 0.38, colors: winColors, dark: '#07060b', seed: 67 });
  const facade = (tex, rx, ry) => mat({ color: '#3a3346', rough: 0.9, emissive: '#ffffff', emissiveMap: PlaceBuilder.tiled(tex, rx, ry), emissiveIntensity: 1.5 });
  const shortMat = facade(winA, 3, 0.6), midMat = facade(winB, 3, 1), tallMat = facade(winA, 3, 1.5);
  const capMat = mat({ color: '#221d2b', rough: 1 });

  // The anomaly: every lit window holds the same lamp on the same console.
  const lampTex = canvasTexture(512, (ctx, s) => {
    const q = rng(347); const cols = 4, rows = 6; const cw = s / cols, ch = s / rows;
    ctx.fillStyle = '#050408'; ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const wx = x * cw + 16, wy = y * ch + 14, ww = 96, wh = 58;
      if (q() > 0.44) {
        ctx.fillStyle = q() < 0.3 ? '#1a1626' : '#0d0b14'; ctx.fillRect(wx, wy, ww, wh);
        continue;
      }
      const g = ctx.createLinearGradient(0, wy, 0, wy + wh);
      g.addColorStop(0, '#7a4a1f'); g.addColorStop(1, PAL.orange.mid);
      ctx.fillStyle = g; ctx.fillRect(wx, wy, ww, wh);
      const halo = ctx.createRadialGradient(wx + 30, wy + 22, 2, wx + 30, wy + 22, 44);
      halo.addColorStop(0, 'rgba(255,179,112,0.95)'); halo.addColorStop(1, 'rgba(255,179,112,0)');
      ctx.fillStyle = halo; ctx.fillRect(wx, wy, ww, wh);
      // console: top and two legs
      ctx.fillStyle = '#1e1410';
      ctx.fillRect(wx + 12, wy + 40, 62, 5); ctx.fillRect(wx + 15, wy + 45, 3, 13); ctx.fillRect(wx + 68, wy + 45, 3, 13);
      // lamp: stem and shade
      ctx.fillRect(wx + 29, wy + 28, 2.5, 12);
      ctx.fillStyle = PAL.orange.glow;
      ctx.beginPath(); ctx.moveTo(wx + 21, wy + 29); ctx.lineTo(wx + 39, wy + 29); ctx.lineTo(wx + 35, wy + 16); ctx.lineTo(wx + 25, wy + 16); ctx.closePath(); ctx.fill();
      // mullion
      ctx.fillStyle = '#0b0912'; ctx.fillRect(wx + 80, wy, 2.5, wh);
    }
  }, [5, 13 / 6]);
  const towerMat = mat({ color: '#3d3549', rough: 0.9, emissive: '#ffffff', emissiveMap: lampTex, emissiveIntensity: 1.5 });

  // Four walls without caps, so roofs never show windows.
  const shellGeo = new THREE.CylinderGeometry(Math.SQRT1_2, Math.SQRT1_2, 1, 4, 1, true).rotateY(Math.PI / 4).toNonIndexed();
  shellGeo.computeVertexNormals();

  const SX = 34, SZ = 36;
  const TOWER_H = 41.6, TOWER_W = 16; // 13 floors of 3.2 m, five bays a side
  const towerCells = new Set(['1,-1', '-1,-1', '1,0', '-1,0', '1,1']);
  const cls = { short: [], mid: [], tall: [] };
  const caps = [], roofHuts = [], roofTanks = [];
  const addBuilding = (cx, cz, w, d, top, dressed) => {
    const h = top - GROUND;
    (h < 40 ? cls.short : h < 62 ? cls.mid : cls.tall).push({ p: [cx, GROUND + h / 2, cz], s: [w, h, d] });
    caps.push({ p: [cx, top - 0.24, cz], s: [w - 0.05, 0.5, d - 0.05] });
    if (dressed) {
      roofHuts.push({ p: [cx + (r() - 0.5) * w * 0.5, top + 1.3, cz + (r() - 0.5) * d * 0.5], s: [4, 2.6, 5] });
      roofTanks.push({ p: [cx + (r() - 0.5) * w * 0.6, top + 2.2, cz + (r() - 0.5) * d * 0.6], s: [2.4, 2.4, 2.4] });
    }
  };
  for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) {
    const ring = Math.max(Math.abs(i), Math.abs(j));
    if (ring === 0) continue;
    if (towerCells.has(`${i},${j}`)) {
      const m = new THREE.Mesh(shellGeo, towerMat);
      m.scale.set(TOWER_W, TOWER_H, TOWER_W); m.position.set(i * SX, GROUND + TOWER_H / 2, j * SZ);
      b.add(m);
      const top = GROUND + TOWER_H;
      caps.push({ p: [i * SX, top - 0.24, j * SZ], s: [TOWER_W - 0.05, 0.5, TOWER_W - 0.05] });
      roofHuts.push({ p: [i * SX - 3, top + 1.3, j * SZ + 2], s: [4, 2.6, 5] });
      roofTanks.push({ p: [i * SX + 4, top + 2.2, j * SZ - 3], s: [2.4, 2.4, 2.4] });
      continue;
    }
    const jit = ring > 1 ? 4 : 0;
    const cx = i * SX + (r() - 0.5) * jit, cz = j * SZ + (r() - 0.5) * jit;
    const w = 18 + r() * 5, d = 20 + r() * 6;
    let top;
    if (ring === 1) top = i === 0 && j === -1 ? -13 : -19 + r() * 10; // near blocks stay low: you look over them
    else if (ring === 2) top = -6 + r() * 26;
    else if (ring === 3) top = 4 + r() * 34;
    else top = 14 + r() * 46;
    addBuilding(cx, cz, w, d, top, ring <= 2);
    if (ring >= 2 && r() < 0.35) addBuilding(cx + (r() - 0.5) * 6, cz + (r() - 0.5) * 6, w * 0.5, d * 0.5, top + 8 + r() * 14, false);
  }
  inst(shellGeo, shortMat, cls.short);
  inst(shellGeo, midMat, cls.mid);
  inst(shellGeo, tallMat, cls.tall);
  inst(unitBox, capMat, caps);
  inst(unitBox, capMat, roofHuts);
  inst(cylGeo, mat({ color: '#6d7572', rough: 0.45, metal: 0.3 }), roofTanks);

  // Sodium pools along the streets, and the haze they throw up.
  const poolTex = canvasTexture(128, (ctx, s) => {
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, s, s);
    const g = ctx.createRadialGradient(s / 2, s / 2, 1, s / 2, s / 2, s / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.45)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
  });
  const poolBase = new THREE.Color(PAL.orange.bright).multiplyScalar(1.5);
  const poolMat = new THREE.MeshBasicMaterial({ map: poolTex, color: poolBase.clone(), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false });
  const poolItems = [];
  for (const sx of [-51, -17, 17, 51]) for (let z = -126; z <= 126; z += 18) poolItems.push({ p: [sx, GROUND + 0.3, z], s: [11, 11, 1], r: [-Math.PI / 2, 0, 0] });
  for (const sz of [-54, -18, 18, 54]) for (let x = -119; x <= 119; x += 17) poolItems.push({ p: [x + 8.5, GROUND + 0.3, sz], s: [11, 11, 1], r: [-Math.PI / 2, 0, 0] });
  const pools = inst(new THREE.PlaneGeometry(1, 1), poolMat, poolItems);
  const _c = new THREE.Color();
  poolItems.forEach((it, i) => {
    const dist = Math.hypot(it.p[0], it.p[1], it.p[2]);
    pools.setColorAt(i, _c.setScalar(Math.exp(-((FOG_D * dist) ** 2))));
  });
  const haze = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), new THREE.MeshBasicMaterial({
    map: poolTex, color: new THREE.Color(PAL.orange.mid).multiplyScalar(0.3), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false,
  }));
  haze.rotation.x = -Math.PI / 2; haze.position.set(24, -11, 0);
  b.add(haze);

  /* ---------------------------------------------------------------- */
  /* Roof deck and parapet                                             */
  /* ---------------------------------------------------------------- */
  b.floor(HX * 2, HZ * 2, roofMat);
  // felt patch repairs, held down by bricks
  b.floor(3.2, 2.0, feltMat, { y: 0.006, cx: -1.1, cz: -6.6 });
  b.floor(2.4, 1.4, feltMat, { y: 0.006, cx: 0.7, cz: 2.6 });
  b.floor(1.6, 4.0, feltMat, { y: 0.006, cx: 6.6, cz: 9.6 });
  inst(unitBox, brickMat, [
    { p: [-2.55, 0.035, -7.45], s: [0.24, 0.06, 0.115], r: [0, 0.3, 0] }, { p: [0.35, 0.035, -7.4], s: [0.24, 0.06, 0.115], r: [0, -0.2, 0] },
    { p: [-2.5, 0.035, -5.75], s: [0.24, 0.06, 0.115], r: [0, 1.2, 0] }, { p: [0.3, 0.035, -5.8], s: [0.24, 0.06, 0.115], r: [0, 0.1, 0] },
    { p: [-0.35, 0.035, 3.15], s: [0.24, 0.06, 0.115], r: [0, 0.5, 0] }, { p: [1.75, 0.035, 2.05], s: [0.24, 0.06, 0.115], r: [0, -0.4, 0] },
    { p: [5.95, 0.035, 7.8], s: [0.24, 0.06, 0.115], r: [0, 0.9, 0] }, { p: [7.25, 0.035, 11.4], s: [0.24, 0.06, 0.115], r: [0, 0.2, 0] },
  ], true);

  const PH = 1.05; // wall; the coping brings it to 1.10
  b.wall(-HX, -HZ, HX, -HZ, PH, parShortMat);              // north
  b.wall(-HX, -HZ, -HX, HZ, PH, parLongMat);               // west
  b.wall(HX, -HZ, HX, HZ, PH, parLongMat);                 // east
  b.wall(-HX, HZ, -2.2, HZ, PH, parShortMat);              // south, either side of the hut
  b.wall(2.2, HZ, HX, HZ, PH, parShortMat);
  deco([HX * 2 + 0.34, 0.05, 0.34], [0, 1.075, -HZ], copingMat);
  deco([0.34, 0.05, HZ * 2 + 0.34], [-HX, 1.075, 0], copingMat);
  deco([0.34, 0.05, HZ * 2 + 0.34], [HX, 1.075, 0], copingMat);
  deco([6.97, 0.05, 0.34], [-5.685, 1.075, HZ], copingMat);
  deco([6.97, 0.05, 0.34], [5.685, 1.075, HZ], copingMat);
  // bitumen upturn at the wall base (the tide mark)
  deco([HX * 2 - 0.24, 0.24, 0.02], [0, 0.12, -HZ + 0.13], feltMat, { shadow: false });
  deco([0.02, 0.24, HZ * 2 - 0.24], [-HX + 0.13, 0.12, 0], feltMat, { shadow: false });
  deco([0.02, 0.24, HZ * 2 - 0.24], [HX - 0.13, 0.12, 0], feltMat, { shadow: false });
  deco([6.68, 0.24, 0.02], [-5.54, 0.12, HZ - 0.13], feltMat, { shadow: false });
  deco([6.68, 0.24, 0.02], [5.54, 0.12, HZ - 0.13], feltMat, { shadow: false });
  // lightning strip on standoffs round the coping
  const LY = 1.2;
  bar([-HX, LY, -HZ], [HX, LY, -HZ], 0.012, darkSteelMat, true);
  bar([-HX, LY, -HZ], [-HX, LY, HZ], 0.012, darkSteelMat, true);
  bar([HX, LY, -HZ], [HX, LY, HZ], 0.012, darkSteelMat, true);
  bar([-HX, LY, HZ], [-2.3, LY, HZ], 0.012, darkSteelMat, true);
  bar([2.3, LY, HZ], [HX, LY, HZ], 0.012, darkSteelMat, true);
  const standoffs = [];
  for (let x = -HX + 0.5; x < HX; x += 1) {
    standoffs.push({ p: [x, 1.15, -HZ], s: [0.014, 0.1, 0.014] });
    if (Math.abs(x) > 2.4) standoffs.push({ p: [x, 1.15, HZ], s: [0.014, 0.1, 0.014] });
  }
  for (let z = -HZ + 0.5; z < HZ; z += 1) {
    standoffs.push({ p: [-HX, 1.15, z], s: [0.014, 0.1, 0.014] }, { p: [HX, 1.15, z], s: [0.014, 0.1, 0.014] });
  }
  inst(unitBox, darkSteelMat, standoffs);
  // scuppers
  inst(unitBox, wireMat, [
    { p: [-HX + 0.125, 0.09, -8.2], s: [0.02, 0.12, 0.3] }, { p: [-HX + 0.125, 0.09, 4.7], s: [0.02, 0.12, 0.3] },
    { p: [HX - 0.125, 0.09, -5.9], s: [0.02, 0.12, 0.3] }, { p: [HX - 0.125, 0.09, 4.4], s: [0.02, 0.12, 0.3] },
    { p: [-3.4, 0.09, -HZ + 0.125], s: [0.3, 0.12, 0.02] },
  ]);

  /* ---------------------------------------------------------------- */
  /* Stair hut (south edge): the door, its awning and bulkhead lamp    */
  /* ---------------------------------------------------------------- */
  const HUT_H = 2.4, DZ = 10; // door wall on z = 10, inner face at 9.88
  const door = b.doorWall({ at: [0, DZ], facing: 'z-', span: [-2.2, 2.2], h: HUT_H, mat: hutMat });
  solid([4.4, HUT_H, 3.0], [0, HUT_H / 2, DZ + 0.13 + 1.5], hutMat);          // the hut itself: a solid block
  deco([4.7, 0.16, 3.5], [0, HUT_H + 0.08, 11.6], slabMat);                     // roof slab
  deco([4.7, 0.05, 2.2], [0, HUT_H + 0.03, 8.9], awningMat);                    // corrugated awning over the door
  deco([4.7, 0.08, 0.05], [0, HUT_H - 0.035, 7.83], darkSteelMat);
  solid([0.05, HUT_H + 0.005, 0.05], [-2.25, HUT_H / 2, 7.85], darkSteelMat);
  solid([0.05, HUT_H + 0.005, 0.05], [2.25, HUT_H / 2, 7.85], darkSteelMat);
  deco([1.74, 0.28, 0.014], [-1.33, 0.14, 9.872], feltMat, { shadow: false });
  deco([1.74, 0.28, 0.014], [1.33, 0.14, 9.872], feltMat, { shadow: false });
  // bulkhead lamp (light 3 of the art bible table; the place's one shadow caster)
  deco([0.32, 0.17, 0.05], [0, 2.26, 9.86], darkSteelMat, { shadow: false });
  b.lamp(PAL.orange.glow, [0.24, 0.1, 0.07], [0, 2.26, 9.815], 2.8);
  b.spot(PAL.orange.glow, 9, [0, 2.24, 9.74], [0, 0, 5.4], { angle: 1.15, penumbra: 0.85, distance: 17, decay: 1.6, shadow: true });
  bar([0.16, 2.26, 9.865], [1.95, 2.26, 9.865], 0.02, steelMat, true);       // conduit
  bar([1.95, 2.26, 9.865], [1.95, 0, 9.865], 0.02, steelMat, true);
  deco([0.42, 0.3, 0.03], [-1.55, 1.95, 9.865], awningMat, { shadow: false }); // louvre
  b.sign([{ text: '天台门', size: 96, font: KAITI, weight: 500 }, { text: '请随手关好', size: 78, font: KAITI, weight: 500 }],
    { width: 0.42, height: 0.3, bg: '#cfc4bb', color: PAL.n.ink, pos: [1.38, 1.45, 9.872], rotY: Math.PI });
  // satellite dish on the hut roof
  bar([-1.3, 2.56, 12.0], [-1.3, 3.15, 12.0], 0.04, steelMat, true);
  const dish = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 8, 0, Math.PI * 2, 0, 0.85), mat({ color: PAL.n.tile, rough: 0.5, metal: 0.2, side: THREE.DoubleSide }));
  dish.position.set(-1.3, 3.3, 12.0); dish.rotation.set(Math.PI - 0.9, 0.6, 0); dish.castShadow = true;
  b.add(dish);
  // west nook: drying poles, bucket, mop, spare bricks
  bar([-2.8, 0, 10.7], [-2.24, 2.75, 10.95], 0.03, bambooMat, true);
  bar([-2.95, 0, 11.0], [-2.24, 2.9, 11.2], 0.03, bambooMat, true);
  bar([-2.75, 0, 11.35], [-2.24, 2.6, 11.4], 0.028, bambooMat, true);
  cyl(0.15, 0.28, [-2.75, 0.14, 12.2], plasticVioletMat, null, potGeo);
  bar([-3.2, 0.02, 12.5], [-2.26, 1.35, 12.7], 0.025, woodMat, true);
  deco([0.26, 0.05, 0.12], [-3.2, 0.03, 12.5], enamelMat, { rotY: 0.4 });
  solid([0.5, 0.3, 0.24], [-3.9, 0.15, 12.6], brickMat);
  b.collider(-3.05, -2.2, 10.5, 12.4, 'nook');

  /* ---------------------------------------------------------------- */
  /* West: A/C row (8 modules, one out of line), refrigerant run       */
  /* ---------------------------------------------------------------- */
  const acBodies = [], acGrilles = [], acLeds = [], acFeet = [], acDrops = [], acStains = [];
  const AC_X = -8.45;
  for (let i = 0; i < 8; i++) {
    const skew = i === 5; // the one break in the pattern
    const a = skew ? 0.24 : 0, x = AC_X + (skew ? 0.16 : 0), z = 8.6 - i * 2.6;
    const off = (dx, dz) => [x + dx * Math.cos(a) + dz * Math.sin(a), z - dx * Math.sin(a) + dz * Math.cos(a)];
    acBodies.push({ p: [x, 0.46, z], s: [0.34, 0.62, 0.86], r: [0, a, 0] });
    const [gx, gz] = off(0.175, -0.12); acGrilles.push({ p: [gx, 0.47, gz], s: [0.5, 0.02, 0.5], r: [0, a, Math.PI / 2] });
    const [lx, lz] = off(0.173, 0.34); acLeds.push({ p: [lx, 0.69, lz], s: [0.012, 0.012, 0.03], r: [0, a, 0] });
    for (const dz of [-0.3, 0.3]) { const [fx, fz] = off(0, dz); acFeet.push({ p: [fx, 0.075, fz], s: [0.32, 0.15, 0.06], r: [0, a, 0] }); }
    acDrops.push({ p: [-8.8, 0.8, z + 0.36], s: [0.025, 0.22, 0.025] });
    acStains.push({ p: [x + 0.42, 0.005, z + 0.2], s: [0.5 + r() * 0.5, 0.35 + r() * 0.3, 1], r: [-Math.PI / 2, 0, r() * 3] });
    b.collider(x - 0.22, x + 0.22, z - 0.46, z + 0.46, 'ac');
  }
  inst(unitBox, enamelMat, acBodies, true);
  inst(cylGeo, wireMat, acGrilles);
  inst(unitBox, glow(PAL.green.glow, 2.6), acLeds);
  inst(unitBox, darkSteelMat, acFeet);
  inst(unitBox, enamelMat, acDrops);
  inst(discGeo, stainMat, acStains);
  bar([-8.84, 0.92, 9.6], [-8.84, 0.92, -10.2], 0.035, enamelMat, true);

  /* ---------------------------------------------------------------- */
  /* West: clothes lines, the wish                                     */
  /* ---------------------------------------------------------------- */
  const LINE_Y = 1.96, POST_W = -7.5, POST_E = -2.4, LINE_C = 1.8;
  for (const x of [POST_W, POST_E]) {
    solid([0.06, 2.0, 0.06], [x, 1.0, LINE_C], steelMat);
    deco([0.36, 0.24, 0.36], [x, 0.12, LINE_C], slabMat);
    deco([0.05, 0.05, 2.8], [x, 1.985, LINE_C], steelMat);
  }
  for (const z of [0.6, 1.8, 3.0]) bar([POST_W, LINE_Y, z], [POST_E, LINE_Y, z], 0.012, wireMat, true);
  const sheetGeo = new THREE.PlaneGeometry(1, 1, 10, 6);
  sheetGeo.translate(0, -0.5, 0);
  {
    const pos = sheetGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      pos.setZ(i, (Math.sin(x * 11) * 0.035 + Math.sin(x * 23 + 1) * 0.012) * -y);
    }
    sheetGeo.computeVertexNormals();
  }
  const sheets = [];
  const hang = (x, z, w, h, m, phase) => {
    const s = new THREE.Mesh(sheetGeo, m);
    s.position.set(x, LINE_Y - 0.005, z); s.scale.set(w, h, 1);
    s.castShadow = true; s.receiveShadow = true;
    b.add(s); sheets.push({ mesh: s, phase, amp: 0.035 + 0.02 * (1.5 / h) });
  };
  hang(-6.2, 0.6, 2.2, 1.5, sheetMats[0], 0.0);
  hang(-3.9, 0.6, 1.6, 1.45, sheetMats[1], 1.7);
  hang(-5.0, 1.8, 2.0, 1.5, sheetMats[2], 3.1);
  hang(-3.35, 1.8, 0.6, 0.9, sheetMats[3], 4.4);
  b.collider(-7.3, -3.1, 0.55, 0.65, 'sheet');
  b.collider(-6.0, -3.05, 1.75, 1.85, 'sheet');
  // pegs: holding the sheets, and waiting in a row on the empty near line
  const pegs = [];
  for (const [x, z] of [[-7.2, 0.6], [-6.2, 0.6], [-5.2, 0.6], [-4.6, 0.6], [-3.2, 0.6], [-5.9, 1.8], [-4.1, 1.8], [-3.55, 1.8], [-3.15, 1.8]]) pegs.push({ p: [x, LINE_Y, z], s: [0.012, 0.075, 0.022] });
  for (let k = 0; k < 7; k++) pegs.push({ p: [-6.3 + k * 0.42, LINE_Y - 0.01, 3.0], s: [0.012, 0.075, 0.022], r: [0, 0, (r() - 0.5) * 0.5] });
  inst(unitBox, woodMat, pegs);
  // the wish: a notice board on the east post, a concrete wash slab in front of it
  deco([1.0, 0.56, 0.03], [POST_E, 1.5, LINE_C + 0.05], woodMat);
  solid([0.2, 0.77, 0.5], [POST_E - 0.42, 0.385, 2.5], brickMat);
  solid([0.2, 0.77, 0.5], [POST_E + 0.42, 0.385, 2.5], brickMat);
  solid([1.15, 0.08, 0.55], [POST_E, 0.81, 2.5], slabMat);
  cyl(0.22, 0.13, [POST_E - 0.02, 0.065, 2.52], plasticOrangeMat, null, potGeo);

  /* ---------------------------------------------------------------- */
  /* West, north half: solar water-heater racks                        */
  /* ---------------------------------------------------------------- */
  const tubes = [];
  for (const cz of [-6.4, -9.8]) {
    const cx = -5.9;
    for (let k = 0; k < 14; k++) tubes.push({ p: [cx - 0.91 + k * 0.14, 0.84, cz + 0.05], s: [0.058, 1.69, 0.058], r: [-0.877, 0, 0] });
    cyl(0.2, 2.1, [cx, 1.45, cz - 0.66], tankCapMat, [0, 0, Math.PI / 2]);
    for (const x of [cx - 1.0, cx + 1.0]) {
      bar([x, 0.19, cz + 0.75], [x, 1.24, cz - 0.6], 0.04, steelMat);
      bar([x, 0, cz - 0.62], [x, 1.3, cz - 0.62], 0.04, steelMat);
    }
    bar([cx - 1.0, 0.2, cz + 0.75], [cx + 1.0, 0.2, cz + 0.75], 0.04, steelMat);
    bar([cx - 1.0, 0.1, cz - 0.62], [cx + 1.0, 1.2, cz - 0.62], 0.03, steelMat);
    b.collider(cx - 1.1, cx + 1.1, cz - 0.9, cz + 0.85, 'solar');
  }
  inst(cylGeo, glassTubeMat, tubes, true);

  /* ---------------------------------------------------------------- */
  /* Centre-east: vent stacks receding north (8 modules)               */
  /* ---------------------------------------------------------------- */
  const stacks = [], stackCaps = [], stackCollars = [];
  for (let i = 0; i < 8; i++) {
    const z = 6 - i * 2.4;
    stacks.push({ p: [2.6, 0.38, z], s: [0.14, 0.76, 0.14] });
    stackCaps.push({ p: [2.6, 0.8, z], s: [0.26, 0.12, 0.26] });
    stackCollars.push({ p: [2.6, 0.04, z], s: [0.32, 0.08, 0.32] });
    b.collider(2.5, 2.7, z - 0.1, z + 0.1, 'vent');
  }
  inst(cylGeo, steelMat, stacks, true);
  inst(coneGeo, darkSteelMat, stackCaps, true);
  inst(unitBox, slabMat, stackCollars);

  /* ---------------------------------------------------------------- */
  /* East: two water tanks on steel legs, pump box, pipe run           */
  /* ---------------------------------------------------------------- */
  const TX = 5.4, rungs = [];
  for (const tz of [-3.4, -8.4]) {
    for (const dx of [-1.05, 1.05]) for (const dz of [-1.05, 1.05]) deco([0.1, 1.42, 0.1], [TX + dx, 0.71, tz + dz], steelMat);
    deco([2.4, 0.1, 2.4], [TX, 1.45, tz], darkSteelMat);
    // X braces on the two faces the player sees
    bar([TX - 1.05, 0.1, tz + 1.05], [TX + 1.05, 1.35, tz + 1.05], 0.035, steelMat);
    bar([TX + 1.05, 0.1, tz + 1.05], [TX - 1.05, 1.35, tz + 1.05], 0.035, steelMat);
    bar([TX - 1.05, 0.1, tz - 1.05], [TX - 1.05, 1.35, tz + 1.05], 0.035, steelMat);
    bar([TX - 1.05, 0.1, tz + 1.05], [TX - 1.05, 1.35, tz - 1.05], 0.035, steelMat);
    cyl(1.1, 2.3, [TX, 2.65, tz], tankMat);
    cyl(1.13, 0.32, [TX, 3.96, tz], tankCapMat, null, coneGeo);
    cyl(1.115, 0.05, [TX, 1.56, tz], tankCapMat);
    cyl(1.115, 0.05, [TX, 3.78, tz], tankCapMat);
    // ladder on the south face
    for (const dx of [-0.2, 0.2]) bar([TX + dx, 0.25, tz + 1.16], [TX + dx, 3.95, tz + 1.16], 0.03, steelMat);
    for (let k = 0; k < 12; k++) rungs.push({ p: [TX, 0.5 + k * 0.3, tz + 1.16], s: [0.4, 0.02, 0.02] });
    // outlet: stub, riser, down to the run on the deck
    bar([TX - 1.05, 1.64, tz], [3.9, 1.64, tz], 0.07, steelMat, true);
    bar([3.9, 1.675, tz], [3.9, 0.12, tz], 0.07, steelMat, true);
    b.collider(3.82, TX + 1.2, tz - 1.2, tz + 1.25, 'tank');
  }
  inst(unitBox, steelMat, rungs);
  bar([3.9, 0.12, -8.4], [3.9, 0.12, 10.6], 0.07, steelMat, true);
  bar([3.9, 0.12, 10.6], [2.2, 0.12, 10.6], 0.07, steelMat, true);
  const pipeBlocks = [];
  for (let z = -7.2; z <= 9.6; z += 2.4) pipeBlocks.push({ p: [3.9, 0.04, z], s: [0.22, 0.08, 0.14] });
  inst(unitBox, slabMat, pipeBlocks);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.012, 8, 20), plasticOrangeMat);
  wheel.position.set(3.82, 1.0, -3.4); wheel.rotation.y = Math.PI / 2;
  b.add(wheel);
  deco([0.1, 0.1, 0.1], [3.9, 1.0, -3.4], darkSteelMat);
  // pump control box on the tank leg nearest the door (light 4)
  deco([0.3, 0.4, 0.12], [TX - 1.05, 1.3, -2.24], enamelMat);
  b.lamp(PAL.green.glow, [0.03, 0.03, 0.012], [TX - 1.13, 1.42, -2.176], 3);
  deco([0.03, 0.03, 0.012], [TX - 1.05, 1.42, -2.176], wireMat, { shadow: false }); // the second indicator: dark
  deco([0.12, 0.06, 0.012], [TX - 1.05, 1.25, -2.176], wireMat, { shadow: false });
  bar([TX - 1.05, 1.1, -2.22], [TX - 1.05, 0, -2.22], 0.02, wireMat, true);
  b.point(PAL.green.bright, 3, [TX - 1.1, 1.38, -2.02], { distance: 5.5, decay: 1.8 });
  // the overflow has been dripping for a long time
  const puddle = new THREE.Mesh(discGeo, puddleMat);
  puddle.rotation.x = -Math.PI / 2; puddle.scale.set(2.1, 1.3, 1); puddle.position.set(4.3, 0.007, -1.45);
  puddle.receiveShadow = true; b.add(puddle);

  /* ---------------------------------------------------------------- */
  /* North edge: the back of a neon sign on scaffolding (light 5)      */
  /* ---------------------------------------------------------------- */
  const NZ = -12.5;
  for (const x of [-4.2, -1.2, 1.8]) {
    bar([x, 0, NZ], [x, 4.35, NZ], 0.06, darkSteelMat);
    bar([x, 3.9, NZ], [x, 0.3, -10.7], 0.045, darkSteelMat);
    solid([0.42, 0.3, 0.42], [x, 0.15, -10.7], slabMat);
    b.collider(x - 0.08, x + 0.08, NZ - 0.08, -10.7, 'stay');
  }
  for (const y of [2.78, 3.5, 4.22]) bar([-4.45, y, NZ], [2.05, y, NZ], 0.045, darkSteelMat);
  bar([-4.2, 0.3, NZ], [-1.2, 2.78, NZ], 0.03, darkSteelMat);
  bar([1.8, 0.3, NZ], [-1.2, 2.78, NZ], 0.03, darkSteelMat);
  // Seen from behind: the order runs right to left and every glyph is mirrored. One letter is dead.
  const glyphs = ['社', '旅', '安', '晚'];
  const neon = [];
  glyphs.forEach((g, i) => {
    const dead = i === 1;
    const s = sign([{ text: g, size: 400, weight: 700, color: dead ? '#4a3d5e' : PAL.violet.glow }], { width: 1.25, height: 1.25, lit: true, strength: dead ? 0.5 : 2.1 });
    s.material.side = THREE.DoubleSide;
    s.scale.x = -1;
    s.position.set(-3.3 + i * 1.4, 3.5, NZ - 0.12);
    b.add(s); neon.push(s.material);
  });
  deco([0.34, 0.26, 0.2], [-4.2, 0.6, NZ + 0.14], darkSteelMat);              // transformer
  bar([-4.2, 0.73, NZ + 0.14], [-3.6, 2.78, NZ + 0.03], 0.015, wireMat, true);
  b.point(PAL.violet.glow, 7, [-1.2, 3.5, NZ + 0.25], { distance: 16, decay: 1.8 });

  /* ---------------------------------------------------------------- */
  /* North-east: antenna mast with a beacon (light 6)                  */
  /* ---------------------------------------------------------------- */
  const MX = 7.9, MZ = -11.9;
  solid([0.5, 0.3, 0.5], [MX, 0.15, MZ], slabMat);
  bar([MX, 0.3, MZ], [MX, 6.0, MZ], 0.07, steelMat, true);
  bar([MX - 0.7, 5.1, MZ], [MX + 0.6, 5.1, MZ], 0.03, steelMat);
  bar([MX, 4.3, MZ - 0.55], [MX, 4.3, MZ + 0.6], 0.03, steelMat);
  const elements = [];
  for (let k = 0; k < 6; k++) elements.push({ p: [MX - 0.65 + k * 0.24, 5.1, MZ], s: [0.012, 0.012, 0.62 - k * 0.05] });
  for (let k = 0; k < 5; k++) elements.push({ p: [MX, 4.3, MZ - 0.5 + k * 0.26], s: [0.56 - k * 0.05, 0.012, 0.012] });
  inst(unitBox, steelMat, elements);
  bar([MX, 4.7, MZ], [8.95, 1.1, -9.2], 0.012, wireMat, true);
  bar([MX, 4.7, MZ], [5.6, 1.1, -12.95], 0.012, wireMat, true);
  bar([MX, 4.7, MZ], [8.95, 1.1, -12.95], 0.012, wireMat, true);
  const beaconBase = new THREE.Color(PAL.orange.bright);
  const beaconMat = glow(PAL.orange.bright, 2.8);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 8), beaconMat);
  beacon.position.set(MX, 6.08, MZ); b.add(beacon);
  deco([0.12, 0.03, 0.12], [MX, 6.0, MZ], darkSteelMat, { shadow: false });
  const beaconLight = b.point(PAL.orange.bright, 3.6, [MX, 6.1, MZ], { distance: 14, decay: 1.8 });

  /* ---------------------------------------------------------------- */
  /* East: city sodium glow rising past the parapet (light 2)          */
  /* ---------------------------------------------------------------- */
  b.spot(PAL.orange.bright, 6.5, [10.6, 0.5, -2.5], [3.5, 3.0, -5], { angle: 1.0, penumbra: 1, distance: 18, decay: 1.4 });

  /* ---------------------------------------------------------------- */
  /* East, south half: somebody's garden, a stool to smoke on          */
  /* ---------------------------------------------------------------- */
  const SHX = 8.66, SHZ = 6.9;
  deco([0.4, 0.035, 1.5], [SHX, 0.8825, SHZ], woodMat);
  deco([0.4, 0.035, 1.5], [SHX, 0.45, SHZ], woodMat);
  for (const dx of [-0.18, 0.18]) for (const dz of [-0.72, 0.72]) deco([0.03, 0.9, 0.03], [SHX + dx, 0.45, SHZ + dz], darkSteelMat);
  b.collider(SHX - 0.2, HX - 0.12, SHZ - 0.75, SHZ + 0.75, 'shelf');
  const tufts = [];
  const pot = (x, y, z, rad, m) => {
    cyl(rad, rad * 1.5, [x, y + rad * 0.75, z], m, null, potGeo);
    for (let k = 0; k < 4; k++) {
      const h = 0.16 + r() * 0.12;
      tufts.push({ p: [x + (r() - 0.5) * rad, y + rad * 1.5 + h / 2 - 0.02, z + (r() - 0.5) * rad], s: [0.03, h, 0.03], r: [(r() - 0.5) * 0.4, 0, (r() - 0.5) * 0.4] });
    }
  };
  pot(SHX, 0.9, 7.15, 0.09, brickMat); pot(SHX + 0.02, 0.9, 7.45, 0.075, brickMat);
  pot(SHX, 0.4675, 6.45, 0.1, brickMat); pot(SHX - 0.03, 0.4675, 6.85, 0.085, plasticVioletMat); pot(SHX + 0.02, 0.4675, 7.3, 0.1, brickMat);
  // foam-box planters along the south parapet
  const foam = [], soil = [];
  for (let k = 0; k < 4; k++) {
    const x = 3.3 + k * 0.85;
    foam.push({ p: [x, 0.15, 12.55], s: [0.7, 0.3, 0.42] });
    soil.push({ p: [x, 0.295, 12.55], s: [0.62, 0.02, 0.34] });
    for (let t = 0; t < 6; t++) {
      const h = 0.2 + r() * 0.14;
      tufts.push({ p: [x - 0.25 + t * 0.1, 0.3 + h / 2, 12.55 + (r() - 0.5) * 0.22], s: [0.035, h, 0.035], r: [(r() - 0.5) * 0.3, 0, (r() - 0.5) * 0.3] });
    }
  }
  inst(unitBox, foamMat, foam, true);
  inst(unitBox, soilMat, soil);
  inst(tuftGeo, leafMat, tufts);
  b.collider(2.9, 6.25, 12.3, HZ, 'planters');
  // watering can
  cyl(0.11, 0.24, [7.0, 0.12, 12.4], mat({ color: PAL.green.deep, rough: 0.5 }));
  bar([7.08, 0.12, 12.4], [7.36, 0.3, 12.34], 0.03, mat({ color: PAL.green.deep, rough: 0.5 }), true);
  // plastic stool, turned to face the city, with a jar ashtray; an enamel mug left on the coping
  const ST = [7.75, 2.5], SA = 0.55;
  deco([0.3, 0.03, 0.3], [ST[0], 0.435, ST[1]], plasticOrangeMat, { rotY: SA });
  for (const [dx, dz] of [[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]]) {
    const x = ST[0] + dx * Math.cos(SA) + dz * Math.sin(SA), z = ST[1] - dx * Math.sin(SA) + dz * Math.cos(SA);
    bar([ST[0] + (x - ST[0]) * 1.25, 0, ST[1] + (z - ST[1]) * 1.25], [x, 0.42, z], 0.03, plasticOrangeMat);
  }
  b.collider(ST[0] - 0.2, ST[0] + 0.2, ST[1] - 0.2, ST[1] + 0.2, 'stool');
  cyl(0.04, 0.1, [ST[0] + 0.03, 0.5, ST[1] - 0.02], jarMat);
  cyl(0.034, 0.03, [ST[0] + 0.03, 0.466, ST[1] - 0.02], soilMat);
  cyl(0.042, 0.085, [HX - 0.02, 1.1425, 2.9], enamelMat);

  /* ---------------------------------------------------------------- */
  /* Animation: sheets breathe, the beacon pulses, one letter buzzes   */
  /* ---------------------------------------------------------------- */
  const buzz = neon[2], buzzBase = buzz.color.clone();
  b.onUpdate((dt, t) => {
    for (let i = 0; i < sheets.length; i++) {
      const s = sheets[i];
      s.mesh.rotation.x = s.amp * Math.sin(t * 0.7 + s.phase) + s.amp * 0.4 * Math.sin(t * 1.9 + s.phase * 2.3);
      s.mesh.rotation.y = 0.012 * Math.sin(t * 0.45 + s.phase);
    }
    // 1 s on, 2 s off, with a short filament ramp
    const ph = t % 3;
    const k = ph < 1 ? Math.min(1, ph / 0.08) : Math.max(0, 1 - (ph - 1) / 0.25);
    beaconLight.intensity = 3.6 * k;
    beaconMat.color.copy(beaconBase).multiplyScalar(0.25 + 2.6 * k);
    // the letter next to the dead one is on its way out
    const f = Math.sin(t * 31) * Math.sin(t * 7.3) > 0.82 ? 0.55 : 1;
    buzz.color.copy(buzzBase).multiplyScalar(f);
    poolMat.color.copy(poolBase).multiplyScalar(1 + 0.06 * Math.sin(t * 0.5));
  });

  return b.finish({
    env: {
      fog: FOG, fogDensity: FOG_D,
      ambient: PAL.violet.mid, ambientGround: PAL.orange.deep, ambientIntensity: 1.5,
      background: FOG,
      // brightest band of the dusk sky, from the west at 15° elevation (art bible light 1)
      sky: { color: PAL.violet.bright, intensity: 2.2, from: [-58, 15.5, 6] },
      exposure: 0.85,
    },
    door,
    bounds: { minX: -HX, maxX: HX, minZ: -HZ, maxZ: HZ },
    thingSpots: [
      { pos: [SHX - 0.02, 0.9, 6.42] },          // garden shelf, top board
      { pos: [AC_X, 0.77, 6.0] },                // top of the second A/C unit
    ],
    wish: { signPos: [POST_E, 1.5, LINE_C + 0.08], signRotY: 0, spot: [POST_E, 0.85, 2.5] },
    resident: { pos: [-5.0, 0, 3.9], yaw: Math.PI },
  });
}
