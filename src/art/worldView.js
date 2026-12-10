/**
 * A view into another world, painted by a shader on a flat pane: the sea in
 * a window, a starfield under a floating piece of ceiling, the street outside
 * the big window that changes with every song. The layers shift against each
 * other as the camera moves, so the pane reads as a hole into somewhere far
 * away, drawn like stacked paper cut-outs.
 *
 * Implements design/art/art-bible.md, "Reference Direction" (a small frame
 * with a big, distant world inside) and "Shape Language" (sharp shapes only
 * inside a world fragment).
 */
import { Color, ShaderMaterial, Vector2 } from 'three';

/** Scene numbers the shader knows. The first six are residents' worlds, the rest are what is outside in each vibe. */
export const WORLD_SCENES = {
  sea: 0, stars: 1, forest: 2, desert: 3, snow: 4, candy: 5,
  meadow: 6, city: 7, deepsea: 8, orbit: 9,
};

const VERT = /* glsl */`
varying vec2 vUv;
varying vec2 vPar;
uniform vec2 uSize;
void main() {
  vUv = uv;
  vec3 camLocal = ( inverse( modelMatrix ) * vec4( cameraPosition, 1.0 ) ).xyz;
  vec3 v = camLocal - position;
  // how far a point one unit behind the pane slides, in uv
  vPar = -( v.xy / max( 0.35, v.z ) ) / uSize;
  gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}
`;

