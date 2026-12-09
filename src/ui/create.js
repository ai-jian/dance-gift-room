/**
 * The creation screen: make your favourite thing one of three ways.
 *   draw    line art on a canvas (the lines and what they enclose become the body)
 *   photo   a picture from the device, cut to a soft blob
 *   shapes  a collage of coloured shapes
 * The result is one square RGBA canvas, transparent where there is no creature.
 *
 * Implements design/game-brief.md, Features: "三选一创造".
 */

const SIZE = 512;
const INKS = ['#2a1f1d', '#ff6b6b', '#ff9f43', '#ffd24d', '#5fbf73', '#4f9dde', '#9b6bdf', '#ff8fc7'];
const BODY_FILLS = ['#fff6e6', '#ffd9de', '#cfeeff', '#fff0a8', '#d9f5d0', '#e7dcff'];
const SHAPES = ['circle', 'square', 'triangle', 'heart', 'star', 'drop', 'eye', 'smile'];
const DEFAULT_NAMES = { draw: '涂涂', photo: '咔嚓', shapes: '拼拼' };

const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

/** Draws a simple face (two eyes, blush, smile). */
export function drawFace(g, cx, cy, s) {
  g.save();
  g.fillStyle = '#2a1f1d';
  for (const k of [-1, 1]) { g.beginPath(); g.ellipse(cx + k * s * 0.55, cy, s * 0.17, s * 0.23, 0, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = '#ffffff';
  for (const k of [-1, 1]) { g.beginPath(); g.arc(cx + k * s * 0.55 + s * 0.06, cy - s * 0.08, s * 0.06, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = 'rgba(255,130,150,0.75)';
  for (const k of [-1, 1]) { g.beginPath(); g.ellipse(cx + k * s * 0.95, cy + s * 0.38, s * 0.2, s * 0.12, 0, 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = '#2a1f1d'; g.lineWidth = s * 0.09; g.lineCap = 'round';
  g.beginPath(); g.arc(cx, cy + s * 0.3, s * 0.24, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  g.restore();
}

function shapePath(g, kind, r) {
  g.beginPath();
  if (kind === 'circle') g.arc(0, 0, r, 0, Math.PI * 2);
  else if (kind === 'square') g.roundRect(-r, -r, r * 2, r * 2, r * 0.22);
  else if (kind === 'triangle') { g.moveTo(0, -r * 1.05); g.lineTo(r, r * 0.8); g.lineTo(-r, r * 0.8); g.closePath(); }
  else if (kind === 'heart') {
    g.moveTo(0, r * 0.9);
    g.bezierCurveTo(-r * 1.5, -r * 0.1, -r * 0.7, -r * 1.2, 0, -r * 0.45);
    g.bezierCurveTo(r * 0.7, -r * 1.2, r * 1.5, -r * 0.1, 0, r * 0.9);
  } else if (kind === 'star') {
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5; const rr = i % 2 ? r * 0.5 : r * 1.05; g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
    g.closePath();
  } else if (kind === 'drop') {
    g.moveTo(0, -r * 1.2);
    g.bezierCurveTo(r * 1.2, r * 0.1, r * 0.8, r, 0, r);
    g.bezierCurveTo(-r * 0.8, r, -r * 1.2, r * 0.1, 0, -r * 1.2);
  }
}

function drawShape(g, s) {
  g.save();
  g.translate(s.x, s.y);
  if (s.kind === 'eye') {
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(0, 0, s.r, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#2a1f1d'; g.beginPath(); g.arc(s.r * 0.12, s.r * 0.08, s.r * 0.55, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(s.r * 0.3, -s.r * 0.15, s.r * 0.18, 0, Math.PI * 2); g.fill();
  } else if (s.kind === 'smile') {
    g.strokeStyle = '#2a1f1d'; g.lineWidth = s.r * 0.28; g.lineCap = 'round';
    g.beginPath(); g.arc(0, -s.r * 0.3, s.r * 0.8, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  } else {
    shapePath(g, s.kind, s.r);
    g.fillStyle = s.color; g.fill();
  }
  g.restore();
}

/** A ready-made doodle, for players in a hurry (and for scripted runs). */
function sampleDoodle() {
  const P = (pts) => pts.map(([x, y]) => ({ x, y }));
  const circle = (cx, cy, rx, ry, a0 = 0, a1 = Math.PI * 2, n = 40) => Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return { x: cx + Math.cos(a) * rx + Math.sin(i * 1.7) * 3, y: cy + Math.sin(a) * ry + Math.cos(i * 2.3) * 3 };
  });
  return [
    { color: '#2a1f1d', width: 10, points: circle(256, 290, 150, 135) },
    { color: '#2a1f1d', width: 10, points: P([[140, 200], [120, 90], [215, 165]]) },
    { color: '#2a1f1d', width: 10, points: P([[372, 200], [392, 90], [297, 165]]) },
    { color: '#2a1f1d', width: 16, points: P([[205, 270], [206, 284]]) },
    { color: '#2a1f1d', width: 16, points: P([[307, 270], [308, 284]]) },
    { color: '#ff6b6b', width: 9, points: circle(256, 318, 26, 20, 0.1 * Math.PI, 0.9 * Math.PI, 12) },
    { color: '#ff8fc7', width: 16, points: P([[160, 325], [178, 328]]) },
    { color: '#ff8fc7', width: 16, points: P([[334, 328], [352, 325]]) },
    { color: '#ff9f43', width: 9, points: P([[230, 215], [256, 200], [282, 215]]) },
  ];
}

function sampleShapes() {
  return [
    { kind: 'square', color: '#4f9dde', x: 256, y: 300, r: 130 },
    { kind: 'triangle', color: '#ff9f43', x: 256, y: 130, r: 95 },
    { kind: 'circle', color: '#ffd24d', x: 120, y: 330, r: 46 },
    { kind: 'circle', color: '#ffd24d', x: 392, y: 330, r: 46 },
    { kind: 'eye', color: '', x: 205, y: 270, r: 30 },
    { kind: 'eye', color: '', x: 307, y: 270, r: 30 },
    { kind: 'smile', color: '', x: 256, y: 340, r: 40 },
  ];
}

/**
 * Mounts the creation screen.
 * @param {HTMLElement} root
 * @param {(result: {method: 'draw'|'photo'|'shapes', picture: HTMLCanvasElement, mask: 'drawing'|'alpha', fill: string, name: string}) => void} onDone
 * @returns {{quick: (method?: string) => void, preview: (method?: string) => void, destroy: () => void}}
 */
export function mountCreate(root, onDone) {
  const state = {
    method: 'draw', ink: INKS[0], width: 10, fill: BODY_FILLS[0],
    strokes: [], shapes: [], selected: -1, shapeColor: INKS[5], photo: null, face: false,
  };
  const wrap = el('div', 'create card');
  wrap.innerHTML = `
    <div class="create-head">
      <h2>先把它做出来</h2>
      <p>你最爱的东西，或者心里最喜欢的小动物。怎么做都行，它会活过来。</p>
    </div>
    <div class="tabs" role="tablist">
      <button data-m="draw" class="tab on">画一画</button>
      <button data-m="photo" class="tab">拍张照</button>
      <button data-m="shapes" class="tab">拼形状</button>
    </div>
    <div class="create-body">
      <div class="board-wrap"><canvas class="board" width="${SIZE}" height="${SIZE}"></canvas><div class="board-hint"></div></div>
      <div class="tools"></div>
    </div>
    <div class="create-foot">
      <label class="name">名字 <input type="text" maxlength="8" value="${DEFAULT_NAMES.draw}" /></label>
      <label class="check"><input type="checkbox" class="face" /> 帮它加上眼睛</label>
      <button class="primary done">做好了</button>
    </div>`;
  root.appendChild(wrap);
  const board = wrap.querySelector('.board');
  const g = board.getContext('2d');
  const tools = wrap.querySelector('.tools');
  const hint = wrap.querySelector('.board-hint');
  const nameInput = wrap.querySelector('.name input');
  const faceBox = wrap.querySelector('.face');
  let nameTouched = false;
  nameInput.addEventListener('input', () => { nameTouched = true; });
  faceBox.addEventListener('change', () => { state.face = faceBox.checked; redraw(); });

  const isEmpty = () => (state.method === 'draw' ? !state.strokes.length : state.method === 'shapes' ? !state.shapes.length : !state.photo);

  /** Paints the creature only (transparent background) into a context. */
  function paint(ctx) {
    ctx.clearRect(0, 0, SIZE, SIZE);
    if (state.method === 'draw') {
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (const s of state.strokes) {
        ctx.strokeStyle = s.color; ctx.lineWidth = s.width;
        ctx.beginPath();
        s.points.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        if (s.points.length === 1) ctx.lineTo(s.points[0].x + 0.1, s.points[0].y);
        ctx.stroke();
      }
    } else if (state.method === 'shapes') {
      for (const s of state.shapes) drawShape(ctx, s);
    } else if (state.photo) {
      ctx.save();
      // soft blob: a superellipse, so the photo reads as a body rather than a rectangle
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const a = (i / 80) * Math.PI * 2;
        const c = Math.cos(a), s = Math.sin(a);
        const r = 205 / Math.pow(Math.abs(c) ** 3.2 + Math.abs(s) ** 3.2, 1 / 3.2);
        ctx.lineTo(256 + c * r, 262 + s * r);
      }
      ctx.closePath();
      ctx.clip();
      const { width: w, height: h } = state.photo;
      const k = Math.max(SIZE / w, SIZE / h);
      ctx.drawImage(state.photo, (SIZE - w * k) / 2, (SIZE - h * k) / 2, w * k, h * k);
      ctx.restore();
    }
    if (state.face && !isEmpty()) drawFace(ctx, 256, state.method === 'photo' ? 250 : 262, 70);
  }

  function redraw() {
    g.clearRect(0, 0, SIZE, SIZE);
    paint(g);
    if (state.method === 'shapes' && state.shapes[state.selected]) {
      const s = state.shapes[state.selected];
      g.save(); g.setLineDash([10, 8]); g.strokeStyle = '#ff8a5c'; g.lineWidth = 4;
      g.beginPath(); g.arc(s.x, s.y, s.r * 1.2 + 6, 0, Math.PI * 2); g.stroke(); g.restore();
    }
    hint.textContent = isEmpty()
      ? { draw: '在这里画。画歪了更可爱。', photo: '选一张照片：你的杯子、玩偶、宠物……', shapes: '点右边的形状，把它们拖到一起。' }[state.method]
      : '';
  }

  function swatches(colors, current, onPick, cls = '') {
    const row = el('div', `swatches ${cls}`);
    for (const c of colors) {
      const b = el('button', `swatch${c === current ? ' on' : ''}`);
      b.style.background = c;
      b.setAttribute('aria-label', c);
      b.addEventListener('click', () => { onPick(c); renderTools(); });
      row.appendChild(b);
    }
    return row;
  }

  function renderTools() {
    tools.innerHTML = '';
    if (state.method === 'draw') {
      tools.appendChild(el('div', 'tool-label', '画笔'));
      tools.appendChild(swatches(INKS, state.ink, (c) => { state.ink = c; }));
      const sizes = el('div', 'row');
      for (const [w, label] of [[6, '细'], [10, '中'], [22, '粗']]) {
        const b = el('button', `chip${state.width === w ? ' on' : ''}`, label);
        b.addEventListener('click', () => { state.width = w; renderTools(); });
        sizes.appendChild(b);
      }
      tools.appendChild(sizes);
      tools.appendChild(el('div', 'tool-label', '身体的颜色'));
      tools.appendChild(swatches(BODY_FILLS, state.fill, (c) => { state.fill = c; board.style.background = c; }));
      const row = el('div', 'row');
      const undo = el('button', 'chip', '撤销');
      undo.addEventListener('click', () => { state.strokes.pop(); redraw(); });
      const clear = el('button', 'chip', '清空');
      clear.addEventListener('click', () => { state.strokes = []; redraw(); });
      const sample = el('button', 'chip', '帮我画一个');
      sample.addEventListener('click', () => { state.strokes = sampleDoodle(); redraw(); });
      row.append(undo, clear, sample);
      tools.appendChild(row);
      tools.appendChild(el('p', 'tool-note', '线条围起来的地方会变成它的身体。'));
    } else if (state.method === 'photo') {
      const pick = el('label', 'file-pick', '选择照片<input type="file" accept="image/*" />');
      pick.querySelector('input').addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const img = new Image();
        img.onload = () => { state.photo = img; redraw(); };
        img.src = URL.createObjectURL(file);
      });
      tools.appendChild(pick);
      tools.appendChild(el('p', 'tool-note', '照片只留在你的浏览器里。接通 V2Fun 后，它会被抠出来、变成真正的 3D 模型；现在先把它吹成一块软软的贴纸。'));
    } else {
      tools.appendChild(el('div', 'tool-label', '形状'));
      const grid = el('div', 'shape-grid');
      for (const kind of SHAPES) {
        const b = el('button', 'shape-btn');
        const c = el('canvas'); c.width = 56; c.height = 56;
        const cg = c.getContext('2d');
        drawShape(cg, { kind, color: state.shapeColor, x: 28, y: 28, r: kind === 'eye' ? 14 : 19 });
        b.appendChild(c);
        b.addEventListener('click', () => {
          const small = kind === 'eye' || kind === 'smile';
          state.shapes.push({ kind, color: state.shapeColor, x: 256 + (state.shapes.length % 3 - 1) * 24, y: 256 + (state.shapes.length % 2) * 20, r: small ? 30 : 90 });
          state.selected = state.shapes.length - 1;
          redraw();
        });
        grid.appendChild(b);
      }
      tools.appendChild(grid);
      tools.appendChild(swatches(INKS.slice(1), state.shapeColor, (c) => {
        state.shapeColor = c;
        if (state.shapes[state.selected]) state.shapes[state.selected].color = c;
        redraw();
      }));
      const row = el('div', 'row');
      const mk = (label, fn) => { const b = el('button', 'chip', label); b.addEventListener('click', () => { fn(); redraw(); }); row.appendChild(b); };
      mk('变大', () => { const s = state.shapes[state.selected]; if (s) s.r = Math.min(220, s.r * 1.18); });
      mk('变小', () => { const s = state.shapes[state.selected]; if (s) s.r = Math.max(12, s.r / 1.18); });
      mk('拿掉', () => { if (state.selected >= 0) { state.shapes.splice(state.selected, 1); state.selected = state.shapes.length - 1; } });
      mk('帮我拼一个', () => { state.shapes = sampleShapes(); state.selected = -1; });
      tools.appendChild(row);
      tools.appendChild(el('p', 'tool-note', '拖动画布上的形状来摆位置。'));
    }
  }

  function setMethod(m) {
    state.method = m;
    for (const t of wrap.querySelectorAll('.tab')) t.classList.toggle('on', t.dataset.m === m);
    board.style.background = m === 'draw' ? state.fill : '#fffaf2';
    if (!nameTouched) nameInput.value = DEFAULT_NAMES[m];
    state.face = m === 'photo';
    faceBox.checked = state.face;
    renderTools();
    redraw();
  }
  for (const t of wrap.querySelectorAll('.tab')) t.addEventListener('click', () => setMethod(t.dataset.m));

  // pointer input
  const pos = (e) => {
    const r = board.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * SIZE, y: ((e.clientY - r.top) / r.height) * SIZE };
  };
  let drag = null;
  board.addEventListener('pointerdown', (e) => {
    board.setPointerCapture(e.pointerId);
    const p = pos(e);
    if (state.method === 'draw') {
      drag = { stroke: { color: state.ink, width: state.width, points: [p] } };
      state.strokes.push(drag.stroke);
    } else if (state.method === 'shapes') {
      let hit = -1;
      state.shapes.forEach((s, i) => { if (Math.hypot(p.x - s.x, p.y - s.y) < s.r * 1.1) hit = i; });
      state.selected = hit;
      if (hit >= 0) drag = { shape: state.shapes[hit], dx: p.x - state.shapes[hit].x, dy: p.y - state.shapes[hit].y };
    }
    redraw();
  });
  board.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const p = pos(e);
    if (drag.stroke) drag.stroke.points.push(p);
    else if (drag.shape) { drag.shape.x = p.x - drag.dx; drag.shape.y = p.y - drag.dy; }
    redraw();
  });
  const end = () => { drag = null; };
  board.addEventListener('pointerup', end);
  board.addEventListener('pointercancel', end);

  function finish() {
    if (isEmpty()) {
      if (state.method === 'draw') state.strokes = sampleDoodle();
      else if (state.method === 'shapes') state.shapes = sampleShapes();
      else { hint.textContent = '先选一张照片，或者换成"画一画"。'; return; }
    }
    const picture = document.createElement('canvas');
    picture.width = SIZE; picture.height = SIZE;
    paint(picture.getContext('2d'));
    onDone({
      method: state.method,
      picture,
      mask: state.method === 'draw' ? 'drawing' : 'alpha',
      fill: state.method === 'draw' ? state.fill : '#fff6e6',
      name: nameInput.value.trim() || DEFAULT_NAMES[state.method],
    });
  }
  wrap.querySelector('.done').addEventListener('click', finish);
  setMethod('draw');

  return {
    /** Fills in a sample and finishes (scripted runs). */
    quick(method = 'draw') {
      setMethod(method === 'photo' ? 'draw' : method);
      finish();
    },
    /** Shows a sample without finishing (screenshots). */
    preview(method = 'draw') {
      setMethod(method);
      if (method === 'shapes') state.shapes = sampleShapes(); else state.strokes = sampleDoodle();
      redraw();
    },
    destroy() { wrap.remove(); },
  };
}
