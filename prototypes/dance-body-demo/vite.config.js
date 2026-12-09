// PROTOTYPE - NOT FOR PRODUCTION
// Question: which body approach lets a favourite object dance best?
// Date: 2026-12-08

/**
 * Vite config. The dev-only `/__evidence` endpoint saves a PNG posted by the
 * page (window.__demo.saveEvidence) to production/qa/evidence/, so screenshots
 * are rendered by the demo itself at full quality.
 */
import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const evidenceDir = path.resolve(here, '../../production/qa/evidence');

export default defineConfig({
  plugins: [{
    name: 'evidence-writer',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use('/__evidence', (req, res) => {
        if (req.method !== 'POST') { res.statusCode = 405; res.end(); return; }
        const name = (new URL(req.url, 'http://localhost').searchParams.get('name') || 'shot').replace(/[^a-zA-Z0-9_-]/g, '');
        const chunks = [];
        req.on('data', (c) => chunks.push(c));
        req.on('end', () => {
          const b64 = Buffer.concat(chunks).toString().replace(/^data:image\/png;base64,/, '');
          fs.mkdirSync(evidenceDir, { recursive: true });
          const file = path.join(evidenceDir, `${name}.png`);
          fs.writeFileSync(file, Buffer.from(b64, 'base64'));
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ file: path.relative(path.resolve(here, '../..'), file) }));
        });
      });
    },
  }],
});
