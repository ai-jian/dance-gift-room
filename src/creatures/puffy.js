/**
 * Turns a flat picture into a "puffy sticker" body: the picture's silhouette
 * is inflated like a balloon and the picture itself becomes the texture.
 * This is the local stand-in for V2Fun image-to-3D, and it means the player's
 * own drawing, photo or shape collage is what ends up dancing.
 *
 * Implements design/game-brief.md, Features: "孵化 … 生成鼓鼓的立体身体".
 */
import { BufferGeometry, CanvasTexture, Float32BufferAttribute, SRGBColorSpace } from 'three';

const ALPHA_MIN = 40;

/** Reads a canvas into an N x N boolean grid of "painted" cells. */
function sampleAlpha(canvas, N) {
  const c = document.createElement('canvas');
  c.width = N; c.height = N;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(canvas, 0, 0, N, N);
  const px = g.getImageData(0, 0, N, N).data;
  const on = new Uint8Array(N * N);
  for (let i = 0; i < N * N; i++) on[i] = px[i * 4 + 3] > ALPHA_MIN ? 1 : 0;
  return on;
}

function dilate(on, N, times) {
  let cur = on;
  for (let t = 0; t < times; t++) {
    const next = new Uint8Array(cur);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      if (cur[y * N + x]) continue;
      if ((x > 0 && cur[y * N + x - 1]) || (x < N - 1 && cur[y * N + x + 1]) || (y > 0 && cur[(y - 1) * N + x]) || (y < N - 1 && cur[(y + 1) * N + x])) next[y * N + x] = 1;
    }
    cur = next;
  }
  return cur;
}

/** Strokes plus everything they enclose (flood fill from the border marks the outside). */
function fillEnclosed(strokes, N) {
  const outside = new Uint8Array(N * N);
  const stack = [];
  const push = (x, y) => {
    if (x < 0 || y < 0 || x >= N || y >= N) return;
    const i = y * N + x;
    if (outside[i] || strokes[i]) return;
    outside[i] = 1; stack.push(i);
  };
  for (let k = 0; k < N; k++) { push(k, 0); push(k, N - 1); push(0, k); push(N - 1, k); }
  while (stack.length) {
    const i = stack.pop();
    const x = i % N, y = (i - x) / N;
    push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1);
  }
  const inside = new Uint8Array(N * N);
  for (let i = 0; i < N * N; i++) inside[i] = outside[i] ? 0 : 1;
  return inside;
}

/** Keeps the cell border empty so the silhouette always has a rim. */
function clearBorder(on, N) {
  for (let k = 0; k < N; k++) { on[k] = 0; on[(N - 1) * N + k] = 0; on[k * N] = 0; on[k * N + N - 1] = 0; }
  return on;
}

/** Distance (in cells) from each inside cell to the nearest outside cell. */
function distanceField(on, N) {
  const d = new Float32Array(N * N);
  const BIG = 1e6, D = Math.SQRT2;
  for (let i = 0; i < N * N; i++) d[i] = on[i] ? BIG : 0;
  const at = (x, y) => (x < 0 || y < 0 || x >= N || y >= N ? 0 : d[y * N + x]);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x;
    if (!d[i]) continue;
    d[i] = Math.min(d[i], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + D, at(x + 1, y - 1) + D);
  }
  for (let y = N - 1; y >= 0; y--) for (let x = N - 1; x >= 0; x--) {
    const i = y * N + x;
    if (!d[i]) continue;
    d[i] = Math.min(d[i], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + D, at(x - 1, y + 1) + D);
  }
  return d;
}

/**
 * Builds the body.
 * @param {HTMLCanvasElement} picture Square canvas; transparent where there is no creature.
 * @param {object} opts
 * @param {'alpha'|'drawing'} opts.mask 'alpha': the painted area is the body. 'drawing': line art;
 *   the body is the lines plus everything they enclose.
 * @param {string} [opts.fill] Body colour painted under line art.
 * @param {{grid: number, height: number, thickness: number, rimPixels: number, minFill: number}} cfg `config.puffy`
 * @returns {{geometry: BufferGeometry, height: number, halfWidthAt: (y: number) => number,
 *   map: CanvasTexture, color: string, stats: {aspect: number, fill: number}}}
 */
