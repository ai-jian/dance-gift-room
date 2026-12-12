/**
 * Dance in a Laundromat — music, sound effects and creature voices.
 *
 *   import { createMusic } from './audio/index.js';
 *   const music = createMusic();          // the beat clock starts running at once, silently
 *   music.onBeat(({ beat }) => …);        // dancers can follow it before any sound
 *   button.onclick = () => music.start(); // first user gesture: the door opens, in time
 *   music.setVibe('disco');               // changes on a bar line; the beat count never resets
 *   music.sfx.play('hit', { index: 0 });
 *   music.voice.say('shy', 'hello', { seed: creature.id });
 *
 * One clock drives everything. Before `start()` it runs on the page timer; from
 * `start()` it is locked to the audio clock, carrying the beat count across.
 *
 * Implements design/audio/audio-direction.md and design/game-brief.md, "歌 = 氛围".
 */
import vibesJson from '../config/vibes.json' with { type: 'json' };
import mixJson from './mix.json' with { type: 'json' };
import voicesJson from './voices.json' with { type: 'json' };
import { Conductor } from './conductor.js';
import { compileSong, eventsAt, harmonyAt } from './arrange.js';
import { SONGS } from './songs/index.js';
import { Mixer } from './graph.js';
import { playNote } from './instruments.js';
import { RECIPES, ALIASES, SFX_NAMES, db } from './sfx.js';
import { utterance, VoiceGate } from './voice.js';
import { ClockGuard } from './guard.js';
import { nearest, rng, hashSeed } from './theory.js';

export { SFX_NAMES };

/** Every song, compiled with its tempo and key from vibes.json. */
export function loadSongs(vibes = vibesJson) {
  const out = {};
  for (const v of vibes.vibes) {
    if (!SONGS[v.id]) throw new Error(`No song for vibe "${v.id}"`);
    out[v.id] = compileSong(SONGS[v.id], v.music);
  }
  return out;
}

/**
 * Intensity suggested by the number of friends made: 0 → 1 (the answer phrase is hinted by an instrument, so you
 * can hear someone is missing), 1–2 → 2, 3 or more → 3 (the finale is bigger than the opening).
 */
export function intensityForFriends(n) {
  return n <= 0 ? 1 : n <= 2 ? 2 : 3;
}

/** Diatonic harmony for each seat in the choir, in scale steps (then octaves): unison, octave below, third above, fifth above, two more unisons. */
const CHOIR_SEATS = [{ steps: 0 }, { steps: 0, octave: -1 }, { steps: 2 }, { steps: 4 }, { steps: 0, cents: 12 }, { steps: 0, cents: -12 }];

export class MusicEngine {
  /**
   * @param {object} [o]
   * @param {object} [o.vibes] Contents of vibes.json.
   * @param {object} [o.mix] Contents of mix.json.
   * @param {object} [o.voices] Contents of voices.json.
   * @param {string} [o.vibe] First vibe (default: the list's `default`).
   * @param {BaseAudioContext} [o.context] An existing context; pass an OfflineAudioContext to render to a buffer.
   * @param {() => number} [o.clock] Page time in seconds (default: performance.now).
   * @param {boolean} [o.timers] False to drive `update()` yourself (tests, offline rendering).
   */
  constructor({ vibes = vibesJson, mix = mixJson, voices = voicesJson, vibe, context, clock, timers = true } = {}) {
    this.vibes = vibes;
    this.mix = mix;
    this.voices = voices;
    this.songs = loadSongs(vibes);
    const first = vibe ?? vibes.default;
    if (!this.songs[first]) throw new Error(`Unknown vibe "${first}"`);
    this.pageClock = clock ?? (() => performance.now() / 1000);
    this.offline = !!context && typeof context.startRendering === 'function';
    /** Offline rendering has no "now": the renderer moves this forward by hand. */
    this.virtualNow = 0;
    /** Clock time = audio time + this, once audio is running. */
    this.audioOffset = 0;
    this.ctx = null;
    this.mixer = null;
    this.running = false;
    this.muted = false;
    this.conductor = new Conductor({ vibe: first, bpm: this.songs[first].bpm, time: this.offline ? 0 : this.pageClock() });
    this.intensity = mix.intensity.default;
    this.focus = false;
    /** @type {{personality: string, seed: number|string, fresh: boolean}[]} */
    this.choir = [];
    this.soloBar = -1;
    this.listeners = { beat: [], bar: [], vibe: [], transition: [], hit: [] };
    /** Things to tell listeners when their moment is actually heard. */
    this.pendingEvents = [];
    this.counters = {};
    /** Debug: when set, only these track ids are played (used by the timing check). */
    this.solo = null;
    this.wantsAudio = false;
    /** Keeps one creature from talking over itself. */
    this.gate = new VoiceGate();
    this.timers = timers && !this.offline;
    this.timer = null;
    /** Carries the clock when the browser's audio clock stops, and gets the sound back. */
    this.guard = new ClockGuard(mix.recover);
    if (context) this.attach(context);
    if (this.timers) {
      this.timer = setInterval(() => this.update(), mix.scheduler.tickMs);
      if (typeof document !== 'undefined') {
        document.addEventListener('visibilitychange', () => { this.wake(); this.update(); this.setAway(document.hidden); });
        // Any touch or key is a chance to get sound back if the browser has put it to sleep.
        for (const type of ['pointerdown', 'keydown', 'touchend']) globalThis.addEventListener?.(type, () => this.wake(), { capture: true, passive: true });
        globalThis.addEventListener?.('pageshow', () => this.wake());
        globalThis.addEventListener?.('focus', () => this.wake());
      }
    }

    const engine = this;
    /**
     * Sound effects: `music.sfx.play(name, opts)`. Also callable as
     * `music.sfx(name, opts)`, the form the old engine used.
     * @see MusicEngine#playSfx
     */
    this.sfx = Object.assign((name, opts) => engine.playSfx(name, opts), {
      play: (name, opts) => engine.playSfx(name, opts),
      names: SFX_NAMES,
    });
    /** Creature voices. */
    this.voice = {
      /** @see MusicEngine#say */
      say: (personality, mood, opts) => engine.say(personality, mood, opts),
    };
  }

