/**
 * The room's art, in one object: the frame, the world fragments residents
 * tape in, the four vibes and the transformation between them, the furniture
 * that reacts to the beat and to clicks, and the marks under everyone's
 * feet. It can stand in for engine/room.js (same `group`, `background`,
 * `update`, `setDoor`, `setTheme`).
 *
 * Wiring, in the game's frame loop:
 *   art.onBeat(G.beats());            // every frame, before update
 *   art.update(elapsedSec, dt);       // every frame
 *   art.onPointer(raycaster);         // on a click; null means "not mine"
 *   art.setVibe('disco');             // when the song changes
 *   art.addResident(row);             // when a resident is shown
 *   art.focus(x, z); art.unfocus();   // the answering close-up
 *   art.celebrate(x, z, [a, b]);      // two creatures became friends
 *   art.perfect(x, z, { text });      // every beat hit: ribbon and confetti
 *   art.setCrowd(points);             // where the creatures are, so the furniture notices them
 *   art.greet(x, z);                  // somebody hatched: the furniture says hello
 *
 * With no music the room keeps its own beat (the vibe's tempo): just do not
 * call onBeat.
 *
 * Language: the room draws no words, only symbols (notes, stars, hearts), so
 * nothing here needs translating. Names for a vibe or a resident come from the
 * game's string tables, never from this module; events carry ids, not text.
 *
 * Implements design/art/art-bible.md and design/game-brief.md, Features:
 * "歌 = 氛围" and the look of "共享房间".
 */
import { Box3, CanvasTexture, Color, Group, Mesh, MeshBasicMaterial, PlaneGeometry, Raycaster, SRGBColorSpace, Vector2, Vector3 } from 'three';
import { backOut, clamp01, disposeDeep, hashOf, smooth, toon } from './kit.js';
import { buildShell, LAYOUT } from './shell.js';
import { loadVibes } from './vibes.js';
import { WORLD_SCENES, worldClock } from './worldView.js';
import { buildBursts, buildField } from './particles.js';
import { buildProps, PROP_DEFS } from './props.js';
import { fragmentShot } from './camera.js';
import { buildSetPiece } from './setpieces.js';
import { buildFragment, FRAGMENT_SLOTS, pickSlot, worldTypeFor } from './fragments.js';
import { createMarker, identityColor, markerClock, patternFor } from './marker.js';
import { loadModel } from './models.js';
import { buildFocus, buildRibbon, clearLearnMarkers, createLearnMarker, FOCUS } from './moments.js';

export { worldTypeFor, FRAGMENT_SLOTS } from './fragments.js';
export { createMarker, identityColor, patternFor, MARKER_PATTERNS, IDENTITY_COLORS } from './marker.js';
export { loadModel, modelNames, modelUrl } from './models.js';
export { loadVibes } from './vibes.js';
export { LAYOUT } from './shell.js';
export { PROP_DEFS, NOTICE } from './props.js';
export { TITLE_SHOT, ENTER_SHOT, FRAGMENT_SHOT, titleShot, fragmentShot } from './camera.js';
export { vibeSwatch, vibeIcon } from './swatches.js';
export { clearLearnMarkers, createLearnMarker, FOCUS } from './moments.js';
export { disposeDeep } from './kit.js';
export { buildEgg, EGG } from './egg.js';
export { FONT_ROUND, FONT_UI, FONT_CSS } from './type.js';

/** How the transformation is timed (seconds) and how far its wave travels (room units). */
export const TRANSITION = { anticipateSec: 0.5, waveSec: 1.7, reach: 13, hush: 0.45 };

const tmpA = new Color();
const tmpB = new Color();

/**
 * Builds the room's art.
 * @param {object} p
 * @param {{outlineWidth: number, outlineColor: string, shadowMapSize: number}} p.render `config.render`
 * @param {number} p.doorX Where the magic door stands on the back wall.
 * @param {object} [p.vibes] Contents of config/vibes.json (defaults to the bundled file).
 * @param {string} [p.vibe] The vibe to start in (defaults to the config's default).
 * @param {boolean} [p.models] False keeps the furniture's code-built stand-ins and loads no models (for looking at the stand-ins).
 */
