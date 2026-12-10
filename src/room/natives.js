/**
 * The original residents: preset creatures that keep the room full on a cold
 * start and in local mode. They are ordinary creature rows with fixed ids, so
 * the game treats them exactly like creatures real people made.
 */
import data from '../config/natives.json';

const BORN = '2026-12-01T00:00:00.000Z';

/**
 * Builds the residents' rows.
 * @param {(native: object) => string} renderImage Draws a native's picture as a data URL.
 * @returns {object[]} Creature rows.
 */
export function nativeCreatures(renderImage) {
  return data.natives.map((n) => ({
    id: n.id, created_at: BORN, name: n.name, made_with: n.made_with, body_type: n.body_type,
    personality: n.personality, signature_move: n.signature_move, image: renderImage(n),
    parts: n.parts, model_url: null, hidden: false,
  }));
}

/**
 * The moves residents had already taught each other before anyone arrived.
 * @param {string} [createdAt] ISO time to stamp them with: long ago by default, so they never count as today's.
 * @returns {{learner: string, teacher: string, move: string, created_at: string}[]}
 */
export function nativeLearns(createdAt = BORN) {
  const moveOf = new Map(data.natives.map((n) => [n.id, n.signature_move]));
  return data.learns.map((l) => ({ learner: l.learner, teacher: l.teacher, move: moveOf.get(l.teacher), created_at: createdAt }));
}

/** Whether a creature row is one of the original residents. */
export const isNative = (creature) => !!creature?.parts?.native;
