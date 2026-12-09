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

const here = path.dirname(fileURLToPath(import.meta.url));
const evidenceDir = path.resolve(here, 'production/qa/evidence');

function readBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => resolve(Buffer.concat(chunks)));
  });
}

function v2funProxy(env) {
  const base = (env.V2FUN_API_BASE || 'https://api.v2fun.ai/api/v1').replace(/\/$/, '');
  const assetBase = (env.V2FUN_ASSET_BASE || base).replace(/\/$/, '');
  const key = env.V2FUN_API_KEY || '';
  const mode = env.V2FUN_MODE || 'mock';
  const handler = async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    res.setHeader('Content-Type', 'application/json');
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
        // Never send the key to a host other than the API's own.
        if (absolute && new URL(uri).host !== new URL(assetBase).host) delete headers.Authorization;
      }
      let body;
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        body = await readBody(req);
        headers['Content-Type'] = req.headers['content-type'] || 'application/json';
      }
      const upstream = await fetch(target, { method: req.method, headers, body });
      res.statusCode = upstream.status;
      res.setHeader('Content-Type', upstream.headers.get('content-type') || 'application/octet-stream');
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
        const raw = new URL(req.url, 'http://localhost').searchParams.get('name') || 'shot';
        const name = raw.replace(/[^a-zA-Z0-9_/-]/g, '').replace(/^\/+/, '');
        const b64 = (await readBody(req)).toString().replace(/^data:image\/png;base64,/, '');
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
  return {
    plugins: [v2funProxy(env), evidenceWriter()],
    // Relative asset paths so the build also works from a sub-folder (GitHub Pages).
    base: './',
    build: { chunkSizeWarningLimit: 1500 },
    test: { include: ['tests/unit/**/*.test.js'] },
  };
});
