/**
 * V2Fun adapter. The game only ever calls the methods of the object returned
 * by `createV2Fun`; whether a call reaches the real API or a local stand-in is
 * decided here, per call. Every call is logged so the HUD can show what V2Fun
 * is (or would be) doing.
 *
 * Capabilities (endpoint):
 *   captionImage   POST /images/captions
 *   editImage      POST /images/edits
 *   generateImage  POST /images/generations
 *   imageTo3D      POST /3d_models/meshes (+ /3d_models/conversions to GLB)
 *   animateModel   POST /motions/animations
 *   detectMotion   POST /videos/motion_detections
 *   searchMotions  POST /motions/retrievals
 *   rankTexts      POST /texts/rankings
 *
 * Mode: `mock` (default) uses stand-ins only. `real` (V2FUN_MODE=real in
 * .env.local, with V2FUN_API_KEY) calls the API through the dev server's
 * `/api/v2fun` proxy and falls back to the stand-in when a call fails.
 */
import { createMock } from './mock.js';
import { createReal } from './real.js';

export const CAPABILITIES = {
  captionImage: { endpoint: 'POST /images/captions', label: '看图说话' },
  editImage: { endpoint: 'POST /images/edits', label: '清理画稿' },
  generateImage: { endpoint: 'POST /images/generations', label: '生成图片' },
  imageTo3D: { endpoint: 'POST /3d_models/meshes', label: '图片变 3D' },
  animateModel: { endpoint: 'POST /motions/animations', label: '套上动作' },
  detectMotion: { endpoint: 'POST /videos/motion_detections', label: '视频动捕' },
  searchMotions: { endpoint: 'POST /motions/retrievals', label: '动作库搜索' },
  rankTexts: { endpoint: 'POST /texts/rankings', label: '文本排序' },
};

/**
 * Creates the adapter.
 * @param {object} deps
 * @param {object} deps.config `config.v2fun`
 * @param {object} deps.standIns Local stand-in providers (see mock.js).
 * @param {(ms: number) => Promise<void>} [deps.sleep]
 * @param {typeof fetch} [deps.fetch]
 * @param {(entry: object) => void} [deps.onLog] Called whenever a log entry is added or changes.
 */
export function createV2Fun({ config, standIns, sleep, fetch: fetchFn, onLog }) {
  const doFetch = fetchFn ?? ((...a) => fetch(...a));
  const doSleep = sleep ?? ((ms) => new Promise((r) => setTimeout(r, ms)));
  const mock = createMock({ config, standIns, sleep: doSleep });
  const real = createReal({ config, fetch: doFetch, sleep: doSleep });
  const log = [];
  const state = { mode: 'mock', hasKey: false };

  async function call(name, args) {
    const entry = { name, ...CAPABILITIES[name], via: 'mock', status: 'running', startedAt: Date.now(), ms: 0, note: '' };
    log.push(entry);
    onLog?.(entry);
    const finish = (status, note = '') => {
      entry.status = status; entry.note = note; entry.ms = Date.now() - entry.startedAt;
      onLog?.(entry);
    };
    if (state.mode === 'real') {
      entry.via = 'real';
      try {
        const out = await real[name](...args);
        finish('done');
        return { ...out, via: 'real' };
      } catch (err) {
        entry.via = 'fallback';
        entry.note = String(err?.message || err).slice(0, 120);
        onLog?.(entry);
      }
    }
    try {
      const out = await mock[name](...args);
      finish('done', entry.note);
      return { ...out, via: entry.via };
    } catch (err) {
      finish('failed', String(err?.message || err));
      throw err;
    }
  }

  const api = { log, state };
  for (const name of Object.keys(CAPABILITIES)) api[name] = (...args) => call(name, args);

  /** Asks the dev server whether a key is configured and which mode is requested. */
  api.init = async () => {
    try {
      const res = await doFetch('/api/v2fun/__status');
      if (res.ok) {
        const s = await res.json();
        state.hasKey = !!s.hasKey;
        state.mode = s.hasKey && s.mode === 'real' ? 'real' : 'mock';
      }
    } catch { /* static hosting: no proxy, stay on stand-ins */ }
    return state;
  };
  return api;
}
