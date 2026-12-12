/**
 * A stand-alone page for looking at the room's art without the game:
 * /src/art/demo.html on the dev server. It fills the room with the original
 * residents dancing, lets you change vibe (buttons or keys 1-4) and click
 * the furniture and fragments.
 *
 * English by default; `?lang=zh` for Chinese.
 *
 * Scripted use, for screenshots: `?vibe=disco&residents=14&shot=party&still=1`
 * starts paused; `window.demo.advance(sec)` steps time, `window.demo.shot(name)`
 * saves production/qa/evidence/art/<name>.png through the dev server.
 */
import { Vector3 } from 'three';
import config from '../config/game.json';
import vibesConfig from '../config/vibes.json';
import { createStage } from '../engine/stage.js';
import { DanceLibrary } from '../motion/library.js';
import { nativeCreatures } from '../room/natives.js';
import { buildResident } from '../creatures/residents.js';
import { roomSlots } from '../game/rules.js';
import { makeToonMesh } from '../engine/toon.js';
import { buildEgg, createRoomArt, ENTER_SHOT, FONT_ROUND, identityColor, loadModel, titleShot, vibeSwatch } from './index.js';

const params = new URLSearchParams(location.search);
const canvas = document.getElementById('scene');
// ?pr=0.85 draws at that pixel ratio (the stage reads the screen's own), to see what the adaptive resolution's lower steps look like
if (params.has('pr')) Object.defineProperty(window, 'devicePixelRatio', { value: Number(params.get('pr')), configurable: true });
const stage = createStage(canvas, config.render);
// ?standins=1 keeps the furniture's stand-in shapes, as on a slow connection before the models arrive
const art = createRoomArt({ render: config.render, doorX: config.stage.door[0], vibe: params.get('vibe') ?? undefined, models: !params.has('standins') });
stage.scene.add(art.group);
stage.scene.background = art.background;
stage.setShot(params.get('shot') ?? 'party', 0);
/** Puts the camera on a shot given as {pos, target, fov}. */
function aim(shot) {
  stage.camera.position.set(...shot.pos);
  stage.controls.target.set(...shot.target);
  stage.camera.fov = shot.fov;
  stage.camera.updateProjectionMatrix();
  stage.controls.update();
}
// ?title=1 stands where the title screen should; ?carousel=6 shows the vibes off in turn
if (params.has('title')) aim(titleShot(canvas.clientWidth / canvas.clientHeight));
if (params.has('carousel')) art.startCarousel({ everySec: Number(params.get('carousel')) || 6 });

const bpm = Number(params.get('bpm') ?? 112);
const still = params.has('still');
// English by default, like the game; ?lang=zh for Chinese
const zh = params.get('lang') === 'zh';
document.documentElement.lang = zh ? 'zh-CN' : 'en';
document.getElementById('hint').textContent = zh
  ? '点点家具和世界碎片 · 1–4 换氛围 · 拖动转镜头'
  : 'Poke the furniture and the world fragments · 1–4 change vibe · drag to orbit';
const creatures = [];
let egg = null;
let eggExcitement = 0;
// in a scripted run camera moves are stepped with the simulation (no frame is drawn), so a shot can be taken half-way through one
let move = null;
function moveCamera(shot, sec) {
  if (!params.has('still')) { stage.shotTo(shot, sec); return; }
  move = { from: { pos: stage.camera.position.clone(), target: stage.controls.target.clone() }, to: { pos: new Vector3(...shot.pos), target: new Vector3(...shot.target) }, k: 0, sec };
}
function stepMove(dt) {
  if (!move) return;
  move.k = Math.min(1, move.k + dt / move.sec);
  const e = move.k * move.k * (3 - 2 * move.k);
  stage.camera.position.lerpVectors(move.from.pos, move.to.pos, e);
  stage.controls.target.lerpVectors(move.from.target, move.to.target, e);
  stage.controls.update();
  if (move.k >= 1) move = null;
}
let rows = [];
let allRows = [];
let meeting = [0, 1];
let elapsed = 0;
let beats = 0;

