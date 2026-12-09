// PROTOTYPE - NOT FOR PRODUCTION
// Question: which body approach lets a favourite object dance best?
// Date: 2026-12-08

/**
 * The cosy room both dancers share: wooden floor, two walls, a window with
 * warm light, two rugs (one per stage), a lamp, plants, a shelf and string
 * lights. Everything is built in code with toon materials.
 */
import {
  BoxGeometry, CanvasTexture, CircleGeometry, Color, CylinderGeometry, DirectionalLight, Group,
  HemisphereLight, Mesh, MeshBasicMaterial, MeshToonMaterial, PlaneGeometry, PointLight, SRGBColorSpace,
  SphereGeometry, ConeGeometry, RepeatWrapping,
} from 'three';
import { getGradientMap, makeToonMesh } from './toon.js';

function toon(color, extra = {}) {
  return new MeshToonMaterial({ color: new Color(color), gradientMap: getGradientMap(), ...extra });
}

function floorTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const g = c.getContext('2d');
  const tones = ['#d9a877', '#d29f6d', '#ddb083', '#cf9a66'];
  const plank = 64;
  for (let i = 0; i < 512 / plank; i++) {
    let y = 0;
    let k = i;
    while (y < 512) {
      const len = 140 + ((k * 73) % 120);
      g.fillStyle = tones[(i + k) % tones.length];
      g.fillRect(i * plank, y, plank, len);
      g.fillStyle = 'rgba(90,55,30,0.35)';
      g.fillRect(i * plank, y + len - 2, plank, 2);
      y += len; k++;
    }
    g.fillStyle = 'rgba(90,55,30,0.45)';
    g.fillRect(i * plank, 0, 2, 512);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(4, 4);
  t.anisotropy = 8;
  return t;
}

function wallTexture(base, stripe) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  g.fillStyle = stripe;
  for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 12, 256);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.wrapS = t.wrapT = RepeatWrapping;
  t.repeat.set(6, 2);
  return t;
}

/**
 * Builds the room.
 * @param {{outlineWidth: number, outlineColor: string, shadowMapSize: number}} render
 * @param {number} spacing Distance of each stage from the centre.
 * @returns {{group: Group, update: (t: number) => void}}
 */
