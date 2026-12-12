# Read the Room · 察言观室 — game design

Source of truth for values: `src/data/content.json`. Nothing here is hardcoded in the game; this doc
explains why the numbers are what they are. Concept: `design/concept.md`.

## 1. Overview
First person, 03:47, a small flat. The player leaves up to three everyday things on the console by
the front door. The door reads them as a sentence and opens onto the place the sentence means. Each
place is missing something (a wish). Bringing a thing that fits annexes the place: a piece of furniture
at home becomes a permanent doorway to it. Four wishes granted ends the night at 03:48.

## 2. Rules
**The door's reading.** For each destination place `p` (corridor, laundromat, platform, konbini, rooftop):

    score(p) = sum of affinity[t][p] for each thing t on the console
             + sum of bonus for each pair where both things are on the console and pair.place == p

- Empty console: the door opens onto home itself. No scoring.
- `best < tuning.unnamedThreshold` (0.35): the door opens onto `unnamed`.
- Otherwise the highest score wins. If `best - second <= tuning.nearTieMargin` (0.12) the transom shows
  the runner-up too and its lamp wavers between the two hues. An exact tie resolves in `places` order.
- A matched pair replaces the plain reading ("伞 + 壶 → 像：站台") with its `readingZh`.
- Scores are raw sums (not averaged). A third thing is therefore always a steering input, never noise.

**Wishes.** A thing set down at a wish sign grants it when `fit[thing] >= threshold`. Within 0.10 below
the threshold the place answers with hint `wish-near`; further away, `wish-far`. The thing stays in the
place when granted (it becomes part of it); a rejected thing can be picked up again. No fail state.

**Carrying.** One thing in hand at a time. The thing in hand is not on the console, so the sentence
that opens the door and the answer carried through it are two separate choices.

**Live mode.** V2Fun text ranking replaces `affinity` (query = captions of the console things, documents
= place `describe`) and `fit` (query = wish `query`, document = thing caption). The local numbers answer
in under 100 ms; the live result confirms or corrects them. Pair bonuses are always local.

## 3. Content tables
Single-thing readings (bold = wins alone; affinity order: corridor / laundromat / platform / konbini / rooftop):

| thing | found in | cor | lau | pla | kon | roo | grants wish at |
|---|---|---|---|---|---|---|---|
| keys 钥匙 | home | **.82** | .10 | .30 | .15 | .22 | laundromat |
| umbrella 伞 | home | .34 | .12 | **.52** | .28 | .46 | rooftop |
| kettle 水壶 | home | .18 | .14 | **.40** | .36 | .16 | platform |
| single-sock 单只袜子 | home | .12 | **.88** | .10 | .08 | .30 | rooftop |
| goldfish-bowl 金鱼缸 | home | .15 | .34 | .12 | .20 | **.38** | konbini |
| alarm-clock 闹钟 | home | .20 | .22 | **.66** | .18 | .14 | laundromat |
| cup-noodles 杯面 | home | .14 | .16 | .26 | **.86** | .20 | platform |
| potted-plant 盆栽 | home | .36 | .08 | .10 | .16 | **.58** | konbini |
| radio 收音机 | home | .30 | .32 | .36 | .24 | **.44** | laundromat |
| bicycle-bell 车铃 | corridor | **.58** | .10 | .40 | .14 | .18 | laundromat |
| damp-shirt 湿衬衫 | laundromat | .12 | **.84** | .10 | .08 | .48 | rooftop |
| train-ticket 车票 | platform | .16 | .08 | **.92** | .22 | .10 | none (a pure word) |
| canned-coffee 热罐装咖啡 | konbini | .12 | .14 | .44 | **.80** | .24 | platform |
| spring-onions 一盆小葱 | rooftop | .22 | .06 | .06 | .46 | **.60** | konbini |

Reaching each place with home things only (at least two ways each):
corridor = keys · keys+radio | laundromat = single-sock · sock+goldfish-bowl |
platform = alarm-clock · umbrella · umbrella+kettle | konbini = cup-noodles · kettle+cup-noodles |
rooftop = potted-plant · radio · umbrella+goldfish-bowl.

Wishes:

| # | place | sign | threshold | granting things (fit) | annexed via |
|---|---|---|---|---|---|
| 1 | laundromat | 这里缺一点会响的东西 | 0.50 | radio .92, alarm-clock .88, bicycle-bell .86, keys .56 | bathroom door |
| 2 | platform | 这里缺一点暖的东西 | 0.55 | kettle .88, canned-coffee .86, cup-noodles .80 | wardrobe |
| 3 | konbini | 这里缺一样活的东西 | 0.60 | goldfish-bowl .92, potted-plant .88, spring-onions .84 | fridge |
| 4 | rooftop | 这里缺一件要晾的东西 | 0.65 | damp-shirt .94, single-sock .90, umbrella .68 | balcony door |