function simulate(dt) {
  elapsed += dt;
  beats += (dt * bpm) / 60;
  art.onBeat(beats);
  const pulse = Math.exp(-(beats - Math.floor(beats)) * 9);
  for (const c of creatures) {
    c.update(dt, pulse);
    // the room's weightlessness lifts everyone a little, each in their own time
    c.group.position.y = art.float * (0.35 + 0.25 * Math.sin(elapsed * 0.7 + c.floatPhase));
    if (c.bounce > 0) { c.bounce -= dt; c.group.position.y += Math.sin(Math.max(0, c.bounce) / 0.7 * Math.PI) * 1.1; }
  }
  art.setCrowd(creatures.map((c) => c.group.position));
  if (egg) { egg.update(elapsed, eggExcitement); if (egg.gone) { stage.scene.remove(egg.group); egg.dispose(); egg = null; } }
  stepMove(dt);
  art.update(elapsed, dt);
}

let last = performance.now();
function frame(now) {
  const dt = Math.max(0, Math.min(0.05, (now - last) / 1000)); // the first frame's time can be before `last`
  last = now;
  if (!still) simulate(dt);
  stage.render(dt);
  requestAnimationFrame(frame);
}

// ---- controls ----
const bar = document.getElementById('bar');
const buttons = new Map();
for (const v of vibesConfig.vibes) {
  const b = document.createElement('button');
  b.textContent = zh ? v.label : (v.labelEn ?? v.label);
  b.addEventListener('click', () => setVibe(v.id));
  bar.append(b);
  buttons.set(v.id, b);
}
function mark(id) { for (const [vid, b] of buttons) b.classList.toggle('on', vid === id); }
function setVibe(id, opts) { mark(id); return art.setVibe(id, opts); }
mark(art.vibe);
window.addEventListener('keydown', (e) => {
  const v = vibesConfig.vibes[Number(e.key) - 1];
  if (v) setVibe(v.id);
});
let downAt = null;
canvas.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
canvas.addEventListener('pointerup', (e) => {
  if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 6) return;
  const hit = art.pick(e.clientX, e.clientY, stage.camera, canvas);
  if (hit?.kind === 'jukebox') {
    const ids = vibesConfig.vibes.map((v) => v.id);
    setVibe(ids[(ids.indexOf(art.vibe) + 1) % ids.length]);
  }
});
art.on('react', (ev) => {
  if (ev.kind !== 'bounce') return;
  for (const c of creatures) if (Math.hypot(c.group.position.x - ev.x, c.group.position.z - ev.z) < ev.radius) c.bounce = 0.7;
});

// ---- residents ----
const library = new DanceLibrary(config.dances, config.playback);
const ready = (async () => {
  const count = Number(params.get('residents') ?? 16);
  if (!count) { allRows = nativeCreatures(() => ''); return; }
  await library.loadAll();
  allRows = nativeCreatures(() => '');
  rows = allRows.slice(0, count);
  const slots = roomSlots(config.room, config.stage.me);
  for (const [i, row] of rows.entries()) {
    const c = await buildResident(row, { library, config });
    const [x, z] = slots[i % slots.length];
    c.setPosition(x, z);
    c.group.add(art.marker(row, { radius: config.room.ringRadius / c.group.scale.x }));
    c.floatPhase = i * 1.3;
    c.bounce = 0;
    c.startDance([library.highlight(row.signature_move)], { time: i * 0.7, exaggeration: 1.3 });
    stage.scene.add(c.group);
    creatures.push(c);
    art.addResident(row);
  }
  if (params.has('you') && creatures[0]) {
    const me = creatures[0];
    me.group.children.filter((o) => o.userData.isMarker).forEach((o) => me.group.remove(o));
    me.group.add(art.marker(rows[0], { you: true, radius: config.room.ringRadius / me.group.scale.x }));
    me.setPosition(...config.stage.me);
  }
})();

