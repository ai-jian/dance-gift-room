/**
 * The DOM layer over the 3D room: speech bubbles that follow creatures, the
 * day clock, banners, toasts, the friendship ladder card, choice cards and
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
 */
export function createHud(root, stage) {
  const layer = el('div', 'hud');
  layer.innerHTML = `
    <div class="clock chip-card" hidden></div>
    <div class="banner" hidden><div class="banner-main"></div><div class="banner-sub"></div></div>
    <div class="ladder chip-card" hidden></div>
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
  const viaLabel = { mock: '替身', real: '已接通', fallback: '失败→替身' };
  function renderLog() {
    const done = v2.entries.filter((e) => e.status !== 'running').length;
    const running = v2.entries.find((e) => e.status === 'running');
    q('.v2log-head').innerHTML = `<b>V2Fun</b> ${v2.mode === 'real' ? '已接通' : '替身模式'} · ${done} 次调用${running ? ` · <i>${esc(running.label)}…</i>` : ''}`;
    q('.v2log-list').innerHTML = v2.entries.slice(-9).map((e) => `<li class="${e.status}"><span>${esc(e.label)}</span><code>${esc(e.endpoint)}</code><em class="via-${e.via}">${e.status === 'running' ? '…' : viaLabel[e.via]}</em></li>`).join('');
  }
  q('.v2log-head').addEventListener('click', () => { q('.v2log-list').hidden = !q('.v2log-list').hidden; });
  renderLog();

  return {
    layer,
    /** Adds a full-screen or floating panel and returns it. */
    panel(cls, html) { const p = el('div', cls, html); root.appendChild(p); return p; },

    /** Sets the day clock chip (null hides it). */
    setClock(text) { q('.clock').hidden = !text; q('.clock').textContent = text ?? ''; },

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
    nameTag(creature, name) {
      const node = el('div', 'nametag', esc(name));
      follow.appendChild(node);
      tracked.push({ creature, node, cls: 'nametag', feet: true });
      return node;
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
     * Shows the friendship ladder for a friend (null hides it).
     * @param {{name: string, from: string, color: string}|null} friend
     * @param {string[]} levels Level names.
     * @param {number} reached How many are lit.
     */
    ladder(friend, levels = [], reached = 0) {
      const box = q('.ladder');
      box.hidden = !friend;
      if (!friend) return;
      box.innerHTML = `<div class="ladder-name"><i style="background:${friend.color}"></i>${esc(friend.name)}<small>来自${esc(friend.from)}</small></div>
        <ol>${levels.map((l, i) => `<li class="${i < reached ? 'lit' : ''}${i === reached - 1 ? ' now' : ''}"><b>${i + 1}</b>${esc(l)}</li>`).join('')}</ol>`;
    },

    /**
     * Asks the player to pick one option.
     * @param {{title: string, sub?: string, cls?: string, options: {id: string, title: string, sub?: string, html?: string, cls?: string}[]}} c
     * @returns {Promise<string>} The picked option id.
     */
    choice(c) {
      return new Promise((resolve) => {
        const p = el('div', `choice ${c.cls ?? ''}`, `<div class="choice-head"><h3>${esc(c.title)}</h3>${c.sub ? `<p>${esc(c.sub)}</p>` : ''}</div><div class="choice-options"></div>`);
        for (const o of c.options) {
          const b = el('button', `option ${o.cls ?? ''}`, `${o.html ?? ''}<b>${esc(o.title)}</b>${o.sub ? `<small>${esc(o.sub)}</small>` : ''}`);
          b.dataset.id = o.id;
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
        t.node.style.visibility = p.visible ? 'visible' : 'hidden';
      }
    },
  };
}
