/**
 * The art's rules that can be checked without drawing anything: every vibe
 * resolves to a complete look, every resident gets a world and a free slot,
 * and the marks under their feet stay tellable apart.
 */
import { describe, expect, it } from 'vitest';
import vibesConfig from '../../src/config/vibes.json';
import natives from '../../src/config/natives.json';
import { ART_DEFAULTS, loadVibes, resolveArt } from '../../src/art/vibes.js';
import { FRAGMENT_KINDS, FRAGMENT_SLOTS, WORLD_TYPES, pickSlot, worldTypeFor } from '../../src/art/fragments.js';
import { IDENTITY_COLORS, MARKER_PATTERNS, identityColor, patternFor } from '../../src/art/marker.js';
import { WORLD_SCENES } from '../../src/art/worldView.js';
import { SET_PIECES } from '../../src/art/setpieces.js';
import { GLYPHS } from '../../src/art/particles.js';
import { FRAGMENT_SHOT, fragmentShot, titleShot } from '../../src/art/camera.js';
import { vibeIcon, vibeSwatch } from '../../src/art/swatches.js';
import { FONT_CSS, FONT_ROUND, FONT_UI } from '../../src/art/type.js';
import { EGG, crackLines } from '../../src/art/egg.js';
import { NOTICE, PROP_DEFS } from '../../src/art/props.js';
import { BoxGeometry, Group, Mesh, MeshBasicMaterial, ShaderMaterial, Sprite, SpriteMaterial, Texture } from 'three';
import { disposeDeep, Spring } from '../../src/art/kit.js';

const HEX = /^#[0-9a-f]{6}$/i;
const VIBE_IDS = ['cozy', 'disco', 'ocean', 'starlight'];

describe('vibes', () => {
  const vibes = loadVibes(vibesConfig);

  it('test_vibes_config_has_the_four_vibes_and_a_default', () => {
    expect(vibes.ids).toEqual(expect.arrayContaining(VIBE_IDS));
    expect(vibes.ids).toContain(vibes.default);
  });

  it.each(VIBE_IDS)('test_vibe_%s_resolves_to_a_complete_look', (id) => {
    const art = vibes.get(id);
    for (const key of Object.keys(ART_DEFAULTS)) expect(art[key], key).toBeDefined();
    for (const c of [art.surface.wall, art.surface.floor, art.sky.top, art.sky.horizon, art.sky.bottom, art.ring, art.bg, ...art.neon]) expect(c).toMatch(HEX);
    expect(art.neon).toHaveLength(3);
    expect(WORLD_SCENES[art.outside], `outside scene of ${id}`).toBeDefined();
    for (const name of art.setPieces) expect(SET_PIECES, `set piece ${name}`).toContain(name);
    expect(['motes', 'sparkle', 'bubbles', 'stardust']).toContain(art.particles.kind);
  });

  it('test_vibes_dark_vibes_keep_creatures_lit', () => {
    // art bible, Mood & Atmosphere: no vibe drops creature light below 80 % of cozy's key light
    const cozy = vibes.get('cozy').lights;
    for (const id of VIBE_IDS) {
      const l = vibes.get(id).lights;
      expect((l.hemi + l.sun) / (cozy.hemi + cozy.sun), id).toBeGreaterThanOrEqual(0.8);
    }
  });

  it('test_vibes_each_has_its_own_room_event', () => {
    expect(vibes.get('disco').surface.grid).toBeGreaterThan(0);
    expect(vibes.get('ocean').surface.caustics).toBeGreaterThan(0);
    expect(vibes.get('ocean').particles.kind).toBe('bubbles');
    expect(vibes.get('starlight').float).toBeGreaterThan(0);
    expect(vibes.get('cozy').float).toBe(0);
  });

  it('test_resolveArt_fills_missing_blocks_from_defaults', () => {
    const art = resolveArt({ surface: { wall: '#123456' } });
    expect(art.surface.wall).toBe('#123456');
    expect(art.surface.floor).toBe(ART_DEFAULTS.surface.floor);
    expect(art.lights).toEqual(ART_DEFAULTS.lights);
  });

  it('test_loadVibes_unknown_id_falls_back_to_default', () => {
    expect(vibes.get('no-such-vibe')).toEqual(vibes.get(vibes.default));
  });
});

