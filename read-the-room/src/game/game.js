/**
 * Game flow: things you carry, the console sentence, the door's reading,
 * wishes, annexed doorways, the microwave, postcards, and the ending.
 * Rendering lives in engine/world.js; the rules of the reading in reading.js.
 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { PAL, sign } from '../engine/kit.js';
import { readSentence, judgeWish, guessMeaning, DESTINATIONS } from './reading.js';
import { buildThing, buildUnknownThing } from './thingModels.js';
import { createResident, MOTION_FOR_PLACE } from './resident.js';

/** Secondary hue of each place (art bible §2): the strip under the transom pane, the resident's colour. */
const SECONDARY = { home: 'violet', corridor: 'violet', laundromat: 'orange', platform: 'green', konbini: 'green', rooftop: 'orange', unnamed: null };
const SURFACE = { home: 'wood', corridor: 'concrete', laundromat: 'tile', platform: 'tile', konbini: 'lino', rooftop: 'concrete', unnamed: 'concrete' };
const LOCKED_LINE = {
  'bathroom-door': { zh: '浴室的门。里面只是浴室。', en: 'The bathroom door. Only a bathroom behind it.' },
  wardrobe: { zh: '衣柜。里面只有衣服。', en: 'The wardrobe. Only clothes inside.' },
  fridge: { zh: '冰箱在响。它还只是冰箱。', en: 'The fridge hums. It is still only a fridge.' },
  'balcony-door': { zh: '阳台门卡住了。', en: 'The balcony door is stuck.' },
};
const KAITI = '"Kaiti SC","STKaiti","KaiTi",serif';
const HAND = new THREE.Vector3(0.3, -0.3, -0.7);
const _v = new THREE.Vector3();

/**
 * @param {object} deps world, player, hud, audio, v2 (see their modules), content (content.json), places (Map id → PlaceDef)
 */
