/**
 * Vite config for 舞礼小屋.
 *
 * Two dev-server endpoints live here:
 *  - `/api/v2fun/*` forwards to the V2Fun API and adds the Authorization header
 *    from `V2FUN_API_KEY` in `.env.local` (gitignored, created by the developer).
 *    The key never reaches the browser bundle. `/api/v2fun/__status` reports
 *    whether a key is present and which mode is requested.
 *  - `/__evidence` saves a PNG posted by the page to production/qa/evidence/.
 */
import { defineConfig, loadEnv } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isSecretKey } from './src/room/schema.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const evidenceDir = path.resolve(here, 'production/qa/evidence');

const MAX_BODY = 12 * 1024 * 1024; // a picture as a data URL fits; nothing larger has any business here

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) { reject(new Error('request body too large')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

/**
 * Whether a request comes from this server's own page. The proxy spends the developer's API key and the
 * evidence writer writes files, so another site open in the same browser must not be able to use either.
 */
function sameOrigin(req) {
  const site = req.headers['sec-fetch-site'];
  if (site && site !== 'same-origin' && site !== 'none') return false;
  const origin = req.headers.origin;
  if (!origin) return true;
  try { return new URL(origin).host === req.headers.host; } catch { return false; }
}

/** What a fetched asset may be served as: models, motions, pictures. Anything else goes out as plain bytes. */
const ASSET_TYPES = ['model/gltf-binary', 'image/png', 'image/jpeg', 'image/webp', 'video/mp4'];
const safeType = (type) => ASSET_TYPES.find((t) => String(type ?? '').toLowerCase().startsWith(t)) ?? 'application/octet-stream';

function v2funProxy(env) {
  const base = (env.V2FUN_API_BASE || 'https://api.v2fun.ai/api/v1').replace(/\/$/, '');
  const assetBase = (env.V2FUN_ASSET_BASE || base).replace(/\/$/, '');
  const key = env.V2FUN_API_KEY || '';
  const mode = env.V2FUN_MODE || 'mock';
  // hosts result files may be fetched from: the API's own, plus any listed in V2FUN_ASSET_HOSTS (comma separated)
  const assetHosts = new Set([new URL(base).host, new URL(assetBase).host, ...(env.V2FUN_ASSET_HOSTS || '').split(',').map((h) => h.trim()).filter(Boolean)]);
  const handler = async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (!sameOrigin(req)) { res.statusCode = 403; res.end(JSON.stringify({ error: 'cross-site request refused' })); return; }
    if (url.pathname === '/__status') {
      res.end(JSON.stringify({ hasKey: !!key, mode }));
      return;
    }
    if (!key) {
      res.statusCode = 503;
      res.end(JSON.stringify({ error: 'V2FUN_API_KEY is not set in .env.local' }));
      return;
    }
    try {
      // `/__asset?uri=` downloads a result file (a relative task output path, or an absolute URL).
      let target = `${base}${url.pathname}${url.search}`;
      const headers = { Authorization: `Bearer ${key}` };
      if (url.pathname === '/__asset') {
        const uri = url.searchParams.get('uri') || '';
        const absolute = /^https?:\/\//.test(uri);
        target = absolute ? uri : `${assetBase}/${uri.replace(/^\//, '')}`;
        const to = new URL(target);
        // only result files from known hosts, over https: this is not an open fetcher
        if (to.protocol !== 'https:' || !assetHosts.has(to.host)) { res.statusCode = 400; res.end(JSON.stringify({ error: 'asset host not allowed' })); return; }
        // Never send the key to a host other than the API's own.
        if (to.host !== new URL(assetBase).host) delete headers.Authorization;
      }
      const isAsset = url.pathname === '/__asset';
      let body;
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        body = await readBody(req);
        headers['Content-Type'] = req.headers['content-type'] || 'application/json';
      }
      const upstream = await fetch(target, { method: req.method, headers, body, redirect: isAsset ? 'manual' : 'follow' });
      if (isAsset && upstream.status >= 300 && upstream.status < 400) { res.statusCode = 502; res.end(JSON.stringify({ error: 'asset redirected' })); return; }
      res.statusCode = upstream.status;
      // an asset is served only as a known harmless type, never as a page
      res.setHeader('Content-Type', isAsset ? safeType(upstream.headers.get('content-type')) : 'application/json');
      res.end(Buffer.from(await upstream.arrayBuffer()));
    } catch (err) {
      res.statusCode = 502;
      res.end(JSON.stringify({ error: String(err?.message || err) }));
    }
  };
  return {
    name: 'v2fun-proxy',
    configureServer(server) { server.middlewares.use('/api/v2fun', handler); },
    configurePreviewServer(server) { server.middlewares.use('/api/v2fun', handler); },
  };
}

function evidenceWriter() {
  return {
    name: 'evidence-writer',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__evidence', async (req, res) => {
        if (req.method !== 'POST') { res.statusCode = 405; res.end(); return; }
        if (!sameOrigin(req)) { res.statusCode = 403; res.end(); return; }
        const raw = new URL(req.url, 'http://localhost').searchParams.get('name') || 'shot';
        const name = raw.replace(/[^a-zA-Z0-9_/-]/g, '').replace(/^\/+/, '');
        let posted;
        try { posted = await readBody(req); } catch { res.statusCode = 413; res.end(); return; }
        const b64 = posted.toString().replace(/^data:image\/png;base64,/, '');
        const file = path.join(evidenceDir, `${name}.png`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, Buffer.from(b64, 'base64'));
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ file: path.relative(here, file) }));
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, here, 'V2FUN_');
  // a secret Supabase key in a VITE_ variable would be shipped to every visitor: refuse to build it in
  if (isSecretKey(loadEnv(mode, here, 'VITE_').VITE_SUPABASE_ANON_KEY)) {
    throw new Error('VITE_SUPABASE_ANON_KEY holds a secret (service_role) key. Put the anon / publishable key there instead.');
  }
  return {
    plugins: [v2funProxy(env), evidenceWriter()],
    // Relative asset paths so the build also works from a sub-folder (GitHub Pages).
    base: './',
    build: { chunkSizeWarningLimit: 1500 },
    test: { include: ['tests/unit/**/*.test.js'] },
  };
});
