/**
 * Shared building kit for every place: the triadic palette, procedural
 * canvas textures, cached materials, in-world signs, and `PlaceBuilder`,
 * which collects meshes, colliders, lights and anchor points into the
 * `PlaceDef` the engine consumes (see design/place-contract.md).
 *
 * All coordinates are local to the place: floor at y = 0, metres.
 */
import * as THREE from 'three';

/** Triadic palette: orange (28°), green (148°), violet (268°) + neutrals derived from them. */
export const PAL = {
  orange: { deep: '#573619', mid: '#AE6729', bright: '#F09342', glow: '#FFB370' },
  green: { deep: '#19432D', mid: '#388A5E', bright: '#5CD695', glow: '#80FFBB' },
  violet: { deep: '#311C4A', mid: '#683E98', bright: '#A467E9', glow: '#C999FF' },
  /** Neutrals (art bible N0–N5) plus older aliases. No pure white or black anywhere. */
  n: {
    ink: '#120F15', asphalt: '#252D29', concrete: '#514B58', putty: '#938476', tile: '#B6C3BC', paper: '#EADFD7',
    dusk: '#252D29', slate: '#514B58', sage: '#B6C3BC', plaster: '#938476',
  },
};

export const hueOf = (name) => PAL[name] ?? PAL.violet;
const col = (c) => (c instanceof THREE.Color ? c : new THREE.Color(c));

/* ------------------------------------------------------------------ */
/* Canvas textures                                                     */
/* ------------------------------------------------------------------ */

