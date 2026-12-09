// PROTOTYPE - NOT FOR PRODUCTION
// Question: which body approach lets a favourite object dance best?
// Date: 2026-12-08

/**
 * Entry point: one room, two stages, one dance, one clock.
 * Left = A (limbs on a shared skeleton), right = B (whole-body deformation).
 * A hidden human-proportioned "driver" rig plays the same dance; B reads its
 * features, and it can be shown as a ghost skeleton for reference.
 */
import {
  ACESFilmicToneMapping, AnimationMixer, Color, Group, HalfFloatType, PCFShadowMap, Timer,
  PerspectiveCamera, Scene, SkeletonHelper, Vector2, Vector3, WebGLRenderTarget, WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import config from '../config/demo.json';
import { buildRoom } from './room.js';
import { buildObject } from './objects.js';
import { LimbBody } from './bodies/limbBody.js';
import { MorphBody } from './bodies/morphBody.js';
import { loadDance, buildRig, restHipHeight, prepareSegment } from './motion/mocap.js';
import { Sequencer, applySample, createActions } from './motion/splice.js';
import { DanceFeatures } from './motion/features.js';
import { StyleFilter, beatPulse } from './style.js';
import { BeatMusic } from './audio.js';

const $ = (id) => document.getElementById(id);

// ---------- renderer, scene, camera ----------
const canvas = $('scene');
const renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = PCFShadowMap;
renderer.toneMapping = ACESFilmicToneMapping;
renderer.toneMappingExposure = config.render.exposure;

const scene = new Scene();
scene.background = new Color('#f4dcc0');
const camera = new PerspectiveCamera(34, 1, 0.1, 60);
camera.position.set(0, 2.1, 6.6);
const controls = new OrbitControls(camera, canvas);
controls.target.set(0, 0.85, 0);
controls.enableDamping = true;
controls.minDistance = 3;
controls.maxDistance = 10;
controls.maxPolarAngle = Math.PI * 0.49;
controls.minAzimuthAngle = -Math.PI * 0.35;
controls.maxAzimuthAngle = Math.PI * 0.35;

const composer = new EffectComposer(renderer, new WebGLRenderTarget(1, 1, { samples: 4, type: HalfFloatType }));
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new Vector2(1, 1), config.render.bloomStrength, config.render.bloomRadius, config.render.bloomThreshold);
composer.addPass(bloom);
composer.addPass(new OutputPass());

function resize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w, h, false);
  composer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  // keep both stages in frame whatever the window shape
  const halfV = Math.tan((camera.fov * Math.PI) / 360);
  const dist = Math.max(6.6, config.stage.fitHalfWidth / (halfV * camera.aspect));
  const dir = camera.position.clone().sub(controls.target).normalize();
  camera.position.copy(controls.target).addScaledVector(dir, dist);
  controls.maxDistance = Math.max(10, dist * 1.3);
}
window.addEventListener('resize', resize);
canvas.addEventListener('webglcontextlost', (e) => {
  e.preventDefault();
  $('loading').textContent = '图形上下文丢失，正在重新加载…';
  setTimeout(() => location.reload(), 800);
});

const room = buildRoom(config.render, config.stage.spacing);
scene.add(room.group);

const stageA = new Group();
stageA.position.set(-config.stage.spacing, 0, config.stage.stageZ);
const stageB = new Group();
stageB.position.set(config.stage.spacing, 0, config.stage.stageZ);
const ghostSpace = new Group();
ghostSpace.position.set(0, 0, config.stage.ghostZ);
scene.add(stageA, stageB, ghostSpace);

// ---------- state ----------
const state = {
  objectId: config.objects[0].id,
  danceId: config.dances[0].id,
  time: 0,
  speed: 1,
  ready: false,
};
const style = new StyleFilter(config.playback);
style.exaggeration = config.playback.exaggeration;
const music = new BeatMusic(config.music);
const dances = {};
let limb = null, morph = null, driver = null, sequencer = null, features = null, ghostHelper = null;

