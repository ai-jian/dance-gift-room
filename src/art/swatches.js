/**
 * What a vibe looks like at the size of a button: a small picture and a few
 * colours, so the jukebox menu can be read without reading. The pictures are
 * paper stickers with no words on them: a mug in the sun (cozy afternoon), a
 * mirror ball (disco night), a jellyfish (deep sea party) and a ringed planet
 * (zero-g starlight).
 *
 * Implements design/art/art-bible.md, "UI/HUD Visual Direction" (icons are
 * stickers: flat colour, ink outline, a paper rim).
 */
import { loadVibes } from './vibes.js';

// ?no-inline: always a file URL, so it can sit inside url(...) in a style attribute without quoting
const ICONS = import.meta.glob('../../assets/textures/vibes/vibe-*.svg', { query: '?url&no-inline', import: 'default', eager: true });

/**
 * The sticker for a vibe.
 * @param {string} id A vibe id.
 * @returns {string|null} URL of a square SVG with a clear background, or null if the vibe has none.
 */
export function vibeIcon(id) {
  const hit = Object.entries(ICONS).find(([k]) => k.endsWith(`/vibe-${id}.svg`));
  return hit ? hit[1] : null;
}

/**
 * @param {string} id A vibe id.
 * @param {object} [vibesConfig] Contents of config/vibes.json (defaults to the bundled file).
 * @returns {{id: string, wall: string, floor: string, accent: string, accent2: string, ring: string, sky: string, css: string, icon: string|null, chip: string, image: string|null}}
 * `chip` is a ready CSS `background`: the sticker in the middle of the vibe's
 * two chip colours (just the colours if there is no sticker). `css` is the
 * older wall-and-floor gradient; `image` is the same URL as `icon`.
 */
export function vibeSwatch(id, vibesConfig) {
  const art = loadVibes(vibesConfig).get(id);
  const [accent, accent2] = art.neon;
  const [a, b] = art.chip ?? [art.surface.wall, art.surface.floor];
  const icon = vibeIcon(id);
  const field = `linear-gradient(135deg, ${a}, ${b})`;
  return {
    id, wall: art.surface.wall, floor: art.surface.floor, accent, accent2, ring: art.ring, sky: art.sky.top,
    css: `linear-gradient(160deg, ${art.surface.wall} 0 52%, ${art.surface.floor} 52% 100%)`,
    icon,
    chip: icon ? `url(${icon}) center / contain no-repeat, ${field}` : field,
    image: icon,
  };
}
