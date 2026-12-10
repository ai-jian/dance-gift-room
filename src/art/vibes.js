/**
 * Reads the look of each vibe from `src/config/vibes.json` (the `art` block
 * of every vibe) and fills in anything a block leaves out, so a new vibe
 * with a half-written block still renders.
 *
 * Implements design/art/art-bible.md, "Color System" (key colours per vibe).
 */
import vibesConfig from '../config/vibes.json';

/** What a vibe's `art` block may say. Values here are used for any key a vibe leaves out. */
export const ART_DEFAULTS = {
  lights: { hemi: 1.25, hemiSky: '#fff1dc', hemiGround: '#b48a6a', sun: 2.4, sunColor: '#ffe2b8', lamp: 2.2, lampColor: '#ffb070', bulbs: 1.5, accent: 0 },
  surface: { wall: '#ffffff', floor: '#ffffff', sunPatch: 0.5, patchColor: '#ffc56e', grid: 0, caustics: 0, stars: 0 },
  sky: { top: '#a8d8f0', horizon: '#ffe9c4', bottom: '#ffd7a8', stars: 0, clouds: 1 },
  outside: 'meadow',
  ring: '#ffc56e',
  neon: ['#ff8f6b', '#ffd24d', '#9ad1c8'],
  particles: { kind: 'motes', count: 90, color: '#fff1c9', size: 0.05 },
  setPieces: [],
  float: 0,
  sway: 0,
  fragmentDim: 1,
  bg: '#f4dcc0',
};

/**
 * Fills in a vibe's art block.
 * @param {object} [art] The `art` block as written in the config.
 * @returns {typeof ART_DEFAULTS}
 */
export function resolveArt(art = {}) {
  const out = { ...ART_DEFAULTS, ...art };
  for (const key of ['lights', 'surface', 'sky', 'particles']) out[key] = { ...ART_DEFAULTS[key], ...(art[key] ?? {}) };
  out.neon = [0, 1, 2].map((i) => art.neon?.[i] ?? ART_DEFAULTS.neon[i]);
  out.setPieces = [...(art.setPieces ?? [])];
  return out;
}

/**
 * The vibes the room can wear, by id.
 * @param {{default: string, vibes: {id: string, art?: object}[]}} [config]
 * @returns {{ids: string[], default: string, get: (id: string) => typeof ART_DEFAULTS}}
 */
export function loadVibes(config = vibesConfig) {
  const map = new Map(config.vibes.map((v) => [v.id, resolveArt(v.art)]));
  const tempo = new Map(config.vibes.map((v) => [v.id, v.music?.bpm ?? 110]));
  const fallback = map.get(config.default) ?? resolveArt();
  return {
    ids: [...map.keys()],
    default: config.default,
    get: (id) => map.get(id) ?? fallback,
    /** Beats per minute of the vibe's song (for the room's own pulse when no music feeds it). */
    bpm: (id) => tempo.get(id) ?? 110,
  };
}
