/**
 * Real V2Fun calls, through the dev server's `/api/v2fun` proxy (which adds
 * the API key). Request and result field names follow https://doc.v2fun.ai
 * as read on 2026-12-09. NOT YET RUN against the live API: the contest credit
 * had not arrived when this was written. Known unknowns are marked UNVERIFIED.
 *
 * Every task: POST creates it (201 + task_uuid, or 200 when already finished),
 * then GET <same path>/<task_uuid> until status is COMPLETED or FAILED.
 * Inputs accept data: URLs, http(s) URLs, or relative paths from earlier results.
 */

const PROXY = '/api/v2fun';

/** Browser URL for a result asset (relative task output path or absolute URL). */
export function assetUrl(uri) {
  // UNVERIFIED: the docs do not say which host serves relative result paths;
  // the proxy tries V2FUN_ASSET_BASE (default: the API base).
  return `${PROXY}/__asset?uri=${encodeURIComponent(uri)}`;
}

/**
 * @param {object} deps
 * @param {{pollMs: number, timeoutMs: number}} deps.config
 * @param {typeof fetch} deps.fetch
 * @param {(ms: number) => Promise<void>} deps.sleep
 */
export function createReal({ config, fetch, sleep }) {
  async function task(path, body) {
    const res = await fetch(`${PROXY}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(`${path} → HTTP ${res.status}`);
    let t = await res.json();
    const deadline = Date.now() + config.timeoutMs;
    while (t.status === 'QUEUED' || t.status === 'PROCESSING') {
      if (Date.now() > deadline) throw new Error(`${path} timed out`);
      await sleep(config.pollMs);
      const poll = await fetch(`${PROXY}${path}/${t.task_uuid}`);
      if (!poll.ok) throw new Error(`${path} poll → HTTP ${poll.status}`);
      t = await poll.json();
    }
    if (t.status !== 'COMPLETED') throw new Error(t.error || `${path} ${t.status}`);
    return t;
  }

  return {
    async captionImage(image, opts = {}) {
      const t = await task('/images/captions', { input_image: image, language: opts.language ?? 'Chinese' });
      return { caption: t.metadata?.description || t.result || '', keywords: t.metadata?.keywords ?? [] };
    },
    async editImage(images, prompt, opts = {}) {
      const t = await task('/images/edits', {
        input_images: images, prompt, size: opts.size ?? '1024x1024', background: opts.background ?? 'transparent',
        ...(opts.model ? { model: opts.model } : {}),
      });
      return { images: t.result.map(assetUrl), raw: t.result };
    },
    async generateImage(prompt, opts = {}) {
      const t = await task('/images/generations', {
        prompt, size: opts.size ?? '1024x1024', background: opts.background ?? 'opaque',
        ...(opts.model ? { model: opts.model } : {}),
      });
      return { images: t.result.map(assetUrl), raw: t.result };
    },
    async imageTo3D(image, opts = {}) {
      const t = await task('/3d_models/meshes', { input_image: image, model: opts.model ?? 'flash', with_texture: true });
      let model = t.result[0];
      // UNVERIFIED: where a rigged T-pose model appears when the pipeline makes one.
      const rigged = t.metadata?.[0]?.t_pose_model ?? t.t_pose_model ?? null;
      if (!/\.glb($|\?)/i.test(model)) {
        const c = await task('/3d_models/conversions', { input_model: model, output_format: 'glb' });
        model = c.result[0];
      }
      return { modelUrl: assetUrl(model), riggedUrl: rigged ? assetUrl(rigged) : null, raw: { model, rigged } };
    },
    async animateModel(riggedModel, motion) {
      const t = await task('/motions/animations', { input_model: riggedModel, input_motion: motion });
      return { modelUrl: assetUrl(t.result[0]), raw: t.result };
    },
    async detectMotion(video, opts = {}) {
      const t = await task('/videos/motion_detections', {
        input_video: video, start_time_seconds: opts.start ?? 0, duration_seconds: opts.duration ?? 8,
      });
      return { motions: t.result.map((uri) => ({ id: uri, url: assetUrl(uri) })), raw: t.result };
    },
    async searchMotions(text) {
      const t = await task('/motions/retrievals', { text_prompt: text });
      return { motions: t.result.map((uri) => ({ id: uri, url: assetUrl(uri) })), raw: t.result };
    },
    async rankTexts(query, candidates, topN = 1) {
      const t = await task('/texts/rankings', { query, candidates, top_n: Math.min(topN, candidates.length) });
      return { ranked: t.result };
    },
  };
}