/** Small deterministic PRNG so textures are identical on every run. */
export function rng(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Makes a repeating texture from a draw callback.
 * @param {number} size canvas size in px (square)
 * @param {(ctx: CanvasRenderingContext2D, size: number) => void} draw
 * @param {[number, number]} [repeat]
 */
export function canvasTexture(size, draw, repeat = [1, 1]) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  draw(ctx, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 8;
  return t;
}

function speckle(ctx, size, r, n, colors, minR = 0.5, maxR = 1.6) {
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = colors[(r() * colors.length) | 0];
    ctx.globalAlpha = 0.15 + r() * 0.5;
    ctx.beginPath();
    ctx.arc(r() * size, r() * size, minR + r() * (maxR - minR), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

/** Texture recipes. Each returns a fresh THREE.Texture; `TEX.x(opts)` */
export const TEX = {
  /** Painted plaster with faint stains. */
  plaster({ base = PAL.n.plaster, stain = PAL.n.slate, seed = 3 } = {}) {
    return canvasTexture(512, (ctx, s) => {
      const r = rng(seed);
      ctx.fillStyle = base; ctx.fillRect(0, 0, s, s);
      speckle(ctx, s, r, 2600, [stain, '#ffffff', base], 0.4, 1.3);
      for (let i = 0; i < 9; i++) {
        const g = ctx.createRadialGradient(r() * s, r() * s, 4, r() * s, r() * s, 90 + r() * 120);
        g.addColorStop(0, 'rgba(0,0,0,0.05)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, s, s);
      }
    });
  },
  /** Square ceramic tiles with grout. `n` tiles across one texture repeat. */
  tiles({ base = PAL.n.paper, grout = PAL.n.slate, n = 6, vary = 0.06, accent = null, accentRate = 0, seed = 5 } = {}) {
    return canvasTexture(512, (ctx, s) => {
      const r = rng(seed); const c = s / n;
      ctx.fillStyle = grout; ctx.fillRect(0, 0, s, s);
      const b = new THREE.Color(base);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
        const k = b.clone().offsetHSL(0, 0, (r() - 0.5) * vary);
        ctx.fillStyle = accent && r() < accentRate ? accent : `#${k.getHexString()}`;
        ctx.fillRect(x * c + 1.5, y * c + 1.5, c - 3, c - 3);
        const g = ctx.createLinearGradient(x * c, y * c, x * c + c, y * c + c);
        g.addColorStop(0, 'rgba(255,255,255,0.10)'); g.addColorStop(1, 'rgba(0,0,0,0.10)');
        ctx.fillStyle = g; ctx.fillRect(x * c + 1.5, y * c + 1.5, c - 3, c - 3);
      }
    });
  },
  /** Speckled terrazzo / worn lino. */
  terrazzo({ base = PAL.n.sage, chips = [PAL.n.paper, PAL.n.slate, PAL.orange.mid, PAL.violet.mid], seed = 7 } = {}) {
    return canvasTexture(512, (ctx, s) => {
      const r = rng(seed);
      ctx.fillStyle = base; ctx.fillRect(0, 0, s, s);
      speckle(ctx, s, r, 1800, chips, 0.8, 3.2);
    });
  },
  /** Poured concrete with form lines. */
  concrete({ base = PAL.n.slate, seed = 11 } = {}) {
    return canvasTexture(512, (ctx, s) => {
      const r = rng(seed);
      ctx.fillStyle = base; ctx.fillRect(0, 0, s, s);
      speckle(ctx, s, r, 4200, ['#000000', '#ffffff', base], 0.3, 1.2);
      ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 2;
      for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(0, (i * s) / 4); ctx.lineTo(s, (i * s) / 4); ctx.stroke(); }
      for (let i = 0; i < 14; i++) {
        ctx.fillStyle = `rgba(0,0,0,${0.03 + r() * 0.05})`;
        ctx.fillRect(r() * s, 0, 6 + r() * 30, s);
      }
    });
  },
  /** Vertical ribbed metal / roller shutter. */
  ribbed({ base = PAL.n.slate, n = 24 } = {}) {
    return canvasTexture(256, (ctx, s) => {
      const w = s / n;
      for (let i = 0; i < n; i++) {
        const g = ctx.createLinearGradient(i * w, 0, i * w + w, 0);
        g.addColorStop(0, '#000'); g.addColorStop(0.5, base); g.addColorStop(1, '#000');
        ctx.fillStyle = g; ctx.fillRect(i * w, 0, w + 1, s);
      }
      ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fillRect(0, 0, s, s);
    });
  },
  /** Wood grain (floorboards run along U). */
  wood({ base = '#7a5a3c', dark = '#3b2a1c', planks = 6, seed = 13 } = {}) {
    return canvasTexture(512, (ctx, s) => {
      const r = rng(seed); const h = s / planks;
      for (let p = 0; p < planks; p++) {
        const k = new THREE.Color(base).offsetHSL(0, 0, (r() - 0.5) * 0.08);
        ctx.fillStyle = `#${k.getHexString()}`; ctx.fillRect(0, p * h, s, h);
        ctx.strokeStyle = dark; ctx.globalAlpha = 0.22; ctx.lineWidth = 1;
        for (let i = 0; i < 14; i++) {
          const y = p * h + r() * h;
          ctx.beginPath(); ctx.moveTo(0, y);
          ctx.bezierCurveTo(s * 0.3, y + (r() - 0.5) * 6, s * 0.6, y + (r() - 0.5) * 6, s, y);
          ctx.stroke();
        }
        ctx.globalAlpha = 0.8; ctx.fillStyle = dark; ctx.fillRect(0, p * h, s, 1.5);
        ctx.fillRect(r() * s, p * h, 1.5, h);
        ctx.globalAlpha = 1;
      }
    });
  },
  /** Faded repeating wallpaper motif. */
  wallpaper({ base = PAL.n.plaster, motif = PAL.green.mid, seed = 17 } = {}) {
    return canvasTexture(256, (ctx, s) => {
      const r = rng(seed);
      ctx.fillStyle = base; ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = motif; ctx.globalAlpha = 0.35; ctx.lineWidth = 2;
      for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
        const cx = x * 64 + (y % 2 ? 32 : 0), cy = y * 64 + 32;
        ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, cy - 26); ctx.lineTo(cx, cy + 26); ctx.stroke();
      }
      ctx.globalAlpha = 1;
      speckle(ctx, s, r, 500, ['#000', '#fff'], 0.3, 1);
    });
  },
  /** Asphalt / roofing felt. */
  asphalt({ base = '#2b2733', seed = 19 } = {}) {
    return canvasTexture(512, (ctx, s) => {
      const r = rng(seed);
      ctx.fillStyle = base; ctx.fillRect(0, 0, s, s);
      speckle(ctx, s, r, 6000, ['#000', '#6a6478', '#1a1722'], 0.4, 1.4);
    });
  },
  /** Grid of lit / unlit windows for distant buildings (use as emissive map too). */
  windows({ cols = 8, rows = 16, lit = 0.28, colors = [PAL.orange.bright, PAL.orange.glow, PAL.green.glow, PAL.violet.glow], dark = '#0b0912', seed = 23 } = {}) {
    return canvasTexture(256, (ctx, s) => {
      const r = rng(seed);
      ctx.fillStyle = dark; ctx.fillRect(0, 0, s, s);
      const cw = s / cols, ch = s / rows;
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        if (r() > lit) continue;
        ctx.fillStyle = colors[(r() * colors.length) | 0];
        ctx.globalAlpha = 0.35 + r() * 0.65;
        ctx.fillRect(x * cw + cw * 0.2, y * ch + ch * 0.25, cw * 0.6, ch * 0.5);
      }
      ctx.globalAlpha = 1;
    });
  },
};