describe('world fragments', () => {
  it('test_worldTypeFor_every_native_gets_a_known_world', () => {
    for (const row of natives.natives) expect(WORLD_TYPES, row.id).toContain(worldTypeFor(row));
  });

  it('test_worldTypeFor_is_stable_and_honours_an_explicit_world', () => {
    const row = natives.natives[0];
    expect(worldTypeFor(row)).toBe(worldTypeFor({ ...row }));
    expect(worldTypeFor({ id: 'x', world: 'snow' })).toBe('snow');
    expect(worldTypeFor({ id: 'x', parts: { world: 'sea' } })).toBe('sea');
  });

  it('test_natives_bring_at_least_four_different_worlds', () => {
    expect(new Set(natives.natives.map(worldTypeFor)).size).toBeGreaterThanOrEqual(4);
  });

  it('test_pickSlot_fills_every_slot_once_then_gives_up', () => {
    const taken = new Set();
    for (let i = 0; i < FRAGMENT_SLOTS.length; i++) {
      const slot = pickSlot(WORLD_TYPES[i % WORLD_TYPES.length], taken);
      expect(slot).toBeGreaterThanOrEqual(0);
      expect(taken.has(slot)).toBe(false);
      taken.add(slot);
    }
    expect(pickSlot('sea', taken)).toBe(-1);
  });

  it('test_pickSlot_hangs_every_world_as_a_garment_on_the_laundromat_walls', () => {
    // in the laundromat every resident brings one special garment and hangs it on a hook
    for (const world of WORLD_TYPES) expect(FRAGMENT_SLOTS[pickSlot(world, new Set())].kind).toBe('garment');
  });

  it('test_fragment_slots_use_known_kinds', () => {
    for (const s of FRAGMENT_SLOTS) expect(FRAGMENT_KINDS).toContain(s.kind);
  });
});

describe('identity marks', () => {
  it('test_identityColor_keeps_a_resident_colour', () => {
    expect(identityColor({ id: 'a', color: '#4f9dde' })).toBe('#4f9dde');
    expect(identityColor({ id: 'a', parts: { color: '#5fbf5a' } })).toBe('#5fbf5a');
  });

  it('test_identityColor_never_hands_out_white_or_gold', () => {
    // white is "you" and gold is "reward" (art bible, Color System)
    for (const reserved of ['#ffffff', '#fefefe', '#ffd24d', '#ffcc33']) {
      const c = identityColor({ id: 'someone', color: reserved });
      expect(IDENTITY_COLORS).toContain(c);
    }
    expect(IDENTITY_COLORS).toContain(identityColor({ id: 'no-colour' }));
  });

  it('test_patternFor_is_stable_and_spreads_over_the_patterns', () => {
    const seen = new Set(natives.natives.map((n) => patternFor(n.id)));
    for (const p of seen) expect(MARKER_PATTERNS[p], `pattern ${p}`).toBeDefined();
    expect(seen.size).toBeGreaterThanOrEqual(4);
    expect(patternFor('same')).toBe(patternFor('same'));
  });
});

describe('language', () => {
  it('test_room_glyphs_are_symbols_not_words', () => {
    // the room is the same in English and Chinese: it draws symbols only
    for (const g of GLYPHS) {
      expect([...g]).toHaveLength(1);
      expect(g).not.toMatch(/[A-Za-z0-9\u3400-\u9fff]/);
    }
  });

  it('test_every_vibe_has_an_english_and_a_chinese_label', () => {
    for (const v of vibesConfig.vibes) {
      expect(v.labelEn, v.id).toMatch(/[A-Za-z]/);
      expect(v.label, v.id).toBeTruthy();
    }
  });
});