// ?show=mug,carton stands bundled models on the floor in front, to look at them under the game's shading
const shown = (async () => {
  const names = (params.get('show') ?? '').split(',').filter(Boolean);
  for (const [i, name] of names.entries()) {
    const object = await loadModel(name, 1.1);
    if (!object) { console.warn(`no model "${name}"`); continue; }
    const mesh = makeToonMesh(object.geometry, { map: object.map, outlineWidth: config.render.outlineWidth * 1.3, outlineColor: config.render.outlineColor });
    mesh.position.set((i - (names.length - 1) / 2) * 1.6, 0, 3.4);
    mesh.rotation.y = 0.5;
    stage.scene.add(mesh);
  }
})();

window.demo = {
  art, stage, creatures, ready,
  setVibe,
  /** Steps the simulation by `sec` seconds without waiting for frames. */
  advance(sec, step = 1 / 30) { for (let t = 0; t < sec; t += step) simulate(step); return elapsed; },
  /** Clicks whatever is at a world position (for scripted checks). */
  pokeAt(x, y, z) {
    const p = stage.project(new Vector3(x, y, z));
    const r = canvas.getBoundingClientRect();
    return art.pick(r.left + p.x, r.top + p.y, stage.camera, canvas);
  },
  /** Saves the current frame to production/qa/evidence/art/<name>.png. */
  async shot(name) {
    const res = await fetch(`/__evidence?name=${encodeURIComponent(`art/${name}`)}`, { method: 'POST', body: stage.capture() });
    return res.json();
  },
};

// ---- scripted run: ?still=1&run=a3,v:disco,a0.9,p:lamp,a0.4 ----
// a<sec> advances time, v:<id> changes vibe (animated), V:<id> changes at once,
// p:<prop> clicks a prop, f:<n> clicks the n-th fragment, c:<deg> orbits the camera, s:<name> saves a shot.
/** A stand-in for a player's drawing: a blue blob with a face, on a clear background. */
function doodle() {
  const c = document.createElement('canvas');
  c.width = 480; c.height = 400;
  const g = c.getContext('2d');
  g.lineWidth = 14; g.lineJoin = 'round'; g.lineCap = 'round'; g.strokeStyle = '#3a2a24';
  g.fillStyle = '#7fc8f0';
  g.beginPath(); g.moveTo(120, 330); g.bezierCurveTo(20, 200, 110, 40, 250, 60); g.bezierCurveTo(420, 70, 450, 250, 370, 330); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = '#3a2a24';
  g.beginPath(); g.arc(190, 190, 16, 0, 7); g.arc(300, 190, 16, 0, 7); g.fill();
  g.beginPath(); g.arc(245, 235, 34, 0.2, Math.PI - 0.2); g.stroke();
  g.strokeStyle = '#ff6b8a'; g.beginPath(); g.moveTo(150, 60); g.lineTo(120, 10); g.moveTo(330, 70); g.lineTo(370, 20); g.stroke();
  return c;
}

// ?hand=1 gives the page the game's English display face, to check that the ribbon follows it
if (params.has('hand')) document.documentElement.style.setProperty('--hand', '"Chalkboard SE", "Marker Felt", "Comic Sans MS", sans-serif');

