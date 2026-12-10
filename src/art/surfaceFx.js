/**
 * What only this room's floor and walls can do: the colour wave of a vibe
 * change sweeps across them, a sun patch from the window lies on the planks,
 * disco tiles light up cell by cell on the beat, sea caustics ripple, and
 * under "zero-g starlight" the floor turns into glass over deep space.
 *
 * It patches a toon material, so the stepped light ramp stays.
 *
 * Implements design/art/art-bible.md, "Mood & Atmosphere" (the four vibes and
 * the transformation moment).
 */
import { Color, Vector3, Vector4 } from 'three';

const PARS = /* glsl */`
varying vec3 vSurfWorld;
uniform vec4 uWipe;        // xyz centre, w radius
uniform float uWipeSoft;
uniform vec3 uRingColor;
uniform float uRingAmt;
uniform vec3 uTintA;
uniform vec3 uTintB;
uniform vec4 uFxA;         // x sun patch, y disco, z caustics, w starfield
uniform vec4 uFxB;
uniform vec3 uPatchA;
uniform vec3 uPatchB;
uniform vec3 uNeon[3];
uniform vec3 uBall;
uniform vec4 uWin;         // window centre x, y, z and width
uniform float uWinH;
uniform float uSurfTime;
uniform float uSurfBeat;
uniform float uSurfKind;   // 0 floor, 1 wall
uniform vec4 uFocus;       // x, z of the spot, its radius, amount 0..1

float sfHash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }

float sfWipe() {
  float d = distance(vSurfWorld, uWipe.xyz);
  return 1.0 - smoothstep(uWipe.w - uWipeSoft, uWipe.w, d);
}

vec3 sfSunPatch(vec3 P, vec3 col) {
  vec3 L = normalize(vec3(0.42, -0.62, 0.66));
  float t = (P.z - uWin.z) / L.z;
  vec3 hit = P - L * t;
  vec2 q = (hit.xy - uWin.xy) / vec2(uWin.w, uWinH);
  float inside = step(abs(q.x), 0.5) * step(abs(q.y), 0.5);
  float bars = step(0.03, abs(q.x)) * step(0.04, abs(q.y));
  return col * inside * bars;
}

vec3 sfGrid(vec3 P) {
  vec2 g = P.xz / 0.9;
  vec2 id = floor(g);
  vec2 f = fract(g);
  float edge = smoothstep(0.0, 0.05, f.x) * smoothstep(0.0, 0.05, f.y) * smoothstep(1.0, 0.95, f.x) * smoothstep(1.0, 0.95, f.y);
  float b = floor(uSurfBeat);
  float ph = fract(uSurfBeat);
  float r = sfHash(id + b * 7.13);
  float lit = step(0.6, r);
  float chk = mod(id.x + id.y + b, 2.0);
  lit = mix(lit, chk, step(3.0, mod(b, 4.0)));
  float ci = mod(floor(r * 17.0) + b, 3.0);
  vec3 c = ci < 0.5 ? uNeon[0] : (ci < 1.5 ? uNeon[1] : uNeon[2]);
  return c * edge * (lit * (0.3 + 1.0 * exp(-ph * 3.0)) + 0.06);
}

vec3 sfDots(vec3 P) {
  vec3 d = normalize(P - uBall);
  float a = atan(d.z, d.x) + uSurfTime * 0.3;
  float e = asin(clamp(d.y, -1.0, 1.0));
  vec2 g = vec2(a * 5.0, e * 6.0);
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float on = step(0.5, sfHash(id));
  float spot = smoothstep(0.2, 0.12, length(f));
  float ci = mod(id.x + id.y, 3.0);
  vec3 c = ci < 0.5 ? uNeon[0] : (ci < 1.5 ? uNeon[1] : uNeon[2]);
  return mix(vec3(1.0), c, 0.65) * spot * on;
}

float sfCaustic(vec2 uv, float t) {
  vec2 p = mod(uv * 6.28318, 6.28318) - 250.0;
  vec2 i = p;
  float c = 1.0;
  for (int n = 0; n < 3; n++) {
    float tt = t * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / 0.005), p.y / (cos(i.y + tt) / 0.005)));
  }
  c /= 3.0;
  c = 1.17 - pow(c, 1.4);
  return pow(abs(c), 8.0);
}

vec3 sfStars(vec3 P, vec3 V) {
  vec3 acc = vec3(0.0);
  for (int l = 0; l < 3; l++) {
    float fl = float(l);
    float depth = 0.5 + fl * 1.3;
    vec2 uv = (P.xz - V.xz / max(V.y, 0.2) * depth) * (2.4 - fl * 0.55);
    vec2 id = floor(uv);
    vec2 f = fract(uv) - 0.5;
    float r = sfHash(id + fl * 31.0);
    vec2 o = (vec2(sfHash(id + 3.1), sfHash(id + 7.7)) - 0.5) * 0.6;
    float s = smoothstep(0.03 + 0.07 * r, 0.0, length(f - o)) * step(0.5, r);
    s *= 0.55 + 0.45 * sin(uSurfTime * (1.0 + r * 3.0) + r * 40.0);
    acc += s * mix(vec3(1.0, 0.93, 0.75), vec3(0.7, 0.82, 1.0), fract(r * 9.0)) * (1.3 - fl * 0.3);
  }
  return acc;
}
`;

