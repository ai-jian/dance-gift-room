import { describe, expect, it } from 'vitest';
import { createRoom } from '../../src/room/index.js';
import { createLocalRoom } from '../../src/room/local.js';
import { createSupabaseRoom } from '../../src/room/supabase.js';
import { isSecretKey, sanitizeCreature, sanitizeLearn, validateCreature, validateLearn, LIMITS } from '../../src/room/schema.js';

const IMAGE = 'data:image/webp;base64,AAAA';
const creature = (over = {}) => ({ name: '涂涂', made_with: 'draw', body_type: 'limb', personality: 'lively', signature_move: 'whirl', image: IMAGE, ...over });
const NATIVES = [
  { id: 'n1', created_at: '2026-12-01T00:00:00.000Z', name: '泡泡', made_with: 'draw', body_type: 'morph', personality: 'shy', signature_move: 'ant', image: IMAGE, parts: { native: true }, model_url: null, hidden: false },
  { id: 'n2', created_at: '2026-12-01T00:00:00.000Z', name: '小拿', made_with: 'photo', body_type: 'limb', personality: 'lively', signature_move: 'salsa', image: IMAGE, parts: { native: true }, model_url: null, hidden: false },
];
const NATIVE_LEARNS = [{ learner: 'n1', teacher: 'n2', move: 'salsa', created_at: '2026-12-10T00:00:00.000Z' }];

function memoryStorage() {
  const m = new Map();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => { m.set(k, String(v)); } };
}
function localRoom(storage = memoryStorage(), extra = {}) {
  let n = 0;
  return createLocalRoom({ storage, natives: NATIVES, nativeLearns: NATIVE_LEARNS, uuid: () => `id-${++n}`, now: () => Date.parse('2026-12-10T08:00:00Z'), ...extra });
}

/** A stand-in for the supabase-js client that records every call and answers from a script. */
function fakeClient(answers = {}) {
  const calls = [];
  const builder = (table) => {
    const call = { table, steps: [] };
    calls.push(call);
    const b = {};
    for (const m of ['select', 'insert', 'upsert', 'order', 'limit', 'single', 'in']) b[m] = (...args) => { call.steps.push([m, ...args]); return b; };
    b.then = (resolve, reject) => {
      const first = call.steps[0][0];
      const answer = answers[`${table}.${first}`];
      return Promise.resolve(typeof answer === 'function' ? answer(call) : answer ?? { data: [], error: null }).then(resolve, reject);
    };
    return b;
  };
  const channel = { handlers: [], on(_e, filter, fn) { this.handlers.push({ filter, fn }); return this; }, subscribe() { this.subscribed = true; return this; } };
  return { calls, removed: [], from: builder, channel: () => channel, removeChannel(ch) { this.removed.push(ch); } };
}

describe('validateCreature', () => {
  it('keeps the fields the table has and trims the name to its limit', () => {
    const row = validateCreature(creature({ name: '  一个名字特别特别特别特别特别长的小家伙  ', extra: 'x' }));
    expect(row.name).toHaveLength(LIMITS.name);
    expect(row).not.toHaveProperty('extra');
    expect(row.parts).toBeNull();
  });

  it('refuses what the database would refuse', () => {
    expect(() => validateCreature(creature({ name: '   ' }))).toThrow(/name/);
    expect(() => validateCreature(creature({ made_with: 'clay' }))).toThrow(/made_with/);
    expect(() => validateCreature(creature({ body_type: 'wings' }))).toThrow(/body_type/);
    expect(() => validateCreature(creature({ image: 'https://example.com/a.png' }))).toThrow(/data URL/);
    expect(() => validateCreature(creature({ image: `data:image/png;base64,${'A'.repeat(LIMITS.image)}` }))).toThrow(/too large/);
  });
});

describe('validateLearn', () => {
  it('refuses learning from oneself', () => {
    expect(() => validateLearn({ learner: 'a', teacher: 'a', move: 'ant' })).toThrow(/itself/);
  });
});

