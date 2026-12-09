/**
 * Friends "from other players' worlds", the things a creature can carry, and
 * the egg it hatches from. All built in code: friends stand in for creatures
 * other players would have made (their models would come from V2Fun too).
 *
 * Implements design/game-brief.md, Features: "小屋的一天".
 */
import {
  BoxGeometry, Color, ConeGeometry, CylinderGeometry, Group, IcosahedronGeometry, Mesh, MeshBasicMaterial,
  SphereGeometry, TorusGeometry,
} from 'three';
import { makeToonMesh } from '../engine/toon.js';
import { buildObject } from './objects.js';
import { buildPuffy } from './puffy.js';
import { Creature } from './creature.js';

/** A smiling star, drawn the way a player might draw one. */
export function drawStar(size = 512) {
  const c = document.createElement('canvas');
  c.width = size; c.height = size;
  const g = c.getContext('2d');
  const cx = size / 2, cy = size * 0.52, R = size * 0.42, r = size * 0.21;
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r : R;
    g.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
  }
  g.closePath();
  g.lineJoin = 'round';
  g.fillStyle = '#ffd24d';
  g.strokeStyle = '#ffd24d';
  g.lineWidth = size * 0.07;
  g.fill(); g.stroke();
  // face
  g.fillStyle = '#2a1f1d';
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * size * 0.075, cy - size * 0.02, size * 0.022, size * 0.03, 0, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = '#ff9a8a';
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * size * 0.13, cy + size * 0.035, size * 0.03, size * 0.018, 0, 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = '#2a1f1d'; g.lineWidth = size * 0.012; g.lineCap = 'round';
  g.beginPath(); g.arc(cx, cy + size * 0.025, size * 0.035, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  return c;
}

/**
 * Builds a friend.
 * @param {object} def A `config.friends` entry (or `config.guest`).
 * @param {import('../motion/library.js').DanceLibrary} library
 * @param {object} config
 * @returns {Creature}
 */
export function buildFriend(def, library, config) {
  const object = def.model === 'star'
    ? buildPuffy(drawStar(), { mask: 'alpha' }, config.puffy)
    : buildObject(def.model, def.model === 'dango' ? def.color : undefined);
  const c = new Creature({ id: def.id, name: def.name, bodyType: def.body, object, library, config, scale: 0.92 });
  c.def = def;
  return c;
}

/**
 * Builds a small thing to carry.
 * @param {'flower'|'record'|'yarn'|'gem'} id
 * @param {{outlineWidth: number, outlineColor: string}} render
 * @returns {Group}
 */
export function buildItem(id, render) {
  const o = { outlineWidth: render.outlineWidth * 0.8, outlineColor: render.outlineColor };
  const g = new Group();
  if (id === 'flower') {
    for (let i = 0; i < 5; i++) {
      const petal = makeToonMesh(new SphereGeometry(0.07, 12, 8), { ...o, color: '#ff9aa8' });
      const a = (i / 5) * Math.PI * 2;
      petal.position.set(Math.cos(a) * 0.08, Math.sin(a) * 0.08, 0);
      petal.scale.z = 0.5;
      g.add(petal);
    }
    const centre = makeToonMesh(new SphereGeometry(0.055, 12, 8), { ...o, color: '#ffd24d' });
    centre.position.z = 0.02;
    g.add(centre);
  } else if (id === 'record') {
    const disc = makeToonMesh(new CylinderGeometry(0.16, 0.16, 0.02, 28), { ...o, color: '#2f2626' });
    disc.rotation.x = Math.PI / 2;
    const label = makeToonMesh(new CylinderGeometry(0.06, 0.06, 0.026, 20), { ...o, color: '#ff8f6b' });
    label.rotation.x = Math.PI / 2;
    g.add(disc, label);
  } else if (id === 'yarn') {
    g.add(makeToonMesh(new SphereGeometry(0.13, 18, 12), { ...o, color: '#5aa7ff' }));
    for (const [rx, ry] of [[0.4, 0], [1.2, 0.6], [-0.7, 1.1]]) {
      const loop = new Mesh(new TorusGeometry(0.132, 0.012, 6, 24), new MeshBasicMaterial({ color: '#cfe6ff' }));
      loop.rotation.set(rx, ry, 0);
      g.add(loop);
    }
  } else {
    const gem = makeToonMesh(new IcosahedronGeometry(0.12, 0), { ...o, color: '#ffd24d' });
    gem.scale.y = 1.25;
    g.add(gem);
    const glint = new Mesh(new SphereGeometry(0.03, 8, 6), new MeshBasicMaterial({ color: new Color('#fff6c8').multiplyScalar(2) }));
    glint.position.set(0.06, 0.1, 0.08);
    g.add(glint);
  }
  return g;
}

/**
 * The egg a creature hatches from.
 * @param {{outlineWidth: number, outlineColor: string}} render
 * @returns {{group: Group, update: (t: number, excitement: number) => void}}
 */
export function buildEgg(render) {
  const o = { outlineWidth: render.outlineWidth, outlineColor: render.outlineColor };
  const group = new Group();
  const shellGeo = new SphereGeometry(0.42, 32, 24);
  shellGeo.scale(1, 1.25, 1);
  shellGeo.translate(0, 0.52, 0);
  const shell = makeToonMesh(shellGeo, { ...o, color: '#fff3df' });
  group.add(shell);
  const spots = [['#ff9aa8', 0.5, 0.75, 0.9], ['#9ad1c8', -0.9, 0.5, 0.7], ['#ffd24d', 2.4, 0.9, 0.8], ['#b9a3ff', 1.4, 0.35, 1.0], ['#ff8f6b', -2.2, 0.8, 0.75]];
  for (const [color, a, y, s] of spots) {
    const spot = makeToonMesh(new SphereGeometry(0.1 * s, 12, 8), { ...o, color });
    const rr = 0.4 * Math.sqrt(Math.max(0.05, 1 - ((y - 0.52) / 0.525) ** 2));
    spot.position.set(Math.sin(a) * rr, y, Math.cos(a) * rr);
    spot.scale.setScalar(0.6);
    group.add(spot);
  }
  const nest = makeToonMesh(new TorusGeometry(0.4, 0.1, 10, 28), { ...o, color: '#d9a877' });
  nest.rotation.x = Math.PI / 2;
  nest.position.y = 0.07;
  group.add(nest);
  const bow = makeToonMesh(new ConeGeometry(0.08, 0.16, 10), { ...o, color: '#ff8a5c' });
  bow.position.y = 1.12;
  group.add(bow);
  const u = shell.userData.uniforms;
  return {
    group,
    /** @param {number} t Seconds. @param {number} excitement 0..1 how close to hatching. */
    update(t, excitement) {
      const f = 5 + excitement * 16;
      group.rotation.z = Math.sin(t * f) * (0.03 + excitement * 0.12);
      u.uScaleY.value = 1 + Math.sin(t * f * 0.5) * 0.03 * (1 + excitement * 2);
      u.uScaleXZ.value = 1 - Math.sin(t * f * 0.5) * 0.02 * (1 + excitement * 2);
    },
  };
}

/** A small box helper used by world props. */
export function toonBox(w, h, d, color, render) {
  return makeToonMesh(new BoxGeometry(w, h, d), { outlineWidth: render.outlineWidth, outlineColor: render.outlineColor, color });
}
