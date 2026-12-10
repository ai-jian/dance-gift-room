/**
 * The egg a creature hatches from.
 */
import { ConeGeometry, Group, SphereGeometry, TorusGeometry } from 'three';
import { makeToonMesh } from '../engine/toon.js';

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
