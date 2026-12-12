/**
 * V2Fun in the browser. Three honest modes, reported on every log entry:
 *
 *   live   the dev server has an API key: calls go to V2Fun through /api/v2fun
 *   baked  no key, but public/baked/manifest.json holds what V2Fun produced at
 *          build time (meshes, captions, ranking scores) for the starting things
 *   local  neither: design-time numbers and procedural stand-ins
 *
 * Request and result field names follow https://doc.v2fun.ai (read 2026-12-11).
 */

const PROXY = '/api/v2fun';

/** URL the browser can load a task result from. */
export const assetUrl = (uri) => `${PROXY}/__asset?uri=${encodeURIComponent(uri)}`;

export const CAPS = {
  rank: { endpoint: 'texts/rankings', zh: '读空气', en: 'reading' },
  generateImage: { endpoint: 'images/generations', zh: '念头成像', en: 'thought → image' },
  mesh: { endpoint: '3d_models/meshes', zh: '图像成形', en: 'image → 3D' },
  convert: { endpoint: '3d_models/conversions', zh: '转为 GLB', en: 'to GLB' },
  caption: { endpoint: 'images/captions', zh: '认出它', en: 'captioning' },
  motion: { endpoint: 'motions/retrievals', zh: '找一个动作', en: 'motion search' },
};

/**
 * @param {object} deps
 * @param {(entry: object) => void} [deps.onLog] called when a call starts, progresses or ends
 * @param {typeof fetch} [deps.fetch]
 * @param {(ms: number) => Promise<void>} [deps.sleep]
 * @param {{pollMs: number, timeoutMs: number}} [deps.config]
 */
export function createV2Fun({ onLog, fetch: fetchFn, sleep, config } = {}) {
  const doFetch = fetchFn ?? ((...a) => fetch(...a));
  const doSleep = sleep ?? ((ms) => new Promise((r) => setTimeout(r, ms)));
  const cfg = { pollMs: 1500, timeoutMs: 420000, ...config };
  const state = { mode: 'local', baked: null };
  const log = [];

  function open(cap, note = '') {
    const e = { cap, ...CAPS[cap], mode: state.mode, status: 'running', note, startedAt: Date.now(), ms: 0, progress: 0 };
    log.push(e); onLog?.(e);
    return e;
  }
  function close(e, status, note) {
    e.status = status; if (note !== undefined) e.note = note; e.ms = Date.now() - e.startedAt; onLog?.(e);
  }

  async function task(e, path, body) {
    const res = await doFetch(`${PROXY}/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (!res.ok) throw new Error(`${path} → HTTP ${res.status}`);
    let t = await res.json();
    const deadline = Date.now() + cfg.timeoutMs;
    while (t.status === 'QUEUED' || t.status === 'PROCESSING') {
      if (Date.now() > deadline) throw new Error(`${path} timed out`);
      await doSleep(cfg.pollMs);
      const poll = await doFetch(`${PROXY}/${path}/${t.task_uuid}`);
      if (!poll.ok) throw new Error(`${path} poll → HTTP ${poll.status}`);
      t = await poll.json();
      if (typeof t.progress === 'number') { e.progress = t.progress; onLog?.(e); }
    }
    if (t.status !== 'COMPLETED') throw new Error(t.error || `${path} ${t.status}`);
    return t;
  }

  const api = {
    log, state,
    get live() { return state.mode === 'live'; },

    /** Finds out which mode applies. Never throws. */
    async init() {
      try {
        const r = await doFetch('./baked/manifest.json');
        if (r.ok) { state.baked = await r.json(); state.mode = 'baked'; }
      } catch { /* no baked data */ }
      try {
        const r = await doFetch(`${PROXY}/__status`);
        if (r.ok && (await r.json()).hasKey) state.mode = 'live';
      } catch { /* static hosting: no proxy */ }
      return state;
    },

    /**
     * Ranks candidate texts against a query.
     * @returns {Promise<Array<{text: string, index: number, score: number}>>} best first
     */
    async rank(query, candidates) {
      const e = open('rank', query.slice(0, 60));
      try {
        const t = await task(e, CAPS.rank.endpoint, { query, candidates, top_n: candidates.length });
        const meta = Array.isArray(t.metadata) ? t.metadata : t.metadata?.results ?? [];
        const out = t.result.map((text, i) => {
          const m = meta[i] ?? {};
          const index = m.index ?? m.original_index ?? candidates.indexOf(text);
          const score = m.relevance_score ?? m.score ?? m.relevance ?? 1 - i / candidates.length;
          return { text, index, score };
        });
        close(e, 'done');
        return out;
      } catch (err) { close(e, 'failed', String(err.message).slice(0, 100)); throw err; }
    },

    /** Text → image. Returns the raw result URI and a loadable URL. */
    async generateImage(prompt, opts = {}) {
      const e = open('generateImage', prompt.slice(0, 60));
      try {
        const t = await task(e, CAPS.generateImage.endpoint, { prompt, size: opts.size ?? '1024x1024', background: opts.background ?? 'opaque', ...(opts.model ? { model: opts.model } : {}) });
        close(e, 'done');
        return { uri: t.result[0], url: assetUrl(t.result[0]) };
      } catch (err) { close(e, 'failed', String(err.message).slice(0, 100)); throw err; }
    },

    /** Image (result URI, data URL or http URL) → textured GLB. */
    async imageTo3D(image) {
      const e = open('mesh');
      try {
        const t = await task(e, CAPS.mesh.endpoint, { input_image: image, model: 'flash', with_texture: true });
        let model = t.result[0];
        close(e, 'done');
        if (!/\.glb($|\?)/i.test(model)) {
          const e2 = open('convert');
          try {
            const c = await task(e2, CAPS.convert.endpoint, { input_model: model, output_format: 'glb' });
            model = c.result[0]; close(e2, 'done');
          } catch (err) { close(e2, 'failed', String(err.message).slice(0, 100)); throw err; }
        }
        return { uri: model, url: assetUrl(model) };
      } catch (err) { if (e.status === 'running') close(e, 'failed', String(err.message).slice(0, 100)); throw err; }
    },

    /** Image → what it is. */
    async caption(image, language = 'English') {
      const e = open('caption');
      try {
        const t = await task(e, CAPS.caption.endpoint, { input_image: image, language });
        close(e, 'done');
        return { caption: t.metadata?.description || (typeof t.result === 'string' ? t.result : t.result?.[0]) || '', keywords: t.metadata?.keywords ?? [] };
      } catch (err) { close(e, 'failed', String(err.message).slice(0, 100)); throw err; }
    },

    /** Text → motion files (best first). */
    async searchMotions(text) {
      const e = open('motion', text.slice(0, 60));
      try {
        const t = await task(e, CAPS.motion.endpoint, { text_prompt: text });
        close(e, 'done');
        return t.result.map((uri) => ({ uri, url: assetUrl(uri) }));
      } catch (err) { close(e, 'failed', String(err.message).slice(0, 100)); throw err; }
    },

    /** Records a reading answered without a network call, so the HUD can still say where it came from. */
    note(cap, note) {
      const e = open(cap, note); close(e, 'done');
      return e;
    },
  };
  return api;
}
