# Read the Room · 察言观室

> What if your front door did not lead to where the building is, but to what your room *means*?

A first-person Three.js game. You never leave through the same door twice.
Whatever you leave on the entry console is a sentence; the front door reads it and
opens onto the place that sentence is closest to. A single sock and an alarm clock
is a laundromat at 3 a.m. An umbrella and a goldfish bowl is a rooftop. Something
the door cannot read is a place with no name, where the thing stands 14 m tall.

## Run

```bash
npm install
npm run dev      # http://localhost:5196
npm test         # 38 unit tests (reading rules, resident poses)
npm run build
```

## Controls

| Key | Action |
|---|---|
| ↑ ↓ (or W S) | walk |
| ← → | turn (A D sidestep) |
| Space (or E, Enter, click) | pick up, set down, swap, open a door, offer a thing. Acts on the nearest thing in front of you: no aiming needed |
| Q | put down what you hold |
| P | postcard of where you are |
| M | mute |

Keyboard only by default. "我有鼠标" on the title page turns on mouse look.
The top-left panel always says what to do next, and an orange waypoint points at it.

## The loop

1. **Arrange** up to three things on the console by the front door.
2. **Read**: the strip above the door spells out what it understood; the transom
   glows in the colour of the destination.
3. **Cross**: open the door and walk through. The doorway is a real portal, you
   see the other place before you step into it, and home behind you after.
4. **Grant**: every place is missing something ("这里缺…"). Bring a thing that
   fits and someone turns up there. The place is then annexed to a piece of
   furniture at home: bathroom door → laundromat, wardrobe → platform,
   fridge → konbini, balcony door → rooftop.
5. **Make**: type a thought into the microwave and it heats it into a thing.
   New things make new sentences.
6. Grant all four and come home.

An empty console opens the door onto your own home.

## Where V2Fun drives the game

| Game moment | V2Fun endpoint |
|---|---|
| The door reading the console sentence against every place | `texts/rankings` |
| Judging whether an offered thing fits a wish | `texts/rankings` |
| Microwave: thought → picture | `images/generations` |
| Microwave: picture → thing you can carry | `3d_models/meshes` (image-to-3D) |
| What the door calls a thing it has never seen | `images/captions` |
| How a resident sits, waits, leans | `motions/retrievals` |

The HUD ticker (bottom left) labels every call with its real source:

- **LIVE**: the dev proxy has a key and the call went to V2Fun.
- **BAKED**: answered from `public/baked/manifest.json`, produced by V2Fun at build time.
- **LOCAL**: no key and no bake. Procedural stand-in models and design-time
  affinity numbers from `src/data/content.json`.

### Current status (honest)

The game is fully playable in **LOCAL** mode. The live and baked paths are
written but **have never been run against the real API**, because no key was
available in this folder. Loading baked GLBs and baked scores into the game is
not wired yet either.

### Turning V2Fun on

1. Create `read-the-room/.env.local` with one line: `V2FUN_API_KEY=...`
   (gitignored; the key stays in the dev server and never reaches the browser).
2. `node tools/bake.mjs --probe` checks the key, balance and one cheap call.
3. `node tools/bake.mjs` bakes images, meshes, captions, rankings and motions
   into `public/baked/`.
4. `npm run dev`: the ticker should now say LIVE.

## Layout

```
design/       concept, art bible, game design, place contract, audio
src/engine/   kit (palette, textures, PlaceBuilder), world (portals), player
src/places/   home, corridor, laundromat, platform, konbini, rooftop, unnamed
src/game/     game rules, reading, things, residents
src/v2fun/    client (live / baked / local)
src/data/     content.json: every tunable value
tools/        bake.mjs, check-place.mjs
production/qa/evidence/   retained screenshots
```

## Look

Triadic palette: orange `#F09342`, green `#5CD695`, violet `#A467E9`. Each place
has one dominant hue and every light has a visible source (lamp, tube, sign,
screen, window) in a triad colour. See `design/art-bible.md`.
