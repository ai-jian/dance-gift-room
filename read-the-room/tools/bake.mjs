/**
 * Bakes what V2Fun produces for the starting things into public/baked/, so the
 * static build (no API key) still runs on real V2Fun output:
 *
 *   prompt → images/generations → 3d_models/meshes (+ conversions → GLB)
 *          → images/captions → texts/rankings against every place and wish
 *   wish residents: motions/retrievals → BVH
 *
 * Usage:  node tools/bake.mjs [--only kettle,keys] [--skip-mesh] [--probe]
 * Needs V2FUN_API_KEY in read-the-room/.env.local (or the environment).
 * Resumable: finished steps are read back from public/baked/manifest.json.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'public/baked');
const env = { ...process.env };
const envFile = path.join(root, '.env.local');
if (fs.existsSync(envFile)) for (const line of fs.readFileSync(envFile, 'utf8').split('\n')) {
  const m = line.match(/^\s*(V2FUN_[A-Z_]+)\s*=\s*(.*?)\s*$/); if (m && !env[m[1]]) env[m[1]] = m[2].replace(/^["']|["']$/g, '');
}
const KEY = env.V2FUN_API_KEY, BASE = (env.V2FUN_API_BASE || 'https://api.v2fun.ai/api/v1').replace(/\/$/, '');
const ASSET = (env.V2FUN_ASSET_BASE || '').replace(/\/$/, '');
if (!KEY) { console.error('V2FUN_API_KEY is not set (read-the-room/.env.local).'); process.exit(1); }
const args = process.argv.slice(2);
const only = args.includes('--only') ? args[args.indexOf('--only') + 1].split(',') : null;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const auth = { Authorization: `Bearer ${KEY}` };

async function call(method, p, body) {
  const res = await fetch(`${BASE}${p}`, { method, headers: { ...auth, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const text = await res.text(); let json; try { json = JSON.parse(text); } catch { json = { _text: text.slice(0, 300) }; }
  if (!res.ok) throw new Error(`${method} ${p} → ${res.status} ${JSON.stringify(json).slice(0, 300)}`);
  return json;
}
async function task(p, body, label = p) {
  let t = await call('POST', p, body); const t0 = Date.now();
  while (t.status === 'QUEUED' || t.status === 'PROCESSING') {
    if (Date.now() - t0 > 900000) throw new Error(`${label} timed out`);
    await sleep(3000); t = await call('GET', `${p}/${t.task_uuid}`);
    process.stdout.write(`\r  ${label} ${t.status} ${Math.round((t.progress ?? 0) * 100)}% ${Math.round((Date.now() - t0) / 1000)}s   `);
  }
  process.stdout.write('\n');
  if (t.status !== 'COMPLETED') throw new Error(`${label} ${t.status}: ${t.error ?? ''}`);
  return t;
}
async function download(uri, file) {
  const urls = /^https?:\/\//.test(uri) ? [uri] : [ASSET && `${ASSET}/${uri}`, `${BASE}/${uri}`, `${BASE}/assets/${uri}`, `${BASE}/files/${uri}`, `${new URL(BASE).origin}/${uri}`].filter(Boolean);
  let last = '';
  for (const url of urls) {
    const res = await fetch(url, { headers: new URL(url).host === new URL(BASE).host ? auth : {} });
    if (res.ok && !(res.headers.get('content-type') || '').includes('json')) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, Buffer.from(await res.arrayBuffer())); return url; }
    last = `${url} → ${res.status}`;
  }
  throw new Error(`download failed (${last}). Set V2FUN_ASSET_BASE in .env.local to the host that serves result files.`);
}

if (args.includes('--probe')) {
  console.log('balance', await call('GET', '/balance'));
  const t = await task('/texts/rankings', { query: 'an umbrella and a kettle left by the door', candidates: ['a laundromat at 3am', 'a rainy railway platform at night', 'an empty office floor'], top_n: 3 }, 'rank');
  console.log(JSON.stringify(t, null, 1).slice(0, 1500));
  process.exit(0);
}

const content = JSON.parse(fs.readFileSync(path.join(root, 'src/data/content.json'), 'utf8'));
const manifestFile = path.join(out, 'manifest.json');
const manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, 'utf8')) : { bakedAt: null, things: {}, motions: {} };
const save = () => { manifest.bakedAt = new Date().toISOString(); fs.mkdirSync(out, { recursive: true }); fs.writeFileSync(manifestFile, JSON.stringify(manifest, null, 1)); };
const DEST = ['corridor', 'laundromat', 'platform', 'konbini', 'rooftop'];
const describe = DEST.map((d) => content.places.find((p) => p.id === d).describe);
const scores = (t, n) => { const meta = Array.isArray(t.metadata) ? t.metadata : t.metadata?.results ?? []; return t.result.map((text, i) => ({ text, index: meta[i]?.index ?? meta[i]?.original_index ?? -1, score: meta[i]?.relevance_score ?? meta[i]?.score ?? meta[i]?.relevance ?? 1 - i / n })); };

for (const thing of content.things) {
  if (only && !only.includes(thing.id)) continue;
  const m = (manifest.things[thing.id] ??= {});
  console.log(`\n== ${thing.id}`);
  try {
    if (!m.imageUri) { const t = await task('/images/generations', { prompt: thing.prompt, size: '1024x1024', background: 'transparent' }, 'image'); m.imageUri = t.result[0]; m.image = `things/${thing.id}.png`; await download(m.imageUri, path.join(out, m.image)); save(); }
    if (!m.glb && !args.includes('--skip-mesh')) {
      const t = await task('/3d_models/meshes', { input_image: m.imageUri, model: 'flash', with_texture: true }, 'mesh');
      let model = t.result[0];
      if (!/\.glb($|\?)/i.test(model)) model = (await task('/3d_models/conversions', { input_model: model, output_format: 'glb' }, 'glb')).result[0];
      m.glb = `things/${thing.id}.glb`; await download(model, path.join(out, m.glb)); save();
    }
    if (!m.caption) { const t = await task('/images/captions', { input_image: m.imageUri, language: 'English' }, 'caption'); m.caption = t.metadata?.description || (typeof t.result === 'string' ? t.result : t.result?.[0]) || thing.caption; m.keywords = t.metadata?.keywords ?? []; save(); }
    if (!m.rank) { const t = await task('/texts/rankings', { query: m.caption, candidates: describe, top_n: describe.length }, 'rank places'); m.rank = scores(t, describe.length).map((s) => ({ place: DEST[s.index >= 0 ? s.index : describe.indexOf(s.text)], score: s.score })); save(); }
  } catch (e) { console.error(`  FAILED ${thing.id}: ${e.message}`); }
}
for (const w of content.wishes) {
  if (only || manifest.motions[w.place]) continue;
  try { const t = await task('/motions/retrievals', { text_prompt: w.resident.motionQuery }, `motion ${w.place}`); const uri = t.result[0]; const ext = path.extname(uri.split('?')[0]) || '.bvh'; manifest.motions[w.place] = `motions/${w.place}${ext}`; await download(uri, path.join(out, manifest.motions[w.place])); save(); }
  catch (e) { console.error(`  FAILED motion ${w.place}: ${e.message}`); }
}
save();
console.log('\nbaked →', path.relative(root, manifestFile));