Routes created by non-home answers: corridor → laundromat (bell), konbini → platform (coffee),
rooftop → konbini (spring onions), laundromat → rooftop (shirt).

Secret readings: 10 pairs, two per destination; 9 use home things only (9 of the 36 home pairs, so
about one experiment in four pays out) and 1 crosses places (alarm-clock + train-ticket).

## 4. How the theory is served
**MDA.** Target aesthetics, in order: Discovery (what does the door make of this?), Expression (my
sentence, my postcard), Sensation (walking through your own front door into a laundromat with no cut).
Dynamics wanted: hypothesis-and-test with things as words; carrying an answer across places; hunting
pairs. Mechanics that produce them: additive affinity, pair bonuses, wish thresholds, annexing.

**Engagement loop, feedback under 100 ms, clear causation.** Setting a thing down triggers, in the same
frame budget: a placement sound, the transom lamp hue, and the sentence text with top reading and
runner-up scores. All of it comes from the local table, never from the network. The live ranking then
confirms or corrects with a visible "re-reading" flicker, so a late change reads as the door thinking,
not as a bug. Causation is always on screen: the sentence, the winner, the runner-up, the numbers.

**Flow channel.** Challenge is knowledge, not dexterity: the player's skill is their model of how the
door reads. The curve is in section 6. Failure costs one walk back, matched to how often it happens.

**Self-determination theory.**
- Autonomy: wishes in any order; every wish has 3–4 answers; every place has 2+ sentences that reach it.
- Competence: each thing wins somewhere readable, and the near-tie display teaches steering ("the door
  cannot decide — leave one more"). `wish-near` tells the player their reasoning was close.
- Relatedness: each granted wish wakes a resident, a figure of light doing an ordinary thing in a place
  the player completed. Home visibly keeps what the player did.

**Bartle types.** Explorers: 10 secret readings, the ambiguous things (goldfish-bowl, kettle, radio),
the `unnamed` plaza. Achievers: four annexed doorways visible at home, a readings count on the postcard.
Socializers: postcards and comparing sentences ("what did yours open with the fish?"). Killers/competitors:
deliberately not served; no timer, no score, no leaderboard. This is a stated non-goal.

**Reward scheduling.** Fixed ratio: four wishes, four doorways, each a large permanent change to home.
Variable ratio: secret readings at roughly 1 in 4 home pairs, enough that curiosity is rewarded early
and often without every pair being special. Each new place also pays out one new thing (a new word),
so every trip returns something even when the wish is not granted.

**No dominant strategy.**
- No thing wins more than one place alone by a clear margin, and every column's top value belongs to a
  different thing than its second way in.
- No thing grants more than one wish. Each of the nine home things answers exactly one.
- The thing that best opens a place never grants that place's wish (sock opens the laundromat; the
  laundromat wants sound). The obvious key is never the answer, so "carry the opener through" fails
  and the player must think about what the place means, not just how to get there.
- Filling all three slots is not always better: a third thing can flip the winner (keys+sock reads
  laundromat .98 over corridor .94, a near-tie).

## 5. Onboarding: first 3 minutes
No tutorial panels. One short line at a time, bottom of screen, each replaced by the next.

| time | beat | line shown | what it teaches |
|---|---|---|---|
| 0:00 | Standing in the hall, facing the door. Keys already on the console; transom glows green. | 03:47。睡不着。 | Where you are. |
| 0:10 | Transom text: "钥匙 → 像：楼道". Door opens on the corridor. | 钥匙在玄关台上，和平时一样。 | The normal case looks normal. |
| 0:30 | In the corridor the bicycle bell rings once when approached. Player picks it up. | 拿起来。 | Pick up; places hold things. |
| 0:50 | Back home. Player takes the keys off. Transom turns orange: own hallway receding. | 台上什么也没有。门只读到了家。 | The rule, by subtraction. First uncanny moment. |
| 1:15 | The sock lies in the light by the bed. Player sets it on the console; lamp turns green at once. | 门在读这个房间。 | One thing, one reading, instant. |
| 1:35 | Walk through: the laundromat is behind the front door. | (arrival line only) | The portal payoff. |
| 1:50 | Wish sign. Sock in hand, if tried, is refused. | 这里在等一样东西。 | Opener is not the answer. |
| 2:10 | Bell, keys, radio or alarm clock set down: sound, resident appears. | 有声音了。浴室门后，多出一间。 | Wish, grant, annex. |
| 2:40 | Home through the bathroom door. Console is free. | 换一样东西放上去。 | The game is now open. |

Each mechanic appears alone before it is combined: reading (keys), empty console, single thing (sock),
wish, annex. Pairs and near-ties are left to be found. The microwave hint appears only after wish 1.