/* ------------------------------------------------------------------ */
/* Materials                                                           */
/* ------------------------------------------------------------------ */

/**
 * Standard material shorthand.
 * @param {object} o color, map, rough, metal, emissive, emissiveIntensity, emissiveMap, transparent, opacity, side
 */
export function mat(o = {}) {
  const m = new THREE.MeshStandardMaterial({
    color: col(o.color ?? '#ffffff'),
    map: o.map ?? null,
    roughness: o.rough ?? 0.85,
    metalness: o.metal ?? 0,
    emissive: col(o.emissive ?? '#000000'),
    emissiveIntensity: o.emissiveIntensity ?? 1,
    emissiveMap: o.emissiveMap ?? null,
    transparent: !!o.transparent || (o.opacity ?? 1) < 1,
    opacity: o.opacity ?? 1,
    side: o.side ?? THREE.FrontSide,
  });
  return m;
}

/** Unlit glowing surface (lamp faces, tubes, screens). `strength` > 1 blooms. */
export function glow(color, strength = 2.2, map = null) {
  const m = new THREE.MeshBasicMaterial({ color: col(color).clone().multiplyScalar(strength), map });
  m.toneMapped = true;
  return m;
}

/* ------------------------------------------------------------------ */
/* Signs                                                               */
/* ------------------------------------------------------------------ */

const FONT = '"PingFang SC","Hiragino Sans GB","Noto Sans SC","Microsoft YaHei",system-ui,sans-serif';

/**
 * Draws text lines to a canvas texture (not repeating).
 * @param {Array<string | {text: string, size?: number, color?: string, weight?: number, font?: string}>} lines
 * @param {object} o w, h (px), bg, color, pad, align ('center'|'left'), border
 */
export function textTexture(lines, o = {}) {
  const w = o.w ?? 512, h = o.h ?? 256;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d');
  if (o.bg) { ctx.fillStyle = o.bg; ctx.fillRect(0, 0, w, h); }
  if (o.border) { ctx.strokeStyle = o.border; ctx.lineWidth = 6; ctx.strokeRect(6, 6, w - 12, h - 12); }
  const items = lines.map((l) => (typeof l === 'string' ? { text: l } : l));
  const total = items.reduce((a, l) => a + (l.size ?? 64) * 1.25, 0);
  let y = (h - total) / 2;
  ctx.textBaseline = 'middle';
  ctx.textAlign = o.align === 'left' ? 'left' : 'center';
  for (const l of items) {
    const size = l.size ?? 64;
    ctx.font = `${l.weight ?? 600} ${size}px ${l.font ?? FONT}`;
    ctx.fillStyle = l.color ?? o.color ?? '#ffffff';
    y += size * 0.625;
    ctx.fillText(l.text, o.align === 'left' ? (o.pad ?? 24) : w / 2, y, w - 2 * (o.pad ?? 24));
    y += size * 0.625;
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/**
 * A flat sign mesh. Faces +Z before rotation.
 * @param {Array} lines see textTexture
 * @param {object} o width, height (metres), lit (true = self-luminous lightbox), strength, plus textTexture options
 */
export function sign(lines, o = {}) {
  const width = o.width ?? 1, height = o.height ?? 0.5;
  const px = 512; const tex = textTexture(lines, { w: px, h: Math.max(64, Math.round((px * height) / width)), ...o });
  const material = o.lit
    ? new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1, 1, 1).multiplyScalar(o.strength ?? 1.6), transparent: !o.bg })
    : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, transparent: !o.bg });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
  m.userData.signTexture = tex;
  return m;
}

/* ------------------------------------------------------------------ */
/* PlaceBuilder                                                        */
/* ------------------------------------------------------------------ */

export const DOOR = { w: 0.9, h: 2.05, wallT: 0.24 };
export const EYE = 1.6;

const boxGeo = new THREE.BoxGeometry(1, 1, 1);
const planeGeo = new THREE.PlaneGeometry(1, 1);

