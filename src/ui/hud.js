/**
 * The DOM layer over the 3D room: speech bubbles that follow creatures, the
 * goal chip, shared-room chips, banners, toasts, the beat bar, choice cards and
 * the V2Fun call log. Display only: it reports clicks through promises and
 * callbacks and never changes game state itself.
 */
import { Vector3 } from 'three';

const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
/** Escapes text for use inside innerHTML. */
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/**
 * @param {HTMLElement} root Overlay container.
 * @param {{project: (v: Vector3) => {x: number, y: number, visible: boolean}}} stage
 * @param {{t: (key: string, vars?: object) => string}} i18n Player-facing text.
 */
export function createHud(root, stage, { t }) {
  const layer = el('div', 'hud');
  layer.innerHTML = `
    <div class="topleft">
      <div class="clock chip-card" hidden></div>
      <div class="roominfo" hidden></div>
    </div>
    <button class="jukebox" hidden></button>
    <div class="banner" hidden><div class="banner-main"></div><div class="banner-sub"></div></div>
    <div class="toasts"></div>
    <div class="follow"></div>
    <div class="v2log"><button class="v2log-head"></button><ol class="v2log-list" hidden></ol></div>`;
  root.appendChild(layer);
  const q = (s) => layer.querySelector(s);
  const follow = q('.follow');
  const tracked = [];
  const tmp = new Vector3();
  let bannerToken = 0;

  const v2 = { entries: [], mode: 'mock' };
  function renderLog() {
    const done = v2.entries.filter((e) => e.status !== 'running').length;
    const running = v2.entries.find((e) => e.status === 'running');
    q('.v2log-head').innerHTML = `<b>V2Fun</b> ${esc(t(`v2.head.${v2.mode === 'real' ? 'real' : 'mock'}`))} · ${esc(t('v2.calls', { n: done }))}${running ? ` · <i>${esc(t(`v2.${running.name}`))}…</i>` : ''}`;
    q('.v2log-list').innerHTML = v2.entries.slice(-9).map((e) => `<li class="${e.status}"><span>${esc(t(`v2.${e.name}`))}</span><code>${esc(e.endpoint)}</code><em class="via-${e.via}">${e.status === 'running' ? '…' : esc(t(`v2.via.${e.via}`))}</em></li>`).join('');
  }
  q('.v2log-head').addEventListener('click', () => { q('.v2log-list').hidden = !q('.v2log-list').hidden; });
  renderLog();

  return {
    layer,
    /** Adds a full-screen or floating panel and returns it. */
    panel(cls, html) { const p = el('div', cls, html); root.appendChild(p); return p; },

    /** Sets the goal chip, top left (null hides it). */
    setGoal(text) { q('.clock').hidden = !text; q('.clock').textContent = text ?? ''; },

    /**
     * Shows the shared-room chips under the goal: connection, today's hottest move, the player's own move.
     * @param {{html: string}[]|null} lines Each line is trusted HTML built by the caller (null hides them).
     */
    setRoom(lines) {
      const box = q('.roominfo');
      box.hidden = !lines;
      box.innerHTML = (lines ?? []).map((l) => `<div class="chip-card">${l.html}</div>`).join('');
    },

    /**
     * Shows or hides the jukebox button.
     * @param {string|null} label Null hides it.
     * @param {() => void} [onClick]
     * @param {boolean} [glow] Draws attention to it.
     */
    jukebox(label, onClick, glow = false) {
      const b = q('.jukebox');
      b.hidden = !label;
      b.textContent = label ?? '';
      b.classList.toggle('glow', glow);
      b.onclick = onClick ?? null;
    },

    /**
     * The beat bar for answering a dance: count-in dots, then the beats to tap.
     * @param {{countIn: number, beats: number, title: string, tapLabel: string, fine: string, onTap: () => void}} o
     * @returns {{set: (index: number, hits: boolean[]) => void, remove: () => void, node: HTMLElement}}
     *   `set` lights the dot at `index` (count-in dots first) and marks which target beats were hit.
     */
    rhythm({ countIn, beats, title, tapLabel, fine, onTap }) {
      const node = el('div', 'rhythm card', `
        <p class="rhythm-title">${esc(title)}</p>
        <div class="dots">${'<i class="in"></i>'.repeat(countIn)}${'<i class="beat"></i>'.repeat(beats)}</div>
        <button class="primary tap">${esc(tapLabel)}</button>
        <p class="fine">${esc(fine)}</p>`);
      root.appendChild(node);
      const dots = [...node.querySelectorAll('.dots i')];
      node.querySelector('.dots').insertAdjacentHTML('beforeend', '<b class="sweep"></b>');
      const sweep = node.querySelector('.sweep');
      const tap = (e) => { e?.preventDefault?.(); onTap(); const b = node.querySelector('.tap'); b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); };
      node.querySelector('.tap').addEventListener('pointerdown', tap);
      const onKey = (e) => { if (e.code === 'Space' && !e.repeat) tap(e); };
      window.addEventListener('keydown', onKey);
      return {
        node,
        set(index, hits) {
          dots.forEach((d, i) => {
            d.classList.toggle('now', i === index);
            if (i >= countIn) d.classList.toggle('ok', !!hits[i - countIn]);
          });
        },
        /** Moves the travelling marker: `at` is a position in dots (0 = first dot), so the eye can see a beat coming. */
        sweep(at) {
          const k = Math.max(0, Math.min(dots.length - 1, at));
          const a = dots[Math.floor(k)], b = dots[Math.ceil(k)];
          const x = (d) => d.offsetLeft + d.offsetWidth / 2;
          sweep.style.transform = `translateX(${(x(a) + (x(b) - x(a)) * (k - Math.floor(k))).toFixed(1)}px)`;
        },
        remove() { window.removeEventListener('keydown', onKey); node.remove(); },
      };
    },

    /** Shows a large banner for a few real seconds (0 = until replaced). */
    banner(main, sub = '', sec = 2.6) {
      const b = q('.banner');
      const token = ++bannerToken;
      b.hidden = !main;
      q('.banner-main').textContent = main ?? '';
      q('.banner-sub').textContent = sub;
      b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
      if (main && sec > 0) setTimeout(() => { if (token === bannerToken) b.hidden = true; }, sec * 1000);
    },

    /** Shows a small message at the bottom for a few seconds. */
    toast(html, sec = 3.2) {
      const t = el('div', 'toast', html);
      q('.toasts').appendChild(t);
      setTimeout(() => t.classList.add('out'), sec * 1000);
      setTimeout(() => t.remove(), sec * 1000 + 400);
    },

    /**
     * A speech bubble above a creature.
     * @param {{headPosition: (v: Vector3) => Vector3}} creature
     * @param {string} text
     * @param {number} sec Real seconds (0 = until `clearBubbles`).
     * @param {string} [cls] Extra class ('hearts', 'score').
     */
    bubble(creature, text, sec = 2.6, cls = '') {
      for (const t of tracked.filter((x) => x.creature === creature && x.cls === cls)) { t.node.remove(); tracked.splice(tracked.indexOf(t), 1); }
      const node = el('div', `bubble ${cls}`, text);
      follow.appendChild(node);
      const item = { creature, node, cls };
      tracked.push(item);
      if (sec > 0) setTimeout(() => { node.remove(); const i = tracked.indexOf(item); if (i >= 0) tracked.splice(i, 1); }, sec * 1000);
      return node;
    },

    /** A name tag that stays under a creature. */
    nameTag(creature, name, cls = '') {
      for (const t of tracked.filter((x) => x.creature === creature && x.feet && x.cls === 'nametag')) { t.node.remove(); tracked.splice(tracked.indexOf(t), 1); }
      const node = el('div', `nametag ${cls}`, esc(name));
      follow.appendChild(node);
      tracked.push({ creature, node, cls: 'nametag', feet: true });
      return node;
    },

    /**
     * A small tag over a creature dancing someone else's dance: whose dance it is, in the owner's colour.
     * @param {object} creature
     * @param {string|null} text Null removes it.
     * @param {string} [color] CSS colour of the owner.
     */
    sourceTag(creature, text, color = '') {
      const old = tracked.find((x) => x.creature === creature && x.cls === 'source');
      if (old && old.text === text) return;
      if (old) { old.node.remove(); tracked.splice(tracked.indexOf(old), 1); }
      if (!text) return;
      const node = el('div', 'source', esc(text));
      node.style.background = color;
      follow.appendChild(node);
      tracked.push({ creature, node, cls: 'source', text, feet: true });
    },

    /** Removes everything that follows one creature. */
    untrack(creature) {
      for (const t of [...tracked]) if (t.creature === creature) { t.node.remove(); tracked.splice(tracked.indexOf(t), 1); }
    },

    /** Removes bubbles (and name tags when `all`). */
    clearBubbles(all = false) {
      for (const t of [...tracked]) if (all || !t.feet) { t.node.remove(); tracked.splice(tracked.indexOf(t), 1); }
    },

    /**
     * Asks the player to pick one option.
     * @param {{title: string, sub?: string, subHtml?: string, cls?: string, options: {id: string, title: string, sub?: string, html?: string, cls?: string}[]}} c
     * @returns {Promise<string>} The picked option id. Options may carry `disabled` (greyed, cannot be picked), `swatch` (a CSS background shown as a colour chip) and `badge` (a small label).
     */
    choice(c) {
      return new Promise((resolve) => {
        const p = el('div', `choice ${c.cls ?? ''}`, `<div class="choice-head"><h3>${esc(c.title)}</h3>${c.sub ? `<p>${esc(c.sub)}</p>` : ''}${c.subHtml ? `<p>${c.subHtml}</p>` : ''}</div><div class="choice-options"></div>`);
        for (const o of c.options) {
          const b = el('button', `option ${o.cls ?? ''}`, `${o.swatch ? `<span class="swatch-chip" style="background:${o.swatch}"></span>` : ''}${o.badge ? `<em class="badge">${esc(o.badge)}</em>` : ''}${o.html ?? ''}<b>${esc(o.title)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ''}`);
          b.dataset.id = o.id;
          b.disabled = !!o.disabled;
          b.addEventListener('click', () => { p.remove(); resolve(o.id); });
          p.querySelector('.choice-options').appendChild(b);
        }
        root.appendChild(p);
      });
    },

    /** Records a V2Fun call in the log chip. */
    logV2(entry, mode) {
      if (entry && !v2.entries.includes(entry)) v2.entries.push(entry);
      v2.mode = mode;
      renderLog();
    },

    /** Repositions everything that follows a creature. Call once per frame. */
    update() {
      for (const t of tracked) {
        t.creature.headPosition(tmp);
        if (t.feet) tmp.y = -0.08;
        const p = stage.project(tmp);
        t.node.style.transform = `translate(-50%, ${t.feet ? '0' : '-100%'}) translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`;
        t.node.style.visibility = p.visible && t.creature.group?.visible !== false && !(t.feet && t.creature.tagHidden) ? 'visible' : 'hidden';
      }
    },
  };
}
