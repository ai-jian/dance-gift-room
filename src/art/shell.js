/**
 * The frame of the room: an American coin laundromat at 3 a.m. Four walls and
 * a ceiling, so the player is inside a real room, not looking into a cutaway.
 * The back wall is the storefront (a big plate-glass window and the glass
 * door friends come in through), front-loading washers line the left wall,
 * stacked dryers with warm tumbling windows line the right wall, fluorescent
 * panels light the ceiling, and the floor is checkered vinyl.
 *
 * Scale: one room unit is about 0.45 m, so a resident (about 0.8 units) is a
 * toy-sized thing that came alive, and the machines are their real size
 * around it.
 *
 * The returned object keeps the interface the rest of the art expects
 * (surface tints, sky, the window's world view, lights, blinking bulbs, the
 * door), so the vibes still transform this room.
 *
 * Implements design/art/art-bible.md (the room is always there) and the
 * 2026-12-12 decision: the room is a laundromat the player stands inside.
 */
import {
  BackSide, BoxGeometry, CircleGeometry, Color, CylinderGeometry, DirectionalLight, DoubleSide, ExtrudeGeometry,
  FrontSide, Group, HemisphereLight, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, PointLight, RepeatWrapping,
  ShaderMaterial, Shape, ShapeGeometry, SphereGeometry, TorusGeometry, Vector2,
} from 'three';
import { canvasTexture, glow, toon } from './kit.js';
import { createSurfaceUniforms, patchSurface } from './surfaceFx.js';
import { makeWorldView } from './worldView.js';

/**
 * The palette: desaturated neutrals carry the room, three hues 120° apart
 * accent it (orange h≈28°, green h≈148°, violet h≈268°), and every light
 * takes one of the three: fluorescent panels green, dryers and the street
 * lamp orange, the TV, the neon and the night violet.
 */
export const TRIAD = { orange: '#e8893a', green: '#3fae74', violet: '#7d5bd6' };

/** Where things are in the room (world units). Other art modules place themselves against these. */
export const LAYOUT = {
  backZ: -3.2,
  frontZ: 10.4,
  leftX: -6.2,
  rightX: 6.2,
  ceiling: 6.0,
  wallHeight: 6.0,
  wallEndX: 6.2,
  floorEndX: 6.2,
  mainWindow: { x: -1.9, y: 2.7, z: -3.14, w: 7.2, h: 4.3 },
  rug: { x: 0, z: 0.4 },
  washer: { w: 1.3, h: 2.0, d: 1.35 },
  dryer: { w: 1.45, h: 1.6, d: 1.45 },
};

const ROOM_W = LAYOUT.rightX - LAYOUT.leftX;
const ROOM_D = LAYOUT.frontZ - LAYOUT.backZ;

// ---------------------------------------------------------------- textures

/** Checkered vinyl tiles, a little worn. One texture repeat = 2 x 2 tiles. */
function floorTexture() {
  const t = canvasTexture(256, 256, (g) => {
    const a = '#d9d6cf';
    const b = '#5f6266';
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      g.fillStyle = (i + j) % 2 ? b : a;
      g.fillRect(i * 128, j * 128, 128, 128);
    }
    // scuffs
    for (let k = 0; k < 90; k++) {
      g.fillStyle = `rgba(60,50,40,${0.03 + (k % 5) * 0.01})`;
      const x = (k * 97) % 256; const y = (k * 61) % 256;
      g.fillRect(x, y, 2 + (k % 7), 1 + (k % 3));
    }
    g.fillStyle = 'rgba(0,0,0,0.12)';
    g.fillRect(0, 0, 256, 2); g.fillRect(0, 128, 256, 2);
    g.fillRect(0, 0, 2, 256); g.fillRect(128, 0, 2, 256);
  });
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(ROOM_W / 1.4, ROOM_D / 1.4);
  t.anisotropy = 8;
  return t;
}

/** Wall: glossy mint tile up to the dado line, painted cream above. The texture covers the whole wall height. */
function wallTexture(widthUnits) {
  const H = 1024;
  const t = canvasTexture(256, H, (g, w, h) => {
    g.fillStyle = '#dcd9d2'; g.fillRect(0, 0, w, h);
    const tileTop = h - (2.3 / LAYOUT.wallHeight) * h;
    g.fillStyle = '#b7d6c3'; g.fillRect(0, tileTop, w, h - tileTop);
    g.fillStyle = 'rgba(255,255,255,0.55)';
    const s = (0.32 / LAYOUT.wallHeight) * h;
    for (let y = h; y > tileTop; y -= s) g.fillRect(0, y - 2, w, 2);
    for (let x = 0; x < w; x += 64) g.fillRect(x, tileTop, 2, h - tileTop);
    g.fillStyle = '#2f7a54'; g.fillRect(0, tileTop - 10, w, 12);
    g.fillStyle = '#d6d3cc'; g.fillRect(0, 0, w, 14);
  });
  t.wrapS = RepeatWrapping;
  t.repeat.set(widthUnits / 4, 1);
  return t;
}