describe('local room', () => {
  it('starts full of the original residents', async () => {
    const room = localRoom();
    expect((await room.listCreatures()).map((c) => c.id)).toEqual(['n1', 'n2']);
    expect(await room.listLearns()).toEqual(NATIVE_LEARNS);
  });

  it('stores a new creature with an id and lists it first', async () => {
    const room = localRoom();
    const row = await room.addCreature(creature());
    expect(row.id).toBe('id-1');
    expect(row.created_at).toBe('2026-12-10T08:00:00.000Z');
    expect((await room.listCreatures())[0]).toEqual(row);
  });

  it('keeps creatures across a reload of the same browser', async () => {
    const storage = memoryStorage();
    await localRoom(storage).addCreature(creature());
    expect(await localRoom(storage).listCreatures()).toHaveLength(3);
  });

  it('records a learn once per learner and teacher', async () => {
    const room = localRoom();
    expect(await room.recordLearn({ learner: 'me', teacher: 'n1', move: 'ant' })).toBe(true);
    expect(await room.recordLearn({ learner: 'me', teacher: 'n1', move: 'ant' })).toBe(false);
    expect(await room.recordLearn({ learner: 'n1', teacher: 'n2', move: 'salsa' })).toBe(false);
    expect(await room.listLearns()).toHaveLength(2);
  });

  it('counts learners per move', async () => {
    const room = localRoom();
    await room.recordLearn({ learner: 'me', teacher: 'n2', move: 'salsa' });
    expect(await room.popularity()).toEqual([{ teacher: 'n2', move: 'salsa', learners: 2 }]);
  });

  it('tells a tab about creatures and learns another tab added', async () => {
    const storage = memoryStorage();
    let notify = () => {};
    const here = localRoom(storage, { onStorage: (cb) => { notify = cb; return () => {}; } });
    const seen = { creatures: [], learns: [] };
    here.subscribe({ onCreature: (c) => seen.creatures.push(c.name), onLearn: (l) => seen.learns.push(l.move) });
    const there = localRoom(storage, { uuid: () => 'other-tab' });
    await there.addCreature(creature({ name: '邻居' }));
    notify('dgr.creatures.v1');
    await there.recordLearn({ learner: 'other-tab', teacher: 'n1', move: 'ant' });
    notify('dgr.learns.v1');
    notify('dgr.learns.v1');
    expect(seen).toEqual({ creatures: ['邻居'], learns: ['ant'] });
  });
});

describe('local room ids', () => {
  it('keeps the id a creature was made with', async () => {
    const room = localRoom();

    const row = await room.addCreature(creature({ id: 'born-with-this' }));

    expect(row.id).toBe('born-with-this');
  });
});

