# Read the Room · 察言观室 — concept brief

Hackathon: V2Fun 3D AI Hackathon, theme "One Room, Infinite Worlds". Target award: Best Use of V2Fun
(maximise Innovation & Creativity). Clean start: nothing from earlier attempts is reused.

## What if
**What if a door led not to what is next to it, but to what the room *means*?**
Homes are arranged by walls and plumbing. Everyday life is arranged by meaning: kettle → morning →
commute; a single sock → the laundromat at 3 a.m. In this game the front door *reads the room*
(the idiom, taken literally): whatever everyday things you leave on the entry console (玄关台) decide
where the door opens. Things are words, the console is a sentence, the door is the reader.

## Experience
First person, 03:47, a small city apartment. Never a top-down or cutaway view: the player stands in
real-scale rooms with a ceiling over their head. You pick up ordinary things, set up to three on the
console, and watch the door's transom window change colour and show a live view of somewhere else.
Open it and walk through with no cut: the laundromat is simply *there*, behind your own front door.

## Core loop (30–60 s)
1. Carry a thing to the console (or take one off).
2. The door reads the sentence at once (local guess < 100 ms: lamp colour, text "伞 + 壶 → 像：等雨的站台"),
   then V2Fun confirms or corrects the reading.
3. Open the door, walk through a seamless portal into that place.
4. The place holds new things (new words) and one wish: a sign saying what it is missing
   ("这里缺一点会响的东西"). Any thing that fits the wish semantically works; V2Fun judges the fit.
5. Granting a wish annexes the place: a piece of furniture at home (wardrobe, fridge, balcony door,
   bathroom door) becomes a permanent doorway to it. Home grows by meaning, not by floor area.
6. The microwave "heats a thought into a thing": type any words (live mode), V2Fun generates an image,
   turns it into a 3D mesh and captions it. The new thing is a new word the door can read.

## Places (all first-person, human-scale, liminal urban dreamcore)
| id | name | everyday life it stands for | annexed through |
|---|---|---|---|
| home | 家，03:47 | rest | — |
| corridor | 没有门牌的楼道 | neighbours; the default "outside" | (not annexed; where the empty sentence leads is home itself) |
| laundromat | 凌晨三点的自助洗衣房 | chores | bathroom door |
| platform | 末班车开走以后的站台 | commute | wardrobe |
| konbini | 不打烊的便利店 | errands, food | fridge |
| rooftop | 水箱天台 | being alone with the city | balcony door |
| unnamed | 还没有名字的地方 | whatever a microwaved thought means | — |

Empty console: the door opens onto the same apartment (the room means only itself; you see your own
hallway recede). `unnamed`: a fogged plaza where the thing you made stands building-sized.

## V2Fun as the engine (not decoration)
| V2Fun capability | What it does in play |
|---|---|
| texts/rankings | The door's reading: ranks every place against the console sentence; judges whether a thing grants a wish |
| images/generations | Microwave step 1: a thought becomes a picture; also the view out of windows, posters, the sky of `unnamed` |
| 3d_models/meshes | Microwave step 2: the picture becomes a 3D thing you can carry; the starting things are V2Fun meshes too |
| images/captions | Gives every thing its meaning (caption + keywords): the text the door reads |
| motions/retrievals | Each granted wish wakes a resident: a figure of light doing an everyday motion found by text |
| 3d_models/conversions | GLB for the browser |
Static hosting has no API key, so everything V2Fun produced for the starting things is baked into the
build (meshes, captions, ranking scores); live calls need the dev server's proxy.

## Aesthetic
Urban dreamcore, liminal space, magical realism. No seaside, no stone arches, no cartoon style.
Triadic colour: orange (h≈28°), green (h≈148°), violet (h≈268°), over desaturated neutrals.
Motivated lighting only: every light has a visible source in the scene and takes one of the three
hues (sodium/tungsten = orange, fluorescent/exit signs = green, dusk sky/neon/CRT = violet).

## Game-design intent (MDA)
- Aesthetics aimed at: discovery, expression, sensation.
- Clear causation: the door always shows the sentence, the top reading and the runner-up with scores.
- Several right answers to every wish; no dominant strategy; secret readings for some pairs.
- Autonomy (any order), competence (learning to steer the door), relatedness (residents, postcards).
- Share: a postcard (screenshot + "我把 伞+金鱼 放在玄关，门开向了 …") you can save.