describe('camera', () => {
  const ORBIT_MAX = 14; // the stage will not let the camera further from its target than this
  const dist = (shot) => Math.hypot(...shot.pos.map((v, i) => v - shot.target[i]));

  it.each(FRAGMENT_SLOTS.map((slot, i) => [i, slot]))('looks at fragment slot %i from in front of it and inside the room', (i, slot) => {
    const shot = fragmentShot({ kind: slot.kind, at: slot.at, rotY: slot.rotY ?? 0 }, 16 / 9);
    expect(dist(shot)).toBeGreaterThan(3.5);
    expect(dist(shot)).toBeLessThan(ORBIT_MAX);
    expect(shot.pos[1]).toBeGreaterThan(0.5);
    // in front: a wall piece is seen from the room side, a floor piece from above
    if (slot.rotY > 0) expect(shot.pos[0]).toBeGreaterThan(slot.at[0] + 3);
    else if (slot.rotY < 0) expect(shot.pos[0]).toBeLessThan(slot.at[0] - 3);
    else expect(shot.pos[2]).toBeGreaterThan(slot.at[2] + 3);
    expect(shot.sec).toBe(FRAGMENT_SHOT.sec);
  });

  it('stands further back from a fragment on a narrow screen', () => {
    const piece = { kind: 'window', at: FRAGMENT_SLOTS[0].at, rotY: 0 };
    expect(dist(fragmentShot(piece, 0.75))).toBeGreaterThan(dist(fragmentShot(piece, 16 / 9)));
    expect(dist(fragmentShot(piece, 0.5))).toBeLessThanOrEqual(ORBIT_MAX + 6); // the stage clamps the rest
  });

  it('opens the lens for the title on a narrow screen instead of moving', () => {
    const wide = titleShot(16 / 9);
    const narrow = titleShot(4 / 3);
    expect(narrow.pos).toEqual(wide.pos);
    expect(narrow.fov).toBeGreaterThan(wide.fov);
  });
});

describe('vibe stickers', () => {
  it.each(VIBE_IDS)('gives %s a sticker and a chip that shows it', (id) => {
    const sw = vibeSwatch(id, vibesConfig);
    expect(vibeIcon(id)).toMatch(new RegExp(`vibe-${id}.*\\.svg`));
    expect(sw.icon).toBe(vibeIcon(id));
    expect(sw.chip).toContain(`url(${sw.icon})`);
    expect(sw.chip).not.toContain('"'); // it goes inside a style="..." attribute
    for (const c of vibesConfig.vibes.find((v) => v.id === id).art.chip) expect(c).toMatch(HEX);
  });

  it('falls back to plain colours for a vibe with no sticker', () => {
    const config = { ...vibesConfig, vibes: [...vibesConfig.vibes, { id: 'new', art: {} }] };
    const sw = vibeSwatch('new', config);
    expect(sw.icon).toBeNull();
    expect(sw.chip).toMatch(/^linear-gradient/);
  });

  it('gives the four chips four different colours', () => {
    const first = VIBE_IDS.map((id) => vibesConfig.vibes.find((v) => v.id === id).art.chip[0]);
    expect(new Set(first).size).toBe(4);
  });
});

describe('type', () => {
  it('uses a rounded face for both English and Chinese, never kaiti', () => {
    expect(FONT_ROUND).toMatch(/Arial Rounded MT Bold|Nunito/);
    expect(FONT_ROUND).toMatch(/Yuanti SC/);
    expect(FONT_ROUND).toMatch(/YouYuan/);
    for (const stack of [FONT_ROUND, FONT_UI]) {
      expect(stack).not.toMatch(/kai/i);
      expect(stack.trim().endsWith('sans-serif')).toBe(true);
    }
    // the Latin face comes first, so English is not drawn with a Chinese font's letters
    expect(FONT_ROUND.indexOf('Arial Rounded')).toBeLessThan(FONT_ROUND.indexOf('Yuanti'));
    expect(FONT_CSS).toContain(`--hand: ${FONT_ROUND};`);
  });
});

describe('egg', () => {
  it('cracks along the line it will break on, from the front round to the back', () => {
    const lines = crackLines(7);
    const [right, left] = lines;
    expect(right.pts[0]).toEqual(left.pts[0]);
    expect(right.pts[0][0]).toBeCloseTo(EGG.sticker.u, 5);
    expect(right.pts.at(-1)[0] - left.pts.at(-1)[0]).toBeCloseTo(1, 5); // they meet at the back
    for (const [, v] of [...right.pts, ...left.pts]) expect(Math.abs(v - EGG.seam)).toBeCloseTo(EGG.tooth, 5);
    expect(right.to).toBe(EGG.seamBy);
  });

  it('grows every crack between 0 and 1, and keeps the downward ones off the drawing', () => {
    const lines = crackLines(7);
    const half = EGG.sticker.w / 2 / EGG.texture[0];
    for (const line of lines.slice(2)) {
      expect(line.from).toBeGreaterThanOrEqual(0);
      expect(line.to).toBeLessThanOrEqual(1);
      expect(line.to).toBeGreaterThan(line.from);
      const down = line.pts.at(-1)[1] > line.pts[0][1];
      if (down) expect(Math.abs(line.pts[0][0] - EGG.sticker.u)).toBeGreaterThan(half);
    }
  });

  it('is the same egg for the same seed', () => {
    expect(crackLines(3)).toEqual(crackLines(3));
    expect(crackLines(3)).not.toEqual(crackLines(4));
  });

  it('keeps the drawing below the break', () => {
    const top = EGG.sticker.v - EGG.sticker.h / 2 / EGG.texture[1];
    expect(top).toBeGreaterThan(EGG.seam);
  });
});

