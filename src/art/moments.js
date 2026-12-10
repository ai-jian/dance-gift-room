/**
 * The small set pieces for moments between creatures: the close-up when two
 * of them answer each other (the room steps back, a warm light comes on
 * between them), and the badge a creature wears while it dances a move it
 * learned from someone else; and the ribbon that unrolls when every beat was
 * hit.
 *
 * Implements design/art/art-bible.md, "Mood & Atmosphere" (the answering
 * close-up) and "Color System" (identity colour plus a pattern, never colour
 * alone).
 */
import {
  Color, Group, Mesh, PlaneGeometry, PointLight, ShaderMaterial, Sprite, SpriteMaterial, Vector3, Vector4,
} from 'three';
import { backOut, canvasTexture, clamp01, smooth } from './kit.js';
import { FONT_ROUND } from './type.js';
import { markerClock, MARKER_PATTERNS } from './marker.js';

const VIGNETTE_VERT = /* glsl */`
uniform vec3 uCentre;
varying vec2 vOff;
void main() {
  // drawn straight onto the screen: no camera needed, only its matrices
  vec4 c = projectionMatrix * viewMatrix * vec4(uCentre, 1.0);
  vec2 centre = c.w > 0.0 ? clamp(c.xy / c.w, -0.6, 0.6) : vec2(0.0);
  float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
  vOff = (position.xy - centre) * vec2(aspect, 1.0);
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;
const VIGNETTE_FRAG = /* glsl */`
uniform float uAmount; uniform vec3 uColor;
varying vec2 vOff;
void main() {
  float d = length(vOff);
  gl_FragColor = vec4(uColor, smoothstep(0.55, 1.75, d) * 0.62 * uAmount);
}`;

/** How strong the close-up is and how fast it comes and goes. */
export const FOCUS = { dim: 0.3, radius: 1.7, lightIntensity: 3.2, lightReach: 4.6, inSec: 0.35, outSec: 0.6 };

/**
 * Builds the close-up: a warm light between two creatures, a vignette, and
 * the number that tells the room how far to step back.
 * @param {{uFocus: {value: import('three').Vector4}}} surface The shared surface uniforms.
 */
export function buildFocus(surface) {
  const group = new Group();
  const light = new PointLight('#ffc98a', 0, FOCUS.lightReach, 1.5);
  group.add(light);
  const centre = new Vector3();
  const vignette = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    vertexShader: VIGNETTE_VERT, fragmentShader: VIGNETTE_FRAG, transparent: true, depthTest: false, depthWrite: false,
    uniforms: { uCentre: { value: centre }, uAmount: { value: 0 }, uColor: { value: new Color('#1c1016') } },
  }));
  vignette.frustumCulled = false;
  vignette.renderOrder = 999;
  vignette.visible = false;
  group.add(vignette);
  let target = 0;
  let amount = 0;
  return {
    group,
    /** 0..1: how far into the close-up the room is. */
    get amount() { return amount; },
    get on() { return target > 0; },
    get x() { return centre.x; },
    get z() { return centre.z; },
    set(x, z) {
      centre.set(x, 1.0, z);
      light.position.set(x, 1.55, z + 0.9);
      surface.uFocus.value.set(x, z, FOCUS.radius, surface.uFocus.value.w);
      target = 1;
    },
    clear() { target = 0; },
    update(dt) {
      const sec = target > amount ? FOCUS.inSec : FOCUS.outSec;
      amount += (target - amount) * (1 - Math.exp(-dt / (sec / 3)));
      if (Math.abs(target - amount) < 0.002) amount = target;
      const k = amount * amount * (3 - 2 * amount);
      surface.uFocus.value.w = k;
      light.intensity = FOCUS.lightIntensity * k;
      vignette.material.uniforms.uAmount.value = k;
      vignette.visible = k > 0.003;
    },
  };
}

const badgeCache = new Map();

/** Draws the rim of a badge in one of the six mark patterns. */
function rim(g, pattern, color) {
  const R = 47;
  g.strokeStyle = color;
  g.lineCap = 'round';
  const arc = (r, w, dash) => { g.lineWidth = w; g.setLineDash(dash); g.beginPath(); g.arc(64, 60, r, 0, Math.PI * 2); g.stroke(); g.setLineDash([]); };
  if (pattern === 'dashed') arc(R, 13, [26, 16]);
  else if (pattern === 'dotted') arc(R, 13, [0.1, 21]);
  else if (pattern === 'double') { arc(R + 3, 6, []); arc(R - 8, 6, []); } else if (pattern === 'wavy' || pattern === 'toothed') {
    g.lineWidth = pattern === 'wavy' ? 10 : 9;
    g.lineJoin = pattern === 'wavy' ? 'round' : 'miter';
    g.beginPath();
    const n = pattern === 'wavy' ? 96 : 20;
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const r = pattern === 'wavy' ? R - 2 + Math.sin(a * 9) * 4.5 : R - 2 + (i % 2 ? 5.5 : -4);
      const x = 64 + Math.cos(a) * r, y = 60 + Math.sin(a) * r;
      if (i) g.lineTo(x, y); else g.moveTo(x, y);
    }
    g.closePath(); g.stroke();
  } else arc(R, 13, []);
}

function badgeTexture(color, pattern, outline) {
  const key = `${color}|${pattern}|${outline}`;
  if (!badgeCache.has(key)) {
    badgeCache.set(key, canvasTexture(128, 148, (g) => {
      // a round paper badge with a little tail, like a speech bubble
      g.fillStyle = outline;
      g.beginPath(); g.arc(64, 60, 59, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(44, 106); g.lineTo(64, 146); g.lineTo(84, 106); g.closePath(); g.fill();
      g.fillStyle = '#fffaf0';
      g.beginPath(); g.arc(64, 60, 53, 0, Math.PI * 2); g.fill();
      g.beginPath(); g.moveTo(52, 106); g.lineTo(64, 134); g.lineTo(76, 106); g.closePath(); g.fill();
      rim(g, pattern, color);
      g.font = 'bold 62px "Arial Rounded MT Bold", "Hiragino Maru Gothic ProN", sans-serif';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillStyle = outline;
      g.fillText('♪', 62, 63);
    }));
    badgeCache.get(key).userData.shared = true; // every badge of this colour and pattern uses it
  }
  return badgeCache.get(key);
}

/**
 * Frees the badge pictures (one per colour and pattern, shared by every badge
 * that looks the same). Call it when no badge is in use any more; the room's
 * `dispose` does.
 * @returns {number} How many textures were freed.
 */
export function clearLearnMarkers() {
  const n = badgeCache.size;
  for (const t of badgeCache.values()) t.dispose();
  badgeCache.clear();
  return n;
}

/**
 * The badge over a creature that is dancing someone else's move: a paper
 * bubble with a note in it, rimmed in the owner's identity colour and in the
 * same pattern as the mark under the owner's feet. It always faces the camera
 * and nods on the beat.
 * @param {string} color The owner's identity colour.
 * @param {{pattern?: number, size?: number, outlineColor?: string}} [o] `pattern` indexes MARKER_PATTERNS; `size` is the badge's height in room units.
 * @returns {Sprite} Add it to the dancer's group and set its `position.y` to just above the head.
 */
export function createLearnMarker(color, { pattern = 0, size = 0.62, outlineColor = '#2a1f1d' } = {}) {
  const name = MARKER_PATTERNS[pattern % MARKER_PATTERNS.length] ?? 'solid';
  const sprite = new Sprite(new SpriteMaterial({ map: badgeTexture(color, name, outlineColor), transparent: true, depthWrite: false, toneMapped: false }));
  sprite.center.set(0.5, 0);
  const w = size * (128 / 148);
  sprite.scale.set(w, size, 1);
  sprite.renderOrder = 20;
  sprite.userData.isLearnMarker = true;
  /** Call after taking the badge off a creature (its picture is shared and stays). */
  sprite.userData.dispose = () => sprite.material.dispose();
  sprite.onBeforeRender = () => {
    const k = 1 + markerClock.uPulse.value * 0.14;
    sprite.scale.set(w * k, size * k, 1);
  };
  return sprite;
}

// ---------- the "perfect" ribbon ----------

const RIBBON_VERT = /* glsl */`
uniform vec3 uAnchor; uniform vec4 uBox; // half width and half height (in screen heights), tilt, scale
varying vec2 vUv;
void main() {
  vUv = uv;
  // drawn on the screen, above a spot in the room, and never off the edge
  vec4 c = projectionMatrix * viewMatrix * vec4(uAnchor, 1.0);
  float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
  float fit = min(1.0, 0.94 * aspect / uBox.x);
  vec2 half2 = uBox.xy * fit;
  vec2 centre = c.w > 0.0 ? c.xy / c.w : vec2(0.0, 0.5);
  float room = 1.0 - half2.x / aspect - 0.03;
  centre.x = clamp(centre.x, -room, room);
  centre.y = clamp(centre.y, -0.1, 1.0 - half2.y - 0.07);
  float cr = cos(uBox.z); float sr = sin(uBox.z);
  vec2 p = mat2(cr, sr, -sr, cr) * (position.xy * half2 * uBox.w);
  gl_Position = vec4(centre + p / vec2(aspect, 1.0), 0.0, 1.0);
}`;
const RIBBON_FRAG = /* glsl */`
uniform sampler2D uMap; uniform float uAlpha;
varying vec2 vUv;
void main() {
  vec4 t = texture2D(uMap, vUv);
  gl_FragColor = vec4(t.rgb, t.a * uAlpha);
}`;

/** The ribbon's size on screen (half its height, as a share of the screen's height) and its timing in seconds. */
export const RIBBON = { halfHeight: 0.18, inSec: 0.38, outSec: 0.3, tilt: -0.035, width: 1024, height: 300 };

function star(g, x, y, r, rot, fill, ink) {
  g.save(); g.translate(x, y); g.rotate(rot);
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.48 : r;
    g[i ? 'lineTo' : 'moveTo'](Math.cos(a) * rr, Math.sin(a) * rr);
  }
  g.closePath();
  g.fillStyle = fill; g.strokeStyle = ink; g.lineWidth = 7; g.lineJoin = 'round';
  g.fill(); g.stroke();
  g.restore();
}

/** Draws the ribbon: a gold paper band with folded tails, a paper star at each end, and the words (or three stars). */
function drawRibbon(g, W, H, text) {
  const ink = '#3a2a24';
  const gold = '#ffd24d';
  const deep = '#f2a81e';
  g.clearRect(0, 0, W, H);
  g.lineJoin = 'round'; g.lineCap = 'round';
  const band = { x: 120, y: 46, w: W - 240, h: 168 };
  // the tails, folded behind and hanging a little lower
  for (const s of [-1, 1]) {
    const x0 = s < 0 ? band.x + 58 : band.x + band.w - 58;
    const x1 = s < 0 ? 16 : W - 16;
    const notch = s < 0 ? 62 : W - 62;
    g.beginPath();
    g.moveTo(x0, band.y + 40); g.lineTo(x1, band.y + 40); g.lineTo(notch, band.y + 118); g.lineTo(x1, band.y + 196); g.lineTo(x0, band.y + 196);
    g.closePath();
    g.fillStyle = deep; g.strokeStyle = ink; g.lineWidth = 9; g.fill(); g.stroke();
    // the fold between the tail and the band
    g.beginPath();
    g.moveTo(x0, band.y + band.h - 2); g.lineTo(x0, band.y + 196); g.lineTo(s < 0 ? band.x + 6 : band.x + band.w - 6, band.y + band.h - 2);
    g.closePath();
    g.fillStyle = '#b9741a'; g.fill(); g.stroke();
  }
  // the band, with the hard ink shadow the cards have
  const round = (x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  round(band.x, band.y + 14, band.w, band.h, 30); g.fillStyle = ink; g.fill();
  round(band.x, band.y, band.w, band.h, 30); g.fillStyle = gold; g.strokeStyle = ink; g.lineWidth = 9; g.fill(); g.stroke();
  // a row of stitches along both edges
  g.setLineDash([16, 14]); g.strokeStyle = '#fff6cf'; g.lineWidth = 5;
  g.beginPath(); g.moveTo(band.x + 34, band.y + 24); g.lineTo(band.x + band.w - 34, band.y + 24);
  g.moveTo(band.x + 34, band.y + band.h - 24); g.lineTo(band.x + band.w - 34, band.y + band.h - 24); g.stroke();
  g.setLineDash([]);
  star(g, band.x + 6, band.y + 16, 50, -0.3, '#fffaf0', ink);
  star(g, band.x + band.w - 6, band.y + 16, 50, 0.3, '#fffaf0', ink);
  const cx = W / 2;
  const cy = band.y + band.h / 2 + 4;
  if (!text) {
    for (const i of [-1, 0, 1]) star(g, cx + i * 132, cy - (i ? 0 : 8), i ? 44 : 54, i * 0.18, '#fffaf0', ink);
    return;
  }
  let size = 112;
  const maxW = band.w - 190;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  // the same face as the game's own banners: the page's --hand if it has one (it differs by language), else the rounded stack
  const hand = typeof document !== 'undefined' ? getComputedStyle(document.documentElement).getPropertyValue('--hand').trim() : '';
  do { g.font = `800 ${size}px ${hand || FONT_ROUND}`; size -= 6; } while (g.measureText(text).width > maxW && size > 36);
  g.strokeStyle = '#fff6cf'; g.lineWidth = 14; g.strokeText(text, cx, cy);
  g.fillStyle = ink; g.fillText(text, cx, cy);
}

/**
 * Builds the ribbon for a perfect answer. It is drawn on the screen, above a
 * spot in the room; it pops open, wobbles, and rolls away again.
 * @returns {{mesh: Mesh, show: (text: string, o: {at: number[], sec?: number}) => void, update: (dt: number) => void, dispose: () => void, readonly shown: boolean}}
 */
export function buildRibbon() {
  const anchor = new Vector3();
  const mesh = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
    vertexShader: RIBBON_VERT, fragmentShader: RIBBON_FRAG, transparent: true, depthTest: false, depthWrite: false,
    uniforms: {
      uAnchor: { value: anchor }, uMap: { value: null }, uAlpha: { value: 0 },
      uBox: { value: new Vector4(RIBBON.halfHeight * (RIBBON.width / RIBBON.height), RIBBON.halfHeight, RIBBON.tilt, 0) },
    },
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 1000;
  mesh.visible = false;
  const u = mesh.material.uniforms;
  let t = 0;
  let hold = 0;
  return {
    mesh,
    get shown() { return mesh.visible; },
    /**
     * @param {string} text The words on the ribbon, already in the player's language ('' = three stars).
     * @param {{at: number[], sec?: number}} o Where in the room it hangs over, and how long it stays.
     */
    show(text, { at, sec = 2.2 }) {
      u.uMap.value?.dispose();
      u.uMap.value = canvasTexture(RIBBON.width, RIBBON.height, (g, W, H) => drawRibbon(g, W, H, String(text ?? '').trim()));
      anchor.set(...at);
      t = 0; hold = sec;
      mesh.visible = true;
    },
    update(dt) {
      if (!mesh.visible) return;
      t += dt;
      const out = smooth((t - hold) / RIBBON.outSec);
      u.uBox.value.w = backOut(clamp01(t / RIBBON.inSec)) * (1 - out * 0.35) * (1 + 0.03 * Math.sin(t * 9) * Math.exp(-t * 1.5));
      u.uBox.value.z = RIBBON.tilt + Math.sin(t * 3.1) * 0.02;
      u.uAlpha.value = 1 - out;
      if (t > hold + RIBBON.outSec) mesh.visible = false;
    },
    dispose() { u.uMap.value?.dispose(); mesh.geometry.dispose(); mesh.material.dispose(); },
  };
}
