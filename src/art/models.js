/**
 * The V2Fun-generated models in assets/models/, by name. Each is a small GLB
 * (see assets/models/README.md for where every file came from) that is
 * turned into one merged geometry with its base on the floor, ready for the
 * toon material and for the creature bodies.
 */
import { loadGlbObject } from '../creatures/glbObject.js';

const FILES = import.meta.glob('../../assets/models/*.glb', { query: '?url', import: 'default', eager: true });

/** Names of the models that are bundled (file names without `.glb`). */
export function modelNames() {
  return Object.keys(FILES).map((k) => k.split('/').pop().replace(/\.glb$/, ''));
}

/** Url of a bundled model, or null. */
export function modelUrl(name) {
  const hit = Object.entries(FILES).find(([k]) => k.endsWith(`/${name}.glb`));
  return hit ? hit[1] : null;
}

/**
 * Loads a bundled model as a body object.
 * @param {string} name File name without `.glb` (a prop id, or a resident's `parts.model`).
 * @param {number} height Height in room units.
 * @returns {Promise<{geometry: object, height: number, halfWidthAt: (y: number) => number, map: object|null, color: string}|null>} Null when there is no such model.
 */
export async function loadModel(name, height) {
  const url = modelUrl(name);
  if (!url) return null;
  return loadGlbObject(url, height);
}
