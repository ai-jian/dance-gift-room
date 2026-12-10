/**
 * The air of each vibe: dust motes in afternoon sun, disco sparkle, bubbles
 * rising through a sunken room, stardust. The particles move in the vertex
 * shader, so a field costs nothing per frame on the CPU. Also a small pool
 * of burst particles (notes, stars, hearts, paper scraps) for reactions.
 *
 * Implements design/art/art-bible.md, "Mood & Atmosphere" (the element that
 * carries each vibe).
 */
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, NormalBlending, Points, ShaderMaterial,
} from 'three';
import { canvasTexture, rng } from './kit.js';

const KINDS = { motes: 0, sparkle: 1, bubbles: 2, stardust: 3 };

const FIELD_VERT = /* glsl */`
attribute vec4 aSeed;
uniform float uTime; uniform float uKind; uniform float uSize; uniform float uScale; uniform float uBeat;
varying float vAlpha; varying float vSeed;
void main() {
  vec3 p = position;
  float t = uTime;
  float life = 1.0;
  if (uKind < 0.5) {            // motes: slow wander
    p += vec3(sin(t * 0.21 + aSeed.x * 40.0), sin(t * 0.17 + aSeed.y * 40.0) * 0.6, cos(t * 0.19 + aSeed.z * 40.0)) * 0.45;
    life = 0.55 + 0.45 * sin(t * 0.8 + aSeed.w * 30.0);
  } else if (uKind < 1.5) {     // sparkle: drifts down, flashes on the beat
    p.y = mod(p.y - t * (0.15 + aSeed.x * 0.25), 4.2);
    p.x += sin(t * 0.6 + aSeed.y * 30.0) * 0.3;
    life = pow(0.5 + 0.5 * sin(t * (3.0 + aSeed.z * 5.0) + aSeed.w * 30.0), 6.0) + exp(-fract(uBeat) * 5.0) * step(0.7, aSeed.w) * 0.8;
  } else if (uKind < 2.5) {     // bubbles: rise and wobble
    p.y = mod(p.y + t * (0.25 + aSeed.x * 0.45), 4.4);
    p.x += sin(t * (1.0 + aSeed.y) + aSeed.z * 30.0) * 0.12;
    p.z += cos(t * (0.8 + aSeed.z) + aSeed.y * 30.0) * 0.12;
    life = smoothstep(0.0, 0.3, p.y) * smoothstep(4.4, 3.6, p.y);
  } else {                      // stardust: hangs and twinkles, drifting up very slowly
    p.y = mod(p.y + t * 0.04 * (0.5 + aSeed.x), 4.6);
    p += vec3(sin(t * 0.13 + aSeed.y * 40.0), 0.0, cos(t * 0.11 + aSeed.z * 40.0)) * 0.3;
    life = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(t * (1.0 + aSeed.w * 2.5) + aSeed.x * 50.0), 3.0);
  }
  vAlpha = life; vSeed = aSeed.w;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (0.5 + aSeed.w) * uScale / max(0.1, -mv.z);
}`;
const FIELD_FRAG = /* glsl */`
uniform vec3 uColor; uniform float uOpacity; uniform float uKind; uniform float uGain;
varying float vAlpha; varying float vSeed;
void main() {
  vec2 q = gl_PointCoord - 0.5;
  float d = length(q);
  float a;
  if (uKind > 1.5 && uKind < 2.5) {
    // a bubble: a ring with a highlight
    a = smoothstep(0.5, 0.44, d) * (smoothstep(0.30, 0.42, d) * 0.9 + 0.18) + smoothstep(0.12, 0.05, length(q - vec2(-0.16, -0.16)));
  } else if (uKind > 0.5 && uKind < 1.5 || uKind > 2.5) {
    // a four-point glint
    float cross = max(0.0, 1.0 - abs(q.x) * 14.0) * smoothstep(0.5, 0.0, abs(q.y)) + max(0.0, 1.0 - abs(q.y) * 14.0) * smoothstep(0.5, 0.0, abs(q.x));
    a = min(1.0, cross + smoothstep(0.16, 0.0, d));
  } else {
    a = smoothstep(0.5, 0.1, d);
  }
  gl_FragColor = vec4(uColor * uGain, a * vAlpha * uOpacity);
}`;

