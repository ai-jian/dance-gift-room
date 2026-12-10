/**
 * World fragments: the piece of their own world each friend leaves behind.
 * By the party the room is a collage of them (sea, desert café, snow ranch,
 * night sky). Each fragment is a floor patch and a few animated props, and
 * pops in with a bounce.
 *
 * Implements design/game-brief.md, Features: "朋友…留下世界碎片" and
 * "拼贴成多个世界的房间".
 */
import {
  CircleGeometry, Color, ConeGeometry, CylinderGeometry, Group, Mesh, MeshBasicMaterial, MeshToonMaterial,
  SphereGeometry, TorusGeometry,
} from 'three';
import { getGradientMap, makeToonMesh } from './toon.js';

function patch(radius, color, wobble) {
  const geo = new CircleGeometry(radius, 40);
  const p = geo.attributes.position;
  for (let i = 1; i < p.count; i++) {
    const a = Math.atan2(p.getY(i), p.getX(i));
    const k = 1 + Math.sin(a * 3 + wobble) * 0.12 + Math.sin(a * 5 + wobble * 2) * 0.06;
    p.setXY(i, p.getX(i) * k, p.getY(i) * k);
  }
  const m = new Mesh(geo, new MeshToonMaterial({ color: new Color(color), gradientMap: getGradientMap() }));
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.013;
  m.receiveShadow = true;
  return m;
}

/**
 * Builds one fragment.
 * @param {'sea'|'desert'|'snow'|'space'} id
 * @param {{spot: number[], color: string}} def `config.worlds[id]`
 * @param {{outlineWidth: number, outlineColor: string}} render
 * @returns {{group: Group, update: (t: number, dt: number) => void, show: () => void, hide: () => void, visible: boolean}}
 */
