/**
 * Entry point: builds the stage, the 3D room, the V2Fun adapter, the shared
 * room adapter and the game context, runs the frame loop, and starts the flow.
 *
 * Scripted runs (for checks and screenshots): add `?auto=1` to play with
 * default choices; `stop=<stage>` pauses at a stage (title, create, card,
 * hatch, born, signature, joined, meet1..3, answer1..3, rhythm1..3,
 * friend1..3, jukebox, together, share); `speed=<n>` fast-forwards;
 * `method`, `body`, `sig=<move id>`, `song=<song id>`, `miss=1` (first answer
 * is one the resident dislikes) and `sloppy=1` (miss the beat) override the
 * defaults. Scripted runs keep their creatures in memory, not in the room.
 */
import './ui/style.css';
import { Vector3 } from 'three';
import config from './config/game.json';
import vibesConfig from './config/vibes.json';
import stringsEn from './config/strings.en.json';
import stringsZh from './config/strings.zh.json';
import { createI18n, pickLanguage, LANGS } from './i18n.js';
import { createStage, Scheduler } from './engine/stage.js';
import { createRoomArt } from './art/index.js';
import { buildConfetti } from './engine/confetti.js';
import { createMusic, intensityForFriends } from './audio/index.js';
import { DanceLibrary } from './motion/library.js';
import { createHud } from './ui/hud.js';
import { createV2Fun } from './v2fun/index.js';
import { createRoom } from './room/index.js';
import { nativeCreatures, nativeLearns } from './room/natives.js';
import { nativePicture, shrinkPicture } from './creatures/residents.js';
import { rankDancesByText, shapeKind } from './game/rules.js';
import { runGame } from './game/flow.js';

const $ = (id) => document.getElementById(id);
const params = new URLSearchParams(location.search);
const canvas = $('scene');
const ui = $('ui');

// Language: English unless the player chose otherwise. The browser's language is deliberately not
// used to preselect: with no stored choice the game opens in English. `?lang=` overrides for one visit.
const i18n = createI18n({
  tables: { en: stringsEn, zh: stringsZh },
  lang: LANGS.includes(params.get('lang')) ? params.get('lang') : pickLanguage(localStorage),
  storage: localStorage,
});
const { t } = i18n;
document.documentElement.lang = i18n.lang === 'zh' ? 'zh-CN' : 'en';
document.title = t('app.pageTitle');
document.querySelector('meta[name="description"]')?.setAttribute('content', t('app.description'));
canvas.setAttribute('aria-label', t('app.canvas'));

/**
 * The vibes the jukebox offers, in order: id, names and tempo come from the shared contract
 * (config/vibes.json); the sound pattern and room colours here are stand-ins until the music
 * and art modules are wired in.
 */
const vibes = [...vibesConfig.vibes].sort((a, b) => a.order - b.order)
  .map((v) => ({ ...config.vibeStandIns[v.id], ...v, bpm: v.music.bpm }));
const firstVibe = vibes.find((v) => v.id === vibesConfig.default) ?? vibes[0];

const stage = createStage(canvas, config.render, { adaptive: !params.has('auto') });
// The room itself (walls, furniture, vibe looks and transformations, world fragments) is the art module's.
const room = createRoomArt({ render: config.render, doorX: config.stage.door[0], vibe: firstVibe.id });
stage.scene.add(room.group);
stage.scene.background = room.background;
/** Bounces in progress, started when a prop (the sofa) reacts: residents within reach hop. */
const bounces = [];
room.on('react', (ev) => { if (ev.kind === 'bounce') bounces.push({ ...ev, t: 0 }); });
// the transformation wave makes the whole room jump once
room.on('vibe', (ev) => { if (ev.phase === 'wave') bounces.push({ x: ev.x, z: ev.z, radius: Infinity, strength: config.roomArt.waveHop, t: 0 }); });
const confetti = buildConfetti();
stage.scene.add(confetti.mesh);

const sched = new Scheduler();
// The songs, sound effects and creature voices are the audio module's; it reads its own part of vibes.json.
const music = createMusic();
const library = new DanceLibrary(config.dances, config.playback);
const hud = createHud(ui, stage, i18n);

