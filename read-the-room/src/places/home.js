/**
 * home — 家，03:47. A one-room city flat: entry hall with the front door and
 * the console (玄关台) at +Z, opening into a living/kitchen room toward -Z.
 * Dominant orange (tungsten), secondary violet (window, CRT), accent green
 * (appliance displays). Four pieces of furniture hide doorways that the game
 * annexes to other places: bathroom door, wardrobe, fridge, balcony door.
 */
import * as THREE from 'three';
import { PAL, TEX, mat, glow, sign, textTexture, canvasTexture, PlaceBuilder, DOOR } from '../engine/kit.js';

const H = 2.6;

/** @returns {object} PlaceDef with extra.console, extra.annex, extra.transom, extra.microwave, extra.spots */
export function build() {
  const b = new PlaceBuilder('home');

  /* ---------- materials ---------- */
  const floorTex = TEX.wood({ base: '#8a5a34', dark: '#3a2313', planks: 8 });
  const mFloorHall = mat({ map: PlaceBuilder.tiled(floorTex, 2, 1), rough: 0.55 });
  const mFloor = mat({ map: PlaceBuilder.tiled(floorTex, 3, 3), rough: 0.55 });
  const plaster = TEX.plaster({ base: '#d9cbbb', stain: '#bfae9a' });
  const mWall = mat({ map: plaster, color: '#e6d8c8', rough: 0.9 });
  const mCeil = mat({ map: plaster, color: '#bdb0a2', rough: 0.95 });
  const mSkirt = mat({ color: PAL.orange.deep, rough: 0.6 });
  const mWood = mat({ color: PAL.orange.mid, map: TEX.wood({ base: '#9a6234', planks: 3 }), rough: 0.6 });
  const mWoodDark = mat({ color: '#6a4424', map: TEX.wood({ base: '#7a4c28', planks: 3, seed: 31 }), rough: 0.6 });
  const mEnamel = mat({ color: PAL.n.paper, rough: 0.3, metal: 0.1 });
  const mSteel = mat({ color: PAL.n.tile, rough: 0.35, metal: 0.85 });
  const mDark = mat({ color: PAL.n.ink, rough: 0.5 });
  const mFabric = mat({ color: PAL.violet.deep, rough: 1 });
  const mSheet = mat({ color: '#b9a999', rough: 1 });
  const mTile = mat({ map: PlaceBuilder.tiled(TEX.tiles({ base: PAL.n.tile, grout: PAL.n.concrete, n: 8 }), 2, 1), rough: 0.35 });

  /* ---------- shell ---------- */
  // hall: x ∈ [-0.7, 0.7], z ∈ [0, 3.4]; living: x ∈ [-2.6, 2.2], z ∈ [-5.4, 0]
  b.floor(1.4, 3.4, mFloorHall, { cx: 0, cz: 1.7 });
  b.floor(4.8, 5.4, mFloor, { cx: -0.2, cz: -2.7 });
  b.ceiling(1.4, 3.4, mCeil, { y: H, cx: 0, cz: 1.7 });
  b.ceiling(4.8, 5.4, mCeil, { y: H, cx: -0.2, cz: -2.7 });

  const front = b.doorWall({ at: [0, 3.52], facing: 'z-', span: [-0.82, 0.82], h: H, mat: mWall });
  b.wall(-0.82, 0, -0.82, 3.52, H, mWall); // hall, console side
  b.wall(0.82, 0, 0.82, 3.52, H, mWall); // hall, shoe-rack side
  b.wall(-2.72, 0.12, -0.82, 0.12, H, mWall); // living south wall, west part
  b.wall(0.82, 0.12, 2.32, 0.12, H, mWall); // living south wall, east part
  b.wall(-2.72, 0.12, -2.72, -5.52, H, mWall); // west (kitchen) wall
  const bath = b.doorWall({ at: [2.32, -0.7], facing: 'x-', span: [-5.52, 0.12], h: H, mat: mWall, w: 0.7, doorH: 2.0 });
  const balcony = b.doorWall({ at: [0.95, -5.52], facing: 'z+', span: [-2.72, 2.32], h: H, mat: mWall, w: 0.8, doorH: 2.05 });

  // skirting
  for (const [x1, z1, x2, z2] of [[-2.6, -5.4, -2.6, 0], [-2.6, -5.4, 0.5, -5.4], [1.4, -5.4, 2.2, -5.4], [2.2, -5.4, 2.2, -1.1]]) {
    const alongX = z1 === z2; const len = alongX ? x2 - x1 : z2 - z1;
    b.box({ size: alongX ? [len, 0.1, 0.02] : [0.02, 0.1, len], pos: [(x1 + x2) / 2, 0.05, (z1 + z2) / 2], mat: mSkirt, collide: false, shadow: false });
  }

  /* ---------- entry: console, lamp, transom, shoe rack ---------- */
  // console against the hall's -x wall
  const CX = -0.7 + 0.175, CZ = 2.05;
  b.box({ size: [0.35, 0.04, 1.2], pos: [CX, 0.83, CZ], mat: mWood });
  b.box({ size: [0.33, 0.14, 1.16], pos: [CX, 0.74, CZ], mat: mWoodDark, collide: false });
  for (const dz of [-0.56, 0.56]) for (const dx of [-0.14, 0.14]) b.box({ size: [0.035, 0.81, 0.035], pos: [CX + dx, 0.405, CZ + dz], mat: mWoodDark, collide: false });
  b.collider(-0.7, -0.35, CZ - 0.6, CZ + 0.6);
  // three slot marks: shallow brass-ringed felt pads
  const slots = [];
  const padMat = mat({ color: PAL.green.deep, rough: 1 });
  const ringMat = mat({ color: PAL.orange.bright, metal: 0.9, rough: 0.35 });
  for (let i = 0; i < 3; i++) {
    const z = CZ + 0.34 - i * 0.3;
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.004, 32), padMat);
    pad.position.set(CX + 0.01, 0.852, z); b.add(pad);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.108, 0.005, 8, 40), ringMat);
    ring.rotation.x = Math.PI / 2; ring.position.set(CX + 0.01, 0.853, z); b.add(ring);
    slots.push({ pos: [CX + 0.01, 0.854, z], pad });
  }
  // paper-shade lamp at the far (room) end of the console: light 1, the key
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.2, 20, 1, true), glow(PAL.orange.glow, 1.05));
  shade.material.side = THREE.DoubleSide;
  shade.position.set(CX, 1.13, CZ - 0.5); b.add(shade);
  const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.05, 0.2, 12), mSteel);
  lampBase.position.set(CX, 0.95, CZ - 0.5); b.add(lampBase);
  const lamp = b.point(PAL.orange.glow, 2.4, [CX + 0.16, 1.22, CZ - 0.5], { distance: 9, decay: 1.5, shadow: true });

  // transom: the door's reading display
  const paneMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(PAL.orange.mid) });
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.35), paneMat);
  pane.position.set(0, 2.275, 3.395); pane.rotation.y = Math.PI; b.add(pane);
  const wires = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.35), new THREE.MeshBasicMaterial({
    map: canvasTexture(256, (ctx, s) => {
      ctx.clearRect(0, 0, s, s); ctx.strokeStyle = 'rgba(18,15,21,0.55)'; ctx.lineWidth = 1.5;
      for (let i = -s; i < s * 2; i += 20) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + s, s); ctx.stroke(); ctx.beginPath(); ctx.moveTo(i + s, 0); ctx.lineTo(i, s); ctx.stroke(); }
    }, [3, 1]), transparent: true,
  }));
  wires.position.set(0, 2.275, 3.39); wires.rotation.y = Math.PI; b.add(wires);
  const stripMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(PAL.n.ink) });
  const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.04), stripMat);
  strip.position.set(0, 2.12, 3.388); strip.rotation.y = Math.PI; b.add(strip);
  const tFrame = mat({ color: PAL.orange.deep, rough: 0.6 });
  for (const [w, h, x, y] of [[0.98, 0.04, 0, 2.47], [0.04, 0.39, -0.47, 2.275], [0.04, 0.39, 0.47, 2.275]]) b.box({ size: [w, h, 0.03], pos: [x, y, 3.385], mat: tFrame, collide: false, shadow: false });
  const transomLight = b.point(PAL.orange.mid, 0.9, [0, 2.2, 2.9], { distance: 5, decay: 1.6 });
  // dot-matrix reading strip on the wall beside the door, at eye height, facing the hall
  const readingTex = textTexture([{ text: '', size: 40 }], { w: 512, h: 128, bg: PAL.n.ink });
  const reading = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.155), new THREE.MeshBasicMaterial({ map: readingTex, color: new THREE.Color(1.5, 1.5, 1.5) }));
  reading.position.set(-0.7 + 0.022, 1.62, CZ + 0.02); reading.rotation.y = Math.PI / 2; b.add(reading);
  b.box({ size: [0.02, 0.185, 0.65], pos: [-0.695, 1.62, CZ + 0.02], mat: mDark, collide: false, shadow: false });

  // shoe rack on the other wall, further into the flat
  b.box({ size: [0.28, 0.03, 0.8], pos: [0.56, 0.5, 0.75], mat: mWood, collide: false });
  b.box({ size: [0.28, 0.03, 0.8], pos: [0.56, 0.22, 0.75], mat: mWood, collide: false });
  for (const dz of [-0.38, 0.38]) b.box({ size: [0.28, 0.5, 0.03], pos: [0.56, 0.25, 0.75 + dz], mat: mWoodDark, collide: false });
  b.collider(0.42, 0.7, 0.35, 1.15);
  const slipper = mat({ color: PAL.green.mid, rough: 1 });
  for (const dz of [-0.09, 0.07]) b.box({ size: [0.22, 0.05, 0.09], pos: [0.56, 0.26, 0.6 + dz], mat: slipper, collide: false, rotY: dz > 0 ? 0.12 : 0 });
  // fuse box, light switch, faded 福 on the door side wall
  b.box({ size: [0.03, 0.3, 0.4], pos: [0.69, 1.9, 2.4], mat: mEnamel, collide: false });
  b.lamp(PAL.orange.glow, [0.012, 0.02, 0.012], [0.69, 1.3, 1.5], 3);
  b.box({ size: [0.012, 0.12, 0.08], pos: [0.695, 1.3, 1.5], mat: mEnamel, collide: false, shadow: false });

  /* ---------- kitchen along the west wall ---------- */
  b.box({ size: [0.6, 0.86, 2.3], pos: [-2.3, 0.43, -1.45], mat: mWoodDark });
  b.box({ size: [0.64, 0.04, 2.34], pos: [-2.3, 0.88, -1.45], mat: mat({ color: PAL.n.putty, map: TEX.terrazzo({ base: PAL.n.putty }), rough: 0.5 }), collide: false });
  b.box({ size: [0.02, 0.6, 2.34], pos: [-2.59, 1.2, -1.45], mat: mTile, collide: false, shadow: false }); // splashback
  b.box({ size: [0.42, 0.012, 0.5], pos: [-2.3, 0.905, -0.75], mat: mDark, collide: false }); // hob
  for (const dz of [-0.11, 0.11]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.008, 6, 24), mSteel); r.rotation.x = Math.PI / 2; r.position.set(-2.3, 0.915, -0.75 + dz); b.add(r); }
  b.box({ size: [0.5, 0.12, 0.6], pos: [-2.35, 1.72, -0.75], mat: mSteel, collide: false }); // range hood
  b.box({ size: [0.2, 0.76, 0.2], pos: [-2.5, 2.2, -0.75], mat: mSteel, collide: false });
  b.lamp(PAL.orange.glow, [0.1, 0.012, 0.06], [-2.33, 1.655, -0.75], 3);
  b.spot(PAL.orange.bright, 7, [-2.33, 1.64, -0.75], [-1.9, 0.6, -1.2], { angle: 1.15, penumbra: 0.9, distance: 6, decay: 1.4 });
  b.box({ size: [0.55, 0.5, 2.3], pos: [-2.32, 2.05, -1.45], mat: mWoodDark, collide: false }); // wall cupboards
  // sink
  b.box({ size: [0.4, 0.02, 0.5], pos: [-2.3, 0.9, -2.2], mat: mSteel, collide: false });
  const tap = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.01, 8, 16, Math.PI), mSteel); tap.position.set(-2.5, 1.0, -2.2); tap.rotation.y = Math.PI / 2; b.add(tap);

  // microwave on the counter: light 6
  const MW = { x: -2.33, y: 0.9, z: -1.55 };
  b.box({ size: [0.36, 0.28, 0.5], pos: [MW.x, MW.y + 0.14, MW.z], mat: mEnamel, collide: false });
  const mwDoor = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.22, 0.33), mat({ color: PAL.n.ink, rough: 0.2, emissive: PAL.green.deep, emissiveIntensity: 0.6 }));
  mwDoor.position.set(MW.x + 0.186, MW.y + 0.14, MW.z + 0.065); b.add(mwDoor);
  const mwDisplayTex = textTexture([{ text: '03:47', size: 84, color: PAL.green.glow, font: 'ui-monospace,Menlo,monospace' }], { w: 256, h: 128, bg: PAL.n.ink });
  const mwDisplay = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.05), new THREE.MeshBasicMaterial({ map: mwDisplayTex, color: new THREE.Color(2, 2, 2) }));
  mwDisplay.position.set(MW.x + 0.1815, MW.y + 0.21, MW.z - 0.18); mwDisplay.rotation.y = Math.PI / 2; b.add(mwDisplay);
  const mwLight = { intensity: 0 }; // emissive only at rest; the door glows while heating

  // fridge: front panel is a doorWall so the doorway can be annexed (konbini)
  const fridge = b.doorWall({ at: [-2.02, -3.2], facing: 'x+', span: [-3.6, -2.8], h: 1.9, mat: mEnamel, w: 0.7, doorH: 1.84 });
  b.box({ size: [0.46, 1.9, 0.8], pos: [-2.37, 0.95, -3.2], mat: mEnamel, collide: true });
  b.box({ size: [0.7, 0.03, 0.82], pos: [-2.25, 1.915, -3.2], mat: mEnamel, collide: false });

  /* ---------- far wall: window with curtain; balcony door is in the wall ---------- */
  const cityTex = canvasTexture(512, (ctx, s) => {
    const g = ctx.createLinearGradient(0, 0, 0, s);
    g.addColorStop(0, PAL.violet.deep); g.addColorStop(0.55, PAL.violet.mid); g.addColorStop(0.8, PAL.orange.deep); g.addColorStop(1, PAL.n.ink);
    ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
    let seed = 9; const r = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let layer = 0; layer < 3; layer++) {
      let x = -20;
      while (x < s) {
        const w = 30 + r() * 60, h = 120 + r() * 220 - layer * 30;
        ctx.fillStyle = ['#2a1a40', '#1c1230', '#120F15'][layer]; ctx.fillRect(x, s - h, w, h);
        for (let wy = s - h + 8; wy < s - 6; wy += 12) for (let wx = x + 5; wx < x + w - 6; wx += 9) {
          if (r() > 0.22 + layer * 0.05) continue;
          ctx.fillStyle = r() < 0.82 ? PAL.orange.glow : r() < 0.6 ? PAL.green.glow : PAL.violet.glow;
          ctx.globalAlpha = 0.35 + r() * 0.6; ctx.fillRect(wx, wy, 4, 5); ctx.globalAlpha = 1;
        }
        x += w + r() * 14;
      }
    }
  });
  cityTex.wrapS = cityTex.wrapT = THREE.ClampToEdgeWrapping;
  const windowMat = new THREE.MeshBasicMaterial({ map: cityTex, color: new THREE.Color(1.25, 1.25, 1.25) });
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), windowMat);
  win.position.set(-1.2, 1.6, -5.395); b.add(win);
  const mFrame = mat({ color: PAL.n.concrete, rough: 0.5, metal: 0.4 });
  for (const [w, h, x, y] of [[1.5, 0.05, -1.2, 2.32], [1.5, 0.05, -1.2, 0.88], [0.05, 1.45, -1.93, 1.6], [0.05, 1.45, -0.47, 1.6], [0.035, 1.4, -1.2, 1.6]]) b.box({ size: [w, h, 0.05], pos: [x, y, -5.375], mat: mFrame, collide: false, shadow: false });
  for (let i = 0; i < 9; i++) b.box({ size: [0.012, 1.4, 0.012], pos: [-1.84 + i * 0.16, 1.6, -5.385], mat: mDark, collide: false, shadow: false }); // security grille
  b.box({ size: [1.5, 0.03, 0.2], pos: [-1.2, 0.87, -5.3], mat: mWood, collide: false }); // sill
  const curtain = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 1.6, 12, 1), mat({ color: PAL.violet.glow, rough: 1, opacity: 0.4, side: THREE.DoubleSide }));
  { const p = curtain.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 26) * 0.025); curtain.geometry.computeVertexNormals(); }
  curtain.position.set(-1.62, 1.58, -5.3); b.add(curtain);
  b.box({ size: [1.7, 0.025, 0.025], pos: [-1.2, 2.4, -5.3], mat: mSteel, collide: false, shadow: false });
  b.spot(PAL.violet.bright, 6, [-1.2, 1.9, -5.3], [-0.6, 0, -2.6], { angle: 0.85, penumbra: 0.9, distance: 9, decay: 1.4 });

  /* ---------- living: TV cabinet, bed, nightstand, low table, rack, stool ---------- */
  b.box({ size: [1.2, 0.42, 0.42], pos: [-1.35, 0.21, -0.22], mat: mWoodDark });
  b.box({ size: [0.5, 0.42, 0.4], pos: [-1.35, 0.63, -0.24], mat: mat({ color: PAL.n.concrete, rough: 0.5 }), collide: false }); // CRT body
  const crtMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(PAL.violet.glow) });
  crtMat.map = canvasTexture(128, (ctx, s) => { let k = 5; for (let y = 0; y < s; y += 2) for (let x = 0; x < s; x += 2) { k = (k * 16807) % 2147483647; const v = 90 + (k % 150); ctx.fillStyle = `rgb(${v},${v},${v})`; ctx.fillRect(x, y, 2, 2); } }, [1, 1]);
  const crt = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.31), crtMat); crt.position.set(-1.35, 0.64, -0.445); crt.rotation.y = Math.PI; b.add(crt);
  const crtLight = b.point(PAL.violet.glow, 1.1, [-1.35, 0.66, -0.8], { distance: 5, decay: 1.7 });
  b.onUpdate((dt, t) => {
    const f = 0.8 + 0.2 * Math.sin(t * 61) * Math.sin(t * 17.3);
    crtLight.intensity = 1.1 * f; crtMat.color.set(PAL.violet.glow).multiplyScalar(1.4 * f);
    crtMat.map.offset.set(((t * 13) % 1), ((t * 7.7) % 1));
  });

  // bed against the east wall
  b.box({ size: [1.2, 0.3, 2.0], pos: [1.6, 0.17, -2.5], mat: mWoodDark });
  b.box({ size: [1.16, 0.16, 1.96], pos: [1.6, 0.4, -2.5], mat: mSheet, collide: false });
  b.box({ size: [1.2, 0.1, 1.2], pos: [1.6, 0.5, -2.85], mat: mFabric, collide: false, rotY: 0.02 }); // duvet, thrown back
  b.box({ size: [0.6, 0.1, 0.36], pos: [1.62, 0.53, -1.75], mat: mSheet, collide: false, rotY: -0.1 });
  b.box({ size: [1.24, 0.75, 0.05], pos: [1.6, 0.55, -1.48], mat: mWoodDark, collide: false });
  // nightstand (alarm clock) with a small bedside bulb: the living room's warm key
  b.lamp(PAL.orange.glow, [0.05, 0.07, 0.05], [0.9, 0.56, -1.82], 1.6);
  b.point(PAL.orange.glow, 2.6, [0.86, 0.72, -1.9], { distance: 7, decay: 1.5 });
  b.box({ size: [0.4, 0.5, 0.36], pos: [0.78, 0.25, -1.72], mat: mWood });
  // low table on a rug (goldfish bowl)
  b.floor(1.6, 1.1, mat({ color: PAL.violet.mid, map: TEX.wallpaper({ base: PAL.violet.deep, motif: PAL.orange.mid }), rough: 1 }), { y: 0.006, cx: -0.5, cz: -2.9 });
  b.box({ size: [0.8, 0.04, 0.5], pos: [-0.5, 0.4, -2.9], mat: mWood });
  for (const dx of [-0.34, 0.34]) for (const dz of [-0.2, 0.2]) b.box({ size: [0.04, 0.38, 0.04], pos: [-0.5 + dx, 0.19, -2.9 + dz], mat: mWoodDark, collide: false });
  // folding drying rack near the balcony door (single sock)
  const rackMat = mSteel;
  for (const dx of [-0.3, 0.3]) { b.box({ size: [0.015, 1.0, 0.015], pos: [-0.05 + dx, 0.5, -4.75], mat: rackMat, collide: false, rotY: 0 }); }
  for (let i = 0; i < 5; i++) b.box({ size: [0.6, 0.01, 0.01], pos: [-0.05, 1.0, -4.95 + i * 0.1], mat: rackMat, collide: false, shadow: false });
  b.box({ size: [0.62, 0.015, 0.44], pos: [-0.05, 0.99, -4.75], mat: mat({ color: PAL.n.tile, opacity: 0.25 }), collide: false, shadow: false });
  b.collider(-0.38, 0.28, -4.98, -4.52);
  // stool by the window (potted plant)
  b.box({ size: [0.32, 0.03, 0.32], pos: [-2.2, 0.45, -4.9], mat: mat({ color: PAL.green.mid, rough: 0.5 }) });
  for (const dx of [-0.12, 0.12]) for (const dz of [-0.12, 0.12]) b.box({ size: [0.025, 0.44, 0.025], pos: [-2.2 + dx, 0.22, -4.9 + dz], mat: mSteel, collide: false });
  // wall calendar without numbers, and a clock that reads 03:47
  b.sign([{ text: '　月', size: 60, color: PAL.orange.deep }, { text: '· · · · · · ·', size: 34, color: PAL.n.concrete }, { text: '· · · · · · ·', size: 34, color: PAL.n.concrete }], { width: 0.3, height: 0.42, bg: PAL.n.paper, pos: [1.5, 1.55, 0.0 - 0.004], rotY: Math.PI });
  const clock = b.sign([{ text: '03:47', size: 150, color: PAL.green.glow, font: 'ui-monospace,Menlo,monospace' }], { width: 0.3, height: 0.12, bg: PAL.n.ink, lit: true, strength: 1.8, pos: [-1.35, 1.25, -0.004], rotY: Math.PI });
  b.onUpdate((dt, t) => { clock.material.color.setScalar(t % 1 < 0.5 ? 1.8 : 1.45); });

  // wardrobe: front is a doorWall (platform)
  const wardrobe = b.doorWall({ at: [1.5, -4.45], facing: 'x-', span: [-5.0, -3.9], h: 2.1, mat: mWoodDark, w: 0.8, doorH: 1.9 });
  b.box({ size: [0.58, 2.1, 1.1], pos: [1.91, 1.05, -4.45], mat: mWoodDark, collide: true });

  /* ---------- seams that light up when a doorway is annexed ---------- */
  const seam = (anchor, color) => {
    const g = new THREE.Group();
    g.position.copy(anchor.position); g.rotation.y = anchor.yaw;
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(2.4) });
    const t = 0.012;
    const mk = (w, h, x, y) => { const s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); s.position.set(x, y, 0.004); g.add(s); };
    mk(t, anchor.h, -anchor.w / 2 - t, anchor.h / 2); mk(t, anchor.h, anchor.w / 2 + t, anchor.h / 2); mk(anchor.w + 2 * t, t, 0, anchor.h + t); mk(anchor.w, t * 1.5, 0, 0.008);
    g.visible = false; b.add(g);
    return g;
  };

  return b.finish({
    env: { fog: '#2A1D16', fogDensity: 0.03, ambient: '#8a5a34', ambientGround: '#2A1D16', ambientIntensity: 1.1, background: '#2A1D16' },
    door: front,
    bounds: { minX: -2.6, maxX: 2.2, minZ: -5.4, maxZ: 3.4 },
    spawn: { x: 0.9, z: -2.6, yaw: -2.2 },
    thingSpots: [],
    extra: {
      console: { slots, readingTex, reading },
      transom: { paneMat, stripMat, light: transomLight },
      lamp,
      windowMat,
      microwave: { door: mwDoor, light: mwLight, displayTex: mwDisplayTex, out: [MW.x, MW.y + 0.283, MW.z] },
      /** where each home thing starts: surface tops */
      spots: {
        umbrella: [0.56, 0.515, 0.86], kettle: [-2.28, 0.9, -1.12], 'cup-noodles': [-2.22, 0.9, -1.95],
        'single-sock': [-0.05, 1.0, -4.74], 'goldfish-bowl': [-0.5, 0.42, -2.9], 'alarm-clock': [0.78, 0.5, -1.72],
        'potted-plant': [-2.2, 0.465, -4.9], radio: [-1.75, 0.42, -0.22],
      },
      annex: {
        'bathroom-door': { anchor: bath, seam: seam(bath, PAL.green.glow), leafColor: '#c9c0b2', frame: true },
        wardrobe: { anchor: wardrobe, seam: seam(wardrobe, PAL.violet.glow), leafColor: '#5c3a1f', frame: false },
        fridge: { anchor: fridge, seam: seam(fridge, PAL.orange.glow), leafColor: PAL.n.paper, frame: false },
        'balcony-door': { anchor: balcony, seam: seam(balcony, PAL.violet.glow), leafColor: '#4a4650', frame: true },
      },
    },
  });
}