describe('supabase room', () => {
  it('lists visible creatures newest first', async () => {
    const client = fakeClient({ 'creatures.select': { data: [{ id: 'x' }], error: null } });
    const room = createSupabaseRoom({ client, natives: NATIVES, nativeLearns: NATIVE_LEARNS });
    expect(await room.listCreatures()).toEqual([{ id: 'x' }]);
    expect(client.calls[0].steps).toContainEqual(['order', 'created_at', { ascending: false }]);
  });

  it('inserts a checked row and returns what the database stored', async () => {
    const client = fakeClient({ 'creatures.insert': (call) => ({ data: { id: 'uuid-1', ...call.steps[0][1] }, error: null }) });
    const room = createSupabaseRoom({ client, natives: NATIVES, nativeLearns: NATIVE_LEARNS });
    const row = await room.addCreature(creature({ junk: 1 }));
    expect(row.id).toBe('uuid-1');
    expect(client.calls[0].steps[0][1]).not.toHaveProperty('junk');
    expect(client.calls[0].steps.map((s) => s[0])).toEqual(['insert', 'select', 'single']);
  });

  it('does not send a creature the database would refuse', async () => {
    const client = fakeClient();
    const room = createSupabaseRoom({ client, natives: NATIVES, nativeLearns: NATIVE_LEARNS });
    await expect(room.addCreature(creature({ image: 'nope' }))).rejects.toThrow(/data URL/);
    expect(client.calls).toHaveLength(0);
  });

  it('sends the id a creature was made with, so its voice is the same from the egg onwards', async () => {
    const client = fakeClient({ 'creatures.insert': (call) => ({ data: { ...call.steps[0][1] }, error: null }) });
    const room = createSupabaseRoom({ client, natives: NATIVES, nativeLearns: NATIVE_LEARNS });

    const row = await room.addCreature(creature({ id: 'born-with-this' }));

    expect(client.calls[0].steps[0][1].id).toBe('born-with-this');
    expect(row.id).toBe('born-with-this');
  });

  it('lists creatures without their pictures and fetches pictures by id', async () => {
    const client = fakeClient();
    const room = createSupabaseRoom({ client, natives: NATIVES, nativeLearns: NATIVE_LEARNS });

    await room.listCreatures();
    await room.listImages(['a', 'b']);

    expect(client.calls[0].steps[0][1]).not.toMatch(/image|\*/);
    expect(client.calls[1].steps).toEqual([['select', 'id,image'], ['in', 'id', ['a', 'b']]]);
  });

  it('treats a repeated learn as already known, and other errors as errors', async () => {
    const dup = createSupabaseRoom({ client: fakeClient({ 'learns.insert': { data: null, error: { code: '23505', message: 'duplicate' } } }), natives: NATIVES, nativeLearns: [] });
    expect(await dup.recordLearn({ learner: 'a', teacher: 'b', move: 'ant' })).toBe(false);
    const down = createSupabaseRoom({ client: fakeClient({ 'learns.insert': { data: null, error: { code: '500', message: 'boom' } } }), natives: NATIVES, nativeLearns: [] });
    await expect(down.recordLearn({ learner: 'a', teacher: 'b', move: 'ant' })).rejects.toThrow('boom');
  });

  it('seeds the residents a cold room is missing, and their learns', async () => {
    const client = fakeClient({ 'creatures.select': { data: [{ id: 'n1' }], error: null } });
    await createSupabaseRoom({ client, natives: NATIVES, nativeLearns: NATIVE_LEARNS }).init();
    const upserts = client.calls.filter((c) => c.steps[0][0] === 'upsert');
    expect(upserts.map((c) => c.table)).toEqual(['creatures', 'learns']);
    expect(upserts[0].steps[0][1].map((r) => r.id)).toEqual(['n2']);
    expect(upserts[0].steps[0][1][0]).not.toHaveProperty('hidden');
    expect(upserts[1].steps[0][1]).toEqual([{ learner: 'n1', teacher: 'n2', move: 'salsa' }]);
  });

  it('seeds nothing when the residents are already there', async () => {
    const client = fakeClient({ 'creatures.select': { data: [{ id: 'n1' }, { id: 'n2' }], error: null } });
    await createSupabaseRoom({ client, natives: NATIVES, nativeLearns: NATIVE_LEARNS }).init();
    expect(client.calls.filter((c) => c.steps[0][0] === 'upsert')).toHaveLength(0);
  });

  it('passes on live arrivals, skipping hidden creatures, and unsubscribes', () => {
    const client = fakeClient();
    const room = createSupabaseRoom({ client, natives: NATIVES, nativeLearns: [] });
    const seen = [];
    const off = room.subscribe({ onCreature: (c) => seen.push(c.name), onLearn: (l) => seen.push(l.move) });
    const [creatures, learns] = client.channel().handlers;
    expect(creatures.filter.table).toBe('creatures');
    creatures.fn({ new: { name: '新来的', hidden: false } });
    creatures.fn({ new: { name: '藏起来的', hidden: true } });
    learns.fn({ new: { move: 'ant' } });
    expect(seen).toEqual(['新来的', 'ant']);
    off();
    expect(client.removed).toHaveLength(1);
  });

  it('reads the popularity view as numbers', async () => {
    const client = fakeClient({ 'move_popularity.select': { data: [{ teacher: 'a', move: 'ant', learners: '3' }], error: null } });
    const room = createSupabaseRoom({ client, natives: NATIVES, nativeLearns: [] });
    expect(await room.popularity()).toEqual([{ teacher: 'a', move: 'ant', learners: 3 }]);
  });
});

describe('createRoom', () => {
  const deps = () => ({ storage: memoryStorage(), natives: NATIVES, nativeLearns: NATIVE_LEARNS, uuid: () => 'id', now: () => 0 });

  it('uses the local room when Supabase is not configured', async () => {
    const room = await createRoom({ ...deps(), env: {}, createClient: () => { throw new Error('must not be called'); } });
    expect(room.mode).toBe('local');
    expect(room.note).toBe('');
  });

  it('uses Supabase when both settings are present and the first read works', async () => {
    const client = fakeClient({ 'creatures.select': { data: NATIVES.map((n) => ({ id: n.id })), error: null } });
    const room = await createRoom({ ...deps(), env: { url: 'https://x.supabase.co', key: 'k' }, createClient: () => client });
    expect(room.mode).toBe('supabase');
  });

  it('falls back to the local room, and says why, when Supabase cannot be reached', async () => {
    const client = fakeClient({ 'creatures.select': { data: null, error: { message: 'relation "creatures" does not exist' } } });
    const room = await createRoom({ ...deps(), env: { url: 'https://x.supabase.co', key: 'k' }, createClient: () => client });
    expect(room.mode).toBe('local');
    expect(room.note).toMatch(/does not exist/);
  });

  it('remembers which creature is mine, separately per kind of room', async () => {
    const d = deps();
    const local = await createRoom({ ...d, env: {} });
    local.rememberMe('abc');
    expect(local.myId()).toBe('abc');
    const client = fakeClient({ 'creatures.select': { data: NATIVES.map((n) => ({ id: n.id })), error: null } });
    const remote = await createRoom({ ...d, env: { url: 'u', key: 'k' }, createClient: () => client });
    expect(remote.myId()).toBeNull();
    local.forgetMe();
    expect(local.myId()).toBeNull();
  });
});