/**
 * Builds a field of drifting particles filling the room.
 * @param {{kind: 'motes'|'sparkle'|'bubbles'|'stardust', count: number, color: string, size: number}} cfg A vibe's `art.particles`.
 * @param {{uTime: {value: number}, uBeat: {value: number}}} clock
 * @returns {{points: Points, opacity: {value: number}}}
 */
export function buildField(cfg, clock) {
  const rand = rng(cfg.count * 31 + (KINDS[cfg.kind] ?? 0) * 977 + 5);
  const n = cfg.count;
  const pos = new Float32Array(n * 3);
  const seed = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    pos.set([-6 + rand() * 12.4, 0.2 + rand() * 4.0, -3.0 + rand() * 7.5], i * 3);
    seed.set([rand(), rand(), rand(), rand()], i * 4);
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new BufferAttribute(seed, 4));
  const opacity = { value: 0 };
  const glowy = cfg.kind !== 'bubbles' && cfg.kind !== 'motes';
  const mat = new ShaderMaterial({
    vertexShader: FIELD_VERT, fragmentShader: FIELD_FRAG, transparent: true, depthWrite: false,
    blending: glowy ? AdditiveBlending : NormalBlending,
    uniforms: {
      uTime: clock.uTime, uBeat: clock.uBeat,
      uKind: { value: KINDS[cfg.kind] ?? 0 },
      uSize: { value: cfg.size },
      uScale: { value: 900 },
      uColor: { value: new Color(cfg.color) },
      uGain: { value: glowy ? 1.6 : 1 },
      uOpacity: opacity,
    },
  });
  const points = new Points(geo, mat);
  points.frustumCulled = false;
  points.visible = false;
  return { points, opacity };
}

/**
 * The only "writing" the room's art draws: symbols, never words, so the room
 * needs no translation (the game is English by default, Chinese optional).
 */
export const GLYPHS = ['♪', '★', '♥', '●', '♫', '✦', '■'];

function glyphAtlas() {
  const t = canvasTexture(64 * GLYPHS.length, 64, (g) => {
    g.font = 'bold 50px "Arial Rounded MT Bold", "Hiragino Maru Gothic ProN", sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    GLYPHS.forEach((ch, i) => {
      if (ch === '■') {
        // a scrap of paper confetti, drawn rather than typed so every font agrees
        g.save(); g.translate(i * 64 + 32, 32); g.rotate(0.5);
        g.lineWidth = 7; g.strokeStyle = '#2a1f1d'; g.lineJoin = 'round'; g.strokeRect(-17, -10, 34, 20);
        g.fillStyle = '#ffffff'; g.fillRect(-17, -10, 34, 20);
        g.restore();
        return;
      }
      g.lineWidth = 9; g.strokeStyle = '#2a1f1d'; g.lineJoin = 'round';
      g.strokeText(ch, i * 64 + 32, 34);
      g.fillStyle = '#ffffff';
      g.fillText(ch, i * 64 + 32, 34);
    });
  });
  return t;
}

