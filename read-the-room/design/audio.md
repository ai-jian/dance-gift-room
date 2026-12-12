# Read the Room · 察言观室 — Audio

Implemented in `src/audio/audio.js`. Web Audio API only: every sound is synthesised, no files, no libraries.
Mood: 03:47, hazy, quiet, slightly too still. Nothing harsh, no loud transients, no music as such.

## Harmonic world
The whole game is tuned to the building's **50 Hz mains hum**. Tonal centre "G" = 100 Hz (G2, ~35 cents sharp),
so every fridge, ballast and chiller is already in key. The three hues are three chords over that centre:

| Hue | Chord (over G) | Door reading (two rising notes) | Secret figure (three notes) |
|---|---|---|---|
| orange | stacked fifths G D A | D5 → A5 (a fifth) | D5 A5 E6 (fifths) |
| green | suspended + whole-tone A D G C# | G5 → A5 (a whole tone) | G5 A5 C#6 (whole-tone) |
| violet | minor ninth G D F Bb A | D5 → Bb5 (a minor sixth) | A4 D5 Bb5 (spans a minor ninth) |

## Signal path
Beds and one-shots → one compressor/limiter (−10 dB, 12:1) → master gain 0.8 → mute gain → output.
Shared convolution reverb: 2.8 s stereo impulse generated as decaying noise that darkens 9 kHz → 1 kHz.
Each bed: `mix → main gain → bus` (+ reverb send), and `mix → low-pass → leak gain → bus` for the open door
(leak gain and cutoff 250–1650 Hz follow `setDoorOpen(amount)`). Beds are built once on first use, then only
gain-ramped (1.5 s crossfade, 0.15 s when stepping through a doorway).

## Place beds (send = reverb send)
| Place | Continuous layers | Slow events (from `update`) |
|---|---|---|
| home (0.12) | Fridge: sines 50/100 + triangle 150 Hz (root + fifth) + band-passed rattle; city air: brown noise < 300 Hz with LFO | Clock: identical band-passed tick each second, never a tock, sometimes a stuttered retry; fridge compressor cycles off/on with a shudder |
| corridor (0.35) | Ballast: 100 Hz saw heard only above 1.5 kHz + 100 Hz sine; low air | Radio behind a door (static syllables or two-tone triangle fragments under a 520 Hz low-pass); lift groan (33 Hz saw + cable resonance at 430 Hz); tube flicker tick |
| laundromat (0.22) | Four drums: brown noise < 250–355 Hz, each gain-LFO'd at 0.83/0.91/1.02/1.10 Hz and panned; swish at twice the rate; dryer whirr (148 Hz saw with 5 Hz vibrato + noise); ballast | The sock landing once per turn of each drum; a drip; tube flicker |
| platform (0.60) | Tunnel air: brown noise < 180 Hz with 0.045 Hz LFO; narrow noise resonances on root and fifth; 50 Hz hum | Rail ring (inharmonic high sines, 2–3.5 s); PA chime fragments ending off the root; a far train swell |
| konbini (0.10) | Chillers: 50/100 Hz sines + two saws at 99.5/100.4 Hz beating, fan noise, slow compressor LFO; ceiling hum at 200/300/400 Hz; ballast; faint hiss | Door chime B5 → G5 for nobody, every 40–100 s; tube flicker |
| rooftop (0.18) | Wind: band-passed noise with two LFOs on cutoff and two on gain, plus a narrow whistle; water tank: low noise through a feedback comb at 10 ms (rings at 100 Hz); city: brown noise < 140 Hz + D drone | Gusts; a thermal knock rung by the tank's comb; beacon blip every 2 s; far train |
| unnamed (0.70) | Seven detuned sine pairs (G D A Bb C# A D), each faded by its own 0.011–0.04 Hz LFO, so one chord drifts through all three hues; a trace of air | None |

## One-shots (`sfx`)
| Name | Synthesis |
|---|---|
| step | Sine thud with falling pitch + heel and toe noise bursts; filter per surface (wood low-pass 420, tile 1.9 k, concrete 750, lino 1.1 k); pitch, level and foot vary every call |
| pick / place | Rising A→D blip with a tick / falling 165→92 Hz thud with a soft tap |
| door-open / door-close | Two latch clicks + a saw creak through a moving narrow band-pass / 86→50 Hz thud with brown noise |
| reading | Two glassy notes (sine + beating twin + partials at 2.76× and 5.4×) in the hue's interval |
| reading-confirm | The same two notes together with the octave over the hue's root and fifth |
| reading-secret | The hue's chord swelling in underneath, the three-note figure, a detuned shadow an octave up |
| cross | Noise band sweeping 280 → 1700 → 220 Hz, a 62→38 Hz pressure tone, a small pop |
| wish-far / wish-near | Dead low thud, no reverb / D5 → A5 glass over the fifth, left open |
| wish-granted | G add9 (triangle + sine pairs) swelling 1.2 s through an opening low-pass, 50 Hz floor, bell on G5 then D6; ~3.8 s |
| annex | Low clunk and metallic band under a 900 Hz low-pass, almost all reverb, then D and A hanging |
| microwave-start / -loop-stop / -ding | Beep + door clunk and a hum (50/100 Hz, fan noise, 0.4 Hz turntable LFO) that runs until stopped / silent stop / bell on G6 |
| postcard / ui | Two shutter clicks and three paper catches / a 35 ms tick |

## Tuning
All levels, reverb sends, fade times and event intervals are in `CONFIG` at the top of `audio.js`.
Levels were set by calculation, not by ear: a listening pass in the browser is still owed.