export function buildWorld(id, def, render) {
  const o = { outlineWidth: render.outlineWidth * 1.3, outlineColor: render.outlineColor };
  const group = new Group();
  group.position.set(def.spot[0], 0, def.spot[1]);
  const anim = [];
  const add = (mesh, x, y, z) => { mesh.position.set(x, y, z); group.add(mesh); return mesh; };

  if (id === 'sea') {
    group.add(patch(1.15, '#8fd6e8', 0.3));
    for (const [x, z, h, c] of [[-0.35, -0.3, 0.7, '#ff8fa3'], [0.1, -0.5, 0.95, '#ff6f91'], [0.5, -0.2, 0.55, '#ffb3c1']]) {
      const coral = add(makeToonMesh(new CylinderGeometry(0.05, 0.11, h, 8), { ...o, color: c }), x, h / 2, z);
      for (const s of [-1, 1]) {
        const arm = makeToonMesh(new CylinderGeometry(0.035, 0.05, h * 0.45, 8), { ...o, color: c });
        arm.position.set(s * 0.13, h * 0.2, 0);
        arm.rotation.z = -s * 0.7;
        coral.add(arm);
      }
    }
    add(makeToonMesh(new SphereGeometry(0.2, 14, 10), { ...o, color: '#fff3df' }), 0.55, 0.12, 0.45).scale.set(1, 0.55, 0.9);
    for (let i = 0; i < 9; i++) {
      const b = new Mesh(new SphereGeometry(0.04 + (i % 3) * 0.02, 10, 8), new MeshBasicMaterial({ color: '#e6fbff', transparent: true, opacity: 0.75 }));
      group.add(b);
      anim.push((t) => {
        const k = ((t * 0.25 + i / 9) % 1);
        b.position.set(Math.sin(i * 2.4) * 0.7 + Math.sin(t * 1.3 + i) * 0.06, 0.2 + k * 2.3, Math.cos(i * 1.7) * 0.5);
        b.material.opacity = 0.8 * (1 - k);
      });
    }
  } else if (id === 'desert') {
    group.add(patch(1.1, '#f2c078', 1.1));
    const cactus = add(makeToonMesh(new CylinderGeometry(0.16, 0.18, 1.0, 12), { ...o, color: '#6fbf73' }), -0.3, 0.5, -0.35);
    for (const [s, y] of [[-1, 0.1], [1, 0.25]]) {
      const arm = makeToonMesh(new CylinderGeometry(0.08, 0.08, 0.4, 10), { ...o, color: '#6fbf73' });
      arm.position.set(s * 0.26, y, 0);
      cactus.add(arm);
    }
    const bloom = makeToonMesh(new SphereGeometry(0.07, 10, 8), { ...o, color: '#ff8fa3' });
    bloom.position.y = 0.54;
    cactus.add(bloom);
    // café table with a parasol
    add(makeToonMesh(new CylinderGeometry(0.3, 0.3, 0.05, 20), { ...o, color: '#fff3df' }), 0.45, 0.5, 0.1);
    add(makeToonMesh(new CylinderGeometry(0.03, 0.03, 1.5, 8), { ...o, color: '#8a6a55' }), 0.45, 0.75, 0.1);
    const parasol = add(makeToonMesh(new ConeGeometry(0.62, 0.3, 8), { ...o, color: '#ff8f6b' }), 0.45, 1.6, 0.1);
    anim.push((t) => { parasol.rotation.y = t * 0.4; });
    const sun = add(new Mesh(new SphereGeometry(0.2, 16, 12), new MeshBasicMaterial({ color: new Color('#ffd27a').multiplyScalar(1.6) })), -0.5, 2.5, -0.6);
    anim.push((t) => { sun.scale.setScalar(1 + Math.sin(t * 2) * 0.06); });
  } else if (id === 'snow') {
    group.add(patch(1.15, '#f3f9ff', 2.2));
    for (const [x, z, s] of [[-0.4, -0.3, 1], [0.35, -0.5, 0.75]]) {
      const tree = new Group();
      const trunk = makeToonMesh(new CylinderGeometry(0.07, 0.09, 0.3, 8), { ...o, color: '#8a6a55' });
      trunk.position.y = 0.15;
      tree.add(trunk);
      for (const [y, r] of [[0.5, 0.36], [0.82, 0.28], [1.1, 0.19]]) {
        const tier = makeToonMesh(new ConeGeometry(r, 0.45, 10), { ...o, color: '#5fae7b' });
        tier.position.y = y;
        tree.add(tier);
        const snow = makeToonMesh(new ConeGeometry(r * 0.55, 0.2, 10), { ...o, color: '#ffffff' });
        snow.position.y = y + 0.15;
        tree.add(snow);
      }
      tree.scale.setScalar(s);
      tree.position.set(x, 0, z);
      group.add(tree);
    }
    const sm = new Group();
    for (const [y, r] of [[0.2, 0.22], [0.5, 0.16]]) {
      const ball = makeToonMesh(new SphereGeometry(r, 16, 12), { ...o, color: '#ffffff' });
      ball.position.y = y;
      sm.add(ball);
    }
    const nose = makeToonMesh(new ConeGeometry(0.03, 0.12, 8), { ...o, color: '#ff8a5c' });
    nose.position.set(0, 0.5, 0.18);
    nose.rotation.x = Math.PI / 2;
    sm.add(nose);
    sm.position.set(0.45, 0, 0.35);
    group.add(sm);
    for (let i = 0; i < 12; i++) {
      const f = new Mesh(new SphereGeometry(0.025, 6, 5), new MeshBasicMaterial({ color: '#ffffff' }));
      group.add(f);
      anim.push((t) => {
        const k = ((t * 0.18 + i / 12) % 1);
        f.position.set(Math.sin(i * 2.1) * 0.9 + Math.sin(t + i) * 0.1, 2.4 - k * 2.4, Math.cos(i * 1.3) * 0.7);
      });
    }
  } else {
    group.add(patch(1.0, '#5b4fa8', 3.1));
    const planet = add(makeToonMesh(new SphereGeometry(0.3, 20, 14), { ...o, color: '#ff9ad5' }), -0.6, 2.2, 0);
    const ring = new Mesh(new TorusGeometry(0.46, 0.035, 8, 36), new MeshBasicMaterial({ color: new Color('#ffe9a8').multiplyScalar(1.3) }));
    ring.rotation.x = 1.25;
    planet.add(ring);
    anim.push((t) => { planet.position.y = 2.2 + Math.sin(t * 1.2) * 0.08; planet.rotation.y = t * 0.5; });
    for (let i = 0; i < 14; i++) {
      const s = new Mesh(new SphereGeometry(0.035, 6, 5), new MeshBasicMaterial({ color: '#fff6c8' }));
      s.position.set(Math.sin(i * 2.7) * 1.4, 0.9 + ((i * 0.37) % 1) * 2.2, -0.45 + Math.cos(i * 1.9) * 0.2);
      group.add(s);
      anim.push((t) => { s.material.color.set('#fff6c8').multiplyScalar(1 + Math.sin(t * 3 + i * 1.3)); });
    }
    add(makeToonMesh(new ConeGeometry(0.16, 0.5, 10), { ...o, color: '#fff3df' }), 0.55, 0.45, 0.2);
    add(makeToonMesh(new CylinderGeometry(0.16, 0.16, 0.2, 10), { ...o, color: '#ff8f6b' }), 0.55, 0.1, 0.2);
  }

  group.visible = false;
  group.scale.setScalar(0.001);
  const state = { shown: false, k: 0, v: 0 };
  return {
    group,
    get visible() { return state.shown; },
    /** Pops the fragment into the room. */
    show() { state.shown = true; group.visible = true; },
    /** Takes the fragment out of the room again. */
    hide() { state.shown = false; state.k = 0; state.v = 0; group.visible = false; group.scale.setScalar(0.001); },
    update(t, dt) {
      if (!state.shown) return;
      // springy pop-in
      state.v += (140 * (1 - state.k) - 12 * state.v) * dt;
      state.k += state.v * dt;
      group.scale.setScalar(Math.max(0.001, state.k));
      for (const fn of anim) fn(t);
    },
  };
}