export function createGame({ world, player, hud, audio, v2, content }) {
  const placeInfo = Object.fromEntries(content.places.map((p) => [p.id, p]));
  const T = content.tuning;
  const home = world.places.get('home');
  const state = {
    started: false, held: null, granted: new Set(), visited: new Set(), hinted: new Set(), touchedConsole: false, seen: new Set(),
    reading: null, readingToken: 0, readingShownUntil: 0, pendingLink: undefined, ended: false, made: 0, heating: false,
  };

  /* ------------------------------------------------------------ doorways */
  const frontDoor = world.addDoorway({ id: 'front', place: home, anchor: home.door, leafColor: '#4b3a33' });
  const placeDoor = {};
  for (const p of world.places.values()) {
    if (p.id === 'home') continue;
    placeDoor[p.id] = world.addDoorway({ id: `door:${p.id}`, place: p, anchor: p.door, leafless: true });
  }
  const annex = {};
  for (const w of content.wishes) {
    const a = home.extra.annex[w.annexVia];
    const d = world.addDoorway({ id: w.annexVia, place: home, anchor: a.anchor, leafColor: a.leafColor, frame: a.frame, swing: w.annexVia === 'fridge' ? 1.9 : -1.9 });
    d.locked = true;
    annex[w.place] = { doorway: d, seam: a.seam, via: w.annexVia };
  }

  /* ------------------------------------------------------------ spots & things */
  /** @type {Array<{place: object, kind: string, index: number, pos: number[], thing: object|null, hit: THREE.Mesh}>} */
  const spots = [];
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const hitGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.36, 10);
  const wishHitGeo = new THREE.BoxGeometry(0.8, 0.7, 0.8);
  function addSpot(place, kind, index, pos) {
    const hit = new THREE.Mesh(kind === 'wish' ? wishHitGeo : hitGeo, hitMat);
    hit.position.set(pos[0], pos[1] + (kind === 'wish' ? 0.3 : 0.17), pos[2]);
    place.group.add(hit);
    const s = { place, kind, index, pos, thing: null, hit };
    hit.userData.act = { type: 'spot', spot: s };
    spots.push(s);
    return s;
  }
  const slots = home.extra.console.slots.map((s, i) => addSpot(home, 'slot', i, s.pos));
  const homeSpots = Object.fromEntries(Object.entries(home.extra.spots).map(([id, pos], i) => [id, addSpot(home, 'spot', i, pos)]));
  const placeSpots = {};
  for (const p of world.places.values()) {
    if (p.id === 'home') continue;
    placeSpots[p.id] = (p.thingSpots ?? []).map((s, i) => addSpot(p, 'spot', i, s.pos));
  }

  /** @type {Array<object>} */
  const things = [];
  function makeThing(def, model) {
    const root = new THREE.Group();
    root.add(model);
    const size = model.userData.size ?? new THREE.Box3().setFromObject(model).getSize(new THREE.Vector3());
    const maxDim = Math.max(size.w ?? size.x, size.h ?? size.y, size.d ?? size.z, 0.05);
    const t = { id: def.id, def, root, model, spot: null, placeId: null, affinity: def.affinity, fit: def.fit, handScale: Math.min(1, 0.2 / maxDim), nameZh: def.nameZh, nameEn: def.nameEn };
    // small or thin things get a generous invisible handle so they are easy to aim at
    const sx = size.w ?? size.x, sy = size.h ?? size.y, sz = size.d ?? size.z;
    const grip = new THREE.Mesh(new THREE.BoxGeometry(Math.max(sx, 0.2), Math.max(sy, 0.16), Math.max(sz, 0.2)), hitMat);
    grip.position.y = Math.max(sy, 0.16) / 2; root.add(grip);
    root.userData.act = { type: 'thing', thing: t };
    things.push(t);
    return t;
  }
  function setDown(t, spot, floorPos) {
    const place = spot ? spot.place : world.current;
    place.group.add(t.root);
    t.root.scale.setScalar(1); t.root.rotation.set(0, t.root.userData.yaw ?? 0, 0);
    if (spot) { t.root.position.set(...spot.pos); spot.thing = t; } else t.root.position.copy(floorPos);
    t.spot = spot ?? null; t.placeId = place.id;
    if (state.held === t) state.held = null;
  }
  function pickUp(t) {
    if (t.spot) t.spot.thing = null;
    t.spot = null; t.placeId = null;
    world.handGroup.add(t.root);
    t.root.position.copy(HAND); t.root.rotation.set(0.1, -0.5, 0.05); t.root.scale.setScalar(t.handScale);
    state.held = t;
  }
  for (const def of content.things) {
    const t = makeThing(def, buildThing(def.id));
    t.root.userData.yaw = def.id === 'umbrella' ? Math.PI / 2 : (things.length * 1.7) % 6.28;
    const spot = def.id === 'keys' ? slots[0] : def.foundIn === 'home' ? homeSpots[def.id] : placeSpots[def.foundIn]?.[0];
    if (spot) setDown(t, spot); else console.warn('no spot for', def.id);
  }

  /* ------------------------------------------------------------ wishes & residents */
  const wishes = {};
  for (const w of content.wishes) {
    const place = world.places.get(w.place);
    if (!place?.wish) continue;
    const info = placeInfo[w.place];
    const mk = (granted) => sign(
      granted ? [{ text: w.grantedLineZh, size: 46, font: KAITI, color: PAL.n.ink }] : [{ text: w.signZh, size: 54, font: KAITI, color: PAL.n.ink }, { text: w.signEn, size: 22, color: PAL.n.concrete }],
      { width: 0.9, height: 0.45, bg: granted ? PAL[info.hue].glow : PAL.n.paper, lit: true, strength: granted ? 1.05 : 1.15, border: PAL[SECONDARY[w.place] ?? 'orange'].bright });
    const board = mk(false);
    board.position.set(...place.wish.signPos); board.rotation.y = place.wish.signRotY ?? 0;
    place.group.add(board);
    const spot = addSpot(place, 'wish', 0, place.wish.spot);
    board.userData.act = { type: 'spot', spot };
    const resident = createResident({ motion: MOTION_FOR_PLACE[w.place] ?? 'idle', color: PAL[SECONDARY[w.place] ?? 'violet'].glow });
    resident.group.position.set(...(place.resident?.pos ?? [0, 0, 0])); resident.group.rotation.y = place.resident?.yaw ?? 0;
    place.group.add(resident.group);
    if (MOTION_FOR_PLACE[w.place] === 'nod-on-bench') {
      // something to sit on: a plain crate where the figure's hips are
      const crate = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.44, 0.38), new THREE.MeshStandardMaterial({ color: PAL.n.asphalt, roughness: 0.8 }));
      crate.position.set(0, 0.22, -0.42); crate.castShadow = true;
      const holder = new THREE.Group(); holder.position.copy(resident.group.position); holder.rotation.y = resident.group.rotation.y;
      holder.add(crate); place.group.add(holder);
      const c = holder.localToWorld(new THREE.Vector3(0, 0, -0.42)).sub(place.group.position);
      place.colliders.push({ minX: c.x - 0.4, maxX: c.x + 0.4, minZ: c.z - 0.4, maxZ: c.z + 0.4, enabled: true });
    }
    wishes[w.place] = { def: w, place, board, spot, resident, mk };
  }
  const refreshPips = () => hud.wishes(content.wishes.map((w) => ({ hue: placeInfo[w.place].hue, granted: state.granted.has(w.place) })));
  refreshPips();

  function hint(id) {
    if (state.hinted.has(id)) return;
    const h = content.lines.hints.find((x) => x.id === id);
    if (h) { state.hinted.add(id); hud.say(h); }
  }

  function grant(wish) {
    const w = wish.def;
    state.granted.add(w.place);
    const fresh = wish.mk(true);
    wish.board.material.dispose(); wish.board.material = fresh.material;
    wish.resident.appear();
    const a = annex[w.place];
    a.doorway.locked = false; a.doorway.link = placeDoor[w.place]; a.seam.visible = true;
    audio.sfx('wish-granted');
    setTimeout(() => audio.sfx('annex'), 2600);
    hud.say([{ zh: w.grantedLineZh, en: w.grantedLineEn }, { zh: w.resident.lineZh, en: '' }], { now: true });
    hint('annexed');
    if (state.granted.size === 1) hint('microwave');
    hint('postcard');
    refreshPips();
    if (v2.live) v2.searchMotions(w.resident.motionQuery).then((m) => loadMotion(wish, m)).catch(() => {});
    else v2.note('motion', `${w.resident.motionQuery.slice(0, 40)} · 本地动作 local`);
  }

  async function loadMotion(wish, motions) {
    const first = motions?.[0]; if (!first || !/\.bvh/i.test(first.uri)) return;
    const { BVHLoader } = await import('three/examples/jsm/loaders/BVHLoader.js');
    new BVHLoader().load(first.url, (bvh) => wish.resident.setClip(bvh), undefined, () => {});
  }

  function offer(thing, wish) {
    if (state.granted.has(wish.def.place)) return;
    const j = judgeWish(thing, wish.def);
    v2.note('rank', `${thing.nameZh} × ${wish.def.signZh} = ${j.score.toFixed(2)}`);
    if (j.verdict === 'granted') grant(wish);
    else { audio.sfx(j.verdict === 'near' ? 'wish-near' : 'wish-far'); hint(j.verdict === 'near' ? 'wish-near' : 'wish-far'); }
  }

  /* ------------------------------------------------------------ the reading */
  const tr = home.extra.transom;
  const paneTarget = new THREE.Color(PAL.orange.mid).multiplyScalar(0.5), stripTarget = new THREE.Color(PAL.n.ink);

  function drawReadingStrip(text, color) {
    const tex = home.extra.console.readingTex; const c = tex.image; const ctx = c.getContext('2d');
    ctx.fillStyle = PAL.n.ink; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let size = 54; ctx.font = `600 ${size}px "PingFang SC","Noto Sans SC",sans-serif`;
    while (ctx.measureText(text).width > c.width - 36 && size > 22) { size -= 3; ctx.font = `600 ${size}px "PingFang SC","Noto Sans SC",sans-serif`; }
    ctx.fillText(text, c.width / 2, c.height / 2 + 2);
    // dot-matrix look
    ctx.fillStyle = PAL.n.ink; for (let y = 0; y < c.height; y += 4) ctx.fillRect(0, y, c.width, 1.2); for (let x = 0; x < c.width; x += 4) ctx.fillRect(x, 0, 1.2, c.height);
    tex.needsUpdate = true;
  }

  function showReading(r, source) {
    const onConsole = slots.map((s) => s.thing).filter(Boolean);
    const dest = placeInfo[r.destination];
    const hue = dest.hue;
    if (r.destination === 'home') { paneTarget.set(PAL.orange.mid).multiplyScalar(0.55); stripTarget.set(PAL.n.ink); }
    else if (r.destination === 'unnamed') { paneTarget.set(PAL.n.paper).multiplyScalar(0.85); stripTarget.set(PAL.n.ink); }
    else { paneTarget.set(PAL[hue].bright).multiplyScalar(1.0); stripTarget.set(PAL[SECONDARY[r.destination]].bright).multiplyScalar(1.15); }
    tr.light.color.set(r.destination === 'unnamed' ? PAL.n.paper : PAL[hue].glow);
    const words = onConsole.map((t) => t.nameZh).join('＋');
    drawReadingStrip(onConsole.length ? `${words} → ${r.pair ? r.pair.readingZh : dest.nameZh}` : '· · ·', r.destination === 'unnamed' ? PAL.n.paper : PAL[hue].glow);
    state.hudReading = {
      words: onConsole.map((t) => ({ zh: t.nameZh })), dest, poem: r.pair?.readingZh,
      bars: r.ranked.slice(0, 3).map((b, i) => ({ nameZh: placeInfo[b.place].nameZh, score: b.score, hue: placeInfo[b.place].hue, top: i === 0 && r.destination !== 'unnamed' })),
      source,
    };
    state.readingShownUntil = world.time + 7;
  }

  function relink(r) {
    const target = r.destination === 'home' ? frontDoor : placeDoor[r.destination];
    if (r.destination === 'unnamed') {
      const first = slots.map((s) => s.thing).find(Boolean);
      if (first) world.places.get('unnamed').extra.setThing(first.model, first.def.hue ?? 'violet');
    }
    if (frontDoor.link === target) { state.pendingLink = undefined; return; }
    frontDoor.wantOpen = false;
    state.pendingLink = target;
  }

  function onConsoleChanged() {
    if (state.started) state.touchedConsole = true;
    const onConsole = slots.map((s) => s.thing).filter(Boolean);
    const token = ++state.readingToken;
    const r = readSentence(onConsole, content);
    state.reading = r;
    const srcLocal = v2.state.mode === 'baked' ? 'V2Fun texts/rankings · 构建时烘焙的分数' : v2.live ? 'V2Fun texts/rankings · 先猜，再确认…' : '本地估计 · 接上 V2Fun 后由 texts/rankings 实时确认';
    showReading(r, srcLocal);
    relink(r);
    audio.sfx(r.pair ? 'reading-secret' : 'reading', { hue: placeInfo[r.destination].hue });
    if (r.empty) hud.say(content.lines.emptyConsole, { now: true });
    else if (r.pair) hint('secret-reading');
    else if (r.destination === 'unnamed') hint('unnamed');
    else if (r.nearTie) hint('near-tie');
    if (!r.empty) hint('open-door');
    if (!v2.live) { if (!r.empty) v2.note('rank', `${onConsole.map((t) => t.nameZh).join('＋')} → ${placeInfo[r.destination].nameZh}`); return; }
    if (r.empty) return;
    // live: V2Fun ranks the places against the sentence; correct the guess if it disagrees
    const query = `Things left by the front door: ${onConsole.map((t) => t.def.caption).join(' ')}`;
    v2.rank(query, DESTINATIONS.map((d) => placeInfo[d].describe)).then((res) => {
      if (token !== state.readingToken || world.current !== home) return;
      const scored = res.filter((x) => x.index >= 0).map((x) => ({ place: DESTINATIONS[x.index], score: x.score }));
      if (!scored.length) return;
      const live = { ...r, ranked: scored };
      if (!r.pair && r.destination !== 'unnamed') live.destination = scored[0].place;
      const changed = live.destination !== r.destination;
      state.reading = live;
      showReading(live, `V2Fun texts/rankings · ${changed ? '已更正' : '已确认'} live`);
      if (changed) { relink(live); audio.sfx('reading', { hue: placeInfo[live.destination].hue }); } else audio.sfx('reading-confirm');
    }).catch(() => showReading(r, 'V2Fun 未应答 · 用本地估计'));
  }

  /* ------------------------------------------------------------ microwave */
  const loader = new GLTFLoader();
  const loadGlb = (url) => new Promise((res, rej) => loader.load(url, (g) => res(g.scene), undefined, rej));
  const mw = home.extra.microwave;
  mw.door.userData.act = { type: 'microwave' };
  const outSpot = addSpot(home, 'spot', 99, mw.out);

  function mwDisplay(text) {
    const c = mw.displayTex.image; const ctx = c.getContext('2d');
    ctx.fillStyle = PAL.n.ink; ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = PAL.green.glow; ctx.font = '600 84px ui-monospace,Menlo,monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(text, c.width / 2, c.height / 2 + 4); mw.displayTex.needsUpdate = true;
  }

  async function heatThought(text) {
    state.heating = true; state.made++;
    const n = state.made; const hueName = ['violet', 'green', 'orange'][n % 3];
    audio.sfx('microwave-start');
    const started = performance.now();
    const tick = setInterval(() => { const s = Math.floor((performance.now() - started) / 1000); mwDisplay(`${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`); }, 500);
    const def = { id: `made-${n}`, nameZh: text.length > 9 ? `${text.slice(0, 8)}…` : text, nameEn: text, caption: text, keywords: [], custom: true, hue: hueName };
    let model = null, how = '';
    try {
      if (!v2.live) throw new Error('offline');
      hud.say({ zh: '微波炉在想这句话。', en: 'The microwave is thinking it over.' }, { now: true });
      const img = await v2.generateImage(`${text}. A single everyday object, centred, whole object in frame, photoreal product shot on a plain neutral background, slightly worn, soft light with a hint of orange and violet.`, { background: 'transparent' });
      const [mesh, cap] = await Promise.all([v2.imageTo3D(img.uri), v2.caption(img.uri).catch(() => ({ caption: text, keywords: [] }))]);
      const scene = await loadGlb(mesh.url);
      const box = new THREE.Box3().setFromObject(scene); const size = box.getSize(new THREE.Vector3());
      const k = 0.26 / Math.max(size.x, size.y, size.z, 1e-3);
      scene.scale.setScalar(k); scene.position.set(-(box.min.x + size.x / 2) * k, -box.min.y * k, -(box.min.z + size.z / 2) * k);
      scene.traverse((o) => { if (o.isMesh) o.castShadow = true; });
      model = new THREE.Group(); model.add(scene);
      def.caption = cap.caption || text; def.keywords = cap.keywords;
      const ranked = await v2.rank(def.caption, DESTINATIONS.map((d) => placeInfo[d].describe));
      const unit = ranked.every((x) => x.score >= 0 && x.score <= 1);
      def.affinity = Object.fromEntries(DESTINATIONS.map((d) => [d, 0.05]));
      ranked.forEach((x, i) => { if (x.index >= 0) def.affinity[DESTINATIONS[x.index]] = unit ? x.score : [0.7, 0.5, 0.35, 0.22, 0.12][i] ?? 0.1; });
      def.fit = {};
      for (const w of content.wishes) {
        const yes = content.things.filter((t) => w.fit[t.id] >= w.threshold).slice(0, 2), no = content.things.filter((t) => w.fit[t.id] < 0.3).slice(0, 2);
        const cands = [def.caption, ...yes.map((t) => t.caption), ...no.map((t) => t.caption)];
        try {
          const rr = await v2.rank(w.query, cands);
          const pos = rr.findIndex((x) => x.index === 0);
          def.fit[w.place] = pos >= 0 && pos <= 1 ? w.threshold + 0.15 : pos === 2 ? w.threshold - 0.05 : 0.15;
        } catch { def.fit[w.place] = 0.15; }
      }
      how = 'V2Fun';
    } catch (err) {
      // offline, or a live step failed: a wrapped stand-in whose meaning is guessed from the words
      const g = guessMeaning(text, content);
      def.affinity = g.affinity; def.fit = g.fit;
      model = buildUnknownThing(PAL[hueName].bright);
      how = v2.live ? `V2Fun 未完成（${String(err.message).slice(0, 40)}）· 用替身` : '离线 · 替身';
      v2.note('generateImage', `${text.slice(0, 30)} · ${how}`);
      await new Promise((r) => setTimeout(r, Math.max(0, 3800 - (performance.now() - started))));
    }
    clearInterval(tick); mwDisplay('03:47');
    audio.sfx('microwave-ding');
    const t = makeThing(def, model);
    if (outSpot.thing) setDown(t, null, _v.set(mw.out[0] + 0.5, 0, mw.out[2] + 0.2).clone()); else setDown(t, outSpot);
    if (world.current !== home) { /* it waits on the counter */ }
    hud.say([{ zh: `叮。「${def.nameZh}」`, en: how === 'V2Fun' ? `Ding. V2Fun says: ${def.caption.slice(0, 70)}` : 'Ding. (offline stand-in: its meaning is guessed from your words)' }], { now: true });
    state.heating = false;
  }

  async function useMicrowave() {
    if (state.heating) { hud.say({ zh: '它还在转。', en: 'It is still turning.' }, { now: true }); return; }
    document.exitPointerLock?.();
    const text = await hud.microwave.ask({
      note: v2.live ? 'V2Fun 实时生成，约需一两分钟' : '离线：会得到一件包着的替身，意思按字面猜',
      suggestions: ['一只生锈的口琴', '没寄出的信', 'a paper boat', '半个西瓜', '停了的手表', 'a red balloon'],
    });
    player.lock();
    if (text) heatThought(text);
  }

  /* ------------------------------------------------------------ postcard */
  function postcard() {
    const src = world.renderer.domElement;
    const W = 1200, H = Math.round((W * src.height) / src.width), pad = 34, foot = 150;
    const c = document.createElement('canvas'); c.width = W + pad * 2; c.height = H + pad + foot;
    const ctx = c.getContext('2d');
    ctx.fillStyle = PAL.n.paper; ctx.fillRect(0, 0, c.width, c.height);
    world.render();
    ctx.drawImage(src, pad, pad, W, H);
    const here = placeInfo[world.current.id];
    const onConsole = slots.map((s) => s.thing).filter(Boolean).map((t) => t.nameZh);
    ctx.fillStyle = PAL.n.ink; ctx.textBaseline = 'top';
    ctx.font = `400 34px "Songti SC","Noto Serif SC",serif`;
    const sentence = world.current === home ? '03:47，家。' : onConsole.length ? `我把 ${onConsole.join('＋')} 留在玄关，门开向了${here.nameZh}。` : `门开向了${here.nameZh}。`;
    ctx.fillText(sentence, pad, H + pad + 22, W - 260);
    ctx.font = `400 19px "PingFang SC",sans-serif`; ctx.fillStyle = PAL.n.concrete;
    ctx.fillText(state.reading?.pair && world.current.id === state.reading.destination ? `「${state.reading.pair.readingZh}」 ${here.nameEn}` : here.nameEn, pad, H + pad + 72, W - 260);
    ctx.fillText(`${state.granted.size} / ${content.wishes.length} 个地方并进了家里`, pad, H + pad + 102);
    ctx.textAlign = 'right'; ctx.fillStyle = PAL.n.ink; ctx.font = `400 30px "Songti SC",serif`;
    ctx.fillText('察言观室', W + pad, H + pad + 24);
    ctx.font = `500 13px ui-monospace,Menlo,monospace`; ctx.fillStyle = PAL.n.concrete;
    ctx.fillText('READ THE ROOM · made with V2Fun', W + pad, H + pad + 68);
    [PAL.orange.bright, PAL.green.bright, PAL.violet.bright].forEach((col, i) => { ctx.fillStyle = col; ctx.fillRect(W + pad - 132 + i * 44, H + pad + 98, 44, 5); });
    audio.sfx('postcard');
    document.exitPointerLock?.();
    hud.postcard.show(c.toDataURL('image/png'), () => player.lock());
    return c;
  }

  /* ------------------------------------------------------------ interaction */
  const ray = new THREE.Raycaster(); ray.far = T.reach;
  const centre = new THREE.Vector2(0, 0);
  let target = null;

  function targets() {
    const list = [];
    const here = world.current;
    for (const t of things) if (t.placeId === here.id) list.push(t.root);
    for (const s of spots) if (s.place === here && !s.thing) list.push(s.hit);
    if (wishes[here.id] && !wishes[here.id].spot.thing) list.push(wishes[here.id].board);
    for (const d of world.doorways) if (d.place === here) for (const h of d.handles) { h.userData.act = { type: 'door', doorway: d }; list.push(h); }
    if (here === home) list.push(mw.door);
    return list;
  }
  function findTarget() {
    ray.setFromCamera(centre, world.camera);
    const hits = ray.intersectObjects(targets(), true);
    for (const h of hits) {
      let o = h.object;
      while (o && !o.userData.act) o = o.parent;
      if (!o) continue;
      const act = o.userData.act;
      if (act.type === 'spot' && !state.held) continue;
      if (act.type === 'door' && act.doorway.leafless && act.doorway.open > 0.5 && h.distance > 1.6) continue;
      // the objective is to walk through this open door: do not offer to close it
      if (act.type === 'door' && (act.doorway.leafless ? act.doorway.link : act.doorway)?.wantOpen && goalNow?.target?.walk && goalNow.target.match(act)) continue;
      targetObj = o;
      return act;
    }
    return findNear();
  }
  const _p = new THREE.Vector3(), _q = new THREE.Vector3(), _w = new THREE.Vector3();
  const actOf = (o) => { while (o && !o.userData.act) o = o.parent; return o?.userData.act ?? null; };
  let goalNow = null, targetObj = null;

  /** What the action key acts on: the aimed-at thing if any, else the nearest one roughly ahead. No aiming needed. */
  function findNear() {
    let best = null, bestObj = null, bestScore = Infinity;
    for (const o of targets()) {
      const act = actOf(o); if (!act) continue;
      if (act.type === 'spot' && !state.held) continue;
      o.getWorldPosition(_p);
      const dx = _p.x - player.position.x, dz = _p.z - player.position.z; const dist = Math.hypot(dx, dz);
      if (dist > T.reach + 0.6) continue;
      let ang = Math.atan2(-dx, -dz) - player.yaw; ang = Math.abs(Math.atan2(Math.sin(ang), Math.cos(ang)));
      if (ang > 1.05 && dist > 0.7) continue;
      let score = ang + dist * 0.35;
      if (act.type === 'door') {
        const real = act.doorway.leafless ? act.doorway.link : act.doorway;
        // closing a door takes deliberate aim, unless closing it is the objective
        if (real?.wantOpen && !(goalNow?.target?.match?.(act) && !goalNow.target.walk)) continue;
      }
      if (goalNow?.target?.match?.(act)) score -= 0.7;
      if (score < bestScore) { bestScore = score; best = act; bestObj = o; }
    }
    targetObj = bestObj;
    return best;
  }

  /** Screen position (px) of a world point, and whether it is in view. */
  function project(pos) {
    _q.copy(pos).applyMatrix4(world.camera.matrixWorldInverse); const behind = _q.z > -0.05;
    _q.copy(pos).project(world.camera);
    return { x: (_q.x * 0.5 + 0.5) * window.innerWidth, y: (-_q.y * 0.5 + 0.5) * window.innerHeight, on: !behind && Math.abs(_q.x) < 0.9 && Math.abs(_q.y) < 0.86 };
  }

  const wantsSomething = (id) => !!wishes[id] && !state.granted.has(id);
  const fits = (t, id) => judgeWish(t, wishes[id].def).verdict === 'granted';
  const homeDist = (t) => Math.hypot(t.root.position.x + home.origin.x - player.position.x, t.root.position.z + home.origin.z - player.position.z);
  let planKey = '', planned = null;
  /**
   * How to send the door to a place that still lacks something: add `thing` to the
   * console, or swap it for `swapWith`. With `only`, plans for that thing alone.
   * @returns {null|{thing: object, swapWith: object|null}}
   */
  function planConsole(only = null) {
    const on = slots.map((s) => s.thing).filter(Boolean);
    const key = `${only?.id}|${on.map((t) => t.id)}|${state.granted.size}`;
    if (key === planKey && planned && (only || (planned.thing.placeId === 'home' && planned.thing.spot?.kind !== 'slot'))) return planned;
    const pool = only ? [only] : things.filter((t) => t.placeId === 'home' && t.spot?.kind !== 'slot').sort((x, y) => homeDist(x) - homeDist(y));
    const good = (list) => wantsSomething(readSentence(list, content).destination);
    let plan = null;
    if (on.length < slots.length) { const t = pool.find((x) => good([...on, x])); if (t) plan = { thing: t, swapWith: null }; }
    if (!plan) for (const t of pool) { const c = on.find((x) => good(on.map((y) => (y === x ? t : y)))); if (c) { plan = { thing: t, swapWith: c }; break; } }
    planKey = key; planned = plan;
    return plan;
  }
  let fitKey = '', fitThing = null;
  /** The nearest thing at home that the place `id` would accept. */
  function suggestFit(id) {
    const key = `${id}|${state.granted.size}`;
    if (key === fitKey && fitThing && fitThing.placeId === 'home') return fitThing;
    fitKey = key; fitThing = things.filter((t) => t.placeId === 'home' && fits(t, id)).sort((x, y) => homeDist(x) - homeDist(y))[0] ?? null;
    return fitThing;
  }

  /**
   * The standing objective for the current situation (texts in content.lines.goals),
   * with the world target the waypoint should point at.
   * @returns {{zh: string, en: string, target: null|{obj?: THREE.Object3D, pos?: THREE.Vector3, label: string, match: (act: object) => boolean}}}
   */
  function currentGoal() {
    const G = content.lines.goals; const here = world.current; const total = content.wishes.length;
    const fmt = (g, vars = {}, target = null) => ({ zh: g.zh.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? ''), en: g.en.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? ''), target });
    if (state.granted.size >= total) return fmt(G.done);
    const destInfo = placeInfo[state.reading?.destination];
    const v = { dest: destInfo?.nameZh ?? '家', destEn: destInfo?.nameEn ?? 'home', thing: state.held?.nameZh, thingEn: state.held?.nameEn, n: total - state.granted.size };
    const doorT = (d, pl, label) => ({ pos: new THREE.Vector3(pl.origin.x + pl.door.position.x, 1.2, pl.origin.z + pl.door.position.z), label, match: (a) => a.type === 'door' && a.doorway === d });
    const thingT = (t) => t && ({ obj: t.root, label: t.nameZh, match: (a) => a.type === 'thing' && a.thing === t });
    const wishWords = (id) => wishes[id].def.signZh.replace(/^这里缺/, '');
    if (here !== home) {
      const back = { ...doorT(placeDoor[here.id], here, '回家的门'), walk: !!placeDoor[here.id].link?.wantOpen };
      const w = wishes[here.id];
      if (!w) return fmt(G['no-wish'], v, back);
      if (state.granted.has(here.id)) return fmt(G['granted-here'], v, back);
      const boardT = { obj: w.board, label: '发光的牌子', match: (a) => (a.type === 'spot' && a.spot === w.spot) || (a.type === 'thing' && a.thing.spot === w.spot) };
      if (state.held) return fmt(G.offer, v, boardT);
      if (!state.seen.has(here.id)) return fmt(G['wish-read'], v, boardT);
      return fmt(G['fetch-away'], { ...v, wish: wishWords(here.id) }, back);
    }
    const front = doorT(frontDoor, home, '大门');
    const freeSlot = slots.find((x) => !x.thing);
    const slotT = (sl) => ({ obj: sl.hit, label: '玄关台', match: (a) => a.type === 'spot' && a.spot.kind === 'slot' });
    const d = state.reading?.destination;
    const throughDoor = () => fmt(frontDoor.wantOpen ? G.walk : G.open, v, { ...front, walk: frontDoor.wantOpen });
    if (state.pendingLink !== undefined && frontDoor.wantOpen) return fmt(G['close-first'], v, front);
    if (state.held) {
      if (wantsSomething(d)) {
        if (!state.seen.has(d)) return throughDoor();
        if (fits(state.held, d)) return fmt(frontDoor.wantOpen ? G['carry-walk'] : G.carry, v, { ...front, walk: frontDoor.wantOpen });
        return fmt(G.drop, { ...v, wish: wishWords(d) });
      }
      const plan = planConsole(state.held);
      if (plan?.swapWith) return fmt(G.swap, { ...v, other: plan.swapWith.nameZh, otherEn: plan.swapWith.nameEn }, thingT(plan.swapWith));
      return fmt(G['to-console'], v, freeSlot ? slotT(freeSlot) : thingT(slots[0].thing));
    }
    if (wantsSomething(d)) {
      if (!state.seen.has(d)) return throughDoor();
      const t = suggestFit(d);
      if (t) return fmt(G.fetch, { ...v, place: placeInfo[d].nameZh, placeEn: placeInfo[d].nameEn, wish: wishWords(d), thing: t.nameZh, thingEn: t.nameEn }, thingT(t));
    }
    const plan = planConsole();
    if (plan) return fmt(state.granted.size ? G['pick-next'] : G.pick, { ...v, thing: plan.thing.nameZh, thingEn: plan.thing.nameEn }, thingT(plan.thing));
    return fmt(G.explore, v);
  }

  /** Points the HUD waypoint at the goal's target: a marker when it is in view, a side arrow when it is not. */
  function updateWaypoint(goal, act) {
    const gt = goal?.target;
    if (!gt || (act && gt.match(act))) { hud.way(null); return; }
    if (gt.obj) gt.obj.getWorldPosition(_w); else _w.copy(gt.pos);
    const dx = _w.x - player.position.x, dz = _w.z - player.position.z; const dist = Math.hypot(dx, dz);
    let ang = Math.atan2(-dx, -dz) - player.yaw; ang = Math.atan2(Math.sin(ang), Math.cos(ang));
    _w.y += 0.35;
    const pr = project(_w);
    if (pr.on && Math.abs(ang) < 1.0) hud.way({ x: pr.x, y: Math.max(90, pr.y), label: gt.label, dist });
    else hud.way({ side: ang > 0 ? 'left' : 'right', label: gt.label, dist });
  }

  function promptFor(a) {
    if (!a) return state.held ? { key: 'Q', zh: `放在地上`, en: `put ${state.held.nameEn} down` } : null;
    if (a.type === 'thing' && state.held && a.thing.spot?.kind === 'wish') return { zh: `放在这里 · ${state.held.nameZh}`, en: 'offer it to this place' };
    if (a.type === 'thing') return state.held ? { zh: `换成 ${a.thing.nameZh}`, en: `swap for ${a.thing.nameEn}` } : { zh: `拿起 ${a.thing.nameZh}`, en: a.thing.nameEn };
    if (a.type === 'spot') {
      const where = a.spot.kind === 'slot' ? '留在玄关台上' : a.spot.kind === 'wish' ? '放在这里' : '放下';
      return { zh: `${where} · ${state.held.nameZh}`, en: a.spot.kind === 'slot' ? 'leave it on the console' : a.spot.kind === 'wish' ? 'offer it to this place' : 'set it down' };
    }
    if (a.type === 'door') {
      const d = a.doorway;
      if (d.locked) return { zh: '看看', en: 'look' };
      const isOpen = (d.leafless ? d.link : d)?.wantOpen;
      return { zh: isOpen ? '关门' : '开门', en: isOpen ? 'close the door' : 'open the door' };
    }
    if (a.type === 'microwave') return { zh: '微波炉 · 热一个念头', en: 'microwave: heat a thought into a thing' };
    return null;
  }

  function afterPlaced(t, spot) {
    audio.sfx('place');
    if (spot?.kind === 'slot') onConsoleChanged();
    if (spot?.kind === 'wish') offer(t, wishes[spot.place.id]);
  }

  function interact() {
    if (!state.started || hud.modal) return;
    const a = target;
    if (!a) return;
    if (a.type === 'thing') {
      const t = a.thing; const spot = t.spot; const floorPos = t.root.position.clone();
      const held = state.held;
      pickUp(t); audio.sfx('pick');
      if (held) { setDown(held, spot, floorPos); afterPlaced(held, spot); }
      else if (spot?.kind === 'slot') onConsoleChanged();
      if (world.current !== home) hint('carry-through'); else if (!held) hint('console');
    } else if (a.type === 'spot' && state.held) {
      const t = state.held; setDown(t, a.spot); afterPlaced(t, a.spot);
    } else if (a.type === 'door') {
      const d = a.doorway;
      if (d.locked) { hud.say(LOCKED_LINE[d.id] ?? { zh: '打不开。', en: 'It will not open.' }, { now: true }); audio.sfx('wish-far'); return; }
      const real = d.leafless ? d.link : d;
      if (!real) return;
      if (real === frontDoor && state.pendingLink !== undefined && !real.wantOpen) { frontDoor.link = state.pendingLink; state.pendingLink = undefined; }
      real.wantOpen = !real.wantOpen;
      audio.sfx(real.wantOpen ? 'door-open' : 'door-close');
    } else if (a.type === 'microwave') useMicrowave();
  }

  function drop() {
    if (!state.held || hud.modal) return;
    const t = state.held;
    const f = _v.set(-Math.sin(player.yaw), 0, -Math.cos(player.yaw));
    const o = world.current.origin;
    const p = new THREE.Vector3(player.position.x - o.x + f.x * 0.75, 0, player.position.z - o.z + f.z * 0.75);
    const b = world.current.bounds;
    if (b) { p.x = THREE.MathUtils.clamp(p.x, b.minX + 0.2, b.maxX - 0.2); p.z = THREE.MathUtils.clamp(p.z, b.minZ + 0.2, b.maxZ - 0.2); }
    setDown(t, null, p); audio.sfx('place');
  }

  /* ------------------------------------------------------------ crossing & arrival */
  player.onCross = (from, to) => {
    if (to.leafless) to.link = from;
    const id = to.place.id;
    audio.sfx('cross'); audio.setPlace(id, { immediate: true });
    if (!state.visited.has(id)) {
      state.visited.add(id);
      const info = placeInfo[id];
      hud.say({ zh: info.arrivalLineZh, en: info.arrivalLineEn }, { now: true });
      if (wishes[id] && !state.granted.has(id)) setTimeout(() => hint('wish-sign'), 5000);
    }
    if (id === 'home' && state.granted.size === content.wishes.length && !state.ended) {
      state.ended = true;
      setTimeout(() => { hud.say(content.lines.ending, { now: true }); audio.sfx('wish-granted'); }, 1200);
    }
  };
  player.onStep = () => audio.sfx('step', { surface: SURFACE[world.current.id] ?? 'concrete' });

  /* ------------------------------------------------------------ input */
  document.addEventListener('keydown', (e) => {
    if (hud.modal || e.repeat) return;
    if (!state.started) return;
    if (/^(Arrow|Space)/.test(e.code)) e.preventDefault();
    if (e.code === 'KeyE' || e.code === 'Space' || e.code === 'Enter' || e.code === 'KeyF') interact();
    else if (e.code === 'KeyQ' || e.code === 'KeyG') drop();
    else if (e.code === 'KeyP') postcard();
    else if (e.code === 'KeyM') audio.setMuted(!audio.muted);
  });
  world.renderer.domElement.addEventListener('mousedown', (e) => {
    if (!state.started || hud.modal || e.button !== 0) return;
    if (player.mouseLook && !player.locked) { player.lock(); return; }
    interact();
  });

  /* ------------------------------------------------------------ frame */
  const game = {
    state, things, slots, frontDoor, placeDoor, annex, wishes, interact, drop, postcard, onConsoleChanged, pickUp, setDown, heatThought,

    /** Current objective and what the action key would act on (read-only, for checks). */
    get goal() { return goalNow; },
    get target() { return target; },

    start() {
      state.started = true; state.visited.add('home');
      player.place(home, home.spawn.x, home.spawn.z, home.spawn.yaw);
      audio.start(); audio.setPlace('home', { immediate: true });
      const r = readSentence(slots.map((s) => s.thing).filter(Boolean), content);
      state.reading = r; showReading(r, v2.state.mode === 'baked' ? 'V2Fun texts/rankings · 构建时烘焙的分数' : v2.live ? 'V2Fun texts/rankings' : '本地估计'); relink(r);
      frontDoor.link = state.pendingLink ?? frontDoor.link; state.pendingLink = undefined;
      state.readingShownUntil = 0;
      hud.say(content.lines.intro);
    },

    update(dt) {
      if (!state.started) return;
      const here = world.current;
      world.state = { player: player.local, placeId: here.id };
      if (state.pendingLink !== undefined && frontDoor.open <= 0.02) { frontDoor.link = state.pendingLink; state.pendingLink = undefined; }
      // transom breathes toward the reading's colour
      const k = 1 - Math.exp(-dt * 5);
      const breathe = state.pendingLink !== undefined ? 0.85 + 0.15 * Math.sin(world.time * 6.3) : 1;
      tr.paneMat.color.lerp(_c.copy(paneTarget).multiplyScalar(breathe), k); tr.stripMat.color.lerp(stripTarget, k);
      for (const s of slots) s.hit.userData.pulse = 1;
      // held thing sways; things with their own life update
      if (state.held) { state.held.root.position.y = HAND.y + Math.sin(player.bob) * 0.012; state.held.root.rotation.y += dt * 0.25; }
      for (const t of things) if (t.placeId === here.id || t === state.held) t.model.userData.update?.(dt, world.time);
      for (const w of Object.values(wishes)) if (w.place === here || frontDoor.link?.place === w.place) w.resident.update(dt, world.time);
      // microwave glow
      mw.light.intensity += ((state.heating ? 3.2 + Math.sin(world.time * 9) * 0.3 : 0.5) - mw.light.intensity) * k;
      mw.door.material.emissiveIntensity = state.heating ? 2.4 : 0.6;
      // audio: the place beyond the front door leaks in
      audio.setDoorOpen(here === home ? frontDoor.open : 0, frontDoor.link?.place.id);
      audio.update(dt);
      // interaction prompt
      const wHere = wishes[here.id];
      if (wHere && !state.seen.has(here.id) && wHere.board.getWorldPosition(_p).distanceTo(player.position) < 3.4) state.seen.add(here.id);
      if (hud.modal) { hud.prompt(null); hud.goal(null); hud.way(null); hud.aim(null); return; }
      goalNow = currentGoal();
      targetObj = null; target = findTarget(); hud.prompt(promptFor(target));
      if (target && targetObj) { targetObj.getWorldPosition(_w); const pr = project(_w); hud.aim(pr.on ? pr : null); } else hud.aim(null);
      hud.goal(goalNow, content.wishes.filter((w) => state.seen.has(w.place)).map((w) => ({ place: placeInfo[w.place].nameZh, wish: w.signZh.replace(/^这里缺/, ''), granted: state.granted.has(w.place) })));
      updateWaypoint(goalNow, target);
      // reading banner: near the console, or just after a change
      const nearConsole = here === home && player.local.z > -0.6;
      hud.reading((nearConsole || world.time < state.readingShownUntil) && here === home ? state.hudReading : null);
    },
  };
  const _c = new THREE.Color();
  return game;
}