/** The playlist for the current selection: one dance looped, or the splice test. */
function playlist() {
  if (state.danceId === config.splice.id) {
    return {
      crossfade: config.playback.crossfadeSec,
      entries: config.splice.segments.map((s) => ({
        dance: s.dance, start: s.start, length: s.length,
        label: config.dances.find((d) => d.id === s.dance).label,
      })),
    };
  }
  const d = config.dances.find((x) => x.id === state.danceId);
  const seg = { dance: d.id, start: d.start, length: d.end - d.start, label: d.label };
  return { crossfade: config.playback.loopCrossfadeSec, entries: [seg, { ...seg }] };
}

function buildDriver() {
  const first = dances[config.dances[0].id];
  const s = 1 / first.legLength; // human proportions, leg length = 1
  const rig = buildRig(first.skeleton, (_n, len) => len * s);
  rig.legLength = rig.bones.LeftLeg.position.length() + rig.bones.LeftFoot.position.length();
  rig.hipHeight = restHipHeight(rig.bones, 0.02);
  ghostSpace.scale.setScalar(config.stage.ghostHeight / (rig.hipHeight * 1.9));
  ghostSpace.add(rig.root);
  rig.mixer = new AnimationMixer(rig.root);
  rig.actions = [];
  ghostHelper = new SkeletonHelper(rig.root);
  ghostHelper.visible = false;
  scene.add(ghostHelper);
  return rig;
}

function rebuildBodies() {
  limb?.dispose();
  morph?.dispose();
  const object = buildObject(state.objectId);
  limb = new LimbBody({ skeleton: dances[config.dances[0].id].skeleton, object, chibi: config.chibi, render: config.render });
  stageA.add(limb.group);
  morph = new MorphBody({ object, morph: config.morph, render: config.render });
  stageB.add(morph.group);
  rebuildClips();
}

function rebuildClips() {
  const pl = playlist();
  sequencer = new Sequencer(pl.entries.map((e) => ({ duration: e.length, label: e.label })), pl.crossfade);
  const hp = config.playback.travelHighPassSec, hg = config.playback.horizontalGain;
  limb.setClips(pl.entries.map((e) => prepareSegment(dances[e.dance], e, limb.rig, hp, hg)));
  driver.mixer.stopAllAction();
  for (const a of driver.actions) driver.mixer.uncacheAction(a.getClip());
  driver.actions = createActions(driver.mixer, pl.entries.map((e) => prepareSegment(dances[e.dance], e, driver, hp, hg)));
  features = new DanceFeatures(driver.bones, ghostSpace, driver.legLength, config.morph);
  morph.reset();
  state.time = 0;
}

// ---------- frame ----------
const timer = new Timer();
timer.connect(document);
const labelA = $('labelA'), labelB = $('labelB'), nowPlaying = $('nowPlaying');
const tmpV = new Vector3();

function placeLabel(el, stage) {
  tmpV.set(stage.position.x, 0, stage.position.z + 1.15).project(camera);
  el.style.transform = `translate(-50%, -50%) translate(${(tmpV.x * 0.5 + 0.5) * canvas.clientWidth}px, ${(-tmpV.y * 0.5 + 0.5) * canvas.clientHeight}px)`;
}

/**
 * Advances and renders one frame.
 * @param {number} frameDt Real seconds since the last frame (0 to re-pose without advancing).
 * @param {boolean} [render=true] False to simulate only (warm-up before a capture).
 */