describe('rows read from the shared room', () => {
  const ID_A = '11111111-1111-4111-8111-111111111111';
  const ID_B = '22222222-2222-4222-8222-222222222222';
  const NOW = Date.parse('2026-12-10T08:00:00Z');
  const stored = (over = {}) => ({ id: ID_A, created_at: '2026-12-10T07:00:00Z', ...creature(), parts: { color: '#ff8f6b' }, model_url: null, hidden: false, ...over });

  it('keeps a well-formed row as it is', () => {
    const row = sanitizeCreature(stored({ parts: { color: '#ff8f6b', dance_name: 'Spin', mask: 'drawing', fill: '#fff6e6' } }), { now: NOW });
    expect(row).toMatchObject({ id: ID_A, name: '涂涂', image: IMAGE, parts: { color: '#ff8f6b', dance_name: 'Spin', mask: 'drawing', fill: '#fff6e6' } });
  });

  it('drops markup smuggled in through a colour, and every key it does not know', () => {
    const row = sanitizeCreature(stored({ parts: { color: 'rgb(255,0,0)"><img src=x onerror=alert(1)>', native: true, model: 'x', look: 'moon', evil: 1 } }), { now: NOW });
    expect(row.parts).toEqual({});
  });

  it('refuses a picture that is not an inline image', () => {
    expect(sanitizeCreature(stored({ image: 'https://evil.example/a.png' }), { now: NOW })).toBeNull();
    expect(sanitizeCreature(stored({ image: 'data:image/png;base64,AAAA" onerror="alert(1)' }), { now: NOW })).toBeNull();
    expect(sanitizeCreature(stored({ image: 'data:image/svg+xml;base64,AAAA' }), { now: NOW })).toBeNull();
  });

  it('throws away a broken shapes list but keeps the creature when it has a picture', () => {
    expect(sanitizeCreature(stored({ parts: { shapes: [null] } }), { now: NOW }).parts).toEqual({});
    expect(sanitizeCreature(stored({ image: '', parts: { shapes: [null] } }), { now: NOW })).toBeNull();
  });

  it('keeps a shapes creature, faces with no colour included', () => {
    const shapes = [{ kind: 'circle', color: '#5fbf73', x: 200, y: 300, r: 90, role: 'body' }, { kind: 'eye', color: '', x: 215, y: 262, r: 26 }];
    expect(sanitizeCreature(stored({ parts: { shapes } }), { now: NOW }).parts.shapes).toEqual(shapes);
  });

  it('never lets a row be dated in the future', () => {
    expect(sanitizeCreature(stored({ created_at: '2999-01-01T00:00:00Z' }), { now: NOW }).created_at).toBe(new Date(NOW).toISOString());
  });

  it('repairs unknown kinds to safe defaults and drops rows with no id or name', () => {
    expect(sanitizeCreature(stored({ made_with: 'clay', body_type: 'wings', personality: '<b>', signature_move: 'a b' }), { now: NOW }))
      .toMatchObject({ made_with: 'draw', body_type: 'limb', personality: 'lively', signature_move: 'unknown' });
    expect(sanitizeCreature(stored({ id: 'x' }), { now: NOW })).toBeNull();
    expect(sanitizeCreature(stored({ name: 7 }), { now: NOW })).toBeNull();
  });

  it('accepts a learn with or without the owner of the dance, and nothing else', () => {
    expect(sanitizeLearn({ learner: ID_A, teacher: ID_B, move: `whirl~${ID_B}`, created_at: '2026-12-10T07:00:00Z' }, { now: NOW }).move).toBe(`whirl~${ID_B}`);
    expect(sanitizeLearn({ learner: ID_A, teacher: ID_B, move: 'whirl' }, { now: NOW })).not.toBeNull();
    expect(sanitizeLearn({ learner: ID_A, teacher: ID_B, move: '<img>' }, { now: NOW })).toBeNull();
    expect(sanitizeLearn({ learner: ID_A, teacher: ID_A, move: 'whirl' }, { now: NOW })).toBeNull();
    expect(sanitizeLearn({ learner: 'x', teacher: ID_B, move: 'whirl' }, { now: NOW })).toBeNull();
  });

  it('recognises keys that must never reach a browser', () => {
    const jwt = (role) => `h.${btoa(JSON.stringify({ role }))}.s`;
    expect(isSecretKey('sb_secret_abc')).toBe(true);
    expect(isSecretKey(jwt('service_role'))).toBe(true);
    expect(isSecretKey(jwt('anon'))).toBe(false);
    expect(isSecretKey('sb_publishable_abc')).toBe(false);
  });
});