// ?sheet=1 lays the four vibe stickers and the type over the page, for checking them without the game
if (params.has('sheet')) {
  const sheet = document.createElement('div');
  sheet.style.cssText = 'position:fixed;inset:0;z-index:50;background:#fff8ee;padding:26px 34px;color:#3a2a24;overflow:hidden;font-size:15px';
  const chips = vibesConfig.vibes.map((v) => {
    const sw = vibeSwatch(v.id);
    return `<div style="width:250px"><span style="display:block;height:64px;border-radius:12px;border:2px solid #3a2a24;background:${sw.chip}"></span>
      <span style="display:block;height:46px;margin-top:8px;border-radius:12px;border:2px solid #3a2a24;background:${sw.chip}"></span>
      <img src="${sw.icon}" width="150" height="150" style="display:block;margin:10px auto 0"><img src="${sw.icon}" width="28" height="28"> <img src="${sw.icon}" width="40" height="40" style="background:#3a2a24;border-radius:8px"></div>`;
  }).join('');
  sheet.innerHTML = `<div style="display:flex;gap:28px">${chips}</div>
    <div style="margin-top:22px;font-family:${FONT_ROUND.replace(/"/g, '&quot;')}">
      <div style="font-size:50px;font-weight:700;letter-spacing:.08em;text-shadow:3px 3px 0 #ffd24d">Dance in a Laundromat</div>
      <div style="font-size:25px;font-weight:700">交到朋友了！ You made a friend! 0123456789 ♪ ★ ♥</div>
      <div style="font-size:19px">如果这间小屋里住着全世界的舞步呢？ What if one room held every dance in the world?</div>
    </div>
    <div style="margin-top:14px;font-family:'Kaiti SC','STKaiti',serif;font-size:50px;font-weight:700;letter-spacing:.08em;opacity:.55">Dance in a Laundromat <span style="font-size:15px;font-family:sans-serif">(before: kaiti)</span></div>`;
  document.body.append(sheet);
}