## 6. Difficulty curve across the four wishes
Order is free; the curve is the order most players will fall into, because of how easy each door is
to open.

| wish | door opened by | answers | at home | threshold | what makes it harder |
|---|---|---|---|---|---|
| 1 laundromat | sock alone (.88) | 4 | 3 | 0.50 | Nothing. Almost any noisy thing works; kettle (.44) is a near miss that teaches the threshold. |
| 2 platform | alarm-clock or umbrella alone | 3 | 2 | 0.55 | Opener and answer come from different rooms of meaning (time vs warmth). |
| 3 konbini | cup-noodles alone | 3 | 2 | 0.60 | A release beat: the answers are literal, the carry is the pleasure (a goldfish on a shelf). |
| 4 rooftop | plant, radio or a pair; no single strong key | 3 | 2 | 0.65 | Lateral: the sock "belongs" to the laundromat, the umbrella only just clears (.68), the cleanest answer is in another place. |

Sawtooth: wish 2 raises tension, wish 3 releases it, wish 4 sets the highest baseline. Thresholds
rise 0.05 per wish; the count of home answers falls from 3 to 2 while the non-home answer gets stronger.

## 7. Why players share
- The postcard is a sentence anyone understands without having played: "我把 伞 + 金鱼缸 放在玄关，门开向了水箱天台 —— 把雨还给天".
- Secret readings are short, quotable and collectable (n/10 printed on the postcard).
- The microwave makes each player's `unnamed` unique: their own thought, building-sized, in fog.
- The first walk through the front door into a laundromat is a ten-second clip that explains the game.

## 8. Risks and mitigations
| risk | mitigation |
|---|---|
| Live ranker disagrees with the baked table and the reading flips after the player has committed. | Local result drives feedback; live result may only change the reading before the door is opened, and shows as a re-reading flicker. Baked numbers were written to match concrete nouns in `describe`. |
| Live scores arrive on a different scale, so 0.35 / 0.12 / wish thresholds stop meaning anything. | Min-max normalise live scores per query before applying tuning values; calibrate against the 14 baked things at dev time. |
| Raw sums make three things always beat one, hiding subtle readings. | Near-tie display, pair bonuses sized 0.25–0.40 (about half a strong affinity), and openers that work alone. Revisit averaging only if playtests show slot-stuffing. |
| Three hues for six destinations: lamp colour alone is ambiguous. | Hue is the fast cue, the transom text is the precise one; both appear together. |
| Players assume the opener is the answer and feel cheated when the sock is refused. | Taught in onboarding at 1:50 with a soft refusal and no penalty; `wish-near` softens close misses. |
| Wish wording is too vague for a ranker (or a player). | Each `query` names concrete properties (rings, hot, grows, wet); signs stay short and literal. |
| `unnamed` reads as a failure state. | It is the most spectacular place and has its own arrival line; no hint text calls it wrong. |
| Mesh or caption generation fails or is slow at the microwave. | The thing appears first as a captioned card-shaped placeholder the door can already read; the mesh swaps in when ready. |
| train-ticket grants no wish and feels useless. | It is the strongest word in the game (.92) and half of a secret pair; watch in playtest, and if it is ignored give it a fit at the rooftop. |

## 9. Tuning knobs (all in `content.json`)
| knob | value | category | safe range | note |
|---|---|---|---|---|
| `tuning.consoleSlots` | 3 | gate | 2–4 | More than 3 makes sums unreadable. |
| `tuning.nearTieMargin` | 0.12 | feel | 0.08–0.20 | Higher = the door hesitates more often. |
| `tuning.unnamedThreshold` | 0.35 | gate | 0.25–0.38 | Must stay below .38 or goldfish-bowl alone falls into `unnamed`. |
| `tuning.carryDistance` | 0.9 m | feel | 0.6–1.2 | Held thing's distance from the camera. |
| `tuning.reach` | 2.4 m | feel | 1.8–3.0 | Pick-up and set-down range. |
| `wishes[].threshold` | .50 / .55 / .60 / .65 | curve | ±0.05 | rooftop must stay ≤ .68 or umbrella stops granting. |
| `pairs[].bonus` | .25–.40 | curve | .20–.50 | Must not exceed a strong single affinity. |

## 10. Acceptance criteria
- Functional: empty console opens home; keys alone opens corridor; every row of "reaching each place"
  in section 3 holds; every pair alone opens its own `place`; each wish is granted by exactly the
  things listed and by no others; a thing scoring under 0.35 everywhere opens `unnamed`.
- Feedback: lamp hue and sentence text change in under 100 ms of set-down with the network disabled.
- Experiential (playtest, 5 players, no instruction): all reach the laundromat within 2 minutes; at
  least 4 grant wish 1 within 3 minutes; at least 3 find a secret reading unprompted; at least 3 can
  say, in their own words, why the sock was refused.
