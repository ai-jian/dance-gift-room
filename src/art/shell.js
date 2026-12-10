/**
 * The frame of the impossible room: a warm wooden floor and two papered
 * walls, with the right-hand side missing. There the planks break off one by
 * one and drift into whatever sky the current song has put outside. The big
 * window, the rug, the string lights, the magic door and the room's lights
 * live here too.
 *
 * Implements design/art/art-bible.md, "Visual Identity Statement" P2 (the
 * frame is always there) and "Shape Language" (the missing side lets go of
 * whole planks, it does not tear like paper).
 */
import {
  BackSide, BoxGeometry, CatmullRomCurve3, CircleGeometry, ClampToEdgeWrapping, Color, DirectionalLight,
  ExtrudeGeometry, Group, HemisphereLight, Mesh, MeshBasicMaterial, PlaneGeometry, PointLight, RepeatWrapping,
  ShaderMaterial, Shape, SphereGeometry, TubeGeometry, Vector3,
 Vector2,
} from 'three';
import { canvasTexture, glow, outlineOf, rng, solid, toon } from './kit.js';
import { createSurfaceUniforms, patchSurface } from './surfaceFx.js';
import { makeWorldView } from './worldView.js';

/** Where things are in the room (world units). Other art modules place themselves against these. */
export const LAYOUT = {
  backZ: -3.2,
  leftX: -6,
  wallHeight: 5.6,
  wallEndX: 4.75,
  floorEndX: 5.35,
  frontZ: 12.8,
  mainWindow: { x: -2.2, y: 2.5, z: -3.14, w: 2.4, h: 1.8 },
  rug: { x: 0, z: 0.4 },
};

const PLANK = 0.5;

function floorTexture() {
  const t = canvasTexture(512, 512, (g) => {
    const tones = ['#d9a877', '#d29f6d', '#ddb083', '#cf9a66'];
    for (let i = 0; i < 8; i++) {
      let x = -((i * 97) % 120);
      let k = i;
      while (x < 512) {
        const len = 150 + ((k * 73) % 130);
        g.fillStyle = tones[(i + k) % tones.length];
        g.fillRect(x, i * 64, len, 64);
        g.fillStyle = 'rgba(90,55,30,0.35)';
        g.fillRect(x + len - 2, i * 64, 2, 64);
        x += len; k++;
      }
      g.fillStyle = 'rgba(90,55,30,0.45)';
      g.fillRect(0, i * 64, 512, 2);
    }
  });
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(0.25, 0.25);
  t.offset.set(0, -0.05);
  t.anisotropy = 8;
  return t;
}

function wallTexture(base, stripe, panel, groove) {
  const t = canvasTexture(256, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    g.fillStyle = stripe;
    for (let x = 0; x < w; x += 32) g.fillRect(x, 0, 12, h);
    // wainscot along the bottom (canvas y grows downwards)
    const top = h - (1.0 / LAYOUT.wallHeight) * h;
    g.fillStyle = panel; g.fillRect(0, top, w, h - top);
    g.fillStyle = groove;
    for (let x = 0; x < w; x += 64) g.fillRect(x, top + 10, 3, h - top);
    g.fillRect(0, top, w, 7);
    g.fillStyle = 'rgba(255,255,255,0.35)';
    g.fillRect(0, top + 7, w, 3);
  });
  t.wrapS = RepeatWrapping;
  t.wrapT = ClampToEdgeWrapping;
  t.repeat.set(0.5, 1 / LAYOUT.wallHeight);
  return t;
}

/** The floor outline seen from above: straight on three sides, planks broken off at different lengths on the right. */
function floorShape(rand) {
  const s = new Shape();
  const left = LAYOUT.leftX - 0.4;
  s.moveTo(left, -LAYOUT.backZ);
  const rows = Math.round((LAYOUT.frontZ - LAYOUT.backZ) / PLANK);
  const ends = [];
  for (let i = 0; i < rows; i++) {
    const end = LAYOUT.floorEndX + (rand() - 0.35) * 1.5;
    ends.push(end);
    const yTop = -LAYOUT.backZ - i * PLANK;
    s.lineTo(end, yTop);
    s.lineTo(end, yTop - PLANK);
  }
  s.lineTo(left, -LAYOUT.frontZ);
  s.closePath();
  return { shape: s, ends };
}

