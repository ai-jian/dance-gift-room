/**
 * The game's typefaces, in one place. Titles and anything "handwritten" use a
 * rounded face; body text uses the system's plain one. Each stack names a
 * Latin face first and a Chinese face after it, so English and Chinese both
 * come out rounded: the browser takes each character from the first font in
 * the list that has it.
 *
 *   Latin:   Nunito (if the page loads it), Arial Rounded MT Bold (macOS),
 *            ui-rounded (SF Rounded on Apple systems)
 *   Chinese: Yuanti SC / STYuanti (macOS, iOS), YouYuan (Windows),
 *            Hiragino Maru Gothic ProN (macOS: rounded kanji shared with Chinese)
 *   then the plain system faces, so nothing ever falls back to a serif or a brush script.
 *
 * Implements design/art/art-bible.md, "UI/HUD Visual Direction" (rounded
 * type; no kaiti).
 */

/** Rounded display face: titles, banners, names, the words on the ribbon. */
export const FONT_ROUND = '"Nunito", "Arial Rounded MT Bold", ui-rounded, "Yuanti SC", "STYuanti", "YouYuan", "Hiragino Maru Gothic ProN", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

/** Plain face for body text and small labels. */
export const FONT_UI = '"Nunito", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", system-ui, sans-serif';

/** The same two stacks as CSS custom properties, ready to paste into `:root`. */
export const FONT_CSS = `--hand: ${FONT_ROUND};\n--ui: ${FONT_UI};`;
