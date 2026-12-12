/**
 * DOM heads-up display: crosshair prompt, one-line subtitles, the reading
 * banner (the door's sentence with scores), wish pips, the V2Fun ticker,
 * and the microwave / postcard overlays.
 */

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function createHud() {
  const el = {
    dot: $('dot'), prompt: $('prompt'), goal: $('goal'), way: $('way'), aim: $('aim'), startMouse: $('start-mouse'), reading: $('reading'), line: $('line'), wishes: $('wishes'), v2: $('v2'),
    title: $('title'), start: $('start'), mode: $('mode'),
    microwave: $('microwave'), thought: $('thought'), chips: $('thought-chips'), mwGo: $('mw-go'), mwCancel: $('mw-cancel'), mwNote: $('mw-note'),
    postcard: $('postcard'), pcImg: $('postcard-img'), pcClose: $('pc-close'), pcSave: $('pc-save'),
  };
  const queue = [];
  let lineTimer = 0, lineBusy = false, lastPrompt = '';

  function nextLine() {
    const l = queue.shift();
    if (!l) { lineBusy = false; el.line.classList.remove('on'); return; }
    lineBusy = true;
    el.line.querySelector('.zh').textContent = l.zh ?? '';
    el.line.querySelector('.en').textContent = l.en ?? '';
    el.line.classList.add('on');
    clearTimeout(lineTimer);
    lineTimer = setTimeout(() => { el.line.classList.remove('on'); lineTimer = setTimeout(nextLine, 650); }, l.ms ?? Math.max(2600, (l.zh?.length ?? 8) * 260));
  }

  const hud = {
    el,
    /** Queues subtitle lines: {zh, en, ms}. `now` drops whatever is waiting. */
    say(lines, { now = false } = {}) {
      const list = Array.isArray(lines) ? lines : [lines];
      if (now) { queue.length = 0; clearTimeout(lineTimer); lineBusy = false; }
      queue.push(...list.filter(Boolean));
      if (!lineBusy) nextLine();
    },

    /** Standing objective, top left: what to do next. Pass null to hide. Flashes when it changes. */
    goal(g, known = []) {
      const key = g ? g.zh + '|' + known.map((k) => k.place + (k.granted ? '1' : '0')).join(',') : '';
      if (key === el.goal.dataset.key) return;
      const textChanged = (g ? g.zh : '') !== el.goal.dataset.text;
      el.goal.dataset.key = key; el.goal.dataset.text = g ? g.zh : '';
      el.goal.classList.toggle('on', !!g);
      if (!g) return;
      const list = known.length ? `<div class="known">${known.map((k) => `<div class="${k.granted ? 'ok' : ''}"><b>${k.granted ? '✓' : '◇'} ${esc(k.place)}</b> 缺${esc(k.wish)}</div>`).join('')}</div>` : '';
      el.goal.innerHTML = `<div class="tag">现在要做 · NOW</div><div class="zh">${esc(g.zh)}</div><div class="en">${esc(g.en ?? '')}</div>${list}`;
      if (textChanged) { el.goal.classList.remove('flash'); void el.goal.offsetWidth; el.goal.classList.add('flash'); }
    },
    /**
     * Waypoint for the current objective.
     * @param {null|{x:number,y:number,label:string,dist:number,side?:'left'|'right'}} m screen position in px, or a side to turn to
     */
    way(m) {
      el.way.classList.toggle('on', !!m);
      if (!m) return;
      const d = m.dist > 1.4 ? ` · ${Math.round(m.dist)} 米` : '';
      if (m.side) {
        el.way.className = `on side ${m.side}`; el.way.style.left = ''; el.way.style.top = '';
        el.way.innerHTML = m.side === 'left' ? `<i>◀</i> 往左转 · ${esc(m.label)}${d}` : `${esc(m.label)}${d} · 往右转 <i>▶</i>`;
      } else {
        el.way.className = 'on'; el.way.style.left = `${m.x}px`; el.way.style.top = `${m.y}px`;
        el.way.innerHTML = `<span>${esc(m.label)}${d}</span><i>◆</i>`;
      }
    },
    /** Ring around whatever the action key would act on. */
    aim(p) {
      el.aim.classList.toggle('on', !!p);
      if (p) { el.aim.style.left = `${p.x}px`; el.aim.style.top = `${p.y}px`; }
    },
    /** Crosshair prompt; pass null to clear. */
    prompt(p) {
      const key = p ? `${p.zh}|${p.en}|${p.key}` : '';
      if (key === lastPrompt) return;
      lastPrompt = key;
      el.dot.classList.toggle('hot', !!p);
      el.prompt.classList.toggle('on', !!p);
      if (p) el.prompt.innerHTML = `${p.key === false ? '' : `<kbd>${esc(p.key ?? '空格')}</kbd>`}${esc(p.zh)}<small>${esc(p.en ?? '')}</small>`;
    },

    /**
     * The door's reading.
     * @param {object|null} r { words: [{zh}], dest: {nameZh, nameEn, hue}, poem, bars: [{nameZh, score, hue, top}], source }
     */
    reading(r) {
      if (!r) { el.reading.classList.remove('on'); return; }
      const words = r.words.length ? r.words.map((w) => `<b>${esc(w.zh)}</b>`).join('<span class="arrow">＋</span>') : '<span style="opacity:.6">（空）</span>';
      const max = Math.max(0.01, ...r.bars.map((b) => b.score));
      el.reading.innerHTML = `
        <div class="sentence">${words}<span class="arrow">→</span><span class="h-${r.dest.hue}">${esc(r.dest.nameZh)}</span></div>
        ${r.poem ? `<div class="poem h-${r.dest.hue}">「${esc(r.poem)}」</div>` : ''}
        <div class="bars">${r.bars.map((b) => `<div class="bar h-${b.hue} ${b.top ? 'top' : ''}"><span>${esc(b.nameZh)}</span><i style="width:${Math.round((b.score / max) * 100)}%"></i><em>${b.score.toFixed(2)}</em></div>`).join('')}</div>
        <div class="src">${esc(r.source)}</div>`;
      el.reading.classList.add('on');
    },

    /** Wish pips: [{hue, granted}] */
    wishes(list) {
      el.wishes.innerHTML = list.map((w) => `<i class="h-${w.hue} ${w.granted ? 'on' : ''}"></i>`).join('') + `<span style="color:var(--paper);opacity:.7;margin-left:4px">${list.filter((w) => w.granted).length} / ${list.length}</span>`;
    },

    /** V2Fun ticker. */
    v2(mode, log) {
      const label = { live: '实时 LIVE', baked: '已烘焙 BAKED', local: '本地替身 LOCAL' }[mode];
      const rows = log.slice(-4).map((e) => {
        const t = e.status === 'running' ? `${Math.round((e.progress || 0) * 100)}%…` : e.status === 'failed' ? '失败' : `${e.ms}ms`;
        return `<div class="row ${e.status}">${esc(e.endpoint)} · ${esc(e.zh)} · ${t}${e.note ? ` · ${esc(e.note)}` : ''}</div>`;
      }).join('');
      el.v2.innerHTML = `<div class="head">V2FUN · <b>${label}</b></div>${rows}`;
    },

    title: {
      show(modeText) { el.mode.textContent = modeText; el.title.classList.add('on'); },
      hide() { el.title.classList.remove('on'); },
      onStart(fn) {
        el.start.addEventListener('click', () => { el.start.blur(); fn(false); });
        el.startMouse.addEventListener('click', () => { el.startMouse.blur(); fn(true); });
        setTimeout(() => el.start.focus(), 50);
      },
    },

    microwave: {
      /** Opens the thought box. Resolves with the text, or null when cancelled. */
      ask({ note, suggestions }) {
        return new Promise((resolve) => {
          el.mwNote.textContent = note; el.thought.value = '';
          el.chips.innerHTML = suggestions.map((s) => `<button type="button">${esc(s)}</button>`).join('');
          el.microwave.classList.add('on');
          setTimeout(() => el.thought.focus(), 30);
          const done = (v) => {
            el.microwave.classList.remove('on');
            el.mwGo.removeEventListener('click', ok); el.mwCancel.removeEventListener('click', no); el.thought.removeEventListener('keydown', key); el.chips.removeEventListener('click', chip);
            resolve(v);
          };
          const ok = () => { const v = el.thought.value.trim(); if (v) done(v); };
          const no = () => done(null);
          const key = (e) => { e.stopPropagation(); if (e.key === 'Enter') ok(); if (e.key === 'Escape') no(); };
          const chip = (e) => { if (e.target.tagName === 'BUTTON') { el.thought.value = e.target.textContent; el.thought.focus(); } };
          el.mwGo.addEventListener('click', ok); el.mwCancel.addEventListener('click', no); el.thought.addEventListener('keydown', key); el.chips.addEventListener('click', chip);
        });
      },
    },

    postcard: {
      show(dataUrl, onClose) {
        el.pcImg.src = dataUrl; el.pcSave.href = dataUrl; el.postcard.classList.add('on');
        const close = () => { el.postcard.classList.remove('on'); el.pcClose.removeEventListener('click', close); onClose?.(); };
        el.pcClose.addEventListener('click', close);
      },
      get open() { return el.postcard.classList.contains('on'); },
    },

    get modal() { return el.title.classList.contains('on') || el.microwave.classList.contains('on') || el.postcard.classList.contains('on'); },
  };
  return hud;
}
