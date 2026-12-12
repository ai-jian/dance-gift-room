/**
 * unnamed — 还没有名字的地方. Where the door goes when it cannot read the
 * sentence: a fogged plaza of lamp posts where the thing itself stands
 * building-sized. 70 % neutral; the three hues appear only as three lamps
 * that cast three coloured shadows of the thing. A slab of your own hallway
 * wall, with the door in it, stands alone on the paving.
 */
import * as THREE from 'three';
import { PAL, TEX, mat, glow, canvasTexture, PlaceBuilder } from '../engine/kit.js';

const THING_AT = new THREE.Vector3(0, 0, -24);

/** @returns {object} PlaceDef with extra.setThing(model) */
export function build() {
  const b = new PlaceBuilder('unnamed');

  // paving whose joints all bend toward the thing
  const paving = canvasTexture(1024, (ctx, s) => {
    ctx.fillStyle = PAL.n.putty; ctx.fillRect(0, 0, s, s);
    let k = 3; const r = () => ((k = (k * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 9000; i++) { ctx.fillStyle = r() < 0.5 ? PAL.n.concrete : PAL.n.tile; ctx.globalAlpha = 0.12 + r() * 0.2; ctx.fillRect(r() * s, r() * s, 1 + r() * 2, 1 + r() * 2); }
    ctx.globalAlpha = 0.5; ctx.strokeStyle = PAL.n.concrete; ctx.lineWidth = 1.6;
    const cx = s / 2, cy = s / 2;
    for (let a = 0; a < 72; a++) { const t = (a / 72) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(cx + Math.cos(t) * 14, cy + Math.sin(t) * 14); ctx.lineTo(cx + Math.cos(t) * s, cy + Math.sin(t) * s); ctx.stroke(); }
    for (let rr = 14; rr < s * 0.75; rr *= 1.16) { ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke(); }
    ctx.globalAlpha = 1;
  });
  paving.wrapS = paving.wrapT = THREE.ClampToEdgeWrapping;
  b.floor(180, 180, mat({ map: paving, rough: 0.9 }), { cx: THING_AT.x, cz: THING_AT.z });

  // the slab of hallway wall with the door in it
  const wallMat = mat({ map: TEX.plaster({ base: '#d9cbbb', stain: PAL.orange.deep }), color: '#e6d8c8', rough: 0.9 });
  const door = b.doorWall({ at: [0, 0.12], facing: 'z-', span: [-0.85, 0.85], h: 2.5, mat: wallMat });
  b.box({ size: [1.7, 0.1, 0.02], pos: [0, 0.05, -0.01], mat: mat({ color: PAL.orange.deep }), collide: false, shadow: false });
  b.point(PAL.orange.glow, 3.5, [0, 1.9, -0.7], { distance: 6, decay: 1.8 }); // light spilling from home
  b.lamp(PAL.orange.glow, [0.5, 0.03, 0.03], [0, 2.25, -0.02], 2.2);

  // lamp posts on a 9 m grid; three near the thing take the three hues
  const postMat = mat({ color: PAL.n.concrete, rough: 0.5, metal: 0.6 });
  const dimHead = glow(PAL.n.paper, 0.55);
  const poleGeo = new THREE.CylinderGeometry(0.06, 0.09, 4.5, 10);
  const headGeo = new THREE.BoxGeometry(0.7, 0.08, 0.22);
  const posts = [];
  for (let ix = -4; ix <= 4; ix++) for (let iz = -7; iz <= 2; iz++) {
    const x = ix * 9 + 4.5, z = iz * 9 - 3;
    if (Math.hypot(x - THING_AT.x, z - THING_AT.z) < 7) continue;
    posts.push([x, z]);
  }
  const poles = new THREE.InstancedMesh(poleGeo, postMat, posts.length);
  const heads = new THREE.InstancedMesh(headGeo, dimHead, posts.length);
  const m4 = new THREE.Matrix4();
  posts.forEach(([x, z], i) => {
    poles.setMatrixAt(i, m4.makeTranslation(x, 2.25, z)); heads.setMatrixAt(i, m4.makeTranslation(x, 4.5, z));
    b.collider(x - 0.1, x + 0.1, z - 0.1, z + 0.1);
  });
  b.add(poles); b.add(heads);
  const hued = [[-4.5, -12, PAL.orange], [4.5, -12, PAL.green], [-4.5, -30, PAL.violet]].map(([x, z, hue], i) => {
    b.lamp(hue.glow, [0.74, 0.1, 0.26], [x, 4.5, z], 2.6);
    return b.spot(hue.bright, 300, [x, 4.45, z], [THING_AT.x, 5, THING_AT.z], { angle: 1.0, penumbra: 0.7, distance: 60, decay: 1.5, shadow: i === 0 });
  });
  const under = b.point(PAL.violet.glow, 7, [THING_AT.x, 0.6, THING_AT.z + 5], { distance: 30, decay: 1.6 });

  // benches all facing the thing; a bus-stop pole with a blank sign; bollards
  const benchMat = mat({ color: PAL.n.asphalt, rough: 0.7 });
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.3; const x = THING_AT.x + Math.cos(a) * 14, z = THING_AT.z + Math.sin(a) * 14;
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = Math.atan2(THING_AT.x - x, THING_AT.z - z) + (i === 4 ? 2.4 : 0);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 0.4), benchMat); seat.position.y = 0.45;
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.4, 0.05), benchMat); back.position.set(0, 0.7, -0.2);
    const l1 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.45, 0.36), benchMat); l1.position.set(-0.65, 0.225, 0); const l2 = l1.clone(); l2.position.x = 0.65;
    g.add(seat, back, l1, l2); g.traverse((o) => { o.castShadow = true; }); b.add(g);
    b.collider(x - 0.6, x + 0.6, z - 0.6, z + 0.6);
  }
  b.box({ size: [0.07, 2.6, 0.07], pos: [3.2, 1.3, -5], mat: postMat });
  b.lamp(PAL.n.paper, [0.5, 0.5, 0.04], [3.2, 2.35, -5], 0.7);

  // the thing, building-sized
  const holder = new THREE.Group(); holder.position.copy(THING_AT); b.add(holder);
  const thingCollider = b.collider(THING_AT.x - 4, THING_AT.x + 4, THING_AT.z - 4, THING_AT.z + 4);
  let spin = null;

  /**
   * Stands a copy of a thing in the plaza, 14 m tall.
   * @param {THREE.Object3D} model a thing model with its base on y = 0
   * @param {string} [hueName] which hue the glow under it takes
   */
  function setThing(model, hueName = 'violet') {
    holder.clear();
    const copy = model.clone(true);
    copy.position.set(0, 0, 0); copy.rotation.set(0, 0.6, 0); copy.scale.setScalar(1);
    const box = new THREE.Box3().setFromObject(copy);
    const size = box.getSize(new THREE.Vector3());
    const k = 14 / Math.max(size.y, size.x * 0.6, size.z * 0.6, 0.01);
    copy.scale.setScalar(k);
    copy.position.y = -box.min.y * k;
    copy.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; } });
    holder.add(copy);
    const half = Math.max(size.x, size.z) * k * 0.5 + 0.4;
    thingCollider.minX = THING_AT.x - half; thingCollider.maxX = THING_AT.x + half; thingCollider.minZ = THING_AT.z - half; thingCollider.maxZ = THING_AT.z + half;
    under.color.set(PAL[hueName]?.glow ?? PAL.violet.glow);
    spin = copy;
  }
  b.onUpdate((dt) => { if (spin) spin.rotation.y += dt * 0.02; });

  return b.finish({
    env: { fog: '#726867', fogDensity: 0.034, ambient: '#B6C3BC', ambientGround: '#514B58', ambientIntensity: 0.6, background: '#726867', sky: { color: PAL.violet.glow, intensity: 0.28, from: [4, 30, 6] } },
    door,
    bounds: { minX: -34, maxX: 34, minZ: -62, maxZ: 12 },
    thingSpots: [],
    extra: { setThing, hued },
  });
}
