/**
 * Headless contract check for a place module:  node tools/check-place.mjs laundromat
 * Stubs the 2D canvas, runs build(), and reports observations (counts, anchors).
 * It observes; it does not judge how the place looks.
 */
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const noop = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : noop), apply: () => noop, set: () => true });
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => noop, style: {} }) };
globalThis.window = globalThis;

const id = process.argv[2];
const here = path.dirname(fileURLToPath(import.meta.url));
const mod = await import(pathToFileURL(path.resolve(here, `../src/places/${id}.js`)));
const def = mod.build();
const problems = [];
let meshes = 0, tris = 0; const mats = new Set(), geos = new Set();
def.group.traverse((o) => {
  if (o.isMesh) {
    meshes++; mats.add(o.material); geos.add(o.geometry);
    const g = o.geometry; const n = (g.index ? g.index.count : g.attributes.position.count) / 3;
    tris += n * (o.isInstancedMesh ? o.count : 1);
  }
  if (o.isLight && !def.lights.includes(o)) problems.push(`light not created through the builder: ${o.type}`);
  if (o.isDirectionalLight || o.isAmbientLight || o.isHemisphereLight) problems.push(`forbidden light type ${o.type}`);
});
const shadows = def.lights.filter((l) => l.castShadow).length;
if (def.lights.length > 6) problems.push(`${def.lights.length} lights (max 6)`);
if (shadows > 1) problems.push(`${shadows} shadow casters (max 1)`);
if (meshes > 450) problems.push(`${meshes} meshes (max 450)`);
for (const k of ['env', 'door', 'bounds', 'thingSpots']) if (!def[k]) problems.push(`missing ${k}`);
if (id !== 'home' && id !== 'unnamed' && id !== 'corridor') for (const k of ['wish', 'resident']) if (!def[k]) problems.push(`missing ${k}`);
if (def.door) {
  const n = { x: Math.sin(def.door.yaw), z: Math.cos(def.door.yaw) };
  // nothing may collide in the 1.2 m in front of the door
  for (let s = 0.35; s <= 1.2; s += 0.2) {
    const x = def.door.position.x + n.x * s, z = def.door.position.z + n.z * s;
    for (const c of def.colliders) if (x > c.minX - 0.3 && x < c.maxX + 0.3 && z > c.minZ - 0.3 && z < c.maxZ + 0.3) { problems.push(`collider blocks the door at ${s.toFixed(2)} m: ${JSON.stringify(c)}`); s = 9; break; }
  }
}
try { def.update(0.016, 1, {}); def.update(0.016, 2, {}); } catch (e) { problems.push(`update() threw: ${e.message}`); }
console.log(JSON.stringify({ id: def.id, meshes, triangles: Math.round(tris), materials: mats.size, geometries: geos.size, lights: def.lights.length, shadows, colliders: def.colliders.length, door: def.door && { pos: def.door.position.toArray(), yaw: def.door.yaw }, bounds: def.bounds, thingSpots: def.thingSpots, wish: def.wish, resident: def.resident, env: def.env }, null, 1));
console.log(problems.length ? `PROBLEMS:\n- ${problems.join('\n- ')}` : 'No contract problems observed.');
