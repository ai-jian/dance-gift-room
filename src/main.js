/**
 * Entry point: builds the stage, the room, the V2Fun adapter and the game
 * context, runs the frame loop, and starts the flow.
 *
 * Scripted runs (for checks and screenshots): add `?auto=1` to play with
 * default choices; `stop=<stage>` pauses at a stage (title, create, card,
 * hatch, born, morning, visit1..3, diary, learn, party, score, together, end,
 * encore); `speed=<n>` fast-forwards; `method`, `body`, `item`, `learn=0`,
 * `dance`, `direct=<text>` override the defaults.
 */
import './ui/style.css';
import config from './config/game.json';
import { createStage, Scheduler } from './engine/stage.js';
import { buildRoom } from './engine/room.js';
import { buildWorld } from './engine/worlds.js';
import { buildConfetti } from './engine/confetti.js';
import { BeatMusic } from './engine/audio.js';
import { DanceLibrary } from './motion/library.js';
import { createHud } from './ui/hud.js';
import { createV2Fun } from './v2fun/index.js';
import { rankDancesByText, shapeKind } from './game/rules.js';
import { runGame } from './game/flow.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const canvas = $('scene');
const ui = $('ui');

const stage = createStage(canvas, config.render);
const room = buildRoom(config.render, config.stage.door[0]);
stage.scene.add(room.group);
stage.scene.background = room.background;
const worlds = {};
for (const [id, def] of Object.entries(config.worlds)) {
  worlds[id] = buildWorld(id, def, config.render);
  stage.scene.add(worlds[id].group);
}
const confetti = buildConfetti();
stage.scene.add(confetti.mesh);

const sched = new Scheduler();
const music = new BeatMusic(config.music);
const library = new DanceLibrary(config.dances, config.playback);
const hud = createHud(ui, stage);

const G = {
  config, stage, sched, hud, music, library, room, worlds, confetti, ui,
  creatures: [], friends: [], me: null, tick: null, pending: null,
  speed: 1,
  auto: {
    enabled: params.has('auto'),
    stop: params.get('stop'),
    method: params.get('method') ?? 'draw',
    body: params.get('body'),
    item: params.get('item') ?? 'record',
    learn: params.get('learn') !== '0',
    dance: params.get('dance'),
    direct: params.get('direct'),
  },
  state: {
    stage: 'boot', name: '', method: '', personality: 'lively', bodyType: 'limb', taps: 0, item: null,
    known: [], offers: [], seen: new Set(), extra: [], visits: [], photos: [], v2: {}, contestDance: null, result: null,
  },
};
if (G.auto.enabled) G.speed = Number(params.get('speed') ?? 6);

/** Local stand-ins the mock V2Fun adapter draws on. */
const standIns = {
  describe() {
    const { method, stats } = G.pending ?? { method: 'draw', stats: { aspect: 1, fill: 0.6 } };
    const how = { draw: '一幅手画的画', photo: '一张照片', shapes: '几块形状拼成的' }[method];
    const shape = { round: '圆滚滚、软乎乎的一团', long: '趴着的、长长的小家伙', spindly: '细细长长，像是有自己的手脚', boxy: '敦敦实实，像个小物件' }[shapeKind(stats)];
    return { caption: `${how}，${shape}。看起来很想交朋友。`, keywords: [] };
  },
  tidy: (image) => image,
  paint(prompt) {
    // a postcard made from the last diary photo
    const c = document.createElement('canvas');
    c.width = 640; c.height = 480;
    const g = c.getContext('2d');
    g.fillStyle = '#fff8ee'; g.fillRect(0, 0, 640, 480);
    return new Promise((resolve) => {
      const last = G.state.photos[G.state.photos.length - 1];
      const done = () => {
        g.fillStyle = '#3a2a24';
        g.font = '600 22px "Kaiti SC", "STKaiti", "KaiTi", serif';
        g.fillText(`${G.state.name}的派对 · 一间屋，好多个世界`, 28, 448);
        resolve(c.toDataURL('image/jpeg', 0.9));
      };
      if (!last) { done(); return; }
      const img = new Image();
      img.onload = () => { g.drawImage(img, 20, 20, 600, 600 * img.height / img.width); done(); };
      img.onerror = done;
      img.src = last.src;
      void prompt;
    });
  },
  searchDances: (text) => rankDancesByText(text, [...library.meta.values()]).map((d) => d.id),
  danceUrl: (id) => library.url(id),
  rank(query, texts) {
    const score = (t) => [...new Set(t)].filter((ch) => query.includes(ch)).length / Math.sqrt(t.length);
    return [...texts].sort((a, b) => score(b) - score(a));
  },
};
const v2fun = createV2Fun({
  config: config.v2fun,
  standIns,
  sleep: (ms) => new Promise((r) => setTimeout(r, ms / G.speed)),
  onLog: (entry) => hud.logV2(entry, v2fun.state.mode),
});
G.v2fun = v2fun;
G.libraryReady = Promise.all([library.loadAll(), v2fun.init().then(() => hud.logV2(null, v2fun.state.mode))]);

// ---------- frame loop ----------
let last = performance.now();
let elapsed = 0;

/** Advances the simulation by `dt` real seconds (game time runs at G.speed). */
function simulate(dt) {
  const gdt = dt * G.speed;
  sched.update(gdt);
  const beats = music.beats ?? (sched.time * config.music.bpm) / 60;
  const pulse = Math.exp(-(beats - Math.floor(beats)) * 9);
  for (const c of G.creatures) if (c.group.visible) c.update(gdt, pulse);
  G.tick?.(gdt);
  elapsed += dt;
  room.update(elapsed, dt);
  for (const w of Object.values(worlds)) w.update(elapsed, dt);
  confetti.update(dt);
}

function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  simulate(dt);
  hud.update();
  stage.render(dt);
  requestAnimationFrame(frame);
}

canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  hud.banner('画面丢失，正在重新加载…', '', 0);
  setTimeout(() => location.reload(), 800);
});

$('mute').addEventListener('click', () => {
  music.setMuted(!music.muted);
  $('mute').textContent = music.muted ? '音乐：关' : '音乐：开';
  $('mute').setAttribute('aria-pressed', String(music.muted));
});
$('fast').addEventListener('click', () => {
  G.speed = G.speed > 1 ? 1 : config.timing.fastForward;
  $('fast').textContent = G.speed > 1 ? `快进 ×${G.speed}` : '快进';
  $('fast').classList.toggle('on', G.speed > 1);
});

// Inspection hooks for scripted checks.
window.game = {
  G,
  get stage() { return G.state.stage; },
  get state() { return G.state; },
  /** Advances by `sec` real seconds without rendering, letting the script react between steps. */
  async advance(sec) {
    for (let t = 0; t < sec; t += 1 / 30) {
      simulate(1 / 30);
      await new Promise((r) => setTimeout(r, 0));
    }
    return G.state.stage;
  },
  capture: () => stage.capture(),
  async saveEvidence(name) {
    const res = await fetch(`/__evidence?name=${encodeURIComponent(name)}`, { method: 'POST', body: stage.capture() });
    return res.json();
  },
};

// `warp=1` (with auto and stop): simulate as fast as possible up to the stop stage, for screenshots.
if (params.has('warp') && G.auto.enabled && G.auto.stop) {
  document.documentElement.classList.add('noanim');
  (async () => { while (G.state.stage !== G.auto.stop) await window.game.advance(1); })();
}

requestAnimationFrame(frame);
runGame(G).catch((err) => {
  console.error(err);
  hud.banner('出了点问题', String(err?.message || err), 0);
});
