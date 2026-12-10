/**
 * Things that are only in the room while one vibe plays: the little cloud
 * that drifts in through the window and waters the plant on a cozy
 * afternoon, the mirror ball and sweeping lights of the disco night, the
 * jellyfish, fish and seaweed of the sunken room, the planets and shooting
 * stars of zero-g starlight. Each pops in when the vibe's wave reaches it
 * and pops out when the vibe leaves.
 *
 * Implements design/art/art-bible.md, "Mood & Atmosphere" (the element that
 * carries each vibe) and P3 (hand-made and funny before realistic).
 */
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, ConeGeometry, CylinderGeometry, DoubleSide, Group,
  IcosahedronGeometry, Mesh, MeshBasicMaterial, PlaneGeometry, ShaderMaterial, SphereGeometry, TorusGeometry, Vector3,
} from 'three';
import { glow, rng, soft, solid, Spring, toon } from './kit.js';
import { LAYOUT } from './shell.js';
import { PROP_DEFS } from './props.js';

const UV_VERT = /* glsl */`varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const BEAM_FRAG = /* glsl */`
varying vec2 vUv; uniform vec3 uColor; uniform float uOpacity; uniform float uTime;
void main() {
  float side = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x);
  float fall = mix(1.0, 0.25, vUv.y);
  float shimmer = 0.85 + 0.15 * sin(vUv.x * 18.0 + uTime * 0.7);
  gl_FragColor = vec4(uColor, side * fall * shimmer * uOpacity);
}`;

function beamMaterial(color, opacity, clock) {
  return new ShaderMaterial({
    vertexShader: UV_VERT, fragmentShader: BEAM_FRAG, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
    uniforms: { uColor: { value: new Color(color) }, uOpacity: { value: opacity }, uTime: clock.uTime },
  });
}

/** A flat quad between four points (a sheet of light), uv.y = 0 at the first two. */
function sheet(a, b, c, d) {
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array([...a, ...b, ...c, ...d]), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 2));
  g.setIndex([0, 2, 1, 1, 2, 3]);
  return g;
}

function face(parent, y, z, spread, o) {
  for (const s of [-1, 1]) {
    const eye = new Mesh(new SphereGeometry(0.03, 8, 6), new MeshBasicMaterial({ color: o.outlineColor }));
    eye.position.set(s * spread, y, z);
    parent.add(eye);
    const cheek = new Mesh(new SphereGeometry(0.035, 8, 6), new MeshBasicMaterial({ color: '#ff9aa8' }));
    cheek.scale.set(1, 0.6, 0.3);
    cheek.position.set(s * spread * 1.9, y - 0.05, z - 0.01);
    parent.add(cheek);
  }
}

const BUILDERS = {
  /** Cozy: a small cloud comes in through the window, rains on the plant, and goes home. */
  rainCloud({ o, hooks }) {
    const group = new Group();
    const cloud = new Group();
    for (const [x, y, r] of [[0, 0, 0.24], [0.24, -0.03, 0.18], [-0.24, -0.04, 0.17], [0.06, 0.13, 0.17]]) {
      const puff = solid(new SphereGeometry(r, 14, 10), '#ffffff', o);
      puff.position.set(x, y, 0);
      puff.userData.mesh.castShadow = false;
      cloud.add(puff);
    }
    face(cloud, 0.0, 0.23, 0.08, o);
    group.add(cloud);
    const drops = [];
    for (let i = 0; i < 9; i++) {
      const d = new Mesh(new SphereGeometry(0.03, 8, 6), new MeshBasicMaterial({ color: '#8fd6f0' }));
      d.scale.y = 1.8;
      d.visible = false;
      group.add(d);
      drops.push(d);
    }
    const mw = LAYOUT.mainWindow;
    const home = new Vector3(mw.x + 0.5, mw.y + 0.3, mw.z + 0.5);
    const plant = PROP_DEFS.plant;
    const over = new Vector3(plant.at[0] + 0.1, plant.height + 1.0, plant.at[1] + 0.25);
    const CYCLE = 16;
    let watered = -1;
    return {
      group,
      update(t, dt, env) {
        const c = t % CYCLE;
        // 0-4 float over, 4-9 rain, 9-13 float back, 13-16 rest by the window
        const go = c < 4 ? c / 4 : c < 9 ? 1 : c < 13 ? 1 - (c - 9) / 4 : 0;
        const e = go * go * (3 - 2 * go);
        cloud.position.lerpVectors(home, over, e);
        cloud.position.y += Math.sin(t * 1.6) * 0.05 + Math.sin(e * Math.PI) * 0.25;
        const raining = c > 4.3 && c < 8.7;
        const sq = 1 + env.pulse * 0.05 + (raining ? Math.sin(t * 9) * 0.03 : 0);
        cloud.scale.set(1 / sq, sq, 1);
        drops.forEach((d, i) => {
          d.visible = raining;
          if (!raining) return;
          const k = (t * 1.5 + i / drops.length) % 1;
          d.position.set(cloud.position.x + Math.sin(i * 2.4) * 0.22, cloud.position.y - 0.18 - k * 0.95, cloud.position.z + Math.cos(i * 1.9) * 0.08);
        });
        const cycle = Math.floor(t / CYCLE);
        if (c > 7.5 && watered !== cycle) { watered = cycle; hooks.waterPlant(); }
      },
    };
  },

  /** Cozy: slanted sheets of afternoon light from the window to the floor. */
  sunShafts({ clock }) {
    const group = new Group();
    const mw = LAYOUT.mainWindow;
    const L = new Vector3(0.42, -0.62, 0.66).normalize();
    const reach = (p) => { const t = p[1] / -L.y; return [p[0] + L.x * t, 0.02, p[2] + L.z * t]; };
    for (const dx of [-0.75, 0, 0.75]) {
      const top = [mw.x + dx - 0.3, mw.y + mw.h / 2, mw.z + 0.05];
      const top2 = [mw.x + dx + 0.3, mw.y + mw.h / 2, mw.z + 0.05];
      group.add(new Mesh(sheet(top, top2, reach(top), reach(top2)), beamMaterial('#ffd79a', 0.16, clock)));
    }
    return { group, update() {} };
  },

  /** Disco: the mirror ball comes down on its string. */
  mirrorBall({ o, surface, bursts, say }) {
    const group = new Group();
    const geo = new IcosahedronGeometry(0.46, 2).toNonIndexed();
    const n = geo.attributes.position.count;
    const colors = new Float32Array(n * 3);
    const rand = rng(11);
    for (let f = 0; f < n / 3; f++) {
      const v = 0.55 + rand() * 0.9;
      for (let k = 0; k < 3; k++) colors.set([v, v, v * 1.05], (f * 3 + k) * 3);
    }
    geo.setAttribute('color', new BufferAttribute(colors, 3));
    const ball = new Mesh(geo, new MeshBasicMaterial({ vertexColors: true }));
    const line = solid(new SphereGeometry(0.47, 16, 12), '#ffffff', o);
    line.userData.mesh.visible = false; // only its outline is wanted
    const string = new Mesh(new CylinderGeometry(0.012, 0.012, 3, 5), new MeshBasicMaterial({ color: o.outlineColor }));
    string.position.y = 1.72;
    const cap = solid(new CylinderGeometry(0.1, 0.1, 0.1, 12), '#ffd24d', o);
    cap.position.y = 0.47;
    group.add(ball, line, string, cap);
    const at = new Vector3(0, 3.25, -0.5);
    group.position.copy(at);
    const spin = new Spring(0, 14, 3);
    let angle = 0;
    return {
      group, hit: ball,
      poke() {
        spin.kick(22);
        bursts.emit({ at: [at.x, at.y - 0.2, at.z + 0.4], count: 12, glyph: '✦', colors: ['#fff4fb', '#ff3ea5', '#2de2e6'], speed: 2.4, up: 1.2, gravity: 1.5, size: 0.3 });
        say({ id: 'mirrorBall', kind: 'spin' });
        return { id: 'mirrorBall', kind: 'spin' };
      },
      update(t, dt, env) {
        angle += (0.6 + spin.step(dt)) * dt;
        ball.rotation.y = angle;
        group.position.y = at.y + Math.sin(t * 0.8) * 0.04 + env.pulse * 0.03;
        ball.scale.setScalar(1 + env.pulse * 0.04);
        surface.uBall.value.copy(group.position);
      },
    };
  },

  /** Disco: four coloured cones of light sweeping the floor. */
  spotlights({ vibe }) {
    const group = new Group();
    const cones = [];
    const xs = [-4.2, -1.5, 1.5, 4.2];
    xs.forEach((x, i) => {
      const geo = new ConeGeometry(1.2, 5.4, 20, 1, true);
      geo.translate(0, -2.7, 0);
      const mat = new MeshBasicMaterial({ color: new Color(vibe.neon[i % 2]), transparent: true, opacity: 0.11, blending: AdditiveBlending, depthWrite: false, side: DoubleSide });
      const cone = new Mesh(geo, mat);
      cone.position.set(x, 5.2, -1.2);
      group.add(cone);
      cones.push(cone);
    });
    return {
      group,
      update(t, dt, env) {
        cones.forEach((c, i) => {
          c.rotation.z = Math.sin(t * 0.9 + i * 1.6) * 0.5;
          c.rotation.x = 0.25 + Math.cos(t * 0.7 + i * 2.1) * 0.3;
          c.material.opacity = 0.08 + env.pulse * 0.08;
        });
      },
    };
  },

  /** Ocean: three jellyfish pulse their way across the room. */
  jellyfish() {
    const group = new Group();
    const jellies = [];
    const rand = rng(5);
    for (let i = 0; i < 3; i++) {
      const j = new Group();
      const c = ['#ff9ec7', '#ffc4e0', '#c9b8ff'][i];
      const dome = new Mesh(new SphereGeometry(0.26, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(1.15), transparent: true, opacity: 0.82, side: DoubleSide }));
      j.add(dome);
      const skirt = new Mesh(new TorusGeometry(0.25, 0.035, 8, 20), new MeshBasicMaterial({ color: '#fff0f6', transparent: true, opacity: 0.9 }));
      skirt.rotation.x = Math.PI / 2;
      j.add(skirt);
      const arms = [];
      for (let a = 0; a < 5; a++) {
        const arm = new Mesh(new CylinderGeometry(0.018, 0.008, 0.5, 5), new MeshBasicMaterial({ color: c, transparent: true, opacity: 0.8 }));
        arm.geometry.translate(0, -0.25, 0);
        arm.position.set(Math.cos(a * 1.257) * 0.14, 0, Math.sin(a * 1.257) * 0.14);
        j.add(arm);
        arms.push(arm);
      }
      for (const s of [-1, 1]) {
        const eye = new Mesh(new SphereGeometry(0.025, 8, 6), new MeshBasicMaterial({ color: '#2a1f1d' }));
        eye.position.set(s * 0.08, 0.1, 0.22);
        j.add(eye);
      }
      j.scale.setScalar(0.8 + rand() * 0.5);
      group.add(j);
      jellies.push({ j, dome, arms, phase: rand() * 6, cx: -3.5 + i * 3.4, cz: -1.6 + rand() * 1.2, y: 2.5 + rand() * 0.7 });
    }
    return {
      group,
      update(t) {
        for (const q of jellies) {
          const beat = Math.sin(t * 1.6 + q.phase);
          q.j.position.set(q.cx + Math.sin(t * 0.18 + q.phase) * 1.3, q.y + Math.sin(t * 0.8 + q.phase) * 0.2 + Math.max(0, beat) * 0.08, q.cz + Math.cos(t * 0.15 + q.phase) * 0.5);
          q.dome.scale.set(1 - beat * 0.1, 1 + beat * 0.16, 1 - beat * 0.1);
          q.j.rotation.z = Math.sin(t * 0.5 + q.phase) * 0.18;
          q.arms.forEach((a, k) => { a.rotation.z = Math.sin(t * 2 + k + q.phase) * 0.25; a.rotation.x = Math.cos(t * 1.7 + k + q.phase) * 0.25; });
        }
      },
    };
  },

  /** Ocean: a school of small fish swims a loop through the room and out of the missing wall. */
  fishSchool({ o }) {
    const group = new Group();
    const fish = [];
    const rand = rng(8);
    for (let i = 0; i < 12; i++) {
      const f = new Group();
      const c = ['#ff9f43', '#ffd24d', '#ff8fc7', '#fff0f6'][i % 4];
      const body = solid(new SphereGeometry(0.1, 12, 8), c, o);
      body.scale.set(1.4, 0.85, 0.55);
      const tail = solid(new ConeGeometry(0.075, 0.12, 4), c, o);
      tail.rotation.z = -Math.PI / 2;
      tail.position.x = -0.18;
      const eye = new Mesh(new SphereGeometry(0.02, 6, 5), new MeshBasicMaterial({ color: '#2a1f1d' }));
      eye.position.set(0.08, 0.02, 0.05);
      const eye2 = eye.clone();
      eye2.position.z = -0.05;
      f.add(body, tail, eye, eye2);
      f.scale.setScalar(0.8 + rand() * 0.5);
      group.add(f);
      fish.push({ f, tail, off: i * 0.085 + rand() * 0.03, dy: (rand() - 0.5) * 0.7, dr: (rand() - 0.5) * 0.5 });
    }
    return {
      group,
      update(t) {
        for (const q of fish) {
          const a = t * 0.22 + q.off * 2.2;
          const rx = 5.6 + q.dr, rz = 2.3 + q.dr * 0.5;
          const x = Math.cos(a) * rx + 0.6;
          const z = Math.sin(a) * rz - 0.2;
          q.f.position.set(x, 2.35 + q.dy + Math.sin(a * 3 + q.off * 9) * 0.18, z);
          q.f.rotation.y = -Math.atan2(Math.cos(a) * rz, -Math.sin(a) * rx);
          q.tail.rotation.y = Math.sin(t * 9 + q.off * 30) * 0.5;
        }
      },
    };
  },

  /** Ocean: seaweed grows out of the skirting boards. */
  seaweed({ o }) {
    const group = new Group();
    const blades = [];
    const rand = rng(21);
    const spots = [[-5.6, -2.9], [-5.2, -3.0], [-4.9, -2.85], [-0.6, -3.0], [-0.3, -2.95], [3.9, -2.95], [-5.75, 0.6], [-5.7, 1.0], [-5.7, 3.2]];
    spots.forEach(([x, z], i) => {
      const hgt = 0.9 + rand() * 0.9;
      const geo = new CylinderGeometry(0.03, 0.09, hgt, 7, 8);
      geo.translate(0, hgt / 2, 0);
      const blade = soft(geo, i % 2 ? '#3fae8f' : '#2f9c8f', o);
      blade.scale.set(1.6, 1, 0.5);
      blade.position.set(x, 0, z);
      group.add(blade);
      blades.push({ blade, ph: rand() * 6 });
    });
    return {
      group,
      update(t, dt, env) {
        for (const b of blades) {
          const u = b.blade.userData.uniforms;
          u.uTime.value = t;
          u.uBend.value.set(Math.sin(t * 0.9 + b.ph) * 0.22, Math.cos(t * 0.7 + b.ph) * 0.08);
          u.uWobble.value = 0.03;
          u.uWobbleFreq.value = 2.2;
          u.uScaleY.value = 1 + env.pulse * 0.04;
        }
      },
    };
  },

  /** Ocean: shafts of light from the surface far above. */
  godRays({ clock }) {
    const group = new Group();
    [[-4.4, 0.9], [-1.0, 1.3], [2.6, 1.0]].forEach(([x, w], i) => {
      const a = [x - w / 2, 5.6, -2.6], b = [x + w / 2, 5.6, -2.6];
      const c = [x - w / 2 + 1.6, 0.02, 0.4 + i * 0.4], d = [x + w / 2 + 2.2, 0.02, 0.4 + i * 0.4];
      group.add(new Mesh(sheet(a, b, c, d), beamMaterial('#bff6ff', 0.13, clock)));
    });
    return { group, update(t) { group.children.forEach((m, i) => { m.position.x = Math.sin(t * 0.25 + i * 2) * 0.35; }); } };
  },

  /** Starlight: two small planets keep the room company. */
  planets({ o }) {
    const group = new Group();
    const a = solid(new SphereGeometry(0.42, 22, 16), '#ff9ad5', o);
    const band = new Mesh(new TorusGeometry(0.66, 0.05, 8, 40), glow('#ffe9a8', 1.25));
    band.rotation.x = 1.2;
    a.add(band);
    const b = solid(new SphereGeometry(0.24, 18, 12), '#9ad1c8', o);
    for (const [x, y, z, r] of [[0.1, 0.12, 0.17, 0.06], [-0.12, -0.02, 0.19, 0.045], [0.02, -0.14, 0.18, 0.035]]) {
      const crater = new Mesh(new SphereGeometry(r, 8, 6), toon('#7fbdb3'));
      crater.position.set(x, y, z);
      crater.scale.z = 0.3;
      b.add(crater);
    }
    group.add(a, b);
    return {
      group,
      update(t) {
        a.position.set(-3.3 + Math.sin(t * 0.11) * 0.5, 3.15 + Math.sin(t * 0.5) * 0.1, -1.9);
        a.rotation.y = t * 0.3; a.rotation.z = 0.25;
        b.position.set(3.0 + Math.cos(t * 0.14) * 0.7, 2.9 + Math.sin(t * 0.6 + 2) * 0.12, -1.2 + Math.sin(t * 0.14) * 0.5);
        b.rotation.y = -t * 0.4;
      },
    };
  },

  /** Starlight: now and then a shooting star crosses behind everyone. */
  shootingStars() {
    const group = new Group();
    const stars = [0, 1].map((i) => {
      const m = new Mesh(new PlaneGeometry(1.5, 0.07), new ShaderMaterial({
        vertexShader: UV_VERT, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
        uniforms: { uColor: { value: new Color(i ? '#8fe9ff' : '#fff6d6') } },
        fragmentShader: /* glsl */`varying vec2 vUv; uniform vec3 uColor; void main() { float a = pow(vUv.x, 2.5) * smoothstep(0.5, 0.0, abs(vUv.y - 0.5)) * 2.0; gl_FragColor = vec4(uColor * 2.2, a); }`,
      }));
      m.rotation.z = -0.38;
      group.add(m);
      return m;
    });
    return {
      group,
      update(t) {
        stars.forEach((m, i) => {
          const k = ((t * 0.16 + i * 0.55) % 1) * 3.2;
          m.visible = k < 1;
          m.position.set(-6.5 + k * 13 + i * 1.5, 4.1 - k * 2.6 - i * 0.4, -2.95 + i * 0.6);
        });
      },
    };
  },
};

export const SET_PIECES = Object.keys(BUILDERS);

/**
 * Builds one set piece.
 * @param {string} name One of SET_PIECES.
 * @param {object} deps { o, clock, surface, bursts, say, hooks, vibe }
 * @returns {{name: string, group: Group, hit?: Mesh, poke?: Function, at: Vector3, setShown: (on: boolean) => void, update: (t: number, dt: number, env: object) => void}|null}
 */
export function buildSetPiece(name, deps) {
  const build = BUILDERS[name];
  if (!build) return null;
  const piece = build(deps);
  const holder = new Group();
  holder.add(piece.group);
  holder.visible = false;
  const pop = new Spring(0, 110, 12);
  if (piece.hit) piece.hit.userData.artTarget = piece;
  return {
    name, group: holder, hit: piece.hit, poke: piece.poke,
    at: piece.group.position,
    /** Pops the piece in or out. */
    setShown(on) { pop.target = on ? 1 : 0; if (on) holder.visible = true; },
    get shown() { return pop.target > 0.5; },
    update(t, dt, env) {
      if (!holder.visible) return;
      const k = pop.step(dt);
      if (pop.target === 0 && k < 0.02) { holder.visible = false; return; }
      holder.scale.setScalar(Math.max(0.001, k));
      piece.update(t, dt, env);
    },
  };
}