async function runScript(text) {
  await ready;
  await art.modelsReady;
  await shown;
  for (const step of text.split(',')) {
    const [op, arg] = step.includes(':') ? step.split(':') : [step[0], step.slice(1)];
    if (op === 'a') window.demo.advance(Number(arg));
    else if (op === 'v') setVibe(arg);
    else if (op === 'V') setVibe(arg, { immediate: true });
    else if (op === 'p') { const pr = art.props[arg]; const res = pr?.poke(); if (res) console.log('poke', JSON.stringify(res)); }
    else if (op === 'M') {
      // two creatures meet face to face in a close-up: M:<i>/<j>
      const [i, j] = arg.split('/').map(Number);
      const [a, b] = [creatures[i], creatures[j]];
      a.setPosition(-0.62, 1.5); b.setPosition(0.62, 1.5);
      a.face(Math.PI / 2); b.face(-Math.PI / 2);
      a.faceAngle = Math.PI / 2; b.faceAngle = -Math.PI / 2;
      stage.setShot('meet', 0);
      art.focus(0, 1.5);
      meeting = [i, j];
    } else if (op === 'U') art.unfocus();
    else if (op === 'C') art.celebrate(0, 1.5, meeting.map((n) => identityColor(rows[n])));
    else if (op === 'L') {
      // creature <i> dances a move it learned from <j>: L:<i>/<j>
      const [i, j] = arg.split('/').map(Number);
      const badge = art.learnMarker(rows[j]);
      badge.position.y = (creatures[i].height ?? 1.2) + 0.28;
      creatures[i].group.add(badge);
    } else if (op === 'P') art.setParty(arg !== '0');
    else if (op === 'R') {
      // a newcomer's fragment is slapped on: R:<row index>
      const res = art.addResident(allRows[Number(arg)], { fanfare: true });
      console.log('poke fragment', JSON.stringify(res));
    } else if (op === 'T') aim(titleShot(canvas.clientWidth / canvas.clientHeight));
    else if (op === 'A') {
      // a newcomer moves in: its fragment is thrown from where it stands and the camera goes to look. A:<row index>
      const row = allRows[Number(arg)];
      const shot = (() => { const piece = art.addResident(row, { fanfare: true, delaySec: 0.9, from: [0, 1.0, 1.2] }); return piece && art.fragmentShot(row.id, canvas.clientWidth / canvas.clientHeight); })();
      console.log('poke move-in', JSON.stringify(shot));
      if (shot) moveCamera(shot, shot.sec);
    } else if (op === 'B') moveCamera(ENTER_SHOT, 1.3);
    else if (op === 'G') { const c = creatures[Number(arg)]; art.greet(c.group.position.x, c.group.position.z, { color: identityColor(rows[Number(arg)]) }); }
    else if (op === 'm') { const [i, x, z] = arg.split('/').map(Number); creatures[i].setPosition(x, z); }
    else if (op === 'F') art.perfect(0, 1.5, { text: decodeURIComponent(arg ?? ''), colors: meeting.map((n) => identityColor(rows[n])) });
    else if (op === 'E') {
      // the egg, wearing a doodle: E (plain shell: E:0)
      egg = buildEgg(config.render, { picture: arg === '0' ? null : doodle(), color: '#4f9dde' });
      egg.group.position.set(config.stage.egg[0], 0, config.stage.egg[1]);
      stage.scene.add(egg.group);
      for (const c of creatures) c.group.visible = false;
      stage.setShot('close', 0);
    } else if (op === 'e') { eggExcitement = Number(arg); egg?.crack(Number(arg)); }
    else if (op === 't') egg?.tap();
    else if (op === 'H') egg?.hatch();
    else if (op === 'X') {
      // leak check: residents (and their badges) come and go <n> times; the renderer's counts should end where they began
      const mem = () => ({ ...stage.renderer.info.memory });
      const row = allRows[allRows.length - 1];
      const cycle = () => {
        const piece = art.addResident(row);
        const badge = art.learnMarker(row);
        creatures[0].group.add(badge);
        stage.render(0);
        creatures[0].group.remove(badge);
        badge.userData.dispose();
        art.removeResident(row.id);
        stage.render(0);
        return piece;
      };
      const placed = cycle(); // the first round makes the shared badge picture, which stays
      const before = mem();
      for (let n = 0; n < Number(arg); n++) cycle();
      console.log('poke leak-check', JSON.stringify({ placed: !!placed, rounds: Number(arg), before, after: mem() }));
    } else if (op === 'D') {
      // the whole room goes: every texture it made should go with it
      const mem = () => ({ ...stage.renderer.info.memory });
      stage.render(0);
      const before = mem();
      stage.scene.remove(art.group);
      art.dispose();
      stage.render(0);
      console.log('poke dispose-check', JSON.stringify({ before, after: mem() }));
    } else if (op === 'k') {
      // a real pick through the camera, at the middle of a prop
      const pr = art.props[arg];
      const res = window.demo.pokeAt(pr.group.position.x, pr.height * 0.55, pr.group.position.z);
      console.log('poke pick', arg, JSON.stringify(res && { id: res.id, kind: res.kind }));
    } else if (op === 'f') { const hit = art.fragmentHits()[Number(arg)]; hit?.userData.artTarget.poke(); }
    else if (op === 'c') {
      // orbits the camera: c:<azimuth degrees>[/<distance scale>]
      const [deg, k = 1] = arg.split('/').map(Number);
      const off = stage.camera.position.clone().sub(stage.controls.target).multiplyScalar(k);
      off.applyAxisAngle(new Vector3(0, 1, 0), (deg * Math.PI) / 180);
      stage.camera.position.copy(stage.controls.target).add(off);
      stage.camera.lookAt(stage.controls.target);
      stage.controls.update();
    } else if (op === 's') { stage.render(0); await window.demo.shot(arg); }
  }
  stage.render(0);
  art.update(elapsed, 1e-4); // lets the art react to where the camera ended up
  stage.render(0);
  console.log('poke state', JSON.stringify({ vibe: art.vibe, changing: art.changing, wave: art.wave, elapsed }));
  document.body.dataset.done = '1';
}
if (still) document.getElementById('bar').style.display = document.getElementById('hint').style.display = 'none';
if (params.get('run')) runScript(params.get('run')).catch((err) => { console.error(err); document.body.dataset.done = 'error'; });

requestAnimationFrame(frame);