  // ───────────────────────────── Clock ─────────────────────────────

  /** Clock time now, in seconds. */
  now() {
    if (this.offline) return this.virtualNow;
    if (this.running) return this.guard.now(this.ctx.state, this.ctx.currentTime, this.pageClock());
    return this.pageClock();
  }

  /** How late the speakers are behind the audio clock, in seconds. */
  get outputLatency() {
    if (!this.running || this.offline) return 0;
    const l = this.ctx.outputLatency || this.ctx.baseLatency || 0;
    return Math.min(this.mix.latency.maxOutputSec, Math.max(0, l)) + this.mix.latency.limiterSec;
  }

  /** Beats since the clock started, as heard right now. Continuous through tempo and vibe changes; never null. */
  get beats() {
    return Math.max(0, this.conductor.beatAt(this.now() - this.outputLatency));
  }

  /** Tempo right now, in BPM (glides during a vibe change). */
  get bpm() {
    return this.conductor.tempo.bpmAt(this.now() - this.outputLatency);
  }

  /** Seconds one beat lasts right now. */
  get beatSec() {
    return 60 / this.bpm;
  }

  /** Id of the vibe that is sounding. */
  get vibe() {
    return this.conductor.current.vibe;
  }

  /** Id of the vibe the room is heading for (same as `vibe` when no change is under way). */
  get targetVibe() {
    return this.conductor.targetVibe;
  }

  /** The current vibe's `music` block from vibes.json (title, bpm, key…). */
  get song() {
    return this.vibes.vibes.find((v) => v.id === this.vibe).music;
  }

  /** Clock-independent: seconds from now until a beat is heard (negative if it has passed). */
  secondsUntilBeat(beat) {
    return this.conductor.timeOfBeat(beat) - (this.now() - this.outputLatency);
  }

  /** The next whole beat that is at least `minAhead` beats away. */
  nextBeat(minAhead = 0) {
    return Math.ceil(this.beats + minAhead);
  }

  /** The beat of the next bar line that is at least `minAhead` beats away. */
  nextBar(minAhead = 0) {
    return Math.ceil((this.beats + minAhead) / 4) * 4;
  }

  // ───────────────────────────── Start / stop ─────────────────────────────

  attach(ctx) {
    this.ctx = ctx;
    const rooms = Object.fromEntries(Object.entries(this.songs).map(([id, s]) => [id, s.room]));
    this.mixer = new Mixer(ctx, this.mix, rooms);
    if (this.offline) {
      this.running = true;
      this.audioOffset = 0;
      this.mixer.setAmbience(this.vibe, 0, 0.05);
    }
  }

  /**
   * Turns the sound on. Call from a user gesture (click, tap, key). Safe to
   * call again; later calls only make sure the audio is awake.
   * The music joins the beat that was already running and the "door" opens.
   * @returns {Promise<void>} Resolves when sound is running.
   */
  async start() {
    this.wantsAudio = true;
    if (this.offline) return;
    if (!this.ctx) {
      const AC = globalThis.AudioContext ?? globalThis.webkitAudioContext;
      if (!AC) return;
      this.attach(new AC({ latencyHint: this.mix.latencyHint ?? 'playback' }));
      this.ctx.addEventListener?.('statechange', () => this.update());
    }
    if (this.ctx.state !== 'running') await this.ctx.resume();
    if (this.running) return;
    // Lock the clock to the audio clock at this instant: the beat count carries straight on.
    this.lockClock(this.pageClock());
    this.running = true;
    const t = this.ctx.currentTime + 0.02;
    this.mixer.setMuted(this.muted, t);
    this.mixer.openDoor(t);
    this.mixer.setAmbience(this.vibe, t);
    this.update();
  }