/** The back wall: whole on the left, missing in blocks on the right and along the top. */
function backWallShape(rand) {
  const s = new Shape();
  const left = LAYOUT.leftX - 0.25;
  s.moveTo(left, 0);
  s.lineTo(LAYOUT.wallEndX + 0.5, 0);
  let y = 0;
  let x = LAYOUT.wallEndX + 0.5;
  while (y < LAYOUT.wallHeight - 0.6) {
    const stepY = 0.45 + rand() * 0.5;
    y = Math.min(LAYOUT.wallHeight - 0.4, y + stepY);
    s.lineTo(x, y);
    x = LAYOUT.wallEndX + (rand() - 0.5) * 0.9 - (y / LAYOUT.wallHeight) * 0.8;
    s.lineTo(x, y);
  }
  while (x > left + 1) {
    const nx = Math.max(left, x - (0.8 + rand() * 1.6));
    s.lineTo(nx, y);
    y = LAYOUT.wallHeight - 0.5 + rand() * 0.5;
    s.lineTo(nx, y);
    x = nx;
  }
  s.lineTo(left, y);
  s.closePath();
  return s;
}

function leftWallShape(rand) {
  const s = new Shape();
  s.moveTo(-LAYOUT.frontZ, 0);
  s.lineTo(-LAYOUT.backZ + 0.02, 0);
  s.lineTo(-LAYOUT.backZ + 0.02, LAYOUT.wallHeight - 0.2);
  let x = -LAYOUT.backZ;
  let y = LAYOUT.wallHeight - 0.2;
  while (x > -LAYOUT.frontZ + 1) {
    x -= 1 + rand() * 1.8;
    s.lineTo(x, y);
    y = LAYOUT.wallHeight - 0.5 + rand() * 0.5;
    s.lineTo(x, y);
  }
  s.lineTo(-LAYOUT.frontZ, y);
  s.closePath();
  return s;
}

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
float vnoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y);
}
void main() {
  vec3 d = normalize(vDir);
  vec3 top = mix(uTopA, uTopB, uMix), hor = mix(uHorA, uHorB, uMix), bot = mix(uBotA, uBotB, uMix);
  vec3 col = d.y > 0.0 ? mix(hor, top, smoothstep(0.0, 0.7, d.y)) : mix(hor, bot, smoothstep(0.0, -0.5, d.y));
  float stars = mix(uStars.x, uStars.y, uMix);
  float clouds = mix(uClouds.x, uClouds.y, uMix);
  vec2 sp = vec2(atan(d.z, d.x) * 3.0, d.y * 4.0);
  if (stars > 0.001) {
    vec2 g = sp * 9.0; vec2 id = floor(g); vec2 f = fract(g) - 0.5;
    float r = h2(id);
    float s = (1.0 - smoothstep(0.0, 0.05 + 0.1 * r, length(f - (vec2(h2(id + 3.0), h2(id + 8.0)) - 0.5) * 0.7))) * step(0.5, r);
    col += vec3(1.0, 0.96, 0.85) * s * (0.6 + 0.4 * sin(uTime * (1.0 + r * 3.0) + r * 40.0)) * stars * 1.6;
  }
  if (clouds > 0.001) {
    float n = vnoise(sp * vec2(1.2, 2.6) + vec2(uTime * 0.02, 0.0)) * 0.65 + vnoise(sp * vec2(2.6, 5.0) - vec2(uTime * 0.03, 0.0)) * 0.35;
    col = mix(col, vec3(1.0), smoothstep(0.63, 0.67, n) * clouds * 0.9 * smoothstep(-0.25, 0.1, d.y));
  }
  gl_FragColor = vec4(col, 1.0);
}
`;

/**
 * Builds the room's frame.
 * @param {{outlineWidth: number, outlineColor: string, shadowMapSize: number}} render `config.render`
 * @param {number} doorX Where the magic door stands on the back wall.
 */
export function buildShell(render, doorX) {
  const group = new Group();
  const o = { outlineWidth: render.outlineWidth * 1.4, outlineColor: render.outlineColor };
  const rand = rng(20261210);
  const surface = createSurfaceUniforms({ main: LAYOUT.mainWindow });

  // ---- floor ----
  const floorMat = toon('#ffffff', { map: floorTexture() });
  const floorTint = patchSurface(floorMat, surface, 'floor');
  const { shape: fShape, ends } = floorShape(rand);
  const floorGeo = new ExtrudeGeometry(fShape, { depth: 0.3, bevelEnabled: false });
  const floor = new Mesh(floorGeo, [floorMat, toon('#b7804f')]);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.3;
  floor.receiveShadow = true;
  group.add(floor);
  // the floor is always drawn, so it is where the shell learns where the camera is
  const seen = { outsideLeft: false };
  floor.onBeforeRender = (renderer, scene, camera) => { seen.outsideLeft = camera.position.x < LAYOUT.leftX + 0.4; };
  const floorLine = outlineOf(floorGeo, o.outlineWidth, o.outlineColor);
  floorLine.rotation.copy(floor.rotation);
  floorLine.position.copy(floor.position);
  group.add(floorLine);

  // ---- walls ----
  const backMat = toon('#ffffff', { map: wallTexture('#f7e3c7', '#f2d9b8', '#f0c9a4', '#dba982') });
  const backTint = patchSurface(backMat, surface, 'wall');
  const backGeo = new ExtrudeGeometry(backWallShape(rand), { depth: 0.24, bevelEnabled: false });
  const back = new Mesh(backGeo, [backMat, toon('#e2bd9a')]);
  back.position.z = LAYOUT.backZ - 0.24;
  back.receiveShadow = true;
  group.add(back);
  const backLine = outlineOf(backGeo, o.outlineWidth, o.outlineColor);
  backLine.position.copy(back.position);
  group.add(backLine);

  const sideMat = toon('#ffffff', { map: wallTexture('#f3d4c4', '#eec7b4', '#e9b9a0', '#d49c80') });
  const sideTint = patchSurface(sideMat, surface, 'wall');
  const sideGeo = new ExtrudeGeometry(leftWallShape(rand), { depth: 0.24, bevelEnabled: false });
  const side = new Mesh(sideGeo, [sideMat, toon('#dcae90')]);
  side.rotation.y = Math.PI / 2;
  side.position.x = LAYOUT.leftX - 0.24;
  side.receiveShadow = true;
  group.add(side);

  const skirting = solid(new BoxGeometry(LAYOUT.wallEndX - LAYOUT.leftX + 0.4, 0.16, 0.07), '#fff3e0', o);
  skirting.position.set((LAYOUT.wallEndX + LAYOUT.leftX) / 2 + 0.2, 0.08, LAYOUT.backZ + 0.035);
  group.add(skirting);
  const skirtingL = solid(new BoxGeometry(0.07, 0.16, 16), '#fff3e0', o);
  skirtingL.position.set(LAYOUT.leftX + 0.035, 0.08, LAYOUT.backZ + 8);
  group.add(skirtingL);
  const leftSet = [side, skirtingL];

  // ---- planks and bits of wall that have let go ----
  const drifters = [];
  const woods = ['#d9a877', '#d29f6d', '#ddb083', '#cf9a66'];
  for (let i = 0; i < 11; i++) {
    const row = 1 + Math.floor(rand() * 9);
    const z = LAYOUT.backZ + (row + 0.5) * PLANK;
    const len = 0.7 + rand() * 1.0;
    const k = i / 10;
    const m = solid(new BoxGeometry(len, 0.1, PLANK * 0.92), woods[i % 4], o);
    const base = new Vector3(ends[row] + 0.6 + k * 4.6 + rand() * 0.6, 0.1 + k * k * 3.2 + rand() * 0.5, z - k * 1.2);
    m.position.copy(base);
    m.scale.setScalar(1 - k * 0.55);
    group.add(m);
    drifters.push({ m, base, phase: rand() * 6.28, spin: (rand() - 0.5) * 0.5, k });
  }
  for (let i = 0; i < 5; i++) {
    const k = i / 4;
    const m = solid(new BoxGeometry(0.5 + rand() * 0.5, 0.4 + rand() * 0.4, 0.2), i % 2 ? '#f7e3c7' : '#f2d9b8', o);
    const base = new Vector3(LAYOUT.wallEndX + 0.9 + k * 3.6 + rand() * 0.5, 1.6 + rand() * 2.6, LAYOUT.backZ - 0.1 - k * 0.8);
    m.position.copy(base);
    m.scale.setScalar(1 - k * 0.5);
    group.add(m);
    drifters.push({ m, base, phase: rand() * 6.28, spin: (rand() - 0.5) * 0.4, k });
  }

  // ---- sky outside ----
  const skyMat = new ShaderMaterial({
    vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: BackSide, depthWrite: false,
    uniforms: {
      uTopA: { value: new Color('#a8d8f0') }, uHorA: { value: new Color('#ffe9c4') }, uBotA: { value: new Color('#ffd7a8') },
      uTopB: { value: new Color('#a8d8f0') }, uHorB: { value: new Color('#ffe9c4') }, uBotB: { value: new Color('#ffd7a8') },
      uStars: { value: new Vector2(0, 0) }, uClouds: { value: new Vector2(1, 1) },
      uMix: { value: 0 }, uTime: surface.uSurfTime,
    },
  });
  const sky = new Mesh(new SphereGeometry(48, 32, 16), skyMat);
  sky.frustumCulled = false;
  group.add(sky);

  // ---- the big window: what is outside changes with the song ----
  const mw = LAYOUT.mainWindow;
  const win = new Group();
  win.position.set(mw.x, mw.y, mw.z);
  const viewMat = makeWorldView('meadow', { width: mw.w, height: mw.h, seed: 3 });
  const view = new Mesh(new PlaneGeometry(mw.w, mw.h), viewMat);
  view.position.z = 0.02;
  win.add(view);
  const bar = (w, h, x, y) => { const b = solid(new BoxGeometry(w, h, 0.1), '#fff6ea', o); b.position.set(x, y, 0.05); win.add(b); return b; };
  bar(mw.w + 0.24, 0.12, 0, mw.h / 2 + 0.06);
  bar(mw.w + 0.24, 0.12, 0, -mw.h / 2 - 0.06);
  bar(0.12, mw.h, -mw.w / 2 - 0.06, 0);
  bar(0.12, mw.h, mw.w / 2 + 0.06, 0);
  bar(0.07, mw.h, 0, 0);
  bar(mw.w, 0.07, 0, 0);
  const sill = solid(new BoxGeometry(mw.w + 0.5, 0.09, 0.26), '#fff6ea', o);
  sill.position.set(0, -mw.h / 2 - 0.15, 0.13);
  win.add(sill);
  group.add(win);

  // ---- rug ----
  const rug = new Group();
  for (const [r, y, c] of [[1.9, 0.004, '#f6b6a8'], [1.62, 0.006, '#fff0ea'], [1.05, 0.008, '#9ad1c8'], [0.82, 0.01, '#e8f6f2']]) {
    const ring = new Mesh(new CircleGeometry(r, 56), toon(c));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = y;
    ring.receiveShadow = true;
    rug.add(ring);
  }
  rug.position.set(LAYOUT.rug.x, 0, LAYOUT.rug.z);
  group.add(rug);

  // ---- the magic door friends arrive through ----
  const door = new Group();
  const doorFrame = solid(new BoxGeometry(1.25, 2.3, 0.12), '#c98f5e', o);
  doorFrame.position.y = 1.15;
  door.add(doorFrame);
  const portalMat = new MeshBasicMaterial({ color: new Color('#8a6a55') });
  const portal = new Mesh(new PlaneGeometry(0.98, 2.0), portalMat);
  portal.position.set(0, 1.08, 0.07);
  door.add(portal);
  const knob = new Mesh(new SphereGeometry(0.05, 12, 8), glow('#ffd24d'));
  knob.position.set(-0.36, 1.05, 0.1);
  door.add(knob);
  door.position.set(doorX, 0, LAYOUT.backZ + 0.08);
  group.add(door);
  const doorLight = new PointLight('#ffffff', 0, 4.5, 2);
  doorLight.position.set(doorX, 1.2, LAYOUT.backZ + 0.8);
  group.add(doorLight);
  const doorState = { color: new Color('#8a6a55'), target: new Color('#8a6a55'), glow: 0, glowTarget: 0 };

  // ---- string lights along the back wall ----
  const bulbs = [];
  const bulbColors = ['#ffd27a', '#ff9e9e', '#9ee6ff', '#c8ff9e'];
  const wirePts = [];
  const N = 24;
  for (let i = 0; i < N; i++) {
    const k = i / (N - 1);
    const x = LAYOUT.leftX + 0.3 + k * (LAYOUT.wallEndX - LAYOUT.leftX - 0.9);
    const y = 3.72 - Math.sin(((k * 3) % 1) * Math.PI) * 0.22;
    wirePts.push(new Vector3(x, y + 0.05, LAYOUT.backZ + 0.07));
    const m = glow(bulbColors[i % 4], 1.8);
    const b = new Mesh(new SphereGeometry(0.05, 10, 8), m);
    b.position.set(x, y, LAYOUT.backZ + 0.09);
    group.add(b);
    bulbs.push({ m, b, base: new Color(bulbColors[i % 4]), phase: i * 1.7 });
  }
  const wire = new Mesh(new TubeGeometry(new CatmullRomCurve3(wirePts), 80, 0.012, 5), new MeshBasicMaterial({ color: render.outlineColor }));
  group.add(wire);

  // ---- lights ----
  const hemi = new HemisphereLight('#fff1dc', '#b48a6a', 1.25);
  group.add(hemi);
  const sun = new DirectionalLight('#ffe2b8', 2.4);
  sun.position.set(-3.5, 6.5, 4.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(render.shadowMapSize, render.shadowMapSize);
  Object.assign(sun.shadow.camera, { left: -6.5, right: 6.5, top: 5, bottom: -4, near: 0.5, far: 22 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 3;
  group.add(sun);
  const lamp = new PointLight('#ffb070', 2.2, 5.5, 2);
  lamp.position.set(4.4, 2.0, -1.6);
  group.add(lamp);
  const accents = [new PointLight('#ff3ea5', 0, 9, 1.6), new PointLight('#2de2e6', 0, 9, 1.6)];
  accents[0].position.set(-3.2, 3.2, 1.4);
  accents[1].position.set(3.2, 3.2, 1.4);
  group.add(...accents);

  return {
    group, surface, sky: skyMat, view: viewMat, window: win,
    tints: { floor: floorTint, back: backTint, side: sideTint },
    lights: { hemi, sun, lamp, accents },
    bulbs, drifters, rug,
    /**
     * True while the camera is beyond the left wall. The wall then steps out of
     * the way (doll's-house style), and so should whatever hangs on it.
     */
    get outsideLeft() { return seen.outsideLeft; },
    /** Lights the door with a colour, or closes it with null. */
    setDoor(color) {
      doorState.target.set(color ?? '#8a6a55');
      doorState.glowTarget = color ? 1 : 0;
    },
    /**
     * Advances what moves by itself: the door glow, the drifting planks.
     * @param {number} t Seconds since start.
     * @param {number} dt
     * @param {number} float 0..1, how weightless the room is.
     */
    update(t, dt, float) {
      for (const m of leftSet) m.visible = !seen.outsideLeft;
      const k = 1 - Math.exp(-dt / 0.3);
      doorState.color.lerp(doorState.target, k);
      doorState.glow += (doorState.glowTarget - doorState.glow) * k;
      portalMat.color.copy(doorState.color).multiplyScalar(1 + doorState.glow * (0.5 + 0.25 * Math.sin(t * 5)));
      doorLight.color.copy(doorState.color);
      doorLight.intensity = doorState.glow * 6;
      for (const d of drifters) {
        const lift = float * (0.4 + d.k * 0.8);
        d.m.position.set(
          d.base.x + Math.sin(t * 0.21 + d.phase) * 0.12,
          d.base.y + Math.sin(t * 0.5 + d.phase) * (0.08 + d.k * 0.1) + lift,
          d.base.z + Math.cos(t * 0.17 + d.phase) * 0.08,
        );
        d.m.rotation.set(Math.sin(t * 0.3 + d.phase) * 0.12 * (1 + d.k * 2), d.phase + t * d.spin * 0.3 * d.k, Math.cos(t * 0.26 + d.phase) * 0.1 * (1 + d.k * 3));
      }
    },
  };
}
