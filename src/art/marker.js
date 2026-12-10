/**
 * The mark under every resident's feet: a ring in its own colour that
 * pulses on the beat, so the eye can follow one dancer through the crowd.
 * Six ring patterns (solid, dashed, dotted, wavy, double, toothed) back the
 * colour up for players who cannot tell two hues apart. The player's own
 * mark is white, larger and doubled.
 *
 * Implements design/art/art-bible.md, "Color System" (identity colour, white
 * means you, pattern backup).
 */
import { Color, Mesh, PlaneGeometry, ShaderMaterial, SRGBColorSpace } from 'three';
import { hashOf } from './kit.js';

export const MARKER_PATTERNS = ['solid', 'dashed', 'dotted', 'wavy', 'double', 'toothed'];

/** Identity colours a resident's mark may use (white and gold are reserved). */
export const IDENTITY_COLORS = ['#f2545b', '#ff9f43', '#b4d335', '#5fbf5a', '#1fb5a8', '#4f9dde', '#8f6be8', '#ff7fb6'];

/** The beat every marker pulses to; the room art updates it. */
export const markerClock = { uPulse: { value: 0 }, uTime: { value: 0 }, uGlow: { value: 1 } };

const VERT = /* glsl */`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FRAG = /* glsl */`
varying vec2 vUv;
uniform vec3 uColor; uniform vec3 uLine; uniform float uPattern; uniform float uYou; uniform float uPulse; uniform float uTime; uniform float uGlow; uniform float uPhase;
void main() {
  vec2 p = (vUv - 0.5) * 2.0;
  float r = length(p);
  float a = atan(p.y, p.x) + uTime * 0.5 + uPhase;
  float pulse = uPulse;
  float R = 0.74 + pulse * 0.06;
  float w = 0.085 + uYou * 0.03 + pulse * 0.02;
  float ring = 0.0;
  if (uPattern < 0.5) ring = 1.0 - smoothstep(w, w + 0.02, abs(r - R));
  else if (uPattern < 1.5) ring = (1.0 - smoothstep(w, w + 0.02, abs(r - R))) * step(0.3, fract(a * 8.0 / 6.28318));
  else if (uPattern < 2.5) { float seg = fract(a * 14.0 / 6.28318) - 0.5; ring = 1.0 - smoothstep(0.09, 0.11, length(vec2(seg * 6.28318 * R / 14.0, r - R))); }
  else if (uPattern < 3.5) ring = 1.0 - smoothstep(w * 0.8, w * 0.8 + 0.02, abs(r - R - sin(a * 9.0) * 0.045));
  else if (uPattern < 4.5) ring = max(1.0 - smoothstep(0.035, 0.055, abs(r - R - 0.07)), 1.0 - smoothstep(0.035, 0.055, abs(r - R + 0.09)));
  else ring = 1.0 - smoothstep(w, w + 0.02, abs(r - R + (abs(fract(a * 12.0 / 6.28318) - 0.5) - 0.25) * 0.16));
  if (uYou > 0.5) ring = max(ring, 1.0 - smoothstep(0.03, 0.05, abs(r - 0.5 - pulse * 0.04)));
  // a dark edge so the ring also reads on a pale floor
  float edge = (1.0 - smoothstep(w + 0.05, w + 0.08, abs(r - R))) * (1.0 - ring);
  float fill = (1.0 - smoothstep(0.0, R, r)) * 0.22;
  vec3 col = uColor * (uGlow + pulse * 0.6);
  float alpha = max(ring, fill * (0.6 + pulse * 0.6));
  col = mix(col, uLine, edge * step(alpha, 0.5) * 0.55);
  alpha = max(alpha, edge * 0.4);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(col, alpha * 0.95);
}`;

/**
 * Which pattern a resident's ring wears, from its id (stable for a given resident).
 * @param {string} id
 * @returns {number} Index into MARKER_PATTERNS.
 */
export function patternFor(id) { return hashOf(id) % MARKER_PATTERNS.length; }

/**
 * The identity colour for a resident: its own colour unless that is too
 * close to white or gold (reserved for "you" and "your dance spread"), in
 * which case one from the identity table.
 * @param {{id?: string, color?: string, parts?: {color?: string}}} row
 * @returns {string}
 */
export function identityColor(row) {
  const fallback = IDENTITY_COLORS[hashOf(row?.id ?? '') % IDENTITY_COLORS.length];
  const own = row?.color ?? row?.parts?.color;
  if (!own) return fallback;
  const c = new Color(own);
  const hsl = { h: 0, s: 0, l: 0 };
  c.getHSL(hsl, SRGBColorSpace);
  const nearWhite = hsl.l > 0.86 || hsl.s < 0.18;
  const nearGold = hsl.h > 0.11 && hsl.h < 0.16 && hsl.s > 0.7 && hsl.l > 0.55;
  return nearWhite || nearGold ? fallback : own;
}

/**
 * Builds the mark that lies on the floor under a creature.
 * @param {string} color Identity colour (ignored when `you`).
 * @param {{radius?: number, you?: boolean, pattern?: number, id?: string, outlineColor?: string}} [o]
 * @returns {Mesh} Add it to the creature's group; it lies flat at y = 0.014.
 */
export function createMarker(color, { radius = 0.34, you = false, pattern, id = '', outlineColor = '#2a1f1d' } = {}) {
  const size = radius * (you ? 1.5 : 1) * 2 / 0.8;
  const mat = new ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false,
    uniforms: {
      ...markerClock,
      uColor: { value: new Color(you ? '#ffffff' : color) },
      uLine: { value: new Color(outlineColor) },
      uPattern: { value: you ? 0 : (pattern ?? patternFor(id)) },
      uYou: { value: you ? 1 : 0 },
      uPhase: { value: (hashOf(id) % 628) / 100 },
    },
  });
  const mesh = new Mesh(new PlaneGeometry(size, size), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.014;
  mesh.renderOrder = 2;
  mesh.userData.isMarker = true;
  return mesh;
}