  /** Ties the music clock to the audio clock so that it reads `clockNow` at this instant. */
  lockClock(clockNow) {
    this.guard.lock(clockNow, this.ctx.currentTime, this.pageClock());
    this.audioOffset = this.guard.offset;
  }

  /**
   * Asks the browser for sound again if it has taken it away (it may after a
   * sleep, an output device change or an interruption). Safe to call any time;
   * called automatically on every touch, key press and return to the page.
   */
  wake() {
    if (!this.wantsAudio || !this.ctx || this.offline) return;
    if (this.ctx.state !== 'running' && this.ctx.state !== 'closed') this.ctx.resume().then(() => this.update(), () => {});
  }

  /** True while the browser has stopped the sound mid-session (the beat clock keeps going). */
  get soundLost() {
    return this.running && this.guard.lost;
  }

  /**
   * Watches the audio clock. If it has stopped, the beat clock carries on by the
   * page timer and the sound is asked for again; if it stays dead, a new audio
   * output is built. When sound returns the music rejoins on the beat.
   */
  watchClock() {
    if (!this.running || this.offline) return;
    const page = this.pageClock();
    const r = this.guard.read(this.ctx.state, this.ctx.currentTime, page);
    if (r.recovered) {
      this.audioOffset = this.guard.offset;
      // Whatever was handed out while there was no sound was not played: carry on from now, on the beat.
      this.conductor.skipTo(r.now - 0.05).forEach((step) => this.noteStep(step, false));
      const t = this.ctx.currentTime + 0.02;
      this.mixer.settle(t, this.vibe, { muted: this.muted, away: typeof document !== 'undefined' && document.hidden });
      console.info('[audio] sound came back');
    }
    if (r.resume) this.wake();
    if (r.rebuild) this.rebuild(r.now);
  }

  /** Replaces a dead audio output with a new one; the beat clock carries straight on. */
  rebuild(clockNow) {
    const AC = globalThis.AudioContext ?? globalThis.webkitAudioContext;
    if (!AC) return;
    console.warn('[audio] the audio output stopped responding; starting a new one');
    try { this.ctx.close?.(); } catch { /* already closed */ }
    this.attach(new AC({ latencyHint: this.mix.latencyHint ?? 'playback' }));
    this.ctx.addEventListener?.('statechange', () => this.update());
    this.lockClock(clockNow);
    this.guard.recoveries++;
    this.mixer.settle(this.ctx.currentTime + 0.02, this.vibe, { muted: this.muted, away: typeof document !== 'undefined' && document.hidden });
    this.wake();
  }

  /** True once sound is running. */
  get started() {
    return this.running;
  }

  /** @param {boolean} muted Silences everything (the clock keeps running). */
  setMuted(muted) {
    this.muted = !!muted;
    if (this.running) this.mixer.setMuted(this.muted, this.ctx.currentTime);
  }

  /**
   * Fades everything out while the page is hidden and brings it back on the
   * next beat when the player returns. The clock keeps running throughout.
   * Called automatically on page visibility changes.
   * @param {boolean} away
   */
  setAway(away) {
    if (!this.running || this.offline) return;
    const now = this.ctx.currentTime;
    if (away) { this.mixer.setPresence(0, now, this.mix.away.fadeOutSec); return; }
    // Back on the very next beat: a longer wait reads as "the music has gone".
    const beat = this.audioTime(this.conductor.timeOfBeat(Math.ceil(this.conductor.beatAt(this.now()) + 0.01)));
    this.mixer.setPresence(1, Math.max(now, Math.min(beat, now + this.mix.away.maxWaitSec) - this.mix.away.fadeInSec), this.mix.away.fadeInSec);
  }

  /** An audio stream of everything you hear, for recording a clip. Null before `start()`. */
  stream() {
    return this.running && !this.offline ? this.mixer.stream() : null;
  }

