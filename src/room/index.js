/**
 * Shared room adapter. The game only calls the object returned by
 * `createRoom`; whether creatures live in Supabase or in this browser is
 * decided here, once, at start-up:
 *
 *   VITE_SUPABASE_URL + VITE_SUPABASE_ANON_KEY set  → Supabase (everyone sees one room)
 *   otherwise, or when the first read fails         → local stand-in
 *
 * Methods (same for both): listCreatures, addCreature, listLearns,
 * recordLearn, popularity, subscribe. There is no login: the browser
 * remembers which creature is "mine" by id.
 *
 * Implements design/game-brief.md, Features: "共享房间".
 */
import { createLocalRoom } from './local.js';
import { createSupabaseRoom } from './supabase.js';
import { isSecretKey, sanitizeCreature, sanitizeLearn } from './schema.js';

const KEY_MINE = 'dgr.mine.v1';
const TIMEOUT_MS = 8000;

/** Rejects when a promise takes too long: a connection that hangs must not hold the game. */
function within(promise, ms, what) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${what} timed out`)), ms);
    Promise.resolve(promise).then((v) => { clearTimeout(timer); resolve(v); }, (e) => { clearTimeout(timer); reject(e); });
  });
}

/**
 * @param {object} deps
 * @param {{url?: string, key?: string}} deps.env Supabase settings (empty = local).
 * @param {(url: string, key: string) => object|Promise<object>} [deps.createClient] Makes a supabase-js client.
 * @param {object} deps.storage localStorage-like.
 * @param {object[]} deps.natives
 * @param {object[]} deps.nativeLearns
 * @param {() => string} deps.uuid
 * @param {() => number} deps.now
 * @param {Function} [deps.onStorage]
 * @param {number} [deps.timeoutMs] How long a connection or a query may take.
 * @returns {Promise<object>} The room. `mode` is 'supabase' or 'local' and `note` says why it fell back, if it did;
 *   both can change later: when the shared room stops answering, the game carries on in the local one.
 *   Every row it hands out has been cleaned (schema.js): rows from other people are never trusted.
 */
export async function createRoom({ env, createClient, storage, natives, nativeLearns, uuid, now, onStorage, timeoutMs = TIMEOUT_MS }) {
  const local = () => createLocalRoom({ storage, natives, nativeLearns, uuid, now, onStorage });
  let impl = local();
  let note = '';
  if (env?.url && env?.key && createClient) {
    try {
      if (isSecretKey(env.key)) throw new Error('VITE_SUPABASE_ANON_KEY is a secret key: use the anon (publishable) key');
      const remote = createSupabaseRoom({ client: await within(createClient(env.url, env.key), timeoutMs, 'connecting'), natives, nativeLearns });
      await within(remote.init(), timeoutMs, 'the first read');
      impl = remote;
    } catch (err) {
      note = String(err?.message || err).slice(0, 160);
    }
  }
  const nativeById = new Map(natives.map((n) => [n.id, n]));
  /** The original residents are always this build's own; everyone else's row is cleaned, or dropped. */
  const clean = (row, needImage = true) => nativeById.get(row?.id) ?? sanitizeCreature(row, { now: now(), needImage });
  const cleanAll = (rows, needImage) => (Array.isArray(rows) ? rows : []).map((r) => clean(r, needImage)).filter(Boolean);
  /** The shared room failed: carry on in this browser's own, and say so. */
  function fallBack(err) {
    if (impl.mode !== 'local') { impl = local(); note = String(err?.message || err).slice(0, 160); }
  }
  const mineKey = () => `${KEY_MINE}.${impl.mode}`; // "my creature" is remembered per room

  return {
    get mode() { return impl.mode; },
    get note() { return note; },
    init: () => impl.init(),

    /** @returns {Promise<object[]>} Visible creatures, cleaned. Pictures may be missing: see `withImages`. */
    async listCreatures() {
      try { return cleanAll(await within(impl.listCreatures(), timeoutMs, 'reading the room'), false); } catch (err) {
        if (impl.mode === 'local') throw err;
        fallBack(err);
        return cleanAll(await impl.listCreatures(), false);
      }
    },

    /**
     * Fills in the pictures of the rows about to be shown (the list comes without them, to stay small).
     * @param {object[]} rows Rows from `listCreatures`.
     * @returns {Promise<object[]>} The rows that can be shown.
     */
    async withImages(rows) {
      const missing = rows.filter((r) => !r.image && !nativeById.has(r.id)).map((r) => r.id);
      let images = new Map();
      if (missing.length && impl.listImages) {
        try { images = new Map((await within(impl.listImages(missing), timeoutMs, 'reading pictures')).map((r) => [r.id, r.image])); } catch (err) { console.warn('pictures not loaded:', err); }
      }
      return rows.map((r) => (nativeById.has(r.id) ? r : sanitizeCreature({ ...r, image: r.image || images.get(r.id) }, { now: now() }))).filter(Boolean);
    },

    /** @returns {Promise<object>} The stored row. Tries the shared room twice, then keeps the creature in this browser. */
    async addCreature(input) {
      for (let attempt = 0; attempt < 2 && impl.mode !== 'local'; attempt++) {
        try { return await within(impl.addCreature(input), timeoutMs, 'moving in'); } catch (err) {
          if (attempt === 1) fallBack(err);
        }
      }
      return impl.addCreature(input);
    },

    /** @returns {Promise<object[]>} */
    async listLearns() {
      const tidy = (rows) => (Array.isArray(rows) ? rows : []).map((l) => sanitizeLearn(l, { now: now() })).filter(Boolean);
      try { return tidy(await within(impl.listLearns(), timeoutMs, 'reading learns')); } catch (err) {
        if (impl.mode === 'local') throw err;
        fallBack(err);
        return tidy(await impl.listLearns());
      }
    },

    /** @returns {Promise<boolean>} False when this learner already learned from this teacher. */
    recordLearn: (input) => within(impl.recordLearn(input), timeoutMs, 'saving a learn'),
    popularity: () => impl.popularity(),

    /**
     * Calls back, with cleaned rows, when anyone adds a creature or a learn.
     * @returns {() => void} Unsubscribe.
     */
    subscribe({ onCreature, onLearn }) {
      return impl.subscribe({
        onCreature: (row) => { const c = clean(row); if (c) onCreature?.(c); },
        onLearn: (l) => { const c = sanitizeLearn(l, { now: now() }); if (c) onLearn?.(c); },
      });
    },

    /** Id of the creature this browser made, or null. */
    myId() { return storage.getItem(mineKey()) || null; },
    /** Remembers the creature this browser made. */
    rememberMe(id) { storage.setItem(mineKey(), id); },
    /** Forgets it (to make another). */
    forgetMe() { storage.setItem(mineKey(), ''); },
  };
}