/**
 * Collects everything one place needs. Typical use:
 *   const b = new PlaceBuilder('laundromat');
 *   b.floor(8, 20, mat(...)); b.wall(...); const d = b.doorWall(...);
 *   return b.finish({ env: {...}, door: d, ... });
 */
export class PlaceBuilder {
  constructor(id) {
    this.id = id;
    this.group = new THREE.Group();
    this.group.name = `place:${id}`;
    /** @type {{minX:number,maxX:number,minZ:number,maxZ:number,tag?:string,enabled?:boolean}[]} */
    this.colliders = [];
    this.lights = [];
    this.updaters = [];
  }

  /** Adds any Object3D to the place. Returns it. */
  add(obj) { this.group.add(obj); return obj; }

  /** Adds a walk-blocking axis-aligned rectangle (XZ plane, local coords). */
  collider(minX, maxX, minZ, maxZ, tag) {
    const c = { minX: Math.min(minX, maxX), maxX: Math.max(minX, maxX), minZ: Math.min(minZ, maxZ), maxZ: Math.max(minZ, maxZ), tag, enabled: true };
    this.colliders.push(c);
    return c;
  }

  /**
   * Axis-aligned box. `pos` is the box CENTRE.
   * @param {object} o size [w,h,d], pos [x,y,z], mat, collide (default: true when the box reaches below 1.9 m and is taller than 0.25 m), rotY (visual only; colliders stay axis-aligned), shadow (default true)
   */
  box(o) {
    const [w, h, d] = o.size; const [x, y, z] = o.pos;
    const m = new THREE.Mesh(boxGeo, o.mat);
    m.scale.set(w, h, d); m.position.set(x, y, z);
    if (o.rotY) m.rotation.y = o.rotY;
    m.castShadow = o.shadow ?? true; m.receiveShadow = true;
    this.group.add(m);
    const auto = y - h / 2 < 1.9 && y + h / 2 > 0.25;
    if (o.collide ?? auto) {
      const swap = o.rotY && Math.abs(Math.sin(o.rotY)) > 0.7;
      const hw = (swap ? d : w) / 2, hd = (swap ? w : d) / 2;
      this.collider(x - hw, x + hw, z - hd, z + hd, o.tag);
    }
    return m;
  }

  /** Scales UV repeat on a cloned texture so a pattern keeps its real-world size. */
  static tiled(tex, rx, ry) {
    const t = tex.clone(); t.repeat.set(rx, ry); t.needsUpdate = true; return t;
  }

  /** Horizontal rectangle (floor at y, facing up). Centre (cx, cz). */
  floor(w, d, material, { y = 0, cx = 0, cz = 0 } = {}) {
    const m = new THREE.Mesh(planeGeo, material);
    m.rotation.x = -Math.PI / 2; m.scale.set(w, d, 1); m.position.set(cx, y, cz);
    m.receiveShadow = true;
    return this.add(m);
  }

  /** Horizontal rectangle facing down at height y. */
  ceiling(w, d, material, { y = 2.6, cx = 0, cz = 0 } = {}) {
    const m = new THREE.Mesh(planeGeo, material);
    m.rotation.x = Math.PI / 2; m.scale.set(w, d, 1); m.position.set(cx, y, cz);
    return this.add(m);
  }

  /**
   * Straight wall between two points on the floor plan. Must be axis-aligned
   * (x1 === x2 or z1 === z2). Thickness is centred on the line.
   */
  wall(x1, z1, x2, z2, h, material, { t = DOOR.wallT, y0 = 0, collide = true } = {}) {
    const alongX = Math.abs(z1 - z2) < 1e-6;
    const len = alongX ? Math.abs(x2 - x1) : Math.abs(z2 - z1);
    return this.box({
      size: alongX ? [len, h, t] : [t, h, len],
      pos: [(x1 + x2) / 2, y0 + h / 2, (z1 + z2) / 2],
      mat: material, collide,
    });
  }

