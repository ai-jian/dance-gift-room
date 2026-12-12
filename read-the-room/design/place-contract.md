# Place contract

Every place is one ES module `src/places/<id>.js` exporting `build()` and nothing else that the
engine needs. It is built only from `three` and `src/engine/kit.js`. No external assets, no other
imports from the game. Read `src/engine/kit.js` in full first: it is the whole API. Palette, per-place lighting tables, props and the anomaly come from `design/art-bible.md`.

```js
import * as THREE from 'three';
import { PAL, TEX, mat, glow, sign, PlaceBuilder, DOOR, EYE } from '../engine/kit.js';

/** @returns {PlaceDef} */
export function build() {
  const b = new PlaceBuilder('laundromat');
  // ... floors, ceiling, walls, props, lights
  const door = b.doorWall({ at: [0, 6], facing: 'z-', span: [-4, 4], h: 3, mat: wallMat });
  return b.finish({
    env: { fog: '#1a1426', fogDensity: 0.035, ambient: '#3a3350', ambientGround: '#120e1a', ambientIntensity: 0.5, background: '#0e0b16' },
    door,
    bounds: { minX: -4, maxX: 4, minZ: -30, maxZ: 6 },
    thingSpots: [{ pos: [1.2, 0.9, -3] }, { pos: [-2, 0.45, -8] }],
    wish: { signPos: [0, 1.7, -6], signRotY: 0, spot: [0, 0.9, -5.6] },
    resident: { pos: [1.5, 0, -7], yaw: Math.PI },
  });
}
```

## Rules the engine relies on

1. **Units and axes.** Metres. Floor at y = 0. The player's eye is at 1.6 m. Local coordinates;
   the engine moves the whole group somewhere far away, so never use world positions.
2. **First-person rooms.** There is always a ceiling or a sky overhead and walls or a believable
   horizon all round. The player must never see the void, the outside of the place, or an edge of the
   floor. Long vistas end in fog, a turn, or a far wall. Repetition to a vanishing point is the main
   liminal device: build long (20–60 m) in at least one direction.
3. **The door.** Exactly one `b.doorWall(...)`. It makes a wall with a 0.9 × 2.05 m hole and returns
   the anchor to pass to `finish({ door })`. `facing` is the direction INTO the room. The door wall is
   an outer boundary wall: put **nothing** behind it (on the side opposite to `facing`), and nothing
   within 1.2 m in front of the hole. The engine adds the door frame, the leaf and the portal itself.
   Leave the first 3 m in front of the door clear so that arrival is a view, not a face full of prop.
4. **Colliders.** `b.box()` and `b.wall()` add axis-aligned XZ colliders automatically for anything
   between 0.25 m and 1.9 m high. Add `b.collider(minX, maxX, minZ, maxZ)` by hand for anything built
   from raw meshes. The player is a 0.3 m circle. `bounds` is the hard outer limit; make sure walls
   or colliders stop the player before the fog stops being convincing.
5. **Lights.** At most **6** real lights (`b.point`, `b.spot`), at most **1** of them with
   `shadow: true`. Every real light sits at a visible source (a tube, a bulb, a sign, a screen) and
   uses a palette hue: orange = sodium/tungsten, green = fluorescent/exit sign/appliance display,
   violet = dusk sky/neon/CRT. Everything else is emissive (`b.lamp`, `glow()`, lit `sign`). No
   DirectionalLight, AmbientLight or HemisphereLight of your own: the engine owns the ambient term through `env`, and open-air places may ask for the sky with `env.sky = { color, intensity, from: [x, y, z] }` (one engine-owned directional light, no shadows; it does not count toward the 6).
6. **Colour.** Only `PAL` hues and neutrals (tints and shades of them are fine). Each place has one
   dominant hue (≈60 %), one secondary (≈30 %), one accent (≈10 %): see `design/art-bible.md`.
7. **Cost.** ≤ 450 meshes per place, reuse geometries and materials (create each material once,
   outside loops). Use `THREE.InstancedMesh` for long repetitions. No per-frame allocation in
   `b.onUpdate` callbacks. Textures come from `TEX.*` (512 px canvases); create each once.
8. **Anchors returned through `finish`.**
   - `thingSpots`: 2 surfaces at 0.4–1.1 m height where a small carriable thing can sit, reachable,
     not within 2 m of the door.
   - `wish`: where the place states what it is missing. `signPos`/`signRotY` is a wall or stand at eye
     height that the engine hangs a lit 0.9 × 0.45 m sign on (leave that patch empty); `spot` is a
     surface top (0.7–1.0 m high, e.g. a ledge, counter, bench) within 1 m in front of the sign where
     the player sets a thing down. Build a visible surface there. Put it 6–14 m from the door, in
     view from the door or one turn away.
   - `resident`: a clear 1.5 × 1.5 m patch of floor 2–5 m from the wish spot, where a figure of
     light will stand once the wish is granted. `yaw` faces the direction it looks.
9. **Animation.** Subtle only (a flickering tube, a drum turning, a sign buzzing) through
   `b.onUpdate((dt, t) => ...)`. `t` is seconds since start.
10. **Style.** Urban dreamcore, liminal, magical realism; photoreal-leaning, quiet, slightly wrong.
    Never cartoon, never horror, no people, no seaside, no stone arches. One magical-realist anomaly
    per place, built into the architecture (see the art bible).

## PlaceDef (what `finish` returns)

`{ id, group, colliders, lights, update(dt, t, state), env, door, bounds, thingSpots, wish?, resident?, extra? }`

`home` additionally returns `extra.console` (the three slots by the front door) and `extra.annex`
(doorways in furniture), which only the engine uses.