/** Beats counted in game time: only scripted runs use it, so they can be fast-forwarded and repeated exactly. */
let scriptBeats = 0;
const G = {
  config, i18n, vibes, stage, sched, hud, music, library, room, confetti, ui,
  creatures: [], me: null, pending: null, shared: null,
  /** Callbacks run every simulated step with the game-time delta. */
  ticks: new Set(),
  tmpV: new Vector3(),
  speed: 1,
  song: firstVibe,
  /** Beats since the start: the music's own clock (it runs from the first moment, sounding or not). */
  beats: () => (G.auto.enabled ? scriptBeats : music.beats),
  /** How many friends the music should sound like (more friends, fuller song). */
  intensityForFriends,
  /**
   * Puts on a song. The music crosses over on the next bar line and lands a bar later; the room
   * holds its breath through that bar and transforms on the landing beat.
   */
  setSong(song) {
    G.song = song;
    music.setVibe(song.id);
    // the room follows the music's own events (below); a scripted run has no music clock, so it changes at once
    if (G.auto.enabled) room.setVibe(song.id, { immediate: true });
  },
  /**
   * Records the 3D view (and the music, when it is playing) for a few seconds.
   * @param {{clipSec: number, fps: number}} cfg `config.share`
   * @param {(secondsLeft: number) => void} [onTick]
   * @returns {Promise<Blob>}
   */
  recordClip(cfg, onTick) {
    return new Promise((resolve, reject) => {
      stage.holdResolution(true);
      const stream = canvas.captureStream(cfg.fps);
      const videoTracks = stream.getVideoTracks(); // ours to stop; the music's tracks stay alive
      const release = () => { for (const track of videoTracks) track.stop(); stage.holdResolution(false); };
      for (const track of music.stream()?.getAudioTracks() ?? []) stream.addTrack(track);
      const type = ['video/mp4;codecs=avc1', 'video/webm;codecs=vp9', 'video/webm'].find((t) => MediaRecorder.isTypeSupported(t));
      if (!type) { release(); reject(new Error('no supported video format')); return; }
      const recorder = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 6e6 });
      const chunks = [];
      recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      recorder.onerror = (e) => { release(); reject(e.error ?? new Error('recording failed')); };
      // a capture track left running keeps the canvas copying every frame: stop it, or the frame rate never recovers
      recorder.onstop = () => { release(); resolve(new Blob(chunks, { type: type.split(';')[0] })); };
      recorder.start(500);
      let left = cfg.clipSec;
      onTick?.(left);
      const timer = setInterval(() => {
        left--;
        onTick?.(Math.max(0, left));
        if (left <= 0) { clearInterval(timer); recorder.stop(); }
      }, 1000);
    });
  },
  auto: {
    enabled: params.has('auto'),
    stop: params.get('stop'),
    method: params.get('method') ?? 'draw',
    body: params.get('body'),
    sig: params.get('sig'),
    song: params.get('song') ?? 'starlight',
    miss: params.get('miss') === '1',
    sloppy: params.get('sloppy') === '1',
  },
  state: { stage: 'boot', name: '', method: '', personality: 'lively', bodyType: 'limb', taps: 0, signature: null, known: [], friends: [], me: null, v2: {}, finale: false },
};
if (G.auto.enabled) G.speed = Number(params.get('speed') ?? 6);
// the music announces the crossing bar: the room hushes for exactly that long, then the wave starts on the landing beat
music.on('transition', ({ to, seconds }) => { if (!G.auto.enabled && !G.roomFree) room.setVibe(to, { anticipateSec: seconds }); });
// whatever happened on the way, the room ends up where the music is
music.on('vibe', ({ to }) => { if (!G.auto.enabled && !G.roomFree && room.vibe !== to) room.setVibe(to, { immediate: true }); });

/** Local stand-ins the mock V2Fun adapter draws on. */
const standIns = {
  describe() {
    const { method, stats } = G.pending ?? { method: 'draw', stats: { aspect: 1, fill: 0.6 } };
    return { caption: t('caption.sentence', { how: t(`caption.how.${method}`), shape: t(`caption.shape.${shapeKind(stats)}`) }), keywords: [] };
  },
  tidy: (image) => image,
  paint: () => stage.snapshot(640),
  searchDances: (text) => rankDancesByText(text, [...library.meta.values()].map((d) => ({ ...d, name: i18n.has(`dance.${d.id}`) ? `${stringsEn[`dance.${d.id}`]} ${stringsZh[`dance.${d.id}`]}` : d.name ?? '' }))).map((d) => d.id),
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
  // the dev server carries the proxy; a built site has one only when VITE_V2FUN_PROXY names it
  proxy: import.meta.env.VITE_V2FUN_PROXY || (import.meta.env.DEV ? '/api/v2fun' : null),
});
G.v2fun = v2fun;

// The shared room: Supabase when configured, this browser's storage otherwise.
const memory = new Map();
const storage = G.auto.enabled
  ? { getItem: (k) => memory.get(k) ?? null, setItem: (k, v) => { memory.set(k, v); } }
  : localStorage;