  /** Stops the timers and closes the audio. The engine cannot be used afterwards. */
  dispose() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    if (this.ctx && !this.offline && this.ctx.close) this.ctx.close();
    this.running = false;
  }

  // ───────────────────────────── Controls ─────────────────────────────

  /**
   * Changes the vibe (the song and its room). The change lands on a bar line
   * after one transition bar in which the tempo glides to the new song's; the
   * beat count carries on.
   * @param {string} id A vibe id from vibes.json.
   * @param {{bars?: number}} [o] `bars: 0` lands on the very next bar line with no transition bar.
   *
   * Asking again before the transition bar has begun replaces the plan (asking
   * for the vibe that is playing cancels it); asking during the transition bar
   * queues the new vibe to follow the landing. Either way the room should
   * follow the 'transition' and 'vibe' events, not this call: they are sent
   * for exactly the changes the music really makes.
   * @returns {{startBeat: number, landBeat: number, seconds: number, secondsUntilLand: number}|null}
   *   When it will happen, or null if no new change starts now (already there, cancelled, or queued behind a change in progress — see `targetVibe`).
   */
  setVibe(id, o = {}) {
    const song = this.songs[id];
    if (!song) throw new Error(`Unknown vibe "${id}"`);
    this.update();
    const plan = this.conductor.requestVibe(id, song.bpm, o.bars ?? this.mix.transition.bars);
    if (!plan) return null;
    const now = this.now();
    this.update();
    return { startBeat: plan.startBeat, landBeat: plan.landBeat, seconds: plan.landTime - plan.startTime, secondsUntilLand: plan.landTime - now };
  }

  /**
   * Old name for `setVibe`, kept so src/engine/audio.js callers work unchanged.
   * @param {{id: string}|string} song A vibe, or its id.
   */
  setSong(song) {
    return this.setVibe(typeof song === 'string' ? song : song.id);
  }

  /**
   * How full the arrangement is: 0 sparse (still danceable) … 3 everything.
   * @param {number} n
   */
  setIntensity(n) {
    this.intensity = Math.max(0, Math.min(this.mix.intensity.max, Math.round(n)));
  }

  /**
   * While true the lead melody and the choir rest, so the player's four taps
   * are the tune. Turn on for the count-in and the answer, then off.
   * @param {boolean} on
   */
  setFocus(on) {
    this.focus = !!on;
    // Heard at once (the notes already sent ahead are turned down), not a lookahead later.
    if (this.running && !this.guard.lost) this.mixer.setFocus(this.focus, this.ctx.currentTime);
  }

  /**
   * The friends who sing the answer phrase of every song. A newly added friend
   * sings the next answer alone, then joins the others.
   * @param {{personality: string, seed?: number|string}[]} members In the order they were befriended; the first `mix.voice.choirMax` sing.
   */
  setChoir(members) {
    const known = new Set(this.choir.map((m) => String(m.seed)));
    this.choir = members.slice(0, this.mix.voice.choirMax).map((m, i) => {
      const seed = m.seed ?? `${m.personality}-${i}`;
      return { personality: m.personality, seed, fresh: !known.has(String(seed)) };
    });
  }

  /**
   * Adds one friend to the choir (see `setChoir`).
   * @param {string} personality
   * @param {number|string} [seed] The creature's id, so it keeps its own voice.
   */
  addFriend(personality, seed) {
    if (this.choir.some((m) => String(m.seed) === String(seed))) return;
    if (this.choir.length >= this.mix.voice.choirMax) return;
    this.choir.push({ personality, seed: seed ?? `${personality}-${this.choir.length}`, fresh: true });
  }

  /**
   * Lowers the music for a moment so something else can be heard.
   * @param {number} dB Negative number.
   * @param {number} seconds
   */
  duck(dB, seconds) {
    if (this.running) this.mixer.duck(this.audioTime(this.now()), 1 - db(dB), seconds);
  }

  // ───────────────────────────── Listeners ─────────────────────────────

  /**
   * Listens for something. Callbacks fire when the moment is heard, not when it is scheduled.
   *  - 'beat' `{beat, bar, beatInBar, vibe, bpm, time}` every beat;
   *  - 'bar' `{bar, beat, vibe, songBar, bpm, time}` every bar line;
   *  - 'transition' `{from, to, beat, landBeat, seconds}` on the first beat of a transition bar the music is really playing
   *    (use `seconds` to time the room's transformation; a change with no transition bar sends only 'vibe');
   *  - 'vibe' `{from, to, beat, bar}` on the downbeat the new vibe lands;
   *  - 'hit' `{kind: 'kick'|'snare', vibe, beat, time}` on each drum hit of that kind (`time` includes swing).
   * @param {'beat'|'bar'|'vibe'|'transition'|'hit'} type
   * @param {(data: object) => void} cb
   * @returns {() => void} Call to stop listening.
   */
  on(type, cb) {
    if (!this.listeners[type]) throw new Error(`Unknown event "${type}"`);
    this.listeners[type].push(cb);
    return () => { this.listeners[type] = this.listeners[type].filter((f) => f !== cb); };
  }

  /** Shorthand for `on('beat', cb)`. */
  onBeat(cb) { return this.on('beat', cb); }
  /** Shorthand for `on('bar', cb)`. */
  onBar(cb) { return this.on('bar', cb); }
  /** Shorthand for `on('vibe', cb)`. */
  onVibe(cb) { return this.on('vibe', cb); }

  emitDue(now) {
    if (!this.pendingEvents.length) return;
    const heard = now - this.outputLatency;
    this.pendingEvents.sort((a, b) => a.time - b.time);
    while (this.pendingEvents.length && this.pendingEvents[0].time <= heard) {
      const ev = this.pendingEvents.shift();
      for (const cb of this.listeners[ev.type]) {
        try { cb(ev.data); } catch (err) { console.error('[audio] listener failed', err); }
      }
    }
  }

  // ───────────────────────────── Scheduling ─────────────────────────────

  /** Audio-clock time for a clock time. */
  audioTime(clockTime) {
    return clockTime - this.audioOffset;
  }

  /**
   * Schedules the next stretch of music and fires due callbacks. Runs on a
   * timer; a game loop may also call it every frame for tighter callbacks.
   * @param {number} [until] Offline only: schedule up to this clock time.
   */
  update(until) {
    this.watchClock();
    const now = this.now();
    const s = this.mix.scheduler;
    const hidden = typeof document !== 'undefined' && document.hidden;
    // With sound running, notes are sent well ahead so a stalled page (a model loading, shaders compiling) leaves no hole.
    // Without sound nothing is sent ahead, so that the music can join at once when it starts.
    const live = this.running && !this.guard.lost;
    const horizon = until ?? now + (!live ? s.silentLookaheadSec : hidden ? s.hiddenLookaheadSec : s.lookaheadSec);
    // After a long sleep, skip what is long past rather than playing a burst of stale notes.
    if (!this.offline && now - this.conductor.timeOfStep(this.conductor.nextStep) > s.catchUpSec) {
      for (const step of this.conductor.skipTo(now - 0.05)) this.noteStep(step, false);
    }
    for (const step of this.conductor.advance(horizon)) this.noteStep(step, (live || this.offline) && step.time >= now - 0.03);
    this.emitDue(now);
  }

  /** Queues the callbacks for one step and, if `audible`, plays it. */
  noteStep(step, audible) {
    const { stepInBar, bar, beat } = step;
    if (step.landing) {
      this.pendingEvents.push({ time: step.time, type: 'vibe', data: { from: step.from, to: step.vibe, beat, bar } });
      if (this.running) this.mixer.setAmbience(step.vibe, this.audioTime(Math.max(step.time, this.now())));
    }
    if (step.transition && stepInBar === 0 && step.transition.bar === 0) {
      // Announced from the step the conductor is really carrying out, so a queued change is announced when its
      // own transition bar begins and a cancelled one is never announced at all.
      const tr = step.transition;
      const landStep = step.step + tr.bars * 16;
      this.pendingEvents.push({ time: step.time, type: 'transition', data: { from: step.vibe, to: tr.to, beat, landBeat: landStep / 4, seconds: this.conductor.timeOfStep(landStep) - step.time } });
    }
    if (stepInBar === 0) this.pendingEvents.push({ time: step.time, type: 'bar', data: { bar, beat, vibe: step.vibe, songBar: step.songBar, bpm: step.bpm, time: step.time } });
    if (stepInBar % 4 === 0) this.pendingEvents.push({ time: step.time, type: 'beat', data: { beat, bar, beatInBar: stepInBar / 4, vibe: step.vibe, bpm: step.bpm, time: step.time } });
    if (bar !== this.soloBar && this.soloBar >= 0 && stepInBar === 0) {
      // The new friend's solo bar is over: everyone sings from now on.
      this.choir.forEach((m) => { m.fresh = false; });
      this.soloBar = -1;
    }
    if (audible) {
      // One bad note must never take the music down with it.
      try { this.playStep(step); } catch (err) { console.error('[audio] a step could not be played', err); }
    }
  }

  playStep(step) {
    const song = this.songs[step.vibe];
    const { ctx, mixer } = this;
    const odd = step.stepInBar % 2 === 1;
    // Notes are sent early by the delay of the room's own effects, so they are heard on the grid.
    const t = this.audioTime(step.time) + (odd ? song.swing * step.dur : 0) - (song.room.wobble?.baseSec ?? 0);
    const tr = step.transition;

    if (tr && step.stepInBar === 0 && tr.bar === 0) {
      // The room breathes in: schedule the whole riser now, timed to the gliding tempo.
      const start = step.time;
      const land = this.conductor.timeOfStep(step.step + tr.bars * 16);
      const seconds = (land - start) / tr.bars;
      this.playSfx('transform', { time: start + (tr.bars - 1) * seconds, seconds, target: tr.to });
      mixer.sweepClosed(step.vibe, this.audioTime(start), this.audioTime(land) - 0.02, this.mix.transition.closeToHz);
    }
    if (step.landing) this.playSfx('land', { time: step.time, vibe: step.vibe, songBar: 0 });

    let events = eventsAt(song, step.songBar, step.stepInBar, { intensity: this.intensity, focus: this.focus });
    if (tr) {
      // Transition bar: pitched parts fall silent (their tails ring), only the kick walks on; the last 16th is a held breath.
      const lastBar = tr.bar === tr.bars - 1;
      events = lastBar ? (step.stepInBar === 15 ? [] : events.filter((e) => e.emit === 'kick')) : events;
    }
    // Zero gravity: the first bar after landing in a room marked `floatIn` has no kick — float a bar, then the beat drops.
    if (song.floatIn && step.songBar === 0 && this.lastLandVibe === step.vibe) events = events.filter((e) => e.emit !== 'kick');
    if (step.landing) this.lastLandVibe = step.vibe;
    else if (step.songBar > 0) this.lastLandVibe = null;

    for (const ev of events) {
      if (this.solo && !this.solo.includes(ev.track)) continue;
      const tr2 = song.tracks.find((x) => x.id === ev.track);
      if (ev.choir) { this.singChoir(song, tr2, ev, step, t); continue; }
      const out = mixer.strip(step.vibe, ev.track, tr2.lead || tr2.choir ? { ...tr2, focus: true } : tr2);
      const opts = { ...ev.opts, midi: ev.midi, vel: ev.vel, dur: ev.len * step.dur };
      if (ev.glideFrom != null && (ev.inst === 'theremin' || ev.inst === 'whistle')) opts.glideFrom = ev.glideFrom + (tr2.transpose ?? 0);
      playNote(ctx, out, ev.inst, t + (ev.strum ?? 0), opts);
      if (ev.emit) {
        this.pendingEvents.push({ time: step.time, type: 'hit', data: { kind: ev.emit, vibe: step.vibe, beat: step.beat, time: t + this.audioOffset + (song.room.wobble?.baseSec ?? 0) } });
        if (ev.emit === 'kick' && song.pump) mixer.pumpAt(step.vibe, t, song.pump.depth, song.pump.release);
      }
    }
  }

  /** One note of the answer phrase: sung by the friends, or hinted quietly by an instrument when there are none yet. */
  singChoir(song, track, ev, step, t) {
    const dur = ev.len * step.dur;
    if (this.choir.length === 0) {
      // Nobody to sing it yet: the lead instrument plays it softly, so you can hear someone is missing.
      if (this.intensity >= 1) playNote(this.ctx, this.mixer.strip(step.vibe, 'answer', { gain: 0.5, reverb: track.reverb, focus: true }), song.answerInst, t, { midi: ev.midi, vel: ev.vel * 0.5, dur, decay: Math.max(0.2, dur) });
      return;
    }
    const fresh = this.choir.filter((m) => m.fresh);
    if (fresh.length) this.soloBar = step.bar;
    const singers = fresh.length ? fresh : this.choir.slice(0, CHOIR_SEATS.length);
    const level = 1 / Math.sqrt(singers.length);
    singers.forEach((m, i) => {
      const seat = fresh.length ? CHOIR_SEATS[0] : CHOIR_SEATS[i];
      let midi = ev.midi;
      if (seat.steps) midi = this.scaleStep(song.scale, midi, seat.steps);
      midi += (seat.octave ?? 0) * 12;
      const u = utterance(this.voices, m.personality, 'sing', { seed: m.seed, harmony: harmonyAt(song, step.songBar, step.stepInBar), midi, dur: dur * 0.92, syl: ev.syl });
      const pan = singers.length > 1 ? -0.4 + (0.8 * i) / (singers.length - 1) : 0;
      const dest = this.mixer.strip(step.vibe, `choir${i}`, { gain: track.gain, pan, reverb: track.reverb, delay: track.delay, focus: true });
      for (const s of u.syllables) {
        playNote(this.ctx, dest, 'vox', t + s.at + (i * 7 % 16) / 1000, { ...s, vel: s.vel * u.gain * level * ev.vel, freq: undefined, midi: s.midi + (seat.cents ?? 0) / 100, dur: s.dur });
      }
    });
  }

  /** Moves a note by a number of scale steps. */
  scaleStep(scale, midi, steps) {
    let m = nearest(scale, midi);
    const dir = Math.sign(steps);
    for (let i = 0; i < Math.abs(steps); i++) {
      do { m += dir; } while (!scale.includes(((m % 12) + 12) % 12));
    }
    return m;
  }

  // ───────────────────────────── Effects and voices ─────────────────────────────

  /** The song position (vibe, bar, step) at a clock time. */
  positionAt(time) {
    const c = this.conductor;
    const beat = Math.max(0, c.beatAt(time));
    const bar = Math.floor(beat / 4);
    const stepInBar = Math.min(15, Math.floor((beat - bar * 4) * 4));
    // After the landing of a pending change the new song is the one that counts.
    const p = c.pending;
    const landed = p && bar >= p.landBar;
    const vibe = landed ? p.vibe : c.current.vibe;
    const songBar = bar - (landed ? p.landBar : c.current.landBar);
    return { vibe, songBar: Math.max(0, songBar), stepInBar, beat };
  }

  /** When a sound should start, given how it wants to sit on the grid. Clock time. */
  whenFor(quantize, opts) {
    const now = this.now();
    if (opts.time != null) return opts.time;
    if (opts.atBeat != null) return Math.max(now, this.conductor.timeOfBeat(opts.atBeat));
    const q = opts.quantize ?? quantize;
    const grid = q === 'eighth' ? 0.5 : q === 'beat' ? 1 : q === 'bar' ? 4 : 0;
    if (!grid) return now;
    const beat = this.conductor.beatAt(now);
    return this.conductor.timeOfBeat(Math.ceil((beat - 0.02) / grid) * grid);
  }

  /** How a creature's voice sounds inside an effect: its mouth size and breath, from its personality and seed. */
  voiceColour(who) {
    if (!who) return {};
    const p = this.voices.personalities[who.personality] ?? this.voices.personalities[this.voices.fallback];
    const r = rng(hashSeed(who.seed ?? who.personality));
    r();
    return { size: p.size * (0.94 + r() * 0.12), breath: p.breath };
  }

  /**
   * Plays a sound effect. Does nothing before `start()`.
   *
   * Names: click, back, select, count, hit, tapOff, perfect, miss, friend,
   * learn, spread, eggTap, eggCrack, hatch, walk, approach, knock, jukebox,
   * share (and, used by the engine itself, transform and land).
   *
   * @param {string} name
   * @param {object} [opts]
   * @param {number} [opts.index] `hit`/`tapOff`: which of the four taps (0–3). `count`: which tick (0–3). `eggTap`: how many taps so far.
   * @param {number} [opts.count] `spread`: how many people learned the dance.
   * @param {number} [opts.streak] `miss`: misses in a row so far (it gets shorter, never louder).
   * @param {{personality: string, seed?: string|number}} [opts.voice] The creature whose voice is heard in the effect.
   * @param {{personality: string, seed?: string|number}} [opts.me] `friend`: the player's creature. @param [opts.them] and the resident.
   * @param {number} [opts.atBeat] Play exactly on this beat (sample-accurate).
   * @param {'none'|'eighth'|'beat'|'bar'} [opts.quantize] Override how the effect waits for the grid.
   * @param {number} [opts.pan] −1 (left) … 1 (right).
   * @param {number} [opts.gain] Extra volume, linear.
   * @returns {number|null} Seconds until it starts, or null if nothing was played.
   */
  playSfx(name, opts = {}) {
    const key = RECIPES[name] ? name : ALIASES[name];
    const recipe = RECIPES[key];
    if (!recipe) { console.warn(`[audio] unknown sound effect "${name}"`); return null; }
    if (!this.running) return null;
    const n = this.counters[key] = (this.counters[key] ?? -1) + 1;
    // Pitches are chosen for the harmony at the moment the effect will sound.
    const probe = recipe(this.helper(key, n, opts, this.now()));
    const when = this.whenFor(probe.quantize, opts);
    const h = this.helper(key, n, opts, when);
    const r = recipe(h);
    const t0 = Math.max(this.audioTime(when), this.ctx.currentTime + (this.offline ? 0 : 0.004));
    const strip = { gain: db(r.gain ?? 0) * (opts.gain ?? 1), pan: opts.pan, reverb: r.reverb };
    const dest = this.mixer.oneShot('sfx', h.vibe, strip);
    // The creatures heard in this effect are busy until their last sung note ends.
    const voxEnd = r.notes.reduce((mx, n) => (n.inst === 'vox' ? Math.max(mx, n.at + (n.dur ?? 0.2)) : mx), 0);
    if (voxEnd > 0) for (const who of [opts.voice, opts.me, opts.them]) if (who) this.gate.claim(who.seed ?? who.personality, when, when + voxEnd + 0.08);
    for (const note of r.notes) {
      const { at, inst, lp, ...o } = note;
      let out = dest;
      if (o.pan != null || lp) out = this.mixer.oneShot('sfx', h.vibe, { ...strip, pan: o.pan ?? opts.pan, lowpass: lp });
      playNote(this.ctx, out, inst, t0 + at, o);
    }
    if (r.duck) this.mixer.duck(t0, 1 - db(r.duck[0]), r.duck[1]);
    return when - this.now();
  }

  helper(name, n, opts, when) {
    const pos = this.positionAt(when);
    const vibe = opts.vibe ?? pos.vibe;
    const song = this.songs[vibe];
    const { chord, scale } = harmonyAt(song, opts.songBar ?? pos.songBar, opts.songBar != null ? 0 : pos.stepInBar);
    const rand = rng(hashSeed(name) + n * 7919);
    const target = this.songs[opts.target ?? vibe];
    return {
      vibe,
      n,
      opts,
      rand,
      beat: 60 / this.conductor.tempo.bpmAt(when),
      tone: (i, octave) => (octave + 1) * 12 + chord.root + chord.intervals[Math.min(i, 2)],
      A: (octave) => (octave + 1) * 12 + 9,
      nearChord: (x) => nearest(chord.pcs, x),
      scaleStep: (midi, steps) => this.scaleStep(scale, midi, steps),
      voice: (who) => this.voiceColour(who === 'me' ? opts.me : who === 'them' ? opts.them : opts.voice),
      targetSignature: { inst: target.signature.inst, midi: target.signature.midi, ...target.signature.opts },
    };
  }

  /**
   * A creature says something in its babble language, in tune with the song.
   * Does nothing before `start()`.
   * @param {string} personality 'shy' | 'lively' | 'curious' | 'spinny' | 'bouncy' (others fall back to lively).
   * @param {'hello'|'show'|'happy'|'oops'|'cheer'|'sing'|'hatch'|'babble'} [mood]
   * @param {object} [opts]
   * @param {string|number} [opts.seed] The creature's id: it then always has the same voice and calling-card tune.
   * @param {number} [opts.pan] −1 … 1, where the creature stands.
   * @param {number} [opts.gain] Extra volume (e.g. lower for creatures far away).
   * @param {number} [opts.atBeat] Start exactly on this beat.
   * @param {'none'|'eighth'|'beat'} [opts.quantize] Override the mood's own grid.
   * @param {number} [opts.midi] For 'sing': the note. @param {number} [opts.dur] and its length in seconds.
   * @param {boolean} [opts.force] Speak even if this creature is already speaking.
   * @returns {{startsIn: number, length: number}|null} Seconds until it starts and how long it lasts; null if nothing was played
   *   (before `start()`, or because this creature — same `seed` — is still speaking or singing in an effect and the mood is free-timed;
   *   moods that sit on the grid wait for it to finish instead).
   */
  say(personality, mood = 'hello', opts = {}) {
    if (!this.running) return null;
    const key = `say:${opts.seed ?? personality}`;
    const variation = this.counters[key] = (this.counters[key] ?? -1) + 1;
    const moodCfg = this.voices.moods[mood] ?? this.voices.moods.hello;
    let when = this.whenFor(moodCfg.quantize, opts);
    const who = opts.seed ?? personality;
    // One creature, one voice at a time. If it is still speaking (or singing in an effect), a line that sits on the
    // grid waits for the next grid point after it has finished; a free-timed line is dropped.
    if (!opts.force && this.gate.busy(who, when)) {
      const q = opts.quantize ?? moodCfg.quantize;
      const grid = q === 'eighth' ? 0.5 : q === 'beat' ? 1 : 0;
      if (!grid || opts.time != null) return null;
      when = this.conductor.timeOfBeat(Math.ceil(this.conductor.beatAt(this.gate.freeAt(who)) / grid) * grid);
    }
    const pos = this.positionAt(when);
    const song = this.songs[pos.vibe];
    const u = utterance(this.voices, personality, mood, {
      seed: opts.seed, variation, harmony: harmonyAt(song, pos.songBar, pos.stepInBar),
      beatSec: 60 / this.conductor.tempo.bpmAt(when), midi: opts.midi, dur: opts.dur, syl: opts.syl,
    });
    this.gate.claim(who, when, when + u.length + 0.08);
    const t0 = Math.max(this.audioTime(when), this.ctx.currentTime + (this.offline ? 0 : 0.004));
    const base = { gain: u.gain * (opts.gain ?? 1), reverb: 0.25 };
    const centre = this.mixer.oneShot('voice', pos.vibe, { ...base, pan: opts.pan });
    for (const s of u.syllables) {
      let out = centre;
      if (s.pan != null) {
        // A spinning voice travels across the room as it turns.
        const p = this.ctx.createStereoPanner();
        p.pan.setValueAtTime(s.pan, t0 + s.at);
        p.pan.linearRampToValueAtTime(s.panTo ?? s.pan, t0 + s.at + s.dur);
        p.connect(this.mixer.oneShot('voice', pos.vibe, base));
        out = p;
      }
      playNote(this.ctx, out, 'vox', t0 + s.at, s);
      if (s.thud) playNote(this.ctx, centre, 'bassSub', t0 + s.at + 0.02, { midi: 33, vel: 0.6, dur: 0.12 });
    }
    if (mood === 'cheer') this.mixer.duck(t0, 1 - db(-3), u.length);
    return { startsIn: when - this.now(), length: u.length };
  }
}

/**
 * Creates the game's music, sound effects and voices.
 *
 * The returned object: `start()`, `setVibe(id)`, `beats`, `bpm`, `vibe`,
 * `onBeat(cb)`, `onBar(cb)`, `onVibe(cb)`, `on(type, cb)`, `sfx.play(name, opts)`,
 * `voice.say(personality, mood, opts)`, `setMuted(bool)`, `setIntensity(0–3)`,
 * `setFocus(bool)`, `addFriend(personality, seed)`, `setChoir(list)`, `duck()`,
 * `stream()`, `nextBeat()`, `nextBar()`, `secondsUntilBeat(beat)`, `update()`.
 *
 * @param {ConstructorParameters<typeof MusicEngine>[0]} [options]
 * @returns {MusicEngine}
 */
export function createMusic(options) {
  return new MusicEngine(options);
}