/** Ceiling: drop-ceiling acoustic tiles. */
function ceilingTexture() {
  const t = canvasTexture(256, 256, (g) => {
    g.fillStyle = '#e6e5e1'; g.fillRect(0, 0, 256, 256);
    for (let k = 0; k < 400; k++) {
      g.fillStyle = 'rgba(120,115,100,0.18)';
      g.fillRect((k * 53) % 256, (k * 131) % 256, 2, 2);
    }
    g.fillStyle = '#c4c3bf';
    g.fillRect(0, 0, 256, 5); g.fillRect(0, 0, 5, 256);
  });
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(ROOM_W / 1.4, ROOM_D / 1.4);
  return t;
}

/** A sign drawn on a canvas. */
function signTexture(w, h, draw) {
  return canvasTexture(w, h, (g) => draw(g, w, h));
}

/** The swirl of clothes behind a dryer's glass. */
function tumbleTexture(seed) {
  const cols = ['#e8893a', '#a58cf0', '#ffb877', '#ecebe6', '#6fcf9a', '#a58cf0', '#4a3a8a'];
  return canvasTexture(128, 128, (g) => {
    g.fillStyle = '#2a2622'; g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 14; i++) {
      const k = (seed * 7 + i * 13) % cols.length;
      g.fillStyle = cols[k];
      const a = (i / 14) * Math.PI * 2 + seed;
      const r = 20 + ((i * 37 + seed * 11) % 36);
      g.beginPath();
      g.ellipse(64 + Math.cos(a) * r, 64 + Math.sin(a) * r, 16 + (i % 4) * 5, 9 + (i % 3) * 4, a, 0, Math.PI * 2);
      g.fill();
    }
  });
}

// ---------------------------------------------------------------- sky (seen only through the glass)