const TINT = /* glsl */`
float sfW = sfWipe();
vec4 sfFx = mix(uFxA, uFxB, sfW);
diffuseColor.rgb *= mix(uTintA, uTintB, sfW);
if (uSurfKind < 0.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.035, 0.03, 0.12), sfFx.w * 0.72);
`;

const GLOW = /* glsl */`
{
  vec3 sfP = vSurfWorld;
  vec3 sfAdd = vec3(0.0);
  float sfFloor = 1.0 - step(0.5, uSurfKind);
  if (sfFx.x > 0.001) sfAdd += sfSunPatch(sfP, mix(uPatchA, uPatchB, sfW)) * sfFx.x * sfFloor;
  if (sfFx.y > 0.001) sfAdd += (sfGrid(sfP) * sfFloor + sfDots(sfP) * 0.4) * sfFx.y;
  if (sfFx.z > 0.001) {
    vec2 cuv = sfFloor > 0.5 ? sfP.xz * 0.22 : vec2(sfP.x + sfP.z, sfP.y) * 0.22;
    float c = sfCaustic(cuv, uSurfTime * 0.6);
    sfAdd += vec3(0.55, 0.95, 1.0) * smoothstep(0.12, 0.5, c) * 0.45 * sfFx.z;
  }
  if (sfFx.w > 0.001 && sfFloor > 0.5) sfAdd += sfStars(sfP, normalize(cameraPosition - sfP)) * sfFx.w * 1.6;
  if (uRingAmt > 0.001) {
    // the wave's bright edge and its trail: only worked out while a wave is crossing the room
    float sfD = distance(sfP, uWipe.xyz);
    float sfRing = exp(-pow((sfD - uWipe.w) / 0.22, 2.0));
    float sfTrail = exp(-pow((sfD - uWipe.w + 0.55) / 0.35, 2.0));
    sfAdd += (uRingColor * sfRing * 2.4 + mix(uNeon[0], uNeon[1], 0.5 + 0.5 * sin(sfD * 3.0)) * sfTrail * 0.7) * uRingAmt;
  }
  outgoingLight += sfAdd;
  if (uFocus.w > 0.001) {
    // a close-up: everything away from the spot loses about a third of its light and colour
    float sfFd = distance(sfP.xz, uFocus.xy);
    float sfF = smoothstep(uFocus.z, uFocus.z * 2.4, sfFd) * uFocus.w;
    float sfL = dot(outgoingLight, vec3(0.3, 0.59, 0.11));
    outgoingLight = mix(outgoingLight, vec3(sfL), sfF * 0.32) * (1.0 - sfF * 0.3);
    outgoingLight += vec3(1.0, 0.72, 0.42) * (1.0 - smoothstep(0.0, uFocus.z * 1.25, sfFd)) * 0.16 * uFocus.w * sfFloor;
  }
}
`;

/**
 * Creates the uniforms the room's floor and walls share.
 * @param {{main: {x: number, y: number, z: number, w: number, h: number}}} windows The main window (the sun patch falls through it).
 */
export function createSurfaceUniforms(windows) {
  const w = windows.main;
  return {
    uWipe: { value: new Vector4(0, 0, 0, 999) },
    uWipeSoft: { value: 0.35 },
    uRingColor: { value: new Color('#ffffff') },
    uRingAmt: { value: 0 },
    uFxA: { value: new Vector4(1, 0, 0, 0) },
    uFxB: { value: new Vector4(1, 0, 0, 0) },
    uPatchA: { value: new Color('#ffcf8a') },
    uPatchB: { value: new Color('#ffcf8a') },
    uNeon: { value: [new Color('#ff4fd8'), new Color('#35e0ff'), new Color('#ffe14d')] },
    uBall: { value: new Vector3(0, 3.6, 0) },
    uWin: { value: new Vector4(w.x, w.y, w.z, w.w) },
    uWinH: { value: w.h },
    uSurfTime: { value: 0 },
    uSurfBeat: { value: 0 },
    uFocus: { value: new Vector4(0, 0, 1.6, 0) },
  };
}

/**
 * Makes a toon material take part in the room's surface effects.
 * @param {import('three').MeshToonMaterial} material
 * @param {object} shared From createSurfaceUniforms.
 * @param {'floor'|'wall'} kind
 * @returns {{tintA: Color, tintB: Color}} The surface's own tints (old vibe, new vibe).
 */
export function patchSurface(material, shared, kind) {
  const own = { uTintA: { value: new Color('#ffffff') }, uTintB: { value: new Color('#ffffff') }, uSurfKind: { value: kind === 'floor' ? 0 : 1 } };
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared, own);
    shader.vertexShader = `varying vec3 vSurfWorld;\n${shader.vertexShader}`.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\nvSurfWorld = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;',
    );
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${PARS}`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${TINT}`)
      .replace('#include <opaque_fragment>', `${GLOW}\n#include <opaque_fragment>`);
  };
  material.customProgramCacheKey = () => 'art-surface';
  return { tintA: own.uTintA.value, tintB: own.uTintB.value };
}