export function createRoomArt({ render, doorX, vibes: vibesConfig, vibe: startVibe, models = true }) {
  const vibes = loadVibes(vibesConfig);
  const shell = buildShell(render, doorX);
  const { group, surface, lights } = shell;
  const o = { outlineWidth: render.outlineWidth * 1.3, outlineColor: render.outlineColor };
  const clock = worldClock;
  const background = new Color();
  const listeners = new Map();
  const say = (event) => { for (const fn of listeners.get('react') ?? []) fn(event); };

  // friends' photos clipped on a string over the boombox: whose world the room is in, and whose it could be
  const portraits = new Group();
  portraits.position.set(PROP_DEFS.jukebox.at[0], PROP_DEFS.jukebox.height + 0.75, PROP_DEFS.jukebox.at[1] + 0.05);
  group.add(portraits);
  const portraitCards = [];
  function photoTexture({ picture, color, name }, current) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#f3f1ec'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = color ?? '#e8893a'; g.fillRect(10, 10, 108, 108);
    const tex = new CanvasTexture(c);
    tex.colorSpace = SRGBColorSpace;
    const initial = () => { g.fillStyle = '#ffffff'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText((name ?? '?').slice(0, 1).toUpperCase(), 64, 68); tex.needsUpdate = true; };
    if (picture) {
      const img = new Image();
      img.onload = () => { g.fillStyle = '#fbfaf7'; g.fillRect(10, 10, 108, 108); g.drawImage(img, 14, 14, 100, 100); tex.needsUpdate = true; };
      img.onerror = initial;
      img.src = picture;
    } else initial();
    if (current) { g.strokeStyle = '#e8893a'; g.lineWidth = 10; g.strokeRect(5, 5, 118, 118); }
    return tex;
  }
  const emit = (type, event) => { for (const fn of listeners.get(type) ?? []) fn(event); };

  const bursts = buildBursts();
  group.add(bursts.points);
  const env = { pulse: 0, float: 0, sway: 0, dim: 1, lampGain: 1, lampShy: 0 };
  const furniture = buildProps(o, lights, bursts, say);
  for (const p of furniture.list) group.add(p.group);

  const hooks = { waterPlant: () => furniture.props.plant.water() };
  const focus = buildFocus(surface);
  group.add(focus.group);
  const ribbon = buildRibbon();
  group.add(ribbon.mesh);
  /** Fragments on their way to the wall: {t, sec, from, to, land, color, tick}. */
  const arrivals = [];
  let party = false;
  /** @type {null|{everySec: number, order: string[], i: number, t: number}} */
  let carousel = null;
  const fields = new Map();
  const pieces = new Map();
  const fragments = new Map();
  const takenSlots = new Set();

  // ---- the look that is on screen now, and where it is heading ----
  let currentId = null;
  let cur = null;
  const look = { hemi: 1, sun: 1, lamp: 1, bulbs: 1, accent: 0, float: 0, sway: 0, dim: 1 };
  const from = { ...look };
  /** @type {null|{to: string, art: object, phase: 'anticipate'|'wave', t: number, anticipateSec: number, origin: Vector3, reached: Set<object>, resolve: Function}} */
  let change = null;
  /** Where the next change starts, when not the jukebox. */
  let waveOrigin = null;
  let hush = 1;

  const fieldFor = (id) => {
    if (!fields.has(id)) {
      const f = buildField(vibes.get(id).particles, clock);
      group.add(f.points);
      fields.set(id, f);
    }
    return fields.get(id);
  };
  const pieceFor = (name, art) => {
    if (!pieces.has(name)) {
      const piece = buildSetPiece(name, { o, clock, surface, bursts, say, hooks, vibe: art });
      if (piece) group.add(piece.group);
      pieces.set(name, piece);
    }
    return pieces.get(name);
  };

  const fx = (s) => [s.sunPatch, s.grid, s.caustics, s.stars];

  /** Writes a vibe into the "new" half of every surface and sky uniform. */
  function stageTarget(art) {
    shell.tints.floor.tintB.set(art.surface.floor);
    shell.tints.back.tintB.set(art.surface.wall);
    shell.tints.side.tintB.set(art.surface.wall);
    surface.uFxB.value.set(...fx(art.surface));
    surface.uPatchB.value.set(art.surface.patchColor);
    surface.uRingColor.value.set(art.ring);
    const sky = shell.sky.uniforms;
    sky.uTopB.value.set(art.sky.top); sky.uHorB.value.set(art.sky.horizon); sky.uBotB.value.set(art.sky.bottom);
    sky.uStars.value.y = art.sky.stars; sky.uClouds.value.y = art.sky.clouds;
    shell.view.uniforms.uScene2.value = WORLD_SCENES[art.outside] ?? WORLD_SCENES.meadow;
  }

  /** Makes the "new" half the "old" half: the change is over. */
  function commit(art) {
    shell.tints.floor.tintA.set(art.surface.floor);
    shell.tints.back.tintA.set(art.surface.wall);
    shell.tints.side.tintA.set(art.surface.wall);
    surface.uFxA.value.set(...fx(art.surface));
    surface.uPatchA.value.set(art.surface.patchColor);
    surface.uWipe.value.w = 999;
    surface.uRingAmt.value = 0;
    const sky = shell.sky.uniforms;
    sky.uTopA.value.set(art.sky.top); sky.uHorA.value.set(art.sky.horizon); sky.uBotA.value.set(art.sky.bottom);
    sky.uStars.value.x = art.sky.stars; sky.uClouds.value.x = art.sky.clouds;
    sky.uMix.value = 0;
    shell.view.uniforms.uScene.value = WORLD_SCENES[art.outside] ?? WORLD_SCENES.meadow;
    shell.view.uniforms.uMix.value = 0;
    surface.uNeon.value.forEach((c, i) => c.set(art.neon[i]));
    furniture.props.jukebox.neon = art.neon;
  }

  /** Blends the lights and the other whole-room numbers between two vibes. */
  function blend(a, b, k) {
    const L = (x, y) => x + (y - x) * k;
    look.hemi = L(a.lights.hemi, b.lights.hemi);
    look.sun = L(a.lights.sun, b.lights.sun);
    look.lamp = L(a.lights.lamp, b.lights.lamp);
    look.bulbs = L(a.lights.bulbs, b.lights.bulbs);
    look.accent = L(a.lights.accent, b.lights.accent);
    look.float = L(a.float, b.float);
    look.sway = L(a.sway, b.sway);
    look.dim = L(a.fragmentDim, b.fragmentDim);
    lights.hemi.color.copy(tmpA.set(a.lights.hemiSky)).lerp(tmpB.set(b.lights.hemiSky), k);
    lights.hemi.groundColor.copy(tmpA.set(a.lights.hemiGround)).lerp(tmpB.set(b.lights.hemiGround), k);
    lights.sun.color.copy(tmpA.set(a.lights.sunColor)).lerp(tmpB.set(b.lights.sunColor), k);
    lights.lamp.color.copy(tmpA.set(a.lights.lampColor)).lerp(tmpB.set(b.lights.lampColor), k);
    lights.accents[0].color.set(b.neon[0]);
    lights.accents[1].color.set(b.neon[1]);
    background.copy(tmpA.set(a.bg)).lerp(tmpB.set(b.bg), k);
  }

  function applyNow(id) {
    const art = vibes.get(id);
    const old = cur;
    currentId = id; cur = art;
    stageTarget(art);
    commit(art);
    blend(art, art, 1);
    for (const [fid, f] of fields) { f.opacity.value = fid === id ? 1 : 0; f.points.visible = fid === id; }
    const f = fieldFor(id);
    f.opacity.value = 1; f.points.visible = true;
    for (const name of old?.setPieces ?? []) if (!art.setPieces.includes(name)) pieces.get(name)?.setShown(false);
    for (const name of art.setPieces) pieceFor(name, art)?.setShown(true);
  }

  const targets = () => [
    ...furniture.list.map((p) => ({ thing: p, at: p.group.position })),
    ...[...fragments.values()].map((f) => ({ thing: f.fragment, at: f.fragment.group.position })),
  ];

  function startWave() {
    const art = change.art;
    change.phase = 'wave';
    change.t = 0;
    hush = 1;
    for (const p of furniture.list) p.crouch(0);
    stageTarget(art);
    surface.uWipe.value.set(change.origin.x, change.origin.y, change.origin.z, 0);
    surface.uRingAmt.value = 1;
    surface.uNeon.value.forEach((c, i) => c.set(art.neon[i]));
    const field = fieldFor(change.to);
    field.points.visible = true;
    const at = [change.origin.x, 1.6, change.origin.z + 0.3];
    bursts.emit({ at, count: 26, glyph: '♪', colors: art.neon, speed: 3.6, up: 3.4, gravity: 2.2, life: 1.8, size: 0.36 });
    bursts.emit({ at, count: 14, glyph: '✦', colors: [art.ring, '#fffaf0'], speed: 4.2, up: 2.6, gravity: 1.6, life: 1.5, size: 0.3 });
    furniture.props.jukebox.kick(7);
    emit('vibe', { phase: 'wave', id: change.to, from: currentId, x: change.origin.x, z: change.origin.z });
  }

  function stepChange(dt) {
    change.t += dt;
    if (change.phase === 'anticipate') {
      const k = clamp01(change.t / Math.max(1e-3, change.anticipateSec));
      hush = 1 - (1 - TRANSITION.hush) * smooth(k);
      for (const p of furniture.list) p.crouch(k);
      furniture.props.jukebox.twist.target = k * 0.6;
      if (k >= 1) { furniture.props.jukebox.twist.target = 0; startWave(); }
      return;
    }
    const k = clamp01(change.t / TRANSITION.waveSec);
    const radius = waveEase(k) * TRANSITION.reach;
    surface.uWipe.value.w = radius;
    surface.uRingAmt.value = 1 - k ** 4;
    const g = smooth(clamp01(k * 1.25));
    blend(cur, change.art, g);
    shell.sky.uniforms.uMix.value = g;
    shell.view.uniforms.uMix.value = clamp01(k * 1.5);
    const old = fields.get(currentId);
    if (old) old.opacity.value = 1 - g;
    fieldFor(change.to).opacity.value = g;
    // everything the wave reaches jumps; set pieces swap as it passes
    for (const { thing, at } of targets()) {
      if (change.reached.has(thing)) continue;
      if (Math.hypot(at.x - change.origin.x, at.z - change.origin.z) < radius) { change.reached.add(thing); thing.kick(5); }
    }
    const leaving = cur.setPieces.filter((n) => !change.art.setPieces.includes(n));
    for (const name of [...leaving, ...change.art.setPieces]) {
      const piece = leaving.includes(name) ? pieces.get(name) : pieceFor(name, change.art);
      if (!piece || change.reached.has(piece)) continue;
      if (k > 0.12 + (hashOf(name) % 40) / 100) { change.reached.add(piece); piece.setShown(!leaving.includes(name)); }
    }
    if (k >= 1) {
      const done = change;
      if (old) old.points.visible = false;
      currentId = done.to; cur = done.art;
      commit(cur);
      blend(cur, cur, 1);
      change = null;
      emit('vibe', { phase: 'done', id: currentId });
      done.resolve(currentId);
    }
  }

  // ---- beat ----
  let beatNow = 0;
  let lastBeat = -1;
  let beatFed = false;
  let ownBeats = 0;
  function feedBeat(beats) {
    beatNow = beats;
    const n = Math.floor(beats);
    env.pulse = Math.exp(-(beats - n) * 7);
    if (n === lastBeat) return;
    lastBeat = n;
    furniture.beat(n);
    for (const f of fragments.values()) f.fragment.kick(0.6);
    if (party) {
      // everyone is dancing together: the furniture joins in
      furniture.props.sofa.kick(1.7);
      furniture.props.jukebox.squash.kick(1.8);
      if (furniture.props.lamp.mood <= 0 && !focus.on) furniture.props.lamp.lean.kick(n % 2 ? 0.55 : -0.55);
      furniture.props.plant.lean.kick(n % 2 ? -0.7 : 0.7);
    }
  }

  // ---- start ----
  applyNow(vibes.ids.includes(startVibe) ? startVibe : vibes.default);
  const modelsReady = (models ? furniture.loadModels(loadModel) : Promise.resolve([])).then((ids) => { emit('models', { props: ids }); return ids; });

  /**
   * Machines and furniture made with V2Fun: each model takes over every slot
   * of its code-built stand-in once it has loaded, scaled to fit the slot's
   * box and turned to face the room. A model that is missing leaves the stand-in.
   */
  const V2FUN_SWAPS = [
    { model: 'washer', slots: () => shell.machines.washers.children, box: [LAYOUT.washer.d, LAYOUT.washer.h, LAYOUT.washer.w], rotY: Math.PI / 2 },
    { model: 'dryer', slots: () => shell.machines.dryers.children, box: [LAYOUT.dryer.d, LAYOUT.dryer.h - 0.04, LAYOUT.dryer.w], rotY: -Math.PI / 2 },
    { model: 'chairs', slots: () => [shell.machines.chairs], box: [2.0, 1.7, 2.6], rotY: 0 },
  ];
  /** V2Fun models that simply stand somewhere: [model, height, x, y, z, rotY]. */
  const V2FUN_DECOR = [
    ['mug', 0.55, LAYOUT.leftX + 0.75, LAYOUT.washer.h, 3.95, 1.2],
    ['carton', 0.7, LAYOUT.leftX + 0.7, LAYOUT.washer.h, 1.2, 1.4],
  ];
  if (models) {
    for (const s of V2FUN_SWAPS) {
      loadModel(s.model, s.box[1]).then((object) => {
        if (!object) return;
        const geo = object.geometry;
        const bb = new Box3().setFromBufferAttribute(geo.attributes.position);
        const w = bb.max.x - bb.min.x, h = bb.max.y - bb.min.y, d = bb.max.z - bb.min.z;
        // its width runs along the wall (the slot's z), its depth out of the wall (the slot's x)
        const k = Math.min(s.box[2] / w, s.box[1] / h, s.box[0] / d);
        const material = toon('#ffffff', { map: object.map ?? null });
        for (const slot of s.slots()) {
          for (const c of slot.children) c.visible = false;
          const m = new Mesh(geo, material);
          m.scale.setScalar(k);
          m.rotation.y = s.rotY;
          const cx = (bb.min.x + bb.max.x) / 2, cz = (bb.min.z + bb.max.z) / 2;
          const off = new Vector3(-cx * k, -bb.min.y * k, -cz * k).applyAxisAngle(new Vector3(0, 1, 0), s.rotY);
          m.position.copy(off);
          m.castShadow = true; m.receiveShadow = true;
          slot.add(m);
        }
      }).catch((err) => console.warn(`V2Fun model "${s.model}" not used:`, err?.message ?? err));
    }
    for (const [name, height, x, y, z, rotY] of V2FUN_DECOR) {
      loadModel(name, height).then((object) => {
        if (!object) return;
        const m = new Mesh(object.geometry, toon('#ffffff', { map: object.map ?? null }));
        m.position.set(x, y, z);
        m.rotation.y = rotY;
        m.castShadow = true;
        group.add(m);
      }).catch((err) => console.warn(`V2Fun model "${name}" not used:`, err?.message ?? err));
    }
    modelsReady.then((ids) => { if (ids.includes('jukebox')) shell.machines.boomTable.visible = true; });
  }

  const raycaster = new Raycaster();
  const ndc = new Vector2();

  const art = {
    group, background, vibes,
    props: furniture.props,
    /** Resolves with the ids of the props that wear their V2Fun model, once loading has finished. */
    modelsReady,
    /** Id of the vibe the room is in (the one being left, while a change is under way). */
    get vibe() { return currentId; },
    /** True from the moment a change is asked for until its wave has crossed the room. */
    get changing() { return !!change; },
    /** 0..1: how weightless the room is right now. The game may lift its creatures by this. */
    get float() { return look.float; },
    /** The vibe wave while it travels: centre and radius on the floor, or null. */
    get wave() { return change?.phase === 'wave' ? { x: change.origin.x, z: change.origin.z, radius: surface.uWipe.value.w } : null; },

    /**
     * Listens for something the art does.
     * `react`: a prop reacted, e.g. {id: 'sofa', kind: 'bounce', x, z, radius, strength}.
     * `vibe`: {phase: 'anticipate'|'wave'|'done', id}.
     * `models`: the furniture's V2Fun models have loaded, {props: string[]}.
     * @returns {() => void} Stops listening.
     */
    on(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
      return () => listeners.get(type).delete(fn);
    },

    /**
     * Makes the next vibe change spread from a point on the floor instead of
     * the jukebox: a creature turning the room into the world in its heart.
     * @param {number} x
     * @param {number} z
     */
    waveFrom(x, z) { waveOrigin = new Vector3(x, 0, z); },

    /**
     * Clips photos of the player and their friends on a string over the
     * boombox; the one whose world the room is in now hangs bigger, framed.
     * @param {{id: string, name: string, color?: string, picture?: string|null}[]} people
     * @param {string|null} currentId
     */
    setPortraits(people, currentId) {
      for (const card of portraitCards) { portraits.remove(card); disposeDeep(card); }
      portraitCards.length = 0;
      const n = people.length;
      const gap = Math.min(0.5, 2.2 / Math.max(1, n));
      people.forEach((p, i) => {
        const current = p.id === currentId;
        const card = new Group();
        const size = current ? 0.5 : 0.38;
        const photo = new Mesh(new PlaneGeometry(size, size), new MeshBasicMaterial({ map: photoTexture(p, current), toneMapped: false }));
        photo.position.y = -size / 2;
        card.add(photo);
        const clip = new Mesh(new PlaneGeometry(0.06, 0.09), new MeshBasicMaterial({ color: '#7d5bd6' }));
        clip.position.set(0, 0, 0.005);
        card.add(clip);
        const x = (i - (n - 1) / 2) * gap;
        card.position.set(x, -0.04 * (1 - Math.abs(x) / 1.3), 0.01 * i);
        card.userData.phase = i * 1.7;
        portraits.add(card);
        portraitCards.push(card);
      });
      if (n) {
        const width = (n - 1) * gap + 0.5;
        const string = new Mesh(new PlaneGeometry(width, 0.012), new MeshBasicMaterial({ color: '#3a3940' }));
        string.position.z = -0.01;
        portraits.add(string);
        portraitCards.push(string);
      }
    },

    /**
     * Changes the vibe. The room holds its breath, then a wave of the new
     * vibe spreads from the jukebox (or from where `waveFrom` said).
     * @param {string} id A vibe id from config/vibes.json.
     * @param {{anticipateSec?: number, immediate?: boolean}} [opts] `immediate` skips the animation.
     * @returns {Promise<string>} Resolves with the id once the wave has crossed the room.
     */
    setVibe(id, { anticipateSec = TRANSITION.anticipateSec, immediate = false } = {}) {
      if (!vibes.ids.includes(id)) return Promise.resolve(currentId);
      if (change) {
        // a change is already under way: finish it at once, then start the new one
        const pending = change;
        change = null;
        hush = 1;
        applyNow(pending.to);
        pending.resolve(pending.to);
      }
      if (immediate || id === currentId) { waveOrigin = null; applyNow(id); return Promise.resolve(id); }
      const j = PROP_DEFS.jukebox.at;
      const origin = waveOrigin ?? new Vector3(j[0], 0, j[1] + 0.4);
      waveOrigin = null;
      return new Promise((resolve) => {
        change = { to: id, art: vibes.get(id), phase: 'anticipate', t: 0, anticipateSec, origin, reached: new Set(), resolve };
        emit('vibe', { phase: 'anticipate', id, from: currentId });
        if (anticipateSec <= 0) startWave();
      });
    },

    /**
     * Tells the art where the music is. Call every frame, before `update`.
     * @param {number} beats Beats since the start, with fraction (the game's `G.beats()`).
     */
    onBeat(beats) {
      beatFed = true;
      ownBeats = beats;
      feedBeat(beats);
    },

    /**
     * A click or tap in the 3D view. If it lands on something of the art's,
     * that thing reacts and this returns what it was; otherwise null.
     * `kind` is 'jukebox' for the jukebox (the game opens its song list),
     * 'fragment' for a world fragment ({world, owner}), else the reaction.
     * @param {Raycaster} ray A raycaster already aimed through the pointer.
     * @returns {null|{id: string, kind: string, point: Vector3}}
     */
    onPointer(ray) {
      const meshes = [...furniture.hits, ...[...fragments.values()].map((f) => f.fragment.hit)];
      for (const p of pieces.values()) if (p?.hit && p.shown) meshes.push(p.hit);
      group.updateWorldMatrix(true, true); // a click may arrive before the next frame is drawn
      const hit = ray.intersectObjects(meshes, false)[0];
      const target = hit?.object.userData.artTarget;
      if (!target?.poke) return null;
      const res = target.poke() ?? {};
      const out = { id: res.id ?? target.id ?? target.name, kind: res.kind ?? 'poke', point: hit.point.clone(), ...res };
      if (res.kind !== 'bounce') say({ ...out, x: hit.point.x, z: hit.point.z });
      return out;
    },

    /**
     * The same from pointer coordinates.
     * @param {number} clientX
     * @param {number} clientY
     * @param {import('three').Camera} camera
     * @param {HTMLElement} canvas
     */
    pick(clientX, clientY, camera, canvas) {
      const r = canvas.getBoundingClientRect();
      ndc.set(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
      camera.updateMatrixWorld();
      raycaster.setFromCamera(ndc, camera);
      return art.onPointer(raycaster);
    },

    /**
     * Tapes a resident's piece of world into the room.
     * @param {{id: string, name?: string, color?: string, world?: string, parts?: object}} row A creature row.
     * @returns {null|{kind: string, world: string, slot: number}} Null when every slot is taken or it is already in.
     */
    addResident(row, { fanfare = false, delaySec = 0, from = null } = {}) {
      if (!row?.id || fragments.has(row.id)) return null;
      const world = worldTypeFor(row);
      const slot = pickSlot(world, fanfare ? takenSlots : new Set([...takenSlots, 0]));
      if (slot < 0) return null;
      takenSlots.add(slot);
      const def = FRAGMENT_SLOTS[slot];
      const fragment = buildFragment(def.kind, world, {
        color: identityColor(row), size: def.size, seed: hashOf(row.id) % 1000, o, clock,
        floorDrop: def.kind === 'window' ? def.at[1] - def.size[1] / 2 - 0.07 : 0,
      });
      fragment.group.position.set(...def.at);
      fragment.group.rotation.y = def.rotY ?? 0;
      fragment.hit.userData.artTarget = {
        id: row.id,
        poke() {
          fragment.poke();
          const p = fragment.group.position;
          bursts.emit({ at: [p.x, def.kind === 'floor' ? 0.5 : p.y, p.z + 0.3], count: 6, glyph: '✦', colors: [identityColor(row), '#fffaf0'], speed: 1.2, up: 1.6 });
          return { id: row.id, kind: 'fragment', world, fragment: def.kind, owner: { id: row.id, name: row.name } };
        },
      };
      group.add(fragment.group);
      fragments.set(row.id, { fragment, slot, world });
      const at = [...def.at];
      const piece = { kind: def.kind, world, slot, at, rotY: def.rotY ?? 0 };
      if (!fanfare) { fragment.show(); return piece; }
      const c = identityColor(row);
      const face = [at[0] + (def.rotY ? 0.3 : 0), def.kind === 'floor' ? 0.4 : at[1], at[2] + (def.rotY ? 0 : 0.3)];
      const land = () => {
        // slapped on with a "pap!": it lands big, wobbles, and throws scraps in its owner's colour
        fragment.show();
        fragment.kick(16);
        bursts.emit({ at: face, count: 14, glyph: '■', colors: [c, '#fffaf0'], speed: 2.4, up: 2.6, gravity: 4, life: 1.5, size: 0.2, spread: 0.4 });
        bursts.emit({ at: face, count: 8, glyph: '✦', colors: ['#fffaf0', c], speed: 1.8, up: 1.8, gravity: 1.2, life: 1.3, size: 0.32, spread: 0.3 });
        say({ id: row.id, kind: 'fragment-in', world, fragment: def.kind, x: at[0], y: at[1], z: at[2] });
      };
      // with a delay the fragment is thrown: a comet in its owner's colour flies from `from` and the picture lands when it arrives
      if (delaySec > 0) arrivals.push({ id: row.id, t: 0, sec: delaySec, from, to: face, land, color: c, tick: 0 });
      else land();
      return piece;
    },

    /**
     * Where a resident's fragment is, for pointing the camera at it.
     * @returns {null|{kind: string, world: string, at: number[]}}
     */
    fragmentOf(id) {
      const f = fragments.get(id);
      if (!f) return null;
      const def = FRAGMENT_SLOTS[f.slot];
      return { kind: def.kind, world: f.world, slot: f.slot, at: [...def.at], rotY: def.rotY ?? 0 };
    },

    /**
     * Where the camera should stand to look at a resident's fragment (see
     * camera.js, fragmentShot). Give the result to the stage's `shotTo`.
     * @param {string} id The resident's id.
     * @param {number} aspect Width / height of the view.
     * @returns {null|{pos: number[], target: number[], fov: number, sec: number, holdSec: number, backSec: number}}
     */
    fragmentShot(id, aspect) {
      const piece = art.fragmentOf(id);
      return piece ? fragmentShot(piece, aspect) : null;
    },

    /**
     * Tells the furniture where the creatures are, so it can notice them: the
     * sofa sinks under one standing at it, the plant rustles and the jukebox
     * jingles as one walks up, the lamp turns to look. Call it whenever the
     * creatures have moved (every frame is fine).
     * @param {Array<{x: number, z: number}>} points Positions on the floor (a Vector3 will do).
     */
    setCrowd(points) {
      for (const id of furniture.crowd(points)) {
        const p = furniture.props[id];
        say({ id, kind: 'notice', x: p.group.position.x, z: p.group.position.z });
      }
    },

    /**
     * Somebody new is in the room at (x, z), just hatched or just arrived:
     * stars go up around them and the furniture hops hello, nearest first.
     * @param {number} x
     * @param {number} z
     * @param {{color?: string}} [opts] The newcomer's identity colour.
     */
    greet(x, z, { color = '#ffd24d' } = {}) {
      furniture.greet(x, z);
      bursts.emit({ at: [x, 0.9, z + 0.1], count: 12, glyph: '★', colors: ['#ffd24d', color, '#fffaf0'], speed: 2.4, up: 3.0, gravity: 3.4, life: 1.5, size: 0.3, spread: 0.3 });
      say({ id: 'room', kind: 'greet', x, z });
    },

    /**
     * Every beat was hit: a ribbon unrolls over the pair, gold stars burst
     * from between them, paper rains from the ceiling and the furniture jumps.
     * The room writes no words of its own: `text` comes from the game's string
     * table in the player's language; without it the ribbon shows three stars.
     * @param {number} x Midpoint between the two creatures.
     * @param {number} z
     * @param {{text?: string, colors?: string[], sec?: number}} [opts] `colors`: identity colours to mix into the confetti; `sec`: how long the ribbon stays.
     */
    perfect(x, z, { text = '', colors = [], sec = 2.2 } = {}) {
      ribbon.show(text, { at: [x, 2.75, z], sec });
      const paper = ['#ffd24d', '#fffaf0', ...colors];
      bursts.emit({ at: [x, 1.2, z + 0.2], count: 14, glyph: '★', colors: ['#ffd24d', '#fff3b0'], speed: 3.4, up: 3.0, gravity: 3.2, life: 1.6, size: 0.36, spread: 0.3 });
      for (let i = -2; i <= 2; i++) {
        bursts.emit({ at: [x + i * 1.25, 3.7 + (i % 2) * 0.3, z + 0.3], count: 8, glyph: '■', colors: paper, speed: 1.3, up: 0.3, gravity: 1.7, life: 2.8, size: 0.2, spread: 0.9 });
      }
      for (const p of furniture.list) p.kick(4.2);
      say({ id: 'room', kind: 'perfect', x, z });
    },

    /**
     * The close-up for two creatures answering each other: the room loses
     * about 30 % of its light and colour away from the spot, the edges of the
     * picture darken, and a warm light comes on between the two. The lamp
     * leans in to watch.
     * @param {number} x Midpoint between the two creatures.
     * @param {number} z
     */
    focus(x, z) {
      focus.set(x, z);
      furniture.watch({ x, z });
    },

    /** Ends the close-up. */
    unfocus() {
      focus.clear();
      furniture.watch(null);
    },

    /**
     * Two creatures became friends: confetti in their two identity colours,
     * golden notes, hearts, and the furniture jumps for joy.
     * @param {number} x Midpoint between the two.
     * @param {number} z
     * @param {string[]} [colors] Their two identity colours (see identityColor).
     */
    celebrate(x, z, colors = []) {
      const a = colors[0] ?? '#ff8a5c';
      const b = colors[1] ?? '#4f9dde';
      const paper = { count: 26, glyph: '■', speed: 2.3, up: 4.6, gravity: 4.2, life: 2.1, size: 0.22, spread: 0.25 };
      bursts.emit({ ...paper, at: [x - 0.45, 1.0, z + 0.1], colors: [a] });
      bursts.emit({ ...paper, at: [x + 0.45, 1.0, z + 0.1], colors: [b] });
      bursts.emit({ at: [x, 1.7, z + 0.2], count: 8, glyph: '♪', colors: ['#ffd24d'], speed: 1.1, up: 2.6, gravity: 0.5, life: 2.4, size: 0.42, spread: 0.35 });
      bursts.emit({ at: [x, 1.5, z + 0.2], count: 4, glyph: '♥', colors: [a, b], speed: 0.7, up: 1.9, gravity: 0.3, life: 2.0, size: 0.34, spread: 0.2 });
      for (const p of furniture.list) p.kick(3.2);
      furniture.props.plant.water();        // a flower for every friendship
      furniture.props.lamp.nod.kick(1.4);   // the lamp nods
      say({ id: 'room', kind: 'celebrate', x, z });
    },

    /**
     * The badge for a creature that is dancing a move it learned from
     * `ownerRow`: a paper bubble with a note, rimmed in the owner's identity
     * colour and mark pattern. Add it to the dancer's group, just above the head.
     * @param {{id?: string, color?: string, parts?: object}} ownerRow Whose move it is.
     * @param {{size?: number}} [opts] Height of the badge in room units (default 0.62).
     */
    learnMarker(ownerRow, opts = {}) {
      return createLearnMarker(identityColor(ownerRow), { pattern: patternFor(ownerRow?.id ?? ''), outlineColor: render.outlineColor, ...opts });
    },

    /**
     * Everyone is dancing together: while on, the sofa hops and the lamp
     * sways on every beat.
     * @param {boolean} on
     */
    setParty(on) { party = !!on; },

    /**
     * Shows the vibes off one after another (for the title screen). Works
     * without music: the room keeps its own beat.
     * @param {{everySec?: number, order?: string[]}} [opts] The first change comes after `everySec` seconds.
     */
    startCarousel({ everySec = 6, order = vibes.ids } = {}) {
      const list = order.filter((id) => vibes.ids.includes(id));
      if (list.length < 2) return;
      carousel = { everySec, order: list, i: Math.max(0, list.indexOf(currentId)), t: 0 };
    },

    /**
     * Stops the carousel.
     * @param {string} [settle] A vibe to change to now (animated), e.g. the first song's.
     * @returns {Promise<string>}
     */
    stopCarousel(settle) {
      carousel = null;
      return settle ? art.setVibe(settle) : Promise.resolve(currentId);
    },

    /** The clickable part of every fragment in the room (for scripted checks). */
    fragmentHits: () => [...fragments.values()].map((f) => f.fragment.hit),

    /** Takes a resident's fragment out again. */
    removeResident(id) {
      const f = fragments.get(id);
      if (!f) return;
      takenSlots.delete(f.slot);
      for (let i = arrivals.length - 1; i >= 0; i--) if (arrivals[i].id === id) arrivals.splice(i, 1);
      group.remove(f.fragment.group);
      disposeDeep(f.fragment.group);
      fragments.delete(id);
    },

    /** Brings the fragments in line with the residents shown (first come, first placed). */
    setResidents(rows) {
      const keep = new Set(rows.map((r) => r.id));
      for (const id of [...fragments.keys()]) if (!keep.has(id)) art.removeResident(id);
      for (const row of rows) art.addResident(row);
    },

    /**
     * The mark for under a creature's feet (add it to the creature's group).
     * @param {{id?: string, color?: string}} row
     * @param {{you?: boolean, radius?: number}} [opts]
     */
    marker(row, opts = {}) {
      return createMarker(identityColor(row), { id: row.id ?? '', outlineColor: render.outlineColor, ...opts });
    },

    /** Frees the GPU memory the room's art holds. Call when the room is thrown away. */
    dispose() {
      disposeDeep(group); // geometries, materials and every texture the room made: floor, walls, model skins, glyphs, ribbon
      clearLearnMarkers();
    },

    /** Lights the door with a colour, or closes it with null (as engine/room.js). */
    setDoor: (color) => shell.setDoor(color),
    /** Kept so the art can stand in for engine/room.js; the vibes own the look now. */
    setTheme() {},

    /**
     * Advances everything.
     * @param {number} t Seconds since start.
     * @param {number} [dt]
     */
    update(t, dt = 0.016) {
      dt = dt > 0 ? Math.min(dt, 0.1) : 0; // a first frame can report a time before the clock: never step backwards
      if (!beatFed) { ownBeats += (dt * vibes.bpm(change?.to ?? currentId)) / 60; feedBeat(ownBeats); }
      beatFed = false;
      if (carousel && !change) {
        carousel.t += dt;
        if (carousel.t >= carousel.everySec) {
          carousel.t = 0;
          carousel.i = (carousel.i + 1) % carousel.order.length;
          art.setVibe(carousel.order[carousel.i]);
        }
      }
      if (change) stepChange(dt);
      focus.update(dt);
      const back = 1 - FOCUS.dim * focus.amount; // the room steps back during a close-up
      clock.uTime.value = t;
      clock.uBeat.value = beatNow;
      surface.uSurfTime.value = t;
      surface.uSurfBeat.value = beatNow;
      markerClock.uTime.value = t;
      markerClock.uPulse.value = env.pulse;
      markerClock.uGlow.value = 1 + (1 - Math.min(1, look.hemi)) * 1.2;
      env.float = look.float; env.sway = look.sway; env.dim = look.dim * hush * back;
      env.lampGain = look.lamp / 2.2;

      furniture.update(t, dt, env);
      lights.hemi.intensity = look.hemi * hush * back;
      lights.sun.intensity = look.sun * hush * back;
      lights.lamp.intensity = look.lamp * (1 - env.lampShy * 0.55) * hush * (1 + 0.35 * (env.lampKeen ?? 0));
      if (env.lampShy > 0) lights.lamp.color.lerp(tmpA.set('#ff7fa8'), env.lampShy * 0.5);
      else if (!change) lights.lamp.color.set(cur.lights.lampColor);
      const odd = Math.floor(beatNow) % 2;
      lights.accents[0].intensity = look.accent * (0.3 + env.pulse * (odd ? 0.25 : 0.9));
      lights.accents[1].intensity = look.accent * (0.3 + env.pulse * (odd ? 0.9 : 0.25));
      shell.bulbs.forEach((b, i) => {
        const on = (i + Math.floor(beatNow)) % 2 ? 1 : 0.55;
        b.m.color.copy(b.base).multiplyScalar(look.bulbs * hush * hush * (on + env.pulse * 0.5 * on));
        b.b.scale.setScalar(1 + env.pulse * 0.25 * on);
      });
      shell.update(t, dt, look.float);
      for (const card of portraitCards) if (card.userData.phase !== undefined) card.rotation.z = Math.sin(t * 1.3 + card.userData.phase) * 0.06 + env.pulse * 0.03;
      shell.view.uniforms.uDim.value = hush * back;
      const field = fields.get(currentId);
      if (field && !change) field.opacity.value = 1 - 0.5 * focus.amount;
      for (const f of fragments.values()) {
        const ry = FRAGMENT_SLOTS[f.slot].rotY ?? 0; // one on a side wall hides with that wall when the camera is outside it
        if (ry) f.fragment.group.visible = f.fragment.shown && !(ry > 0 ? shell.outsideLeft : shell.outsideRight);
        f.fragment.update(t, dt, env);
      }
      for (let i = arrivals.length - 1; i >= 0; i--) {
        const a = arrivals[i];
        a.t += dt;
        const k = clamp01(a.t / a.sec);
        if (a.from && (a.tick -= dt) <= 0 && k < 1) {
          a.tick = 0.035;
          const e = k * k * (3 - 2 * k);
          const arc = Math.sin(Math.PI * k) * 1.1;
          bursts.emit({ at: [a.from[0] + (a.to[0] - a.from[0]) * e, a.from[1] + (a.to[1] - a.from[1]) * e + arc, a.from[2] + (a.to[2] - a.from[2]) * e], count: 2, glyph: k * 20 % 2 < 1 ? '✦' : '■', colors: [a.color, '#fffaf0'], speed: 0.35, up: 0.2, gravity: 0.6, life: 0.7, size: 0.3, spread: 0.12 });
        }
        if (k >= 1) { arrivals.splice(i, 1); a.land(); }
      }
      for (const p of pieces.values()) p?.update(t, dt, env);
      ribbon.update(dt);
      bursts.update(dt);
    },
  };
  return art;
}

/** For tests: the easing the wave front follows (0..1 in, 0..1 out). */
export const waveEase = (k) => 1 - (1 - clamp01(k)) ** 1.4;
export { backOut };