  /**
   * A wall with a door-sized hole: the portal doorway of this place.
   * The wall runs along X or Z through `at`; the hole is centred on `at`.
   * @param {object} o
   *   at [x, z]      centre of the doorway on the floor plan
   *   facing         'x+' | 'x-' | 'z+' | 'z-': the direction INTO the room (the door's normal)
   *   span [a, b]    extent of the wall along its axis (world local coords), e.g. [-4, 4]
   *   h              wall height
   *   mat            wall material
   *   w, doorH       opening size (default DOOR)
   * @returns {{position: THREE.Vector3, yaw: number, w: number, h: number}} door anchor (see contract)
   */
  doorWall(o) {
    const w = o.w ?? DOOR.w, dh = o.doorH ?? DOOR.h, t = DOOR.wallT;
    const [ax, az] = o.at; const [a, b] = o.span; const h = o.h;
    const alongX = o.facing[0] === 'z';
    const c = alongX ? ax : az;
    const seg = (from, to, y0, y1) => {
      if (to - from < 1e-3 || y1 - y0 < 1e-3) return;
      const mid = (from + to) / 2, len = to - from;
      this.box({
        size: alongX ? [len, y1 - y0, t] : [t, y1 - y0, len],
        pos: alongX ? [mid, (y0 + y1) / 2, az] : [ax, (y0 + y1) / 2, mid],
        mat: o.mat, collide: y0 < 1.9,
      });
    };
    seg(a, c - w / 2, 0, h); seg(c + w / 2, b, 0, h); // sides
    // lintel (no collider: it is above head height)
    const lint = new THREE.Mesh(boxGeo, o.mat);
    lint.scale.set(alongX ? w : t, h - dh, alongX ? t : w);
    lint.position.set(ax, dh + (h - dh) / 2, az);
    this.group.add(lint);
    const yaw = { 'z+': 0, 'x+': Math.PI / 2, 'z-': Math.PI, 'x-': -Math.PI / 2 }[o.facing];
    const n = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw));
    // anchor sits on the wall's inner face
    return { position: new THREE.Vector3(ax, 0, az).addScaledVector(n, t / 2), yaw, w, h: dh };
  }

  /**
   * Point light with a visible reason to exist. Keep ≤ 6 real lights per place.
   * @param {string} color @param {number} intensity (candela-ish; 1–8 typical) @param {[number,number,number]} pos
   * @param {object} o distance (default 9), decay (default 1.8), shadow (default false)
   */
  point(color, intensity, pos, o = {}) {
    const l = new THREE.PointLight(col(color), intensity, o.distance ?? 9, o.decay ?? 1.8);
    l.position.set(...pos);
    if (o.shadow) { l.castShadow = true; l.shadow.mapSize.set(512, 512); l.shadow.bias = -0.004; l.shadow.radius = 4; }
    this.lights.push(l);
    return this.add(l);
  }

  /** Spot light aimed at `target`. o: angle (rad, default 0.7), penumbra (0.6), distance (12), decay (1.6), shadow. */
  spot(color, intensity, pos, target, o = {}) {
    const l = new THREE.SpotLight(col(color), intensity, o.distance ?? 12, o.angle ?? 0.7, o.penumbra ?? 0.6, o.decay ?? 1.6);
    l.position.set(...pos); l.target.position.set(...target);
    if (o.shadow) { l.castShadow = true; l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -0.0015; l.shadow.radius = 5; }
    this.lights.push(l);
    this.add(l.target);
    return this.add(l);
  }

  /** A glowing tube / panel (emissive geometry only, no light). size [w,h,d], pos centre. */
  lamp(color, size, pos, strength = 2.4) {
    const m = new THREE.Mesh(boxGeo, glow(color, strength));
    m.scale.set(...size); m.position.set(...pos);
    return this.add(m);
  }

  /** Places a sign (see `sign`). pos centre, rotY. */
  sign(lines, o = {}) {
    const s = sign(lines, o);
    s.position.set(...(o.pos ?? [0, 2, 0])); s.rotation.y = o.rotY ?? 0;
    return this.add(s);
  }

  /** Registers a per-frame callback `(dt, t, state) => void`. */
  onUpdate(fn) { this.updaters.push(fn); }

  /**
   * Finishes the place.
   * @param {object} def
   *   env { fog, fogDensity, ambient, ambientGround, ambientIntensity, background }
   *   door  the anchor returned by doorWall()
   *   bounds { minX, maxX, minZ, maxZ }  outer limit the player can never leave
   *   thingSpots  [{ pos: [x,y,z] }]  surfaces where carriable things start (y = top of the surface)
   *   wish  { signPos: [x,y,z], signRotY, spot: [x,y,z] }  where the wish sign hangs and where the thing is offered
   *   resident { pos: [x,0,z], yaw }  where the figure of light appears
   *   extra  anything place-specific
   */
  finish(def) {
    const updaters = this.updaters;
    return {
      id: this.id,
      group: this.group,
      colliders: this.colliders,
      lights: this.lights,
      update(dt, t, state) { for (const f of updaters) f(dt, t, state); },
      ...def,
    };
  }
}