export function buildPuffy(picture, opts, cfg) {
  const N = cfg.grid;
  let on = sampleAlpha(picture, N);
  if (opts.mask === 'drawing') {
    let filled = fillEnclosed(dilate(on, N, 1), N);
    const count = (a) => a.reduce((s, v) => s + v, 0);
    // open scribbles enclose nothing: thicken the lines until there is a body
    for (let grow = 2; count(filled) < cfg.minFill * N * N && grow <= 8; grow += 2) filled = fillEnclosed(dilate(on, N, grow), N);
    on = filled;
  }
  on = clearBorder(dilate(on, N, 1), N);
  if (!on.some((v) => v)) { // empty picture: a plain round body
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) on[y * N + x] = Math.hypot(x - N / 2, y - N / 2) < N * 0.36 ? 1 : 0;
  }
  const dist = distanceField(on, N);

  // bounding box in cells
  let x0 = N, x1 = 0, y0 = N, y1 = 0, cells = 0;
  const rowMin = new Int16Array(N).fill(N), rowMax = new Int16Array(N).fill(-1);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    if (!on[y * N + x]) continue;
    cells++;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    rowMin[y] = Math.min(rowMin[y], x); rowMax[y] = Math.max(rowMax[y], x);
  }
  const w = x1 - x0 + 1, h = y1 - y0 + 1;
  const scale = Math.min(cfg.height / h, (cfg.height * 1.25) / w);
  const height = h * scale;
  const cx = (x0 + x1 + 1) / 2;
  const thick = cfg.thickness * Math.min(1, (Math.min(w, h) * scale) / (cfg.height * 0.6));

  // vertices: one per inside cell, front then back
  const index = new Int32Array(N * N).fill(-1);
  const pos = [], uv = [];
  let n = 0;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x;
    if (!on[i]) continue;
    index[i] = n++;
    const u = Math.min(1, Math.max(0, (dist[i] - 1) / cfg.rimPixels));
    pos.push((x + 0.5 - cx) * scale, (y1 + 0.5 - y) * scale, thick * Math.sqrt(1 - (1 - u) * (1 - u)));
    uv.push((x + 0.5) / N, 1 - (y + 0.5) / N);
  }
  // soften the stair-stepped rim
  for (let pass = 0; pass < 4; pass++) {
    const copy = pos.slice();
    for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) {
      const i = y * N + x;
      if (!on[i] || dist[i] > 2.5) continue;
      let sx = 0, sy = 0, c = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const j = (y + dy) * N + x + dx;
        if (!on[j] || dist[j] > 2.5) continue;
        sx += copy[index[j] * 3]; sy += copy[index[j] * 3 + 1]; c++;
      }
      pos[index[i] * 3] = sx / c; pos[index[i] * 3 + 1] = sy / c;
    }
  }
  const front = pos.length / 3;
  for (let k = 0; k < front; k++) { pos.push(pos[k * 3], pos[k * 3 + 1], -pos[k * 3 + 2]); uv.push(uv[k * 2], uv[k * 2 + 1]); }

  const tris = [];
  const tri = (a, b, c) => { tris.push(a, b, c); tris.push(a + front, c + front, b + front); };
  for (let y = 0; y < N - 1; y++) for (let x = 0; x < N - 1; x++) {
    const a = index[y * N + x], b = index[y * N + x + 1], c = index[(y + 1) * N + x], d = index[(y + 1) * N + x + 1];
    const k = (a >= 0) + (b >= 0) + (c >= 0) + (d >= 0);
    if (k === 4) { tri(a, c, d); tri(a, d, b); }
    else if (k === 3) {
      if (a < 0) tri(b, c, d);
      else if (b < 0) tri(a, c, d);
      else if (c < 0) tri(a, d, b);
      else tri(a, c, b);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(pos, 3));
  geometry.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  geometry.setIndex(tris);
  geometry.computeVertexNormals();

  // texture: body colour under line art, or the picture as it is
  const size = 512;
  const tex = document.createElement('canvas');
  tex.width = size; tex.height = size;
  const g = tex.getContext('2d', { willReadFrequently: true });
  g.fillStyle = opts.fill ?? '#fff6e6';
  g.fillRect(0, 0, size, size);
  g.drawImage(picture, 0, 0, size, size);
  const map = new CanvasTexture(tex);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;

  // average colour of the body (limbs can match it)
  const small = document.createElement('canvas');
  small.width = N; small.height = N;
  const sg = small.getContext('2d', { willReadFrequently: true });
  sg.drawImage(tex, 0, 0, N, N);
  const px = sg.getImageData(0, 0, N, N).data;
  let r = 0, gg = 0, b = 0, c = 0;
  for (let i = 0; i < N * N; i++) if (on[i]) { r += px[i * 4]; gg += px[i * 4 + 1]; b += px[i * 4 + 2]; c++; }
  const hex = (v) => Math.round(v / Math.max(1, c)).toString(16).padStart(2, '0');

  return {
    geometry,
    height,
    map,
    color: `#${hex(r)}${hex(gg)}${hex(b)}`,
    stats: { aspect: w / h, fill: cells / (w * h) },
    halfWidthAt(y) {
      const row = Math.round(y1 - y / scale);
      const lo = Math.max(y0, Math.min(y1, row));
      if (rowMax[lo] < 0) return (w * scale) / 2 * 0.7;
      return Math.max(0.12, Math.max(cx - rowMin[lo], rowMax[lo] + 1 - cx) * scale);
    },
  };
}
