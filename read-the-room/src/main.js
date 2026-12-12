/**
 * Entry point: builds every place, wires the systems together and runs the loop.
 * `window.__rtr` exposes the running game for automated checks and evidence shots.
 */
import * as THREE from 'three';
import content from './data/content.json';
import { World } from './engine/world.js';
import { Player } from './engine/player.js';
import { createHud } from './ui/hud.js';
import { createAudio } from './audio/audio.js';
import { createV2Fun } from './v2fun/client.js';
import { createGame } from './game/game.js';

const builders = import.meta.glob('./places/*.js', { eager: true });
const ORDER = ['home', 'corridor', 'laundromat', 'platform', 'konbini', 'rooftop', 'unnamed'];

const canvas = document.getElementById('view');
const world = new World(canvas);
for (const id of ORDER) {
  const mod = builders[`./places/${id}.js`];
  if (!mod) { console.warn(`place missing: ${id}`); continue; }
  world.addPlace(mod.build());
}
const hud = createHud();
const audio = createAudio();
const v2 = createV2Fun({ onLog: () => hud.v2(v2.state.mode, v2.log) });
const player = new Player(world, canvas, { walk: 1.9, run: 3.4, sensitivity: 0.0021 });
const game = createGame({ world, player, hud, audio, v2, content });

// drag-to-look fallback where pointer lock is unavailable
let drag = false;
canvas.addEventListener('mousedown', () => { drag = true; });
window.addEventListener('mouseup', () => { drag = false; });
window.addEventListener('mousemove', (e) => { if (drag && !player.locked && game.state.started) player.look(e.movementX * 1.5, e.movementY * 1.5); });

await v2.init();
hud.v2(v2.state.mode, v2.log);
hud.title.show({ live: 'V2Fun 实时已连接 · live', baked: 'V2Fun 生成的内容已烘焙进本页 · baked', local: 'V2Fun 未连接：物件用程序化替身，门的解读用本地估计 · offline stand-ins' }[v2.state.mode]);
world.setCurrent('home');
player.place(world.places.get('home'), 0.9, -2.6, -2.2);

hud.title.onStart((mouse) => {
  if (game.state.started) return;
  hud.title.hide();
  player.mouseLook = !!mouse;
  game.start();
  if (mouse) player.lock();
});

const clock = new THREE.Clock();
let running = true;
// adaptive quality: step the resolution down while frames stay slow
const RATIOS = [Math.min(window.devicePixelRatio, 1.5), 1.25, 1].filter((r, i, a) => i === 0 || r < a[0]);
let ratioStep = 0, slowMs = 0, frames = 0, acc = 0;
function adapt(rawDt) {
  if (!game.state.started || document.hidden) return;
  acc += rawDt; frames++;
  if (acc < 1.5) return;
  const avg = (acc / frames) * 1000; acc = 0; frames = 0;
  if (avg > 90) return; // a throttled or background tab, not a slow GPU
  slowMs = avg > 22 ? slowMs + 1 : 0;
  if (slowMs >= 3 && ratioStep < RATIOS.length - 1) { ratioStep++; slowMs = 0; world.setPixelRatio(RATIOS[ratioStep]); }
}
function frame() {
  if (!running) return;
  const raw = clock.getDelta();
  const dt = Math.min(raw, 0.05);
  adapt(raw);
  if (game.state.started && !hud.modal) player.update(dt); else player.syncCamera();
  world.update(dt);
  game.update(dt);
  world.render();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/** Test and evidence hooks. */
window.__rtr = {
  world, player, game, hud, v2, audio, content,
  /** Puts the player in a place at local (x, z) looking along yaw. */
  go(id, x, z, yaw = 0, pitch = 0) { const p = world.places.get(id); player.place(p, x, z, yaw); player.pitch = pitch; player.syncCamera(); audio.setPlace(id, { immediate: true }); },
  thing(id) { return game.things.find((t) => t.id === id); },
  /** Sets the console to exactly these things (ids), then re-reads. */
  sentence(...ids) {
    for (const s of game.slots) if (s.thing) { const t = s.thing; game.pickUp(t); game.state.held = null; t.root.removeFromParent(); t.limbo = true; }
    ids.forEach((id, i) => { const t = this.thing(id); if (t.spot) t.spot.thing = null; game.setDown(t, game.slots[i]); t.limbo = false; });
    game.onConsoleChanged();
  },
  /** Saves the current frame to production/qa/evidence/<name>.png (dev server only). */
  async shot(name) {
    world.render();
    const data = canvas.toDataURL('image/png');
    const r = await fetch(`/__evidence?name=${encodeURIComponent(name)}`, { method: 'POST', body: data });
    return r.ok ? (await r.json()).file : `failed ${r.status}`;
  },
  stop() { running = false; },
};