describe('createRoom when the shared room misbehaves', () => {
  const ID_A = '11111111-1111-4111-8111-111111111111';
  const ID_BAD = '33333333-3333-4333-8333-333333333333';
  const deps = () => ({ storage: memoryStorage(), natives: NATIVES, nativeLearns: [], uuid: () => 'id', now: () => Date.parse('2026-12-10T08:00:00Z') });
  const env = { url: 'https://x.supabase.co', key: 'k' };
  const seeded = { data: NATIVES.map((n) => ({ id: n.id })), error: null };
  /** Answers the first read (init) properly, then follows `later`. */
  const afterInit = (later) => { let n = 0; return () => (n++ === 0 ? seeded : later()); };

  it('refuses a secret key and stays local', async () => {
    const room = await createRoom({ ...deps(), env: { url: 'u', key: 'sb_secret_x' }, createClient: () => { throw new Error('must not be called'); } });
    expect(room.mode).toBe('local');
    expect(room.note).toMatch(/secret/);
  });

  it('stays local when the connection never answers', async () => {
    const room = await createRoom({ ...deps(), env, timeoutMs: 20, createClient: () => new Promise(() => {}) });
    expect(room.mode).toBe('local');
    expect(room.note).toMatch(/timed out/);
  });

  it('skips rows that cannot be shown and keeps the rest', async () => {
    const good = { id: ID_A, created_at: '2026-12-10T07:00:00Z', ...creature(), parts: { model: 'x' }, model_url: null };
    const rows = [good, { ...good, id: ID_BAD, image: 'https://evil.example/a.png', parts: { shapes: [null] } }, { ...good, id: 'not-an-id' }, NATIVES[0]];
    const client = fakeClient({ 'creatures.select': afterInit(() => ({ data: rows, error: null })) });
    const room = await createRoom({ ...deps(), env, createClient: () => client });

    const shown = await room.withImages(await room.listCreatures());

    expect(shown.map((r) => r.id)).toEqual([ID_A, 'n1']);
    expect(shown[0].parts).toEqual({});
    expect(shown[1]).toBe(NATIVES[0]);
  });

  it('falls back to the local room when the list cannot be read later on', async () => {
    const client = fakeClient({ 'creatures.select': afterInit(() => ({ data: null, error: { message: 'boom' } })) });
    const room = await createRoom({ ...deps(), env, createClient: () => client });

    const rows = await room.listCreatures();

    expect(room.mode).toBe('local');
    expect(room.note).toMatch(/boom/);
    expect(rows.map((r) => r.id)).toEqual(['n1', 'n2']);
  });

  it('keeps the new creature in this browser when moving in fails twice', async () => {
    const client = fakeClient({ 'creatures.select': seeded, 'creatures.insert': { data: null, error: { message: 'insert refused' } } });
    const room = await createRoom({ ...deps(), env, createClient: () => client });

    const row = await room.addCreature(creature({ id: ID_A }));

    expect(client.calls.filter((c) => c.steps[0][0] === 'insert')).toHaveLength(2);
    expect(row.id).toBe(ID_A);
    expect(room.mode).toBe('local');
    expect((await room.listCreatures())[0].id).toBe(ID_A);
  });

  it('does not wait for ever on a write that never returns', async () => {
    const client = fakeClient({ 'creatures.select': seeded, 'creatures.insert': () => new Promise(() => {}) });
    const room = await createRoom({ ...deps(), env, timeoutMs: 20, createClient: () => client });

    const row = await room.addCreature(creature({ id: ID_A }));

    expect(row.id).toBe(ID_A);
    expect(room.mode).toBe('local');
  });

  it('cleans rows that arrive live, and ignores the ones it cannot show', async () => {
    const client = fakeClient({ 'creatures.select': seeded });
    const room = await createRoom({ ...deps(), env, createClient: () => client });
    const seen = [];
    room.subscribe({ onCreature: (c) => seen.push(c), onLearn: () => {} });
    const push = client.channel().handlers.find((h) => h.filter.table === 'creatures').fn;

    push({ new: { id: ID_A, ...creature(), parts: { color: '"><script>' } } });
    push({ new: { id: ID_BAD, ...creature(), image: 'https://evil.example/a.png' } });

    expect(seen).toHaveLength(1);
    expect(seen[0].parts).toEqual({});
  });
});