describe('furniture', () => {
  it('lets every prop notice a creature, and takes longer to forget than to notice', () => {
    for (const def of Object.values(PROP_DEFS)) expect(def.reach).toBeGreaterThan(0.8);
    expect(NOTICE.leave).toBeGreaterThan(1);
    expect(NOTICE.coolSec).toBeGreaterThan(1);
    expect(PROP_DEFS.lamp.watchTurn).toBe(1); // the lamp is the one that turns its head
  });
});

describe('freeing a piece of the room', () => {
  /** Counts how many times something is disposed. */
  const watch = (thing) => { const seen = { n: 0 }; thing.addEventListener('dispose', () => { seen.n++; }); return seen; };

  it('frees geometry, material, its colour map and a shader\'s texture, once each', () => {
    // Arrange
    const map = new Texture();
    const uniformMap = new Texture();
    const geometry = new BoxGeometry();
    const group = new Group();
    group.add(new Mesh(geometry, new MeshBasicMaterial({ map })));
    group.add(new Mesh(geometry, new ShaderMaterial({ uniforms: { uMap: { value: uniformMap }, uNumber: { value: 1 } } })));
    const seen = [map, uniformMap, geometry].map(watch);

    // Act
    const freed = disposeDeep(group);

    // Assert
    expect(seen.map((s) => s.n)).toEqual([1, 1, 1]);
    expect(freed).toEqual({ geometries: 1, materials: 2, textures: 2 });
  });

  it('keeps a texture marked as shared, and a sprite\'s geometry', () => {
    // Arrange
    const shared = new Texture();
    shared.userData.shared = true;
    const sprite = new Sprite(new SpriteMaterial({ map: shared }));
    const seen = [watch(shared), watch(sprite.geometry)];

    // Act
    const freed = disposeDeep(sprite);

    // Assert
    expect(seen.map((s) => s.n)).toEqual([0, 0]);
    expect(freed).toEqual({ geometries: 0, materials: 1, textures: 0 });
  });
});

describe('springs', () => {
  // the squash spring of a prop, as props.js makes it
  const SQUASH = [1, 190, 10];
  const BEAT_KICK = 0.9;

  it('stays where it is when time runs backwards or is not a number', () => {
    // Arrange: a spring that has just been kicked by a beat
    const spring = new Spring(...SQUASH);
    spring.kick(BEAT_KICK);

    // Act: a first frame whose timestamp is earlier than the clock that was read before it
    for (const dt of [-1.5, -0.2, NaN, -Infinity]) spring.step(dt);

    // Assert
    expect(spring.x).toBe(1);
    expect(spring.v).toBe(BEAT_KICK);
  });

  it('comes back to rest after a kick, never further out than a tenth', () => {
    // Arrange
    const spring = new Spring(...SQUASH);
    spring.kick(BEAT_KICK);
    let furthest = 0;

    // Act: two seconds at 60 frames a second
    for (let i = 0; i < 120; i++) furthest = Math.max(furthest, Math.abs(spring.step(1 / 60) - 1));

    // Assert
    expect(furthest).toBeLessThan(0.1);
    expect(spring.x).toBeCloseTo(1, 3);
  });

  it('never leaves its limits, however hard it is kicked', () => {
    // Arrange: a prop's squash, which may not go below 0.55 or above 1.35
    const spring = new Spring(...SQUASH).limit(0.55, 1.35);

    // Act: forty beat kicks in one frame, then the same the other way
    for (let i = 0; i < 40; i++) spring.kick(BEAT_KICK);
    const high = spring.step(1 / 30);
    for (let i = 0; i < 80; i++) spring.kick(-BEAT_KICK);
    const low = spring.step(1 / 30);

    // Assert
    expect(high).toBe(1.35);
    expect(low).toBe(0.55);
  });
});
