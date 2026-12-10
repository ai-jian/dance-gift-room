#!/usr/bin/env node
/**
 * Renders listening clips and a level report with headless Chrome, using the
 * real engine through src/audio/dev/render.html on the running dev server.
 *
 *   npm run dev            # in another terminal
 *   node src/audio/dev/render.mjs [only-these-clip-names…]
 *
 * Writes WAV files and report.json / report.md to production/qa/evidence/audio/.
 * Needs Google Chrome; set CHROME to its path if it is not in the usual place.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CLIPS } from './clips.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const outDir = path.join(root, 'production/qa/evidence/audio');
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PAGE = process.env.PAGE ?? 'http://127.0.0.1:5180/src/audio/dev/render.html';
const PORT = 9300 + Math.floor(Math.random() * 400);
const only = process.argv.slice(2);

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'audio-render-'));
const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--no-first-run', '--autoplay-policy=no-user-gesture-required', PAGE], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function target() {
  for (let i = 0; i < 80; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
      const page = list.find((t) => t.type === 'page' && t.url.startsWith(PAGE));
      if (page) return page.webSocketDebuggerUrl;
      // The tab went away or is showing an error page (dev server restarting): open a fresh one.
      if (i > 0 && i % 12 === 0) await fetch(`http://127.0.0.1:${PORT}/json/new?${PAGE}`, { method: 'PUT' });
    } catch { /* not up yet */ }
    await sleep(250);
  }
  throw new Error('Chrome did not open the render page — is the dev server running?');
}

let nextId = 1;
function evaluate(ws, expression) {
  return new Promise((resolve, reject) => {
    const id = nextId++;
    const onMessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id !== id) return;
      ws.removeEventListener('message', onMessage);
      if (msg.error || msg.result.exceptionDetails) reject(new Error(JSON.stringify(msg.error ?? msg.result.exceptionDetails.exception?.description ?? msg.result.exceptionDetails)));
      else resolve(msg.result.result.value);
    };
    ws.addEventListener('message', onMessage);
    ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } }));
  });
}

async function connect() {
  const ws = new WebSocket(await target());
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  for (let i = 0; i < 80 && !(await evaluate(ws, 'window.audioReady === true').catch(() => false)); i++) await sleep(250);
  return ws;
}

try {
  let ws = await connect();
  /** The dev server reloads the page whenever a source file changes (other sessions edit too): reconnect and try again. */
  const render = async (spec) => {
    for (let attempt = 0; ; attempt++) {
      try { return await evaluate(ws, `window.renderToBase64(${JSON.stringify(spec)})`); } catch (err) {
        if (attempt >= 5 || !/navigated or closed|context was destroyed|Cannot find context/i.test(String(err))) throw err;
        await sleep(1500);
        try { ws.close(); } catch { /* already gone */ }
        ws = await connect();
      }
    }
  };
  fs.mkdirSync(outDir, { recursive: true });
  const report = fs.existsSync(path.join(outDir, 'report.json')) && only.length ? JSON.parse(fs.readFileSync(path.join(outDir, 'report.json'), 'utf8')) : {};
  for (const clip of CLIPS) {
    if (only.length && !only.includes(clip.name)) continue;
    const r = await render(clip.spec);
    if (clip.spec.save !== false) fs.writeFileSync(path.join(outDir, `${clip.name}.wav`), Buffer.from(r.wav, 'base64'));
    report[clip.name] = { about: clip.about, save: clip.spec.save, seconds: clip.spec.seconds, ...r.stats, onsets: r.onsets, voices: r.voices, log: r.log };
    const s = r.stats;
    console.log(`${clip.name.padEnd(26)} peak ${s.peakDb.toFixed(1)} dB  rms ${s.rmsDb.toFixed(1)} dB  clipped ${s.clipped}  over-knee ${(s.overKnee * 100).toFixed(2)}%  low/mid/high ${(s.bands.low * 100).toFixed(0)}/${(s.bands.mid * 100).toFixed(0)}/${(s.bands.high * 100).toFixed(0)}${r.voices.lines ? `  voices ${r.voices.lines} lines, same-creature overlaps ${r.voices.sameCreatureOverlaps}, max at once ${r.voices.maxAtOnce}` : ''}${r.onsets ? `  kick offset ${r.onsets.minOffsetMs.toFixed(2)}..${r.onsets.maxOffsetMs.toFixed(2)} ms (n=${r.onsets.found}/${r.onsets.expected})` : ''}`);
  }
  fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 1));
  const rows = Object.entries(report).map(([name, s]) => `| ${s.save === false ? name : `\`${name}.wav\``} | ${s.about} | ${s.seconds} s | ${s.peakDb.toFixed(1)} | ${s.rmsDb.toFixed(1)} | ${s.clipped} | ${(s.overKnee * 100).toFixed(2)}% | ${(s.bands.low * 100).toFixed(0)}/${(s.bands.mid * 100).toFixed(0)}/${(s.bands.high * 100).toFixed(0)} | ${s.onsets ? `${s.onsets.minOffsetMs.toFixed(2)} … ${s.onsets.maxOffsetMs.toFixed(2)}（${s.onsets.found}/${s.onsets.expected} 下）` : '—'} | ${s.voices?.lines ? `${s.voices.lines} 句 / 自己叠自己 ${s.voices.sameCreatureOverlaps} 次 / 最多同时 ${s.voices.maxAtOnce} 只` : '—'} |`);
  fs.writeFileSync(path.join(outDir, 'report.md'), `# 音频离线渲染报告\n\n由 \`node src/audio/dev/render.mjs\` 生成（无头 Chrome 的 OfflineAudioContext，和游戏同一套引擎）。数字是测量值，不是听感结论。\n\n| 文件 | 内容 | 长度 | 峰值 dBFS | RMS dBFS | 削波样本数 | 超过软削拐点的样本 | 低/中/高频能量 % | 底鼓起音相对时钟的偏移 最小…最大 ms | 人声（句数 / 同一只生物重叠 / 最多同时几只） |\n|---|---|---|---|---|---|---|---|---|---|\n${rows.join('\n')}\n`);
  ws.close();
} finally {
  chrome.kill();
  await sleep(300);
  fs.rmSync(profile, { recursive: true, force: true });
}