const BURST_VERT = /* glsl */`
attribute vec3 aColor; attribute vec3 aInfo; // glyph, size, alpha
uniform float uScale;
varying vec3 vColor; varying vec2 vInfo;
void main() {
  vColor = aColor; vInfo = vec2(aInfo.x, aInfo.z);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aInfo.y * uScale / max(0.1, -mv.z);
}`;
const BURST_FRAG = /* glsl */`
uniform sampler2D uMap; uniform float uGlyphs;
varying vec3 vColor; varying vec2 vInfo;
void main() {
  vec2 uv = vec2((vInfo.x + gl_PointCoord.x) / uGlyphs, 1.0 - gl_PointCoord.y);
  vec4 tex = texture2D(uMap, uv);
  if (tex.a * vInfo.y < 0.05) discard;
  // the glyph is white with a dark outline: tint the white, keep the outline
  gl_FragColor = vec4(mix(tex.rgb * 0.4, vColor, smoothstep(0.3, 0.9, tex.r)), tex.a * vInfo.y);
}`;

/**
 * A pool of short-lived glyph particles for reactions.
 * @param {number} [capacity]
 * @returns {{points: Points, emit: (o: {at: number[], count?: number, colors?: string[], glyph?: string, speed?: number, up?: number, gravity?: number, life?: number, size?: number, spread?: number}) => void, update: (dt: number) => void}}
 */
export function buildBursts(capacity = 360) {
  const pos = new Float32Array(capacity * 3);
  const col = new Float32Array(capacity * 3);
  const info = new Float32Array(capacity * 3);
  const live = [];
  for (let i = 0; i < capacity; i++) live.push({ life: 0, max: 1, v: [0, 0, 0], g: 0, size: 0 });
  const geo = new BufferGeometry();
  geo.setAttribute('position', new BufferAttribute(pos, 3));
  geo.setAttribute('aColor', new BufferAttribute(col, 3));
  geo.setAttribute('aInfo', new BufferAttribute(info, 3));
  const mat = new ShaderMaterial({
    vertexShader: BURST_VERT, fragmentShader: BURST_FRAG, transparent: true, depthWrite: false,
    uniforms: { uMap: { value: glyphAtlas() }, uGlyphs: { value: GLYPHS.length }, uScale: { value: 900 } },
  });
  const points = new Points(geo, mat);
  points.frustumCulled = false;
  let next = 0;
  const c = new Color();
  const rand = rng(77);
  return {
    points,
    /** Throws a handful of glyphs from a point. */
    emit({ at, count = 10, colors = ['#ffd24d'], glyph = '♪', speed = 1.6, up = 2.2, gravity = 2.4, life = 1.4, size = 0.3, spread = 0.15 }) {
      const gi = Math.max(0, GLYPHS.indexOf(glyph));
      for (let n = 0; n < count; n++) {
        const i = next; next = (next + 1) % capacity;
        const a = rand() * Math.PI * 2;
        const p = live[i];
        p.life = p.max = life * (0.7 + rand() * 0.6);
        p.v = [Math.cos(a) * speed * rand(), up * (0.5 + rand() * 0.7), Math.sin(a) * speed * rand()];
        p.g = gravity; p.size = size * (0.7 + rand() * 0.6);
        pos.set([at[0] + (rand() - 0.5) * spread, at[1] + (rand() - 0.5) * spread, at[2] + (rand() - 0.5) * spread], i * 3);
        c.set(colors[n % colors.length]);
        col.set([c.r, c.g, c.b], i * 3);
        info.set([gi, p.size, 1], i * 3);
      }
    },
    update(dt) {
      for (let i = 0; i < capacity; i++) {
        const p = live[i];
        if (p.life <= 0) { if (info[i * 3 + 2] !== 0) info[i * 3 + 2] = 0; continue; }
        p.life -= dt;
        p.v[1] -= p.g * dt;
        pos[i * 3] += p.v[0] * dt; pos[i * 3 + 1] += p.v[1] * dt; pos[i * 3 + 2] += p.v[2] * dt;
        const k = Math.max(0, p.life / p.max);
        info[i * 3 + 1] = p.size * (0.6 + 0.4 * Math.min(1, (1 - k) * 6));
        info[i * 3 + 2] = Math.min(1, k * 2.5);
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.aInfo.needsUpdate = true;
      geo.attributes.aColor.needsUpdate = true;
    },
  };
}