const FRAG = /* glsl */`
varying vec2 vUv;
varying vec2 vPar;
uniform float uScene;
uniform float uScene2;
uniform float uMix;
uniform float uTime;
uniform float uBeat;
uniform float uSeed;
uniform float uDim;
uniform vec3 uTint;

float h1(float n) { return fract(sin(n * 127.1) * 43758.5453); }
float h2(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y);
}
// sRGB-ish hex colours are written as linear values below
vec3 lin(vec3 c) { return pow(c, vec3(2.2)); }
float disc(vec2 p, vec2 c, float r) { return 1.0 - smoothstep(r - 0.006, r + 0.006, length(p - c)); }
float band(float y, float edge) { return 1.0 - smoothstep(edge - 0.004, edge + 0.004, y); }

float starField(vec2 uv, float scale, float seed) {
  vec2 g = uv * scale; vec2 id = floor(g); vec2 f = fract(g) - 0.5;
  float r = h2(id + seed);
  vec2 o = (vec2(h2(id + seed + 3.1), h2(id + seed + 7.7)) - 0.5) * 0.7;
  float tw = 0.6 + 0.4 * sin(uTime * (1.0 + r * 4.0) + r * 50.0);
  return (1.0 - smoothstep(0.0, 0.05 + 0.09 * r, length(f - o))) * step(0.45, r) * tw;
}

float cloud(vec2 p, vec2 c, float s) {
  float d = disc(p, c, 0.07 * s);
  d = max(d, disc(p, c + vec2(0.07, -0.012) * s, 0.052 * s));
  d = max(d, disc(p, c + vec2(-0.07, -0.015) * s, 0.048 * s));
  d = max(d, disc(p, c + vec2(0.02, 0.035) * s, 0.05 * s));
  return d * step(c.y - 0.03 * s, p.y);
}

vec3 sceneSea(vec2 uv, vec2 par) {
  vec3 col = mix(lin(vec3(1.0, 0.93, 0.80)), lin(vec3(0.49, 0.80, 0.95)), smoothstep(0.42, 1.0, uv.y));
  vec2 s = uv + par * 2.5;
  col = mix(col, lin(vec3(1.0, 0.97, 0.80)) * 1.5, disc(s, vec2(0.72, 0.78), 0.085));
  col = mix(col, vec3(1.0), cloud(uv + par * 1.6, vec2(fract(0.25 + uTime * 0.012), 0.80), 1.0) * 0.95);
  for (int i = 0; i < 4; i++) {
    float fi = float(i);
    vec2 p = uv + par * (1.2 - fi * 0.28);
    float y = 0.52 - fi * 0.13 + 0.022 * sin(p.x * (9.0 + fi * 3.0) + uTime * (0.9 + fi * 0.35) + fi * 2.0) + 0.012 * sin(p.x * 23.0 - uTime * 1.7 + fi);
    vec3 c = mix(lin(vec3(0.20, 0.62, 0.80)), lin(vec3(0.44, 0.84, 0.88)), fi / 3.0);
    float m = band(p.y, y);
    col = mix(col, c, m);
    col = mix(col, vec3(1.0), m * (1.0 - band(p.y, y - 0.014)) * 0.9);
  }
  // a small paper boat
  vec2 b = uv + par * 0.9 - vec2(fract(uTime * 0.02 + uSeed) * 1.4 - 0.2, 0.47 + 0.012 * sin(uTime * 1.3));
  float hull = step(abs(b.x), 0.05 - b.y * 0.6) * step(0.0, b.y) * step(b.y, 0.03);
  float sail = step(0.0, b.x) * step(b.x, 0.045 - (b.y - 0.035) * 0.55) * step(0.035, b.y) * step(b.y, 0.115);
  col = mix(col, lin(vec3(1.0, 0.56, 0.42)), hull);
  col = mix(col, vec3(1.0), sail);
  return col;
}

vec3 sceneStars(vec2 uv, vec2 par) {
  vec3 col = mix(lin(vec3(0.16, 0.13, 0.42)), lin(vec3(0.05, 0.06, 0.20)), uv.y);
  col += lin(vec3(0.45, 0.30, 0.75)) * 0.35 * vnoise(uv * 3.0 + par * 3.0 + uSeed);
  col += vec3(1.0, 0.96, 0.84) * 1.6 * starField(uv + par * 4.0, 9.0, 1.0 + uSeed);
  col += vec3(0.75, 0.86, 1.0) * 1.3 * starField(uv + par * 2.5, 15.0, 9.0 + uSeed);
  vec2 p = uv + par * 1.4;
  vec2 pc = vec2(0.30, 0.62);
  float planet = disc(p, pc, 0.13);
  vec3 pcol = mix(lin(vec3(1.0, 0.60, 0.84)), lin(vec3(0.80, 0.42, 0.78)), step(0.0, sin((p.y - pc.y) * 60.0 + (p.x - pc.x) * 9.0)));
  vec2 rp = (p - pc) * mat2(0.92, 0.39, -0.39, 0.92);
  float ring = (1.0 - smoothstep(0.0, 0.012, abs(length(rp * vec2(1.0, 3.6)) - 0.21)));
  float front = step(rp.y, 0.0);
  col = mix(col, lin(vec3(1.0, 0.91, 0.66)) * 1.3, ring * (1.0 - front));
  col = mix(col, pcol, planet);
  col = mix(col, lin(vec3(1.0, 0.91, 0.66)) * 1.3, ring * front);
  // a shooting star now and then
  float t = fract(uTime * 0.11 + uSeed);
  vec2 q = uv + par * 3.0 - vec2(1.1 - t * 6.0, 0.9 - t * 2.4);
  float tail = (1.0 - smoothstep(0.0, 0.012, abs(q.y - q.x * 0.4))) * step(0.0, q.x) * (1.0 - smoothstep(0.0, 0.35, q.x));
  col += vec3(1.0, 0.98, 0.9) * tail * 2.0;
  return col;
}

float treeLine(vec2 p, float base, float scale, float seed) {
  float x = p.x * scale;
  float id = floor(x);
  float f = fract(x) - 0.5;
  float hgt = 0.10 + 0.12 * h1(id + seed);
  // a round crown on a trunk, cut like paper
  float crown = 1.0 - smoothstep(0.0, 0.01, length(vec2(f * 0.9 / scale * 6.0, (p.y - base - hgt) * 1.0)) - (0.05 + 0.03 * h1(id + seed + 5.0)));
  float trunk = step(abs(f), 0.07) * step(p.y, base + hgt);
  return max(crown, trunk);
}

vec3 sceneForest(vec2 uv, vec2 par) {
  vec3 col = mix(lin(vec3(0.99, 0.96, 0.72)), lin(vec3(0.66, 0.88, 0.70)), smoothstep(0.2, 1.0, uv.y));
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 p = uv + par * (2.2 - fi * 0.8);
    float base = 0.50 - fi * 0.17;
    float sway = 0.006 * sin(uTime * 0.8 + fi * 2.0 + p.y * 9.0);
    float m = max(treeLine(p + vec2(sway, 0.0), base, 4.0 + fi * 1.5, fi * 13.0 + uSeed), band(p.y, base + 0.012 * sin(p.x * 14.0 + fi * 4.0)));
    col = mix(col, mix(lin(vec3(0.52, 0.78, 0.60)), lin(vec3(0.16, 0.44, 0.34)), fi / 2.0), m);
  }
  // sun shafts and fireflies
  col += lin(vec3(1.0, 0.95, 0.6)) * 0.12 * smoothstep(0.75, 1.0, sin((uv.x - uv.y * 0.5) * 16.0 + par.x * 8.0));
  for (int i = 0; i < 7; i++) {
    float fi = float(i);
    vec2 c = vec2(h1(fi + uSeed) , 0.15 + 0.5 * h1(fi * 3.0 + uSeed)) + 0.04 * vec2(sin(uTime * 0.7 + fi * 2.1), cos(uTime * 0.9 + fi * 1.3));
    col += lin(vec3(1.0, 0.95, 0.45)) * 2.0 * disc(uv + par * 0.8, c, 0.012) * (0.5 + 0.5 * sin(uTime * 2.0 + fi * 1.7));
  }
  return col;
}

vec3 sceneDesert(vec2 uv, vec2 par) {
  vec3 col = mix(lin(vec3(1.0, 0.80, 0.52)), lin(vec3(1.0, 0.56, 0.42)), smoothstep(0.3, 1.0, uv.y));
  vec2 s = uv + par * 3.0;
  col = mix(col, lin(vec3(1.0, 0.95, 0.72)) * 1.5, disc(s, vec2(0.5, 0.66), 0.16 + 0.006 * sin(uTime * 2.0)));
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 p = uv + par * (1.8 - fi * 0.6);
    float y = 0.46 - fi * 0.15 + 0.07 * sin(p.x * (3.5 + fi * 1.3) + fi * 2.4 + uSeed) + 0.02 * sin(p.x * 11.0 + fi);
    col = mix(col, mix(lin(vec3(0.96, 0.66, 0.38)), lin(vec3(0.80, 0.42, 0.26)), fi / 2.0), band(p.y, y));
  }
  // a cactus on the middle dune
  vec2 c = uv + par * 1.2 - vec2(0.26, 0.30);
  float cactus = step(abs(c.x), 0.028) * step(0.0, c.y) * step(c.y, 0.24);
  cactus = max(cactus, disc(c, vec2(0.0, 0.24), 0.028));
  cactus = max(cactus, step(abs(c.x - 0.06), 0.018) * step(0.09, c.y) * step(c.y, 0.17));
  cactus = max(cactus, step(abs(c.y - 0.10), 0.016) * step(0.0, c.x) * step(c.x, 0.07));
  cactus = max(cactus, step(abs(c.x + 0.055), 0.016) * step(0.12, c.y) * step(c.y, 0.20));
  cactus = max(cactus, step(abs(c.y - 0.13), 0.015) * step(-0.065, c.x) * step(c.x, 0.0));
  col = mix(col, lin(vec3(0.30, 0.56, 0.40)), cactus);
  // heat shimmer lines
  col += vec3(0.08) * step(0.96, sin(uv.y * 90.0 + uTime * 2.0 + sin(uv.x * 9.0)));
  return col;
}

vec3 sceneSnow(vec2 uv, vec2 par) {
  vec3 col = mix(lin(vec3(0.93, 0.97, 1.0)), lin(vec3(0.58, 0.76, 0.95)), smoothstep(0.2, 1.0, uv.y));
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 p = uv + par * (2.4 - fi * 0.8);
    float x = p.x * (2.2 + fi * 0.7) + fi * 0.37 + uSeed;
    float tri = abs(fract(x) - 0.5) * 2.0;
    float peak = 0.34 + (1.0 - tri) * (0.34 - fi * 0.06) * (0.6 + 0.4 * h1(floor(x) + fi * 7.0)) - fi * 0.14;
    float m = band(p.y, peak);
    col = mix(col, mix(lin(vec3(0.62, 0.72, 0.90)), lin(vec3(0.80, 0.88, 0.98)), fi / 2.0), m);
    col = mix(col, vec3(1.0), m * step(peak - 0.05 - 0.02 * sin(p.x * 40.0), p.y));
  }
  col = mix(col, vec3(1.0), band(uv.y + par.y * 0.6, 0.13 + 0.02 * sin(uv.x * 7.0)));
  for (int l = 0; l < 2; l++) {
    float fl = float(l);
    vec2 g = (uv + par * (0.6 + fl)) * (9.0 + fl * 6.0) + vec2(sin(uTime * 0.5 + fl) * 0.4, uTime * (0.7 + fl * 0.4));
    vec2 id = floor(g); vec2 f = fract(g) - 0.5;
    col = mix(col, vec3(1.0), (1.0 - smoothstep(0.05, 0.11, length(f - (vec2(h2(id), h2(id + 4.0)) - 0.5) * 0.6))) * step(0.4, h2(id + 9.0)));
  }
  return col;
}

vec3 sceneCandy(vec2 uv, vec2 par) {
  vec3 col = mix(lin(vec3(1.0, 0.93, 0.80)), lin(vec3(1.0, 0.70, 0.82)), smoothstep(0.2, 1.0, uv.y));
  col = mix(col, vec3(1.0), cloud(uv + par * 2.4, vec2(fract(0.2 + uTime * 0.015), 0.78), 1.2));
  col = mix(col, lin(vec3(1.0, 0.95, 0.98)), cloud(uv + par * 2.0, vec2(fract(0.7 + uTime * 0.01), 0.62), 0.9));
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 p = uv + par * (1.8 - fi * 0.6);
    float y = 0.42 - fi * 0.15 + 0.08 * abs(sin(p.x * (4.0 + fi * 1.5) + fi * 1.9 + uSeed));
    float m = band(p.y, y);
    vec3 c = i == 0 ? lin(vec3(0.72, 0.90, 0.86)) : (i == 1 ? lin(vec3(1.0, 0.82, 0.50)) : lin(vec3(1.0, 0.56, 0.66)));
    col = mix(col, c, m);
    col = mix(col, vec3(1.0), m * step(y - 0.02 - 0.012 * sin(p.x * 50.0), p.y) * 0.9);
  }
  // a lollipop
  vec2 c = uv + par * 1.3 - vec2(0.70, 0.30);
  col = mix(col, vec3(1.0), step(abs(c.x), 0.008) * step(0.0, c.y) * step(c.y, 0.26));
  float pop = disc(c, vec2(0.0, 0.30), 0.085);
  float a = atan(c.y - 0.30, c.x) + length(c - vec2(0.0, 0.30)) * 40.0 - uTime;
  col = mix(col, mix(lin(vec3(1.0, 0.42, 0.56)), vec3(1.0), step(0.0, sin(a * 2.0))), pop);
  return col;
}

vec3 sceneMeadow(vec2 uv, vec2 par) {
  vec3 col = mix(lin(vec3(1.0, 0.90, 0.68)), lin(vec3(0.62, 0.84, 0.96)), smoothstep(0.35, 1.0, uv.y));
  vec2 s = uv + par * 3.0;
  col = mix(col, lin(vec3(1.0, 0.93, 0.66)) * 1.6, disc(s, vec2(0.22, 0.70), 0.10));
  col = mix(col, vec3(1.0), cloud(uv + par * 2.0, vec2(fract(0.55 + uTime * 0.01), 0.80), 1.5));
  col = mix(col, vec3(1.0), cloud(uv + par * 1.7, vec2(fract(0.05 + uTime * 0.016), 0.62), 1.0));
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 p = uv + par * (1.6 - fi * 0.5);
    float y = 0.44 - fi * 0.14 + 0.06 * sin(p.x * (3.0 + fi * 1.2) + fi * 2.0) + 0.015 * sin(p.x * 13.0 + fi);
    col = mix(col, mix(lin(vec3(0.66, 0.86, 0.56)), lin(vec3(0.38, 0.68, 0.42)), fi / 2.0), band(p.y, y));
  }
  // a tiny house with a red roof far away
  vec2 hs = uv + par * 1.1 - vec2(0.68, 0.335);
  col = mix(col, lin(vec3(1.0, 0.97, 0.90)), step(abs(hs.x), 0.035) * step(0.0, hs.y) * step(hs.y, 0.05));
  col = mix(col, lin(vec3(1.0, 0.50, 0.38)), step(abs(hs.x), 0.05 - (hs.y - 0.05) * 1.0) * step(0.05, hs.y) * step(hs.y, 0.10));
  return col;
}

vec3 sceneCity(vec2 uv, vec2 par) {
  vec3 col = mix(lin(vec3(0.60, 0.20, 0.62)), lin(vec3(0.10, 0.07, 0.30)), smoothstep(0.1, 1.0, uv.y));
  col += vec3(1.0) * 1.2 * starField(uv + par * 4.0, 12.0, 3.0) * step(0.5, uv.y);
  vec2 mo = uv + par * 3.0;
  col = mix(col, lin(vec3(1.0, 0.96, 0.84)) * 1.5, disc(mo, vec2(0.78, 0.80), 0.07) * (1.0 - disc(mo, vec2(0.75, 0.82), 0.06)));
  float pulse = exp(-fract(uBeat) * 4.0);
  for (int i = 0; i < 3; i++) {
    float fi = float(i);
    vec2 p = uv + par * (1.8 - fi * 0.6);
    float x = p.x * (5.0 + fi * 2.0) + fi * 0.4;
    float id = floor(x);
    float hgt = 0.26 + 0.34 * h1(id + fi * 11.0) - fi * 0.10;
    float m = band(p.y, hgt) * step(0.06, fract(x));
    col = mix(col, mix(lin(vec3(0.30, 0.16, 0.50)), lin(vec3(0.10, 0.06, 0.22)), fi / 2.0), m);
    vec2 wv = vec2(fract(x) * 4.0, p.y * 22.0);
    float lit = step(0.55, h2(floor(wv) + id * 3.0 + floor(uBeat * 0.5) * step(0.8, h2(floor(wv) + id))));
    float win = step(0.25, fract(wv.x)) * step(fract(wv.x), 0.75) * step(0.3, fract(wv.y)) * step(fract(wv.y), 0.8);
    vec3 wc = mix(lin(vec3(1.0, 0.24, 0.65)), lin(vec3(0.18, 0.89, 0.90)), step(0.5, h1(id + fi)));
    col += wc * m * win * lit * step(p.y, hgt - 0.02) * (0.9 + 1.2 * pulse);
  }
  return col;
}

vec3 sceneDeepsea(vec2 uv, vec2 par) {
  vec3 col = mix(lin(vec3(0.05, 0.22, 0.40)), lin(vec3(0.30, 0.80, 0.82)), smoothstep(0.0, 1.0, uv.y));
  // light shafts from above
  float sh = sin((uv.x + uv.y * 0.35 + par.x * 2.0) * 9.0 + sin(uTime * 0.4) * 1.5) * 0.5 + 0.5;
  col += lin(vec3(0.75, 1.0, 0.95)) * 0.22 * smoothstep(0.55, 1.0, sh) * uv.y;
  // a whale going by, far away
  vec2 w = uv + par * 3.0 - vec2(1.4 - fract(uTime * 0.018 + 0.2) * 2.0, 0.62 + 0.02 * sin(uTime * 0.6));
  float whale = 1.0 - smoothstep(0.0, 0.008, length(w * vec2(1.0, 2.3)) - 0.17);
  whale = max(whale, step(abs(w.y - 0.02 - (w.x - 0.17) * 0.5), 0.02 + (w.x - 0.15) * 0.5) * step(0.15, w.x) * step(w.x, 0.27));
  col = mix(col, lin(vec3(0.10, 0.34, 0.52)), whale * 0.85);
  col = mix(col, lin(vec3(0.75, 0.93, 0.95)), whale * step(w.y, -0.03) * step(-0.13, w.x) * 0.6);
  // fish
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float dir = h1(fi * 3.0) > 0.5 ? 1.0 : -1.0;
    float sp = 0.03 + 0.04 * h1(fi + 1.0);
    vec2 c = vec2(fract(h1(fi) + uTime * sp * dir), 0.15 + 0.6 * h1(fi * 7.0) + 0.02 * sin(uTime * 1.3 + fi));
    vec2 f = (uv + par * (1.0 + fi * 0.2) - c) * vec2(dir, 1.0);
    float body = 1.0 - smoothstep(0.0, 0.006, length(f * vec2(1.0, 1.9)) - 0.032);
    float tail = step(abs(f.y), (-f.x - 0.025) * 0.9) * step(-0.065, f.x) * step(f.x, -0.02);
    vec3 fc = i < 2 ? lin(vec3(1.0, 0.62, 0.30)) : (i < 4 ? lin(vec3(1.0, 0.86, 0.36)) : lin(vec3(1.0, 0.62, 0.78)));
    col = mix(col, fc, max(body, tail));
  }
  // seaweed at the bottom, bubbles
  for (int i = 0; i < 2; i++) {
    float fi = float(i);
    vec2 p = uv + par * (0.9 - fi * 0.4);
    float x = p.x * (9.0 + fi * 4.0);
    float blade = abs(fract(x + 0.12 * sin(p.y * 12.0 + uTime * 1.2 + floor(x))) - 0.5);
    float hgt = 0.12 + 0.22 * h1(floor(x) + fi * 5.0);
    col = mix(col, mix(lin(vec3(0.16, 0.56, 0.50)), lin(vec3(0.07, 0.36, 0.40)), fi), step(blade, 0.16 * (1.0 - p.y / hgt)) * step(p.y, hgt));
  }
  vec2 g = (uv + par * 0.6) * vec2(7.0, 5.0) - vec2(0.0, uTime * 0.5);
  vec2 id = floor(g); vec2 f = fract(g) - 0.5;
  float bub = abs(length(f - (vec2(h2(id), h2(id + 2.0)) - 0.5) * 0.5) - 0.07) ;
  col += vec3(0.8, 1.0, 1.0) * (1.0 - smoothstep(0.0, 0.02, bub)) * step(0.6, h2(id + 5.0)) * 0.7;
  return col;
}

vec3 sceneOrbit(vec2 uv, vec2 par) {
  vec3 col = mix(lin(vec3(0.10, 0.10, 0.34)), lin(vec3(0.03, 0.03, 0.12)), uv.y);
  col += lin(vec3(0.55, 0.40, 0.95)) * 0.3 * vnoise(uv * 2.5 + par * 3.0 + vec2(uTime * 0.01, 0.0));
  col += vec3(1.0, 0.96, 0.84) * 1.8 * starField(uv + par * 4.0 + vec2(uTime * 0.004, 0.0), 10.0, 2.0);
  col += vec3(0.75, 0.90, 1.0) * 1.4 * starField(uv + par * 3.0 + vec2(uTime * 0.007, 0.0), 17.0, 6.0);
  // the home planet turning below
  vec2 e = uv + par * 1.2 - vec2(0.5, -0.62);
  float r = length(e);
  float earth = 1.0 - smoothstep(0.93, 0.94, r);
  float land = step(0.55, vnoise(vec2(atan(e.x, e.y) * 5.0 + uTime * 0.05, r * 14.0)));
  vec3 ec = mix(lin(vec3(0.30, 0.62, 0.92)), lin(vec3(0.50, 0.82, 0.56)), land);
  ec = mix(ec, vec3(1.0), step(0.62, vnoise(vec2(atan(e.x, e.y) * 9.0 - uTime * 0.03, r * 22.0))) * 0.8);
  col = mix(col, ec, earth);
  col += lin(vec3(0.56, 0.91, 1.0)) * (1.0 - smoothstep(0.0, 0.05, abs(r - 0.945))) * 0.9;
  // a crescent moon and a slow comet
  vec2 mo = uv + par * 2.4;
  col = mix(col, lin(vec3(1.0, 0.96, 0.84)) * 1.5, disc(mo, vec2(0.80, 0.78), 0.06) * (1.0 - disc(mo, vec2(0.775, 0.795), 0.052)));
  float t = fract(uTime * 0.07);
  vec2 q = uv + par * 3.0 - vec2(-0.2 + t * 2.2, 0.95 - t * 0.9);
  float tail = (1.0 - smoothstep(0.0, 0.01, abs(q.y + q.x * 0.41))) * step(q.x, 0.0) * (1.0 - smoothstep(0.0, 0.3, -q.x));
  col += lin(vec3(0.56, 0.91, 1.0)) * tail * 2.2;
  return col;
}

vec3 pick(float s, vec2 uv, vec2 par) {
  if (s < 0.5) return sceneSea(uv, par);
  if (s < 1.5) return sceneStars(uv, par);
  if (s < 2.5) return sceneForest(uv, par);
  if (s < 3.5) return sceneDesert(uv, par);
  if (s < 4.5) return sceneSnow(uv, par);
  if (s < 5.5) return sceneCandy(uv, par);
  if (s < 6.5) return sceneMeadow(uv, par);
  if (s < 7.5) return sceneCity(uv, par);
  if (s < 8.5) return sceneDeepsea(uv, par);
  return sceneOrbit(uv, par);
}

void main() {
  vec2 par = clamp(vPar, vec2(-0.6), vec2(0.6)) * 0.12;
  vec3 col = pick(uScene, vUv, par);
  if (uMix > 0.001) {
    // the new view arrives as a circle opening from the middle
    float k = 1.0 - smoothstep(uMix * 1.5 - 0.06, uMix * 1.5, length(vUv - 0.5));
    if (k > 0.001) col = mix(col, pick(uScene2, vUv, par), k);
  }
  col = mix(col, col * uTint, 0.35) * uDim;
  // soft vignette, like looking through glass
  col *= 0.86 + 0.14 * smoothstep(0.75, 0.3, length(vUv - 0.5));
  gl_FragColor = vec4(col, 1.0);
}
`;

/** The time and beat every world view shares. */
export const worldClock = { uTime: { value: 0 }, uBeat: { value: 0 } };

/**
 * A material that paints a world on a flat pane (uv 0..1, facing local +z).
 * @param {keyof typeof WORLD_SCENES} scene
 * @param {{width: number, height: number, seed?: number}} o Pane size in world units.
 */
export function makeWorldView(scene, { width, height, seed = 0 }) {
  return new ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms: {
      ...worldClock,
      uScene: { value: WORLD_SCENES[scene] ?? 0 },
      uScene2: { value: 0 },
      uMix: { value: 0 },
      uSeed: { value: (seed % 97) / 97 },
      uDim: { value: 1 },
      uTint: { value: new Color('#ffffff') },
      uSize: { value: new Vector2(width, height) },
    },
  });
}