const SKY_VERT = /* glsl */`
varying vec3 vDir;
void main() { vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;
const SKY_FRAG = /* glsl */`
varying vec3 vDir;
uniform vec3 uTopA; uniform vec3 uHorA; uniform vec3 uBotA;
uniform vec3 uTopB; uniform vec3 uHorB; uniform vec3 uBotB;
uniform vec2 uStars; uniform vec2 uClouds;
uniform float uMix; uniform float uTime;
float h2(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main() {
  vec3 d = normalize(vDir);
  vec3 top = mix(uTopA, uTopB, uMix), hor = mix(uHorA, uHorB, uMix), bot = mix(uBotA, uBotB, uMix);
  vec3 col = d.y > 0.0 ? mix(hor, top, smoothstep(0.0, 0.7, d.y)) : mix(hor, bot, smoothstep(0.0, -0.5, d.y));
  float stars = mix(uStars.x, uStars.y, uMix);
  vec2 sp = vec2(atan(d.z, d.x) * 3.0, d.y * 4.0);
  if (stars > 0.001) {
    vec2 g = sp * 9.0; vec2 id = floor(g); vec2 f = fract(g) - 0.5;
    float r = h2(id);
    float s = (1.0 - smoothstep(0.0, 0.05 + 0.1 * r, length(f))) * step(0.5, r);
    col += vec3(1.0, 0.96, 0.85) * s * stars * 1.4;
  }
  gl_FragColor = vec4(col, 1.0);
}
`;

// ---------------------------------------------------------------- the street outside

/**
 * What is outside the storefront: the building's dark facade (with the same
 * holes as the back wall, so the lit room shows through), a sidewalk, a wet
 * street with a lamp post, and dark buildings with a few lit windows across
 * the street. Seen on the title shot, from the street looking in.
 * @param {Shape} storefront The back wall's outline with its window and door holes.
 * @param {number} doorX
 */
function buildStreet(storefront, doorX) {
  const group = new Group();
  const L = LAYOUT;
  const facadeMat = toon('#2b2a30', { side: DoubleSide });
  const facade = new Mesh(new ShapeGeometry(storefront), facadeMat);
  facade.position.z = L.backZ - 0.22;
  facade.castShadow = true;
  facade.receiveShadow = true;
  group.add(facade);
  const add = (w, h, d, color, x, y, z, o = {}) => {
    const m = new Mesh(new BoxGeometry(w, h, d), o.glow ? glow(color, o.glow) : toon(color));
    m.position.set(x, y, z);
    m.castShadow = !o.glow && o.shadow !== false;
    m.receiveShadow = !o.glow;
    group.add(m);
    return m;
  };
  // the building around the shop: wider and taller than the room
  const fz = L.backZ - 0.45;
  add(1.6, 9.5, 0.5, '#1d1d22', L.leftX - 0.8, 4.75, fz);
  add(1.6, 9.5, 0.5, '#1d1d22', L.rightX + 0.8, 4.75, fz);
  add(ROOM_W + 3.2, 3.5, 0.5, '#1e1d24', 0, L.ceiling + 1.75, fz);
  add(ROOM_W + 3.4, 0.25, 0.8, '#34333a', 0, L.ceiling + 0.1, fz - 0.1);
  // sidewalk, curb, street
  const walk = add(40, 0.12, 4.2, '#5e5f63', 0, -0.06, L.backZ - 2.3);
  walk.castShadow = false;
  add(40, 0.2, 0.25, '#6a6b6f', 0, -0.05, L.backZ - 4.4, { shadow: false });
  const streetMat = new MeshStandardMaterial({ color: '#1c1c21', roughness: 0.32, metalness: 0 });
  const street = new Mesh(new PlaneGeometry(60, 16), streetMat);
  street.rotation.x = -Math.PI / 2;
  street.position.set(0, -0.12, L.backZ - 12.5);
  street.receiveShadow = true;
  group.add(street);
  add(40, 0.12, 3.5, '#404145', 0, -0.06, L.backZ - 22.2, { shadow: false });
  // lamp post on the corner
  const lx = -9.5; const lz = L.backZ - 4.0;
  add(0.16, 7.2, 0.16, '#24262a', lx, 3.6, lz);
  add(0.9, 0.12, 0.12, '#24262a', lx + 0.4, 7.15, lz);
  const head = new Mesh(new SphereGeometry(0.22, 14, 10), glow('#ffb877', 2.2));
  head.position.set(lx + 0.8, 6.95, lz);
  group.add(head);
  const lampLight = new PointLight('#ff9a3c', 160, 22, 1.6);
  lampLight.position.set(lx + 0.8, 6.7, lz);
  // the block across the street, dark, with a few windows lit at 3 a.m.
  const rand = (() => { let a = 7; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
  const across = L.backZ - 25;
  let x = -26;
  while (x < 26) {
    const w = 5 + rand() * 5;
    const h = 7 + rand() * 9;
    add(w, h, 6, rand() > 0.5 ? '#17161c' : '#1c1b22', x + w / 2, h / 2, across - 3, { shadow: false });
    for (let fy = 1.6; fy < h - 1; fy += 2.2) {
      for (let fx = x + 0.9; fx < x + w - 0.9; fx += 1.5) {
        if (rand() < 0.16) add(0.7, 1.0, 0.05, rand() > 0.3 ? '#f0a45c' : '#b9a8f0', fx + 0.35, fy, across + 0.02, { glow: 1.3 });
      }
    }
    x += w + 0.3;
  }
  // a building on the near corner, running down the side street like in the painting
  add(8, 11, 14, '#19181e', -18, 5.5, L.backZ - 5, { shadow: false });
  // an old car parked by the curb
  const car = new Group();
  const body = toon('#7a4320');
  const c1 = new Mesh(new BoxGeometry(4.4, 0.75, 1.9), body); c1.position.y = 0.75; car.add(c1);
  const c2 = new Mesh(new BoxGeometry(2.3, 0.65, 1.7), body); c2.position.set(-0.2, 1.42, 0); car.add(c2);
  for (const [wx, wz] of [[-1.4, 0.95], [1.4, 0.95], [-1.4, -0.95], [1.4, -0.95]]) {
    const wheel = new Mesh(new CylinderGeometry(0.38, 0.38, 0.25, 16), toon('#0d1112'));
    wheel.rotation.x = Math.PI / 2; wheel.position.set(wx, 0.38, wz); car.add(wheel);
  }
  car.position.set(-12.5, -0.12, L.backZ - 6.2);
  car.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
  group.add(car);
  // the shop's sign over the glass, and the light the room throws onto the sidewalk
  const signTex = canvasTexture(1024, 180, (g, w, h) => {
    g.fillStyle = '#2a1f52'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#f6efe4';
    g.font = '800 110px "Futura", "Avenir Next", "Helvetica Neue", Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if ('letterSpacing' in g) g.letterSpacing = '22px';
    g.fillText('LAUNDROMAT', w / 2, h / 2 + 6, w - 80);
  });
  const sign = new Mesh(new PlaneGeometry(6.2, 1.09), new MeshBasicMaterial({ map: signTex, color: new Color(1.15, 1.15, 1.05) }));
  sign.rotation.y = Math.PI;
  const mw = L.mainWindow;
  sign.position.set(mw.x, L.ceiling + 0.8, L.backZ - 0.72);
  group.add(sign);
  const spill = new PointLight('#d6f5e2', 14, 9, 1.6);
  spill.position.set(mw.x, 0.7, L.backZ - 1.6);
  group.add(spill);
  void doorX;
  return { group, lampLight };
}

// ---------------------------------------------------------------- builder

/**
 * Builds the room's frame.
 * @param {{outlineWidth: number, outlineColor: string, shadowMapSize: number}} render `config.render`
 * @param {number} doorX Where the glass front door stands on the back (storefront) wall.
 */
export function buildShell(render, doorX) {
  const group = new Group();
  const surface = createSurfaceUniforms({ main: LAYOUT.mainWindow });
  const bulbs = [];
  const tumblers = [];
  const L = LAYOUT;

  const mat = (color, extra = {}) => toon(color, extra);
  const box = (w, h, d, material, x, y, z, parent = group, shadow = true) => {
    const m = new Mesh(new BoxGeometry(w, h, d), material);
    m.position.set(x, y, z);
    m.castShadow = shadow; m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // ---- floor ----
  const floorMat = mat('#ffffff', { map: floorTexture() });
  const floorTint = patchSurface(floorMat, surface, 'floor');
  const floor = new Mesh(new PlaneGeometry(ROOM_W, ROOM_D), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, (L.backZ + L.frontZ) / 2);
  floor.receiveShadow = true;
  group.add(floor);
  // the floor is always drawn, so it is where the shell learns where the camera is
  const seen = { outsideLeft: false, outsideRight: false };
  floor.onBeforeRender = (renderer, scene, camera) => {
    const inZ = camera.position.z > L.backZ;
    seen.outsideLeft = inZ && camera.position.x < L.leftX + 0.3;
    seen.outsideRight = inZ && camera.position.x > L.rightX - 0.3;
  };

  // ---- walls (one-sided, facing in: from outside they step out of the way) ----
  const backMat = mat('#ffffff', { map: wallTexture(ROOM_W) });
  const backTint = patchSurface(backMat, surface, 'wall');
  const sideMat = mat('#ffffff', { map: wallTexture(ROOM_D) });
  const sideTint = patchSurface(sideMat, surface, 'wall');

  // back wall with holes for the storefront window and the door
  const mw = L.mainWindow;
  const bs = new Shape();
  bs.moveTo(L.leftX, 0); bs.lineTo(L.rightX, 0); bs.lineTo(L.rightX, L.ceiling); bs.lineTo(L.leftX, L.ceiling); bs.closePath();
  const hole = (x0, y0, x1, y1) => { const h = new Shape(); h.moveTo(x0, y0); h.lineTo(x0, y1); h.lineTo(x1, y1); h.lineTo(x1, y0); h.closePath(); bs.holes.push(h); };
  hole(mw.x - mw.w / 2, mw.y - mw.h / 2, mw.x + mw.w / 2, mw.y + mw.h / 2);
  const DOOR = { w: 1.6, h: 3.4 };
  hole(doorX - DOOR.w / 2, 0.02, doorX + DOOR.w / 2, DOOR.h);
  const backGeo = new ExtrudeGeometry(bs, { depth: 0.2, bevelEnabled: false });
  // map UVs from shape coordinates to 0..1 so the wall texture lines up with its height
  const uv = backGeo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) - L.leftX) / ROOM_W, uv.getY(i) / L.ceiling);
  backMat.map.repeat.set(ROOM_W / 4, 1);
  const back = new Mesh(backGeo, [backMat, mat('#cfcbc3')]);
  back.position.z = L.backZ - 0.2;
  back.receiveShadow = true;
  group.add(back);

  const sideWall = (x, rotY) => {
    const m = new Mesh(new PlaneGeometry(ROOM_D, L.ceiling), sideMat);
    m.rotation.y = rotY;
    m.position.set(x, L.ceiling / 2, (L.backZ + L.frontZ) / 2);
    m.receiveShadow = true;
    group.add(m);
    return m;
  };
  const leftWall = sideWall(L.leftX, Math.PI / 2);
  const rightWall = sideWall(L.rightX, -Math.PI / 2);
  const frontWall = new Mesh(new PlaneGeometry(ROOM_W, L.ceiling), backMat);
  frontWall.rotation.y = Math.PI;
  frontWall.position.set(0, L.ceiling / 2, L.frontZ);
  group.add(frontWall);

  // ---- ceiling and fluorescent panels ----
  const ceilMat = mat('#ffffff', { map: ceilingTexture(), side: FrontSide });
  const ceiling = new Mesh(new PlaneGeometry(ROOM_W, ROOM_D), ceilMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.set(0, L.ceiling, (L.backZ + L.frontZ) / 2);
  group.add(ceiling);
  const tubeMat = glow('#e6fff0', 1.5);
  const panelRim = mat('#d6d6d2');
  for (const x of [-3.4, 0, 3.4]) {
    for (const z of [-1.2, 2.6, 6.4]) {
      box(1.2, 0.06, 2.2, panelRim, x, L.ceiling - 0.03, z, group, false);
      const tube = new Mesh(new PlaneGeometry(1.05, 2.05), tubeMat);
      tube.rotation.x = Math.PI / 2;
      tube.position.set(x, L.ceiling - 0.065, z);
      group.add(tube);
    }
  }

  // ---- storefront window ----
  const win = new Group();
  win.position.set(mw.x, mw.y, mw.z);
  const viewMat = makeWorldView('meadow', { width: mw.w, height: mw.h, seed: 3 });
  const view = new Mesh(new PlaneGeometry(mw.w, mw.h), viewMat);
  view.position.z = -0.05;
  win.add(view);
  const alu = mat('#c9ccd0');
  const bar = (w, h, x, y) => box(w, h, 0.14, alu, x, y, 0.02, win, false);
  bar(mw.w + 0.2, 0.12, 0, mw.h / 2 + 0.06);
  bar(mw.w + 0.2, 0.12, 0, -mw.h / 2 - 0.06);
  bar(0.12, mw.h, -mw.w / 2 - 0.06, 0);
  bar(0.12, mw.h, mw.w / 2 + 0.06, 0);
  bar(0.08, mw.h, 0, 0);
  // "OPEN 24 HRS" neon in the corner of the glass
  const neonTex = signTexture(512, 192, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.lineJoin = 'round';
    g.font = '700 92px "Arial Rounded MT Bold", "Helvetica Neue", Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = '#ff8a2a'; g.shadowBlur = 24;
    g.fillStyle = '#ffd2a8';
    g.fillText('OPEN', w * 0.5, h * 0.33);
    g.font = '700 58px "Arial Rounded MT Bold", "Helvetica Neue", Arial, sans-serif';
    g.shadowColor = '#9b6bff';
    g.fillStyle = '#e0d6ff';
    g.fillText('24 HOURS', w * 0.5, h * 0.76);
  });
  const neon = new Mesh(new PlaneGeometry(1.25, 0.47), new MeshBasicMaterial({ map: neonTex, transparent: true, depthWrite: false, side: DoubleSide, color: new Color(1.6, 1.6, 1.6) }));
  neon.position.set(mw.w / 2 - 0.85, mw.h / 2 - 0.45, 0.04);
  win.add(neon);
  group.add(win);

  // backlit "LAUNDROMAT" sign over the window
  const signTex = signTexture(1024, 160, (g, w, h) => {
    g.fillStyle = '#3a2a6e'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#f6efe4';
    g.font = '800 92px "Futura", "Avenir Next", "Helvetica Neue", Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if ('letterSpacing' in g) g.letterSpacing = '18px';
    g.fillText('LAUNDROMAT', w / 2, h / 2 + 6, w - 80);
    g.fillStyle = '#e8893a'; g.fillRect(0, h - 10, w, 10); g.fillRect(0, 0, w, 10);
  });
  const sign = new Mesh(new PlaneGeometry(4.0, 0.62), new MeshBasicMaterial({ map: signTex, color: new Color(1.25, 1.25, 1.25) }));
  sign.position.set(mw.x, mw.y + mw.h / 2 + 0.55, L.backZ + 0.03);
  group.add(sign);

  // ---- the glass front door friends come in through ----
  const door = new Group();
  const frameW = 0.12;
  box(DOOR.w + frameW * 2, frameW, 0.16, alu, 0, DOOR.h + frameW / 2, 0, door, false);
  box(frameW, DOOR.h, 0.16, alu, -DOOR.w / 2 - frameW / 2, DOOR.h / 2, 0, door, false);
  box(frameW, DOOR.h, 0.16, alu, DOOR.w / 2 + frameW / 2, DOOR.h / 2, 0, door, false);
  const portalMat = new MeshBasicMaterial({ color: new Color('#2e2350') });
  const portal = new Mesh(new PlaneGeometry(DOOR.w, DOOR.h), portalMat);
  portal.position.set(0, DOOR.h / 2, -0.04);
  door.add(portal);
  box(DOOR.w * 0.8, 0.08, 0.1, mat('#e4e5e7'), 0, 1.7, 0.1, door, false); // push bar
  const knob = new Mesh(new SphereGeometry(0.06, 12, 8), glow('#ffb877'));
  knob.position.set(-DOOR.w * 0.32, 1.7, 0.16);
  door.add(knob);
  door.position.set(doorX, 0, L.backZ + 0.02);
  group.add(door);
  const doorLight = new PointLight('#ffffff', 0, 6, 2);
  doorLight.position.set(doorX, 1.6, L.backZ + 1.0);
  group.add(doorLight);
  const doorState = { color: new Color('#2e2350'), target: new Color('#2e2350'), glow: 0, glowTarget: 0 };

  const steelDark = mat('#8d9094');

  // ---- washers along the left wall ----
  const W = L.washer;
  const enamel = mat('#e9e9e6');
  const chrome = mat('#c6c8cb');
  const glassMat = mat('#2e2a45');
  const panelMat = mat('#4a4c52');
  const leftSet = [leftWall];
  const washers = new Group();
  for (let i = 0; i < 8; i++) {
    const z = -1.45 + i * (W.w + 0.08);
    const g = new Group();
    box(W.d, W.h, W.w, enamel, 0, W.h / 2, 0, g);
    box(0.05, 0.38, W.w * 0.96, panelMat, W.d / 2 + 0.01, W.h - 0.26, 0, g, false);
    const ring = new Mesh(new TorusGeometry(0.42, 0.07, 10, 32), chrome);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(W.d / 2 + 0.04, 0.95, 0);
    g.add(ring);
    const glass = new Mesh(new CircleGeometry(0.4, 32), glassMat);
    glass.rotation.y = Math.PI / 2;
    glass.position.set(W.d / 2 + 0.03, 0.95, 0);
    g.add(glass);
    const slot = box(0.04, 0.16, 0.32, chrome, W.d / 2 + 0.03, W.h - 0.26, -0.3, g, false);
    slot.castShadow = false;
    const ledMat = glow(i % 3 === 0 ? '#ff9a4a' : '#6dffb0', 1.6);
    const led = new Mesh(new SphereGeometry(0.035, 8, 6), ledMat);
    led.position.set(W.d / 2 + 0.05, W.h - 0.2, 0.32);
    g.add(led);
    bulbs.push({ m: ledMat, b: led, base: new Color(i % 3 === 0 ? '#ff9a4a' : '#6dffb0'), phase: i * 1.7 });
    g.position.set(L.leftX + W.d / 2 + 0.02, 0, z);
    washers.add(g);
  }
  group.add(washers);
  leftSet.push(washers);

  // price sign above the washers
  const priceTex = signTexture(768, 256, (g, w, h) => {
    g.fillStyle = '#f3f1ec'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#c2662a'; g.lineWidth = 12; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#c2662a';
    g.font = '800 86px "Futura", "Avenir Next", "Helvetica Neue", Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('WASH  $3.50', w / 2, h * 0.36);
    g.fillStyle = '#3a2a6e';
    g.font = '700 60px "Futura", "Avenir Next", "Helvetica Neue", Arial, sans-serif';
    g.fillText('DRY  25¢ / 8 MIN', w / 2, h * 0.74);
  });
  const price = new Mesh(new PlaneGeometry(2.4, 0.8), mat('#ffffff', { map: priceTex }));
  price.rotation.y = Math.PI / 2;
  price.position.set(L.leftX + 0.03, 3.4, 1.6);
  group.add(price);
  leftSet.push(price);

  // wall clock, stuck at 3:00
  const clockTex = signTexture(256, 256, (g) => {
    g.fillStyle = '#f3f1ec'; g.beginPath(); g.arc(128, 128, 120, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#2a2a2a'; g.lineWidth = 14; g.stroke();
    g.fillStyle = '#2a2a2a';
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.fillRect(128 + Math.sin(a) * 96 - 4, 128 - Math.cos(a) * 96 - 4, 8, 8); }
    g.lineCap = 'round';
    g.lineWidth = 12; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 58, 128); g.stroke();
    g.lineWidth = 8; g.beginPath(); g.moveTo(128, 128); g.lineTo(128, 128 - 88); g.stroke();
  });
  const clock = new Mesh(new CircleGeometry(0.45, 32), new MeshBasicMaterial({ map: clockTex }));
  clock.rotation.y = Math.PI / 2;
  clock.position.set(L.leftX + 0.03, 4.3, 5.2);
  group.add(clock);
  leftSet.push(clock);

  // ---- stacked dryers along the right wall ----
  const D = L.dryer;
  const steel = mat('#bdbfc2');
  const rightSet = [rightWall];
  const dryers = new Group();
  for (let i = 0; i < 6; i++) {
    const z = -1.35 + i * (D.w + 0.06);
    for (let row = 0; row < 2; row++) {
      const g = new Group();
      box(D.d, D.h - 0.04, D.w, steel, 0, (D.h - 0.04) / 2, 0, g);
      box(0.04, 0.22, D.w * 0.94, steelDark, -D.d / 2 - 0.01, D.h - 0.2, 0, g, false);
      const ring = new Mesh(new TorusGeometry(0.47, 0.06, 10, 32), chrome);
      ring.rotation.y = Math.PI / 2;
      ring.position.set(-D.d / 2 - 0.03, D.h * 0.45, 0);
      g.add(ring);
      const tex = tumbleTexture(i * 2 + row);
      tex.center.set(0.5, 0.5);
      const drumMat = new MeshBasicMaterial({ map: tex, color: new Color('#ffb877').multiplyScalar(1.05) });
      const drum = new Mesh(new CircleGeometry(0.45, 32), drumMat);
      drum.rotation.y = -Math.PI / 2;
      drum.position.set(-D.d / 2 - 0.02, D.h * 0.45, 0);
      g.add(drum);
      tumblers.push({ tex, speed: 1.4 + ((i + row) % 3) * 0.35, mat: drumMat });
      const ledMat = glow('#ff9a4a', 1.6);
      const led = new Mesh(new SphereGeometry(0.03, 8, 6), ledMat);
      led.position.set(-D.d / 2 - 0.04, D.h - 0.2, -0.45);
      g.add(led);
      bulbs.push({ m: ledMat, b: led, base: new Color('#ff9a4a'), phase: i * 1.3 + row });
      g.position.set(L.rightX - D.d / 2 - 0.02, row * D.h, z);
      dryers.add(g);
    }
  }
  group.add(dryers);
  rightSet.push(dryers);

  const noticeTex = signTexture(768, 160, (g, w, h) => {
    g.fillStyle = '#f6c79b'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2a2a2a';
    g.font = '700 44px "Helvetica Neue", Arial, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('PLEASE DO NOT LEAVE', w / 2, h * 0.34);
    g.fillText('LAUNDRY UNATTENDED', w / 2, h * 0.72);
  });
  const notice = new Mesh(new PlaneGeometry(2.0, 0.42), mat('#ffffff', { map: noticeTex }));
  notice.rotation.y = -Math.PI / 2;
  notice.position.set(L.rightX - 0.03, 4.1, 2.4);
  group.add(notice);
  rightSet.push(notice);

  // ---- front wall: soda machine and change machine (seen when looking round) ----
  const soda = new Group();
  box(1.5, 3.6, 1.2, mat('#c2662a'), 0, 1.8, 0, soda);
  const sodaFace = new Mesh(new PlaneGeometry(1.1, 2.2), glow('#ffd2a8', 1.1));
  sodaFace.position.set(0, 2.3, -0.61);
  sodaFace.rotation.y = Math.PI;
  soda.add(sodaFace);
  soda.position.set(4.6, 0, L.frontZ - 0.65);
  group.add(soda);
  const change = new Group();
  box(1.0, 2.6, 0.7, mat('#8d9094'), 0, 1.3, 0, change);
  change.position.set(-4.6, 0, L.frontZ - 0.4);
  group.add(change);

  // ---- folding table along the front, with a basket ----
  const table = new Group();
  box(4.0, 0.08, 1.2, mat('#dedad2'), 0, 1.4, 0, table);
  for (const sx of [-1.85, 1.85]) for (const sz of [-0.5, 0.5]) box(0.07, 1.4, 0.07, steelDark, sx, 0.7, sz, table);
  box(0.9, 0.45, 0.6, mat('#7d5bd6'), -0.8, 1.66, 0, table);
  table.position.set(0, 0, L.frontZ - 1.2);
  group.add(table);

  // ---- no rug: the middle of the floor is bare vinyl, with a drain ----
  const rug = new Group();
  const drain = new Mesh(new CircleGeometry(0.16, 20), mat('#808285'));
  drain.rotation.x = -Math.PI / 2;
  drain.position.set(L.rug.x + 2.2, 0.006, L.rug.z + 2.6);
  rug.add(drain);
  group.add(rug);

  // ---- molded plastic chairs bolted to a beam, under the window ----
  const chairs = new Group();
  const plastic = mat('#e8893a');
  box(1.7, 0.08, 0.1, steelDark, 0, 0.9, 0, chairs, false);
  for (const sx of [-0.7, 0.7]) box(0.08, 0.9, 0.08, steelDark, sx, 0.45, 0, chairs, false);
  for (const cx of [-0.42, 0.42]) {
    box(0.74, 0.08, 0.7, plastic, cx, 1.0, 0.1, chairs);
    box(0.74, 0.8, 0.08, plastic, cx, 1.4, -0.24, chairs);
  }
  chairs.position.set(-4.1, 0, L.backZ + 0.5);
  group.add(chairs);

  // ---- a folding table under the boombox ----
  const boomTable = new Group();
  box(1.7, 0.08, 0.8, mat('#dedad2'), 0, 1.91, 0, boomTable);
  for (const sx of [-0.75, 0.75]) for (const sz of [-0.32, 0.32]) box(0.06, 1.9, 0.06, steelDark, sx, 0.95, sz, boomTable, false);
  boomTable.position.set(1.15, 0, -2.55);
  boomTable.visible = false; // shown when the V2Fun boombox arrives (the stand-in has its own table)
  group.add(boomTable);

  // ---- a shelf of detergent above the washers, and baskets on top of them ----
  const shelf = new Group();
  box(0.5, 0.06, 9.5, mat('#dedad2'), 0, 0, 0, shelf, false);
  const jugColors = ['#e8893a', '#1f8a5a', '#7d5bd6', '#f6c79b', '#3fae74', '#7d5bd6'];
  for (let i = 0; i < 16; i++) {
    const tall = i % 3 === 0;
    const c = mat(jugColors[(i * 5) % jugColors.length]);
    box(0.3, tall ? 0.55 : 0.4, 0.3, c, 0, (tall ? 0.55 : 0.4) / 2 + 0.03, -4.3 + i * 0.56 + (i % 2) * 0.06, shelf);
  }
  shelf.position.set(L.leftX + 0.27, 2.55, 2.9);
  group.add(shelf);
  leftSet.push(shelf);
  const basketMat = mat('#ecebe6');
  for (const [z, c] of [[0.5, '#a58cf0'], [4.6, '#e8893a']]) {
    const b = new Group();
    box(0.8, 0.45, 0.6, basketMat, 0, 0.225, 0, b);
    const clothes = new Mesh(new SphereGeometry(0.32, 12, 8), mat(c));
    clothes.scale.set(1.1, 0.5, 0.85);
    clothes.position.y = 0.45;
    b.add(clothes);
    b.position.set(L.leftX + W.d / 2 + 0.02, W.h, z);
    b.rotation.y = 0.2;
    group.add(b);
    leftSet.push(b);
  }

  // ---- outside: the storefront's dark facade, the sidewalk, the wet street and the block across it ----
  const outside = buildStreet(bs, doorX);
  group.add(outside.group);

  // ---- sky behind the glass ----
  const skyMat = new ShaderMaterial({
    vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: BackSide, depthWrite: false,
    uniforms: {
      uTopA: { value: new Color('#120d24') }, uHorA: { value: new Color('#2a2048') }, uBotA: { value: new Color('#14111c') },
      uTopB: { value: new Color('#120d24') }, uHorB: { value: new Color('#2a2048') }, uBotB: { value: new Color('#14111c') },
      uStars: { value: new Vector2(0, 0) }, uClouds: { value: new Vector2(0, 0) },
      uMix: { value: 0 }, uTime: surface.uSurfTime,
    },
  });
  const sky = new Mesh(new SphereGeometry(48, 32, 16), skyMat);
  sky.frustumCulled = false;
  group.add(sky);

  // ---- lights: fluorescent wash from above, plus the vibe's accents ----
  const hemi = new HemisphereLight('#e6f2ea', '#7a7670', 1.25);
  group.add(hemi);
  const sun = new DirectionalLight('#e4f7ea', 2.4);
  sun.position.set(-1.5, 11, 5.5);
  sun.target.position.set(0, 0, 1.5);
  group.add(sun.target);
  sun.castShadow = true;
  sun.shadow.mapSize.set(render.shadowMapSize, render.shadowMapSize);
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -11, near: 1, far: 30 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 5;
  group.add(sun);
  const lamp = new PointLight('#9b7dff', 2.2, 5.5, 2);
  lamp.position.set(4.4, 2.0, -1.6);
  group.add(lamp);
  const accents = [new PointLight('#9b5cff', 0, 10, 1.6), new PointLight('#3fffa0', 0, 10, 1.6)];
  accents[0].position.set(-3.2, 4.2, 1.4);
  accents[1].position.set(3.2, 4.2, 1.4);
  group.add(...accents);
  // the dryers' warm glow spills onto the floor on the right
  const dryerGlow = new PointLight('#ff9a4a', 1.4, 7, 2);
  dryerGlow.position.set(L.rightX - 2.2, 1.4, 2.6);
  group.add(dryerGlow);

  group.add(outside.lampLight);
  return {
    group, surface, sky: skyMat, view: viewMat, window: win,
    tints: { floor: floorTint, back: backTint, side: sideTint },
    lights: { hemi, sun, lamp, accents },
    bulbs, drifters: [], rug,
    /** The code-built machines and furniture, each group a slot a V2Fun model can take over. */
    machines: { washers, dryers, chairs, boomTable },
    /** True while the camera is beyond the left wall; whatever hangs on that wall steps out of the way. */
    get outsideLeft() { return seen.outsideLeft; },
    get outsideRight() { return seen.outsideRight; },
    /** Lights the door with a colour, or closes it with null. */
    setDoor(color) {
      doorState.target.set(color ?? '#2e2350');
      doorState.glowTarget = color ? 1 : 0;
    },
    /**
     * Advances what moves by itself: the door glow, the tumbling dryers.
     * @param {number} t Seconds since start.
     * @param {number} dt
     */
    update(t, dt) {
      for (const m of leftSet) m.visible = !seen.outsideLeft;
      for (const m of rightSet) m.visible = !seen.outsideRight;
      const k = 1 - Math.exp(-dt / 0.3);
      doorState.color.lerp(doorState.target, k);
      doorState.glow += (doorState.glowTarget - doorState.glow) * k;
      portalMat.color.copy(doorState.color).multiplyScalar(1 + doorState.glow * (0.5 + 0.25 * Math.sin(t * 5)));
      doorLight.color.copy(doorState.color);
      doorLight.intensity = doorState.glow * 6;
      for (const d of tumblers) d.tex.rotation = t * d.speed;
    },
  };
}