const sharedRoom = createRoom({
  env: { url: import.meta.env.VITE_SUPABASE_URL, key: import.meta.env.VITE_SUPABASE_ANON_KEY },
  createClient: async (url, key) => (await import('@supabase/supabase-js')).createClient(url, key),
  storage,
  natives: nativeCreatures((n) => shrinkPicture(nativePicture(n), config.room)),
  nativeLearns: nativeLearns(),
  uuid: () => crypto.randomUUID(),
  now: () => Date.now(),
  onStorage: (cb) => {
    const fn = (e) => { if (e.key) cb(e.key); };
    window.addEventListener('storage', fn);
    return () => window.removeEventListener('storage', fn);
  },
}).then((r) => { G.shared = r; if (r.note) console.warn('shared room fell back to local mode:', r.note); });
// a line of text while the dances download, so a slow connection never shows a silent empty room
const loading = document.getElementById('loading');
const showLoading = (done, total) => { if (loading) loading.textContent = t('ui.loading', { pct: Math.round((100 * done) / Math.max(1, total)) }); };
showLoading(0, 1);
G.ready = Promise.all([library.loadAll(showLoading).then(() => loading?.remove()), v2fun.init().then(() => hud.logV2(null, v2fun.state.mode)), sharedRoom]);

// ---------- frame loop ----------
let last = performance.now();
let elapsed = 0;

/** Advances the simulation by `dt` real seconds (game time runs at G.speed). */
function simulate(dt) {
  const gdt = dt * G.speed;
  sched.update(gdt);
  scriptBeats += (gdt * G.song.bpm) / 60;
  const beats = G.beats();
  const pulse = Math.exp(-(beats - Math.floor(beats)) * 9);
  // everyone dances at the song's speed, which glides during the bar that crosses to a new song
  const tempo = (G.auto.enabled ? G.song.bpm : music.bpm) / config.music.bpm;
  for (const c of G.creatures) { c.tempo = tempo * (c.tempoScale ?? 1); if (c.group.visible) c.update(gdt, pulse); }
  room.setCrowd(G.creatures.map((c) => c.group.position)); // the furniture notices who is near
  for (const tick of [...G.ticks]) tick(gdt);
  elapsed += dt;
  if (!G.roomFree) room.onBeat(beats); // on the title screen the room shows its vibes off to its own beat
  room.update(elapsed, dt);
  // the room lifts its residents: weightless drifting in the starlight vibe, and hops when a prop bounces them
  const A = config.roomArt;
  for (const b of bounces) b.t += dt;
  while (bounces.length && bounces[0].t > A.bounceSec) bounces.shift();
  for (let i = 0; i < G.creatures.length; i++) {
    const c = G.creatures[i];
    let y = room.float * (A.floatBase + A.floatSwing * Math.sin(elapsed * A.floatRate + i * 1.7));
    for (const b of bounces) {
      if (b.t <= A.bounceSec && Math.hypot(c.group.position.x - b.x, c.group.position.z - b.z) <= b.radius) y += (b.strength ?? 1) * A.bounceHeight * Math.sin((b.t / A.bounceSec) * Math.PI);
    }
    c.group.position.y = y;
  }
  confetti.update(dt);
}

function frame(now) {
  const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); // the first frame can be stamped before `last`: never hand anyone a negative step
  last = now;
  simulate(dt);
  hud.update();
  stage.render(dt);
  requestAnimationFrame(frame);
}

canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  hud.banner(t('err.context'), '', 0);
  setTimeout(() => location.reload(), 800);
});

$('fast').textContent = t('ui.fast');
$('fast').title = t('ui.fastTitle');
$('mute').textContent = t('ui.musicOn');
const langBox = $('lang');
langBox.setAttribute('aria-label', t('ui.langTitle'));
for (const b of langBox.querySelectorAll('button')) {
  b.classList.toggle('on', b.dataset.lang === i18n.lang);
  b.setAttribute('aria-pressed', String(b.dataset.lang === i18n.lang));
  // every screen is built from the tables when it opens, so a new language starts the page again
  b.addEventListener('click', () => { if (b.dataset.lang !== i18n.lang) { i18n.remember(b.dataset.lang); location.reload(); } });
}
$('mute').addEventListener('click', () => {
  music.setMuted(!music.muted);
  $('mute').textContent = t(music.muted ? 'ui.musicOff' : 'ui.musicOn');
  $('mute').setAttribute('aria-pressed', String(music.muted));
});
$('fast').addEventListener('click', () => {
  G.speed = G.speed > 1 ? 1 : config.timing.fastForward;
  $('fast').textContent = G.speed > 1 ? t('ui.fastOn', { n: G.speed }) : t('ui.fast');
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
  hud.banner(t('err.generic'), String(err?.message || err), 0);
});