export function buildRoom(render, spacing) {
  const group = new Group();
  const o = { outlineWidth: render.outlineWidth * 1.4, outlineColor: render.outlineColor };

  const floor = new Mesh(new PlaneGeometry(16, 16), toon('#ffffff', { map: floorTexture() }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.z = 4.8;
  floor.receiveShadow = true;
  group.add(floor);

  const back = new Mesh(new PlaneGeometry(16, 5.5), toon('#ffffff', { map: wallTexture('#f7e3c7', '#f2d9b8') }));
  back.position.set(0, 2.75, -3.2);
  back.receiveShadow = true;
  group.add(back);
  const side = new Mesh(new PlaneGeometry(16, 5.5), toon('#ffffff', { map: wallTexture('#f3d4c4', '#eec7b4') }));
  side.rotation.y = Math.PI / 2;
  side.position.set(-6, 2.75, 4.8);
  side.receiveShadow = true;
  group.add(side);
  const skirting = new Mesh(new BoxGeometry(12, 0.16, 0.06), toon('#e9c39a'));
  skirting.position.set(0, 0.08, -3.17);
  group.add(skirting);

  // window with glowing panes (bloom picks these up)
  const win = new Group();
  const frame = new Mesh(new BoxGeometry(2.2, 1.7, 0.1), toon('#fff6ea'));
  win.add(frame);
  const glass = new MeshBasicMaterial({ color: new Color('#ffe9b8').multiplyScalar(1.25) });
  for (const [x, y] of [[-0.51, 0.39], [0.51, 0.39], [-0.51, -0.39], [0.51, -0.39]]) {
    const pane = new Mesh(new PlaneGeometry(0.94, 0.7), glass);
    pane.position.set(x, y, 0.06);
    win.add(pane);
  }
  win.position.set(-1.8, 2.6, -3.14);
  group.add(win);

  // rugs under each stage
  const rugColors = [['#9ad1c8', '#e8f6f2'], ['#f6b6a8', '#fff0ea']];
  [-1, 1].forEach((s, i) => {
    const rug = new Mesh(new CircleGeometry(0.95, 48), toon(rugColors[i][0]));
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(s * spacing, 0.004, 0.2);
    rug.receiveShadow = true;
    const inner = new Mesh(new CircleGeometry(0.72, 48), toon(rugColors[i][1]));
    inner.rotation.x = -Math.PI / 2;
    inner.position.set(s * spacing, 0.006, 0.2);
    inner.receiveShadow = true;
    group.add(rug, inner);
  });

  // floor lamp
  const lamp = new Group();
  lamp.add(makeToonMesh(new CylinderGeometry(0.22, 0.26, 0.06, 24), { ...o, color: '#6b4b3a' }));
  const pole = makeToonMesh(new CylinderGeometry(0.03, 0.03, 1.9, 10), { ...o, color: '#6b4b3a' });
  pole.position.y = 0.95;
  lamp.add(pole);
  const shade = new Mesh(new ConeGeometry(0.36, 0.42, 28, 1, true), new MeshBasicMaterial({ color: new Color('#ffd79a').multiplyScalar(1.12), side: 2 }));
  shade.position.y = 2.0;
  lamp.add(shade);
  lamp.position.set(3.9, 0, -2.3);
  group.add(lamp);

  // plants
  const plant = (x, z, s) => {
    const p = new Group();
    const pot = makeToonMesh(new CylinderGeometry(0.22, 0.16, 0.36, 20), { ...o, color: '#e07a5f' });
    p.add(pot);
    for (const [dx, dy, dz, r] of [[0, 0.42, 0, 0.26], [0.16, 0.56, 0.05, 0.18], [-0.15, 0.52, -0.04, 0.2], [0.02, 0.7, 0.02, 0.15]]) {
      const leaf = makeToonMesh(new SphereGeometry(r, 16, 12), { ...o, color: '#6fbf73' });
      leaf.position.set(dx, dy, dz);
      p.add(leaf);
    }
    p.scale.setScalar(s);
    p.position.set(x, 0, z);
    group.add(p);
  };
  plant(-4.9, -2.4, 1.3);
  plant(4.9, -1.2, 1.0);

  // shelf with books
  const shelf = new Group();
  shelf.add(makeToonMesh(new BoxGeometry(1.6, 0.08, 0.36), { ...o, color: '#c98f5e' }));
  const bookColors = ['#ef8354', '#4f9dde', '#f7c548', '#8ac926', '#c77dff', '#ff99c8'];
  let bx = -0.66;
  bookColors.forEach((c, i) => {
    const h = 0.32 + ((i * 37) % 10) / 60;
    const book = makeToonMesh(new BoxGeometry(0.14, h, 0.26), { ...o, color: c });
    book.position.set(bx, 0.04, 0);
    bx += 0.17;
    shelf.add(book);
  });
  shelf.position.set(1.9, 2.1, -3.0);
  group.add(shelf);

  // string lights
  const bulbs = [];
  const bulbColors = ['#ffd27a', '#ff9e9e', '#9ee6ff', '#c8ff9e'];
  for (let i = 0; i < 26; i++) {
    const x = -5.4 + i * 0.43;
    const y = 4.3 - Math.sin((i / 25) * Math.PI) * 0.45;
    const m = new MeshBasicMaterial({ color: new Color(bulbColors[i % 4]).multiplyScalar(1.8) });
    const b = new Mesh(new SphereGeometry(0.045, 10, 8), m);
    b.position.set(x, y, -3.1);
    group.add(b);
    bulbs.push({ m, base: new Color(bulbColors[i % 4]), phase: i * 1.7 });
  }

  // lights
  const hemi = new HemisphereLight('#fff1dc', '#b48a6a', 1.25);
  group.add(hemi);
  const sun = new DirectionalLight('#ffe2b8', 2.4);
  sun.position.set(-3.5, 6.5, 4.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(render.shadowMapSize, render.shadowMapSize);
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -3, near: 0.5, far: 20 });
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 3;
  group.add(sun);
  const warm = new PointLight('#ffb070', 2.2, 5, 2);
  warm.position.set(3.9, 2.0, -2.2);
  group.add(warm);

  return {
    group,
    update(t) {
      for (const b of bulbs) {
        const k = 1.3 + 0.35 * Math.sin(t * 2.1 + b.phase);
        b.m.color.copy(b.base).multiplyScalar(k);
      }
    },
  };
}
