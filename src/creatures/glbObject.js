/**
 * Turns a V2Fun image-to-3D model (GLB) into the same "object" shape the
 * bodies use for stand-ins: one merged geometry with its base at y = 0.
 * NOT YET RUN against a real V2Fun model (no API credit when written); the
 * game falls back to the puffy sticker body if anything here throws.
 */
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Box3, Vector3 } from 'three';

/**
 * @param {string} url GLB url.
 * @param {number} height Target height in room units.
 * @returns {Promise<{geometry: object, height: number, halfWidthAt: (y: number) => number, map: object|null, color: string}>}
 */
export async function loadGlbObject(url, height) {
  const gltf = await new GLTFLoader().loadAsync(url);
  gltf.scene.updateMatrixWorld(true);
  const parts = [];
  let map = null;
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry.clone().applyMatrix4(o.matrixWorld);
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
    if (!g.attributes.normal) g.computeVertexNormals();
    parts.push(g.index ? g.toNonIndexed() : g);
    map = map ?? o.material?.map ?? null;
  });
  if (!parts.length) throw new Error('model has no meshes');
  const hasUv = parts.every((g) => g.attributes.uv);
  if (!hasUv) for (const g of parts) g.deleteAttribute('uv');
  const geometry = mergeGeometries(parts);
  const box = new Box3().setFromBufferAttribute(geometry.attributes.position);
  const size = box.getSize(new Vector3());
  const centre = box.getCenter(new Vector3());
  const s = height / Math.max(1e-6, size.y);
  geometry.translate(-centre.x, -box.min.y, -centre.z);
  geometry.scale(s, s, s);
  const half = (size.x * s) / 2;
  return { geometry, height, halfWidthAt: () => half * 0.85, map: hasUv ? map : null, color: '#e8d8c8' };
}