function frame(frameDt, render = true) {
  if (state.ready) {
    state.time += frameDt * state.speed;
    const s = style.sample(state.time, frameDt * state.speed);
    const beats = music.beats ?? state.time * config.music.bpm / 60;
    const pulse = beatPulse(beats);
    if (s.changed) {
      const samples = sequencer.sample(s.time);
      applySample(driver.mixer, driver.actions, samples);
      driver.root.updateMatrixWorld(true);
      const f = features.update(Math.max(1e-3, s.dt));
      limb.update(samples, s.dt, { exaggeration: style.exaggeration, beatPulse: pulse, smoothingSec: config.playback.exaggerationSmoothingSec });
      morph.update(f, s.dt, { exaggeration: style.exaggeration, beatPulse: pulse, stepped: style.stepped, stepChanged: true });
    } else {
      // between held poses: only the beat pulse would move, and stop-motion holds it too
    }
    nowPlaying.textContent = sequencer.labelAt(s.time);
  }
  if (!render) return;
  room.update(timer.getElapsed());
  controls.update();
  placeLabel(labelA, stageA);
  placeLabel(labelB, stageB);
  composer.render();
}

function loop(now) {
  timer.update(now);
  const dt = Math.min(0.05, timer.getDelta());
  frame(dt);
  requestAnimationFrame(loop);
}

// ---------- UI ----------
function fillSelect(el, items, value) {
  el.innerHTML = items.map((i) => `<option value="${i.id}">${i.label}</option>`).join('');
  el.value = value;
}

function bindUI() {
  fillSelect($('object'), config.objects, state.objectId);
  fillSelect($('dance'), [...config.dances, { id: config.splice.id, label: config.splice.label }], state.danceId);
  $('object').addEventListener('change', (e) => { state.objectId = e.target.value; rebuildBodies(); });
  $('dance').addEventListener('change', (e) => { state.danceId = e.target.value; rebuildClips(); });
  $('stepped').addEventListener('change', (e) => { style.stepped = e.target.checked; });
  const ex = $('exaggeration');
  ex.min = config.playback.exaggerationMin;
  ex.max = config.playback.exaggerationMax;
  ex.step = 0.05;
  ex.value = style.exaggeration;
  const exOut = $('exaggerationValue');
  exOut.textContent = `${style.exaggeration.toFixed(2)}×`;
  ex.addEventListener('input', () => { style.exaggeration = parseFloat(ex.value); exOut.textContent = `${style.exaggeration.toFixed(2)}×`; });
  $('ghost').addEventListener('change', (e) => { ghostHelper.visible = e.target.checked; });
  $('mute').addEventListener('click', () => {
    music.setMuted(!music.muted);
    $('mute').textContent = music.muted ? '🔇 音乐关' : '🔊 音乐开';
  });
  $('start').addEventListener('click', () => {
    music.start();
    $('overlay').classList.add('hidden');
  });
}

async function init() {
  resize();
  bindUI();
  loop();
  const status = $('loading');
  try {
    await Promise.all(config.dances.map(async (d) => {
      dances[d.id] = await loadDance(new URL(`../assets/mocap/${d.file}`, import.meta.url).href);
    }));
    driver = buildDriver();
    rebuildBodies();
    state.ready = true;
    status.textContent = '';
    $('start').disabled = false;
  } catch (err) {
    console.error(err);
    status.textContent = `加载失败：${err.message}`;
  }
}

// Inspection hooks for automated checks (screenshots, state).
window.__demo = {
  state, style, config,
  /** Jumps to a time and re-poses without advancing. */
  seek(t) { state.time = t; style.lastStep = -1; features?.reset(); morph?.reset(); frame(0, false); },
  /** Advances by dt seconds without rendering (warms up springs before a capture). */
  advance(dt) { frame(dt, false); },
  /** Renders and returns the frame as a PNG data URL. */
  capture() { composer.render(); return canvas.toDataURL('image/png'); },
  async saveEvidence(name) {
    const res = await fetch(`/__evidence?name=${encodeURIComponent(name)}`, { method: 'POST', body: this.capture() });
    return res.json();
  },
  select(objectId, danceId) {
    if (objectId && objectId !== state.objectId) { state.objectId = objectId; $('object').value = objectId; rebuildBodies(); }
    if (danceId && danceId !== state.danceId) { state.danceId = danceId; $('dance').value = danceId; rebuildClips(); }
  },
  get bodies() { return { limb, morph, driver, features }; },
};

init();
