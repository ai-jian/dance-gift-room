/**
 * The shared room's local stand-in: creatures and learns live in this
 * browser's storage, next to the original residents. Used when no Supabase
 * project is configured. Other tabs of the same browser see each other
 * through the storage event, which is enough to try the live arrival.
 */
import { validateCreature, validateLearn } from './schema.js';

const KEY_CREATURES = 'dgr.creatures.v1';
const KEY_LEARNS = 'dgr.learns.v1';

/**
 * @param {object} deps
 * @param {{getItem: (k: string) => string|null, setItem: (k: string, v: string) => void}} deps.storage
 * @param {object[]} deps.natives Creature rows of the original residents.
 * @param {object[]} deps.nativeLearns Learns the residents start with.
 * @param {() => string} deps.uuid
 * @param {() => number} deps.now Milliseconds.
 * @param {(cb: (key: string) => void) => (() => void)} [deps.onStorage] Subscribes to changes from other tabs.
 */
export function createLocalRoom({ storage, natives, nativeLearns, uuid, now, onStorage }) {
  const read = (key) => {
    try { return JSON.parse(storage.getItem(key) ?? '[]'); } catch { return []; }
  };
  const write = (key, value) => storage.setItem(key, JSON.stringify(value));
  const allLearns = () => [...nativeLearns, ...read(KEY_LEARNS)];

  return {
    mode: 'local',
    async init() { return { mode: 'local', note: '' }; },

    /** @returns {Promise<object[]>} Visible creatures, residents included. */
    async listCreatures() { return [...read(KEY_CREATURES).filter((c) => !c.hidden), ...natives]; },

    /** @returns {Promise<object>} The stored row, with its new id. */
    async addCreature(input) {
      const row = { id: input.id || uuid(), created_at: new Date(now()).toISOString(), ...validateCreature(input), hidden: false };
      write(KEY_CREATURES, [row, ...read(KEY_CREATURES)]);
      return row;
    },

    /** @returns {Promise<object[]>} */
    async listLearns() { return allLearns(); },

    /** @returns {Promise<boolean>} False when this learner already learned from this teacher. */
    async recordLearn(input) {
      const l = validateLearn(input);
      if (allLearns().some((x) => x.learner === l.learner && x.teacher === l.teacher)) return false;
      write(KEY_LEARNS, [...read(KEY_LEARNS), { ...l, created_at: new Date(now()).toISOString() }]);
      return true;
    },

    /** @returns {Promise<{teacher: string, move: string, learners: number}[]>} */
    async popularity() {
      const by = new Map();
      for (const l of allLearns()) {
        const k = `${l.teacher}|${l.move}`;
        by.set(k, { teacher: l.teacher, move: l.move, learners: (by.get(k)?.learners ?? 0) + 1 });
      }
      return [...by.values()];
    },

    /**
     * Calls back when another tab adds a creature or a learn.
     * @returns {() => void} Unsubscribe.
     */
    subscribe({ onCreature, onLearn }) {
      if (!onStorage) return () => {};
      let seenCreatures = new Set(read(KEY_CREATURES).map((c) => c.id));
      let seenLearns = read(KEY_LEARNS).length;
      return onStorage((key) => {
        if (key === KEY_CREATURES) {
          for (const c of read(KEY_CREATURES)) if (!seenCreatures.has(c.id)) { seenCreatures.add(c.id); onCreature?.(c); }
        } else if (key === KEY_LEARNS) {
          const all = read(KEY_LEARNS);
          for (const l of all.slice(seenLearns)) onLearn?.(l);
          seenLearns = all.length;
        }
      });
    },
  };
}
