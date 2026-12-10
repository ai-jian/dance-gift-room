/**
 * The shared room on Supabase: everyone's creatures and learns in the tables
 * of supabase/schema.sql, with live inserts. The client is injected so this
 * can be tested without a network.
 *
 * NOT YET RUN against a real project (none exists yet); the calls follow the
 * supabase-js v2 query builder.
 */
import { validateCreature, validateLearn } from './schema.js';

const UNIQUE_VIOLATION = '23505';
const check = ({ data, error }) => { if (error) throw new Error(error.message || String(error)); return data; };

/**
 * @param {object} deps
 * @param {object} deps.client A supabase-js client.
 * @param {object[]} deps.natives Creature rows of the original residents.
 * @param {object[]} deps.nativeLearns Learns the residents start with.
 * @param {number} [deps.maxCreatures]
 */
export function createSupabaseRoom({ client, natives, nativeLearns, maxCreatures = 300 }) {
  /** Adds any original resident the table does not have yet (a cold start). */
  async function ensureSeeded(existing) {
    const have = new Set(existing.map((c) => c.id));
    const missing = natives.filter((n) => !have.has(n.id));
    if (!missing.length) return existing;
    const rows = missing.map(({ hidden, ...row }) => row);
    const { error } = await client.from('creatures').upsert(rows, { onConflict: 'id', ignoreDuplicates: true });
    if (error) return existing; // someone hid a resident, or another visitor seeded first: carry on
    await client.from('learns').upsert(
      nativeLearns.map(({ learner, teacher, move }) => ({ learner, teacher, move })),
      { onConflict: 'learner,teacher', ignoreDuplicates: true },
    );
    return [...existing, ...missing];
  }

  return {
    mode: 'supabase',

    /** Reads once to prove the connection works, and seeds an empty room. */
    async init() {
      const rows = check(await client.from('creatures').select('id').limit(maxCreatures));
      await ensureSeeded(rows);
      return { mode: 'supabase', note: '' };
    },

    /** @returns {Promise<object[]>} Visible creatures, newest first. */
    async listCreatures() {
      // without the pictures: they are fetched only for the creatures that get shown (listImages)
      return check(await client.from('creatures').select('id,created_at,name,made_with,body_type,personality,signature_move,parts,model_url').order('created_at', { ascending: false }).limit(maxCreatures));
    },

    /** @returns {Promise<{id: string, image: string}[]>} Pictures of the given creatures. */
    async listImages(ids) {
      return check(await client.from('creatures').select('id,image').in('id', ids));
    },

    /** @returns {Promise<object>} The stored row, with its id. */
    async addCreature(input) {
      // the maker may bring its own id, so its voice (seeded by id) is the same from the egg onwards
      const row = { ...validateCreature(input), ...(input.id ? { id: input.id } : {}) };
      return check(await client.from('creatures').insert(row).select('id,created_at,name,made_with,body_type,personality,signature_move,image,parts,model_url').single());
    },

    /** @returns {Promise<object[]>} */
    async listLearns() {
      return check(await client.from('learns').select('learner,teacher,move,created_at').order('created_at', { ascending: false }).limit(5000));
    },

    /** @returns {Promise<boolean>} False when this learner already learned from this teacher. */
    async recordLearn(input) {
      const learn = validateLearn(input);
      const { error } = await client.from('learns').insert(learn);
      if (!error) return true;
      if (error.code === UNIQUE_VIOLATION) return false;
      throw new Error(error.message || String(error));
    },

    /** @returns {Promise<{teacher: string, move: string, learners: number}[]>} */
    async popularity() {
      const rows = check(await client.from('move_popularity').select('teacher,move,learners'));
      return rows.map((r) => ({ ...r, learners: Number(r.learners) }));
    },

    /**
     * Calls back when anyone adds a creature or a learn.
     * @returns {() => void} Unsubscribe.
     */
    subscribe({ onCreature, onLearn }) {
      const channel = client.channel('dance-gift-room')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'creatures' }, (p) => { if (!p.new.hidden) onCreature?.(p.new); })
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'learns' }, (p) => onLearn?.(p.new))
        // a channel that errors or times out only costs the live arrivals; the room as loaded stays
        .subscribe((status, err) => { if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') console.warn('live updates stopped:', status, err?.message ?? ''); });
      return () => { client.removeChannel(channel); };
    },
  };
}
