# Read the Room · 察言观室 — Art Bible

Visual source of truth. Everything is built procedurally in Three.js (primitives, canvas textures,
emissive materials, lights, fog, post). No external art assets, no font downloads.
Source brief: `design/concept.md`. Shader and post-pass implementation belongs to technical-artist.

## 1. Identity

| Axis | We are | We are not |
|---|---|---|
| Genre of image | Urban dreamcore, liminal space, magical realism | Cartoon, vaporwave, stock surrealism |
| Setting | Chinese city at 03:47: apartment, stairwell, laundromat, station, konbini, rooftop | Seaside, stone arches, ruins, nature |
| Mood | Hazy, quiet, slightly too still; someone was just here | Horror, jump scares, whimsy |
| Realism | Real dimensions, real fittings, worn surfaces; exactly one impossible detail per place | Many oddities at once |
| Colour | Strict triad over tinted neutrals | Any fourth hue, pure white, pure black |
| Light | Every light has a visible source the player can walk up to | Unmotivated fill, "studio" light |

## 2. Palette (strict triad)

Hue tolerance for anything drawn or lit: ±8° around 28° / 148° / 268°.

| Hue | Deep (large dark surfaces) | Mid (painted surfaces, dado) | Bright (signs, saturated lights) | Emissive (light sources, glow) |
|---|---|---|---|---|
| Orange 28° (O) | `#573619` | `#AE6729` | `#F09342` | `#FFB370` |
| Green 148° (G) | `#19432D` | `#388A5E` | `#5CD695` | `#80FFBB` |
| Violet 268° (V) | `#311C4A` | `#683E98` | `#A467E9` | `#C999FF` |

Shorthand: `O-D O-M O-B O-E`, `G-D ...`, `V-D ...`.

| Neutral | Hex | Tint from | Use |
|---|---|---|---|
| N0 ink | `#120F15` | violet | Darkest value allowed; text, deep shadow, vignette tint |
| N1 asphalt | `#252D29` | green | Floors outdoors, machine interiors, track bed |
| N2 concrete | `#514B58` | violet | Concrete, grout, steel in shade |
| N3 putty | `#938476` | orange | Terrazzo base, aged plaster, laminate edges |
| N4 tile | `#B6C3BC` | green | Wall tile, machine bodies, ceilings |
| N5 paper | `#EADFD7` | orange | Lightest value allowed; paper, sign text, plaster |

Usage rules

| Rule | Spec |
|---|---|
| Albedo | Large surfaces use neutrals or Deep/Mid steps only. Bright is for signs and small objects. Emissive step is only for things that emit. |
| Light colour | Real-time lights use only a Bright or Emissive step. Orange = sodium/tungsten, green = fluorescent/exit sign/appliance display, violet = dusk sky/neon/CRT. |
| 60/30/10 | Per place, of the chromatic pixels in a typical view: dominant ≈ 60 %, secondary ≈ 30 %, accent ≈ 10 %. Check: blur a screenshot, histogram hue in ±15° windows, accept ±10 points. |
| Accent | The 10 % is always small, bright and far or precise (a sign, one lamp, a display). Never a wall. |
| Generated content | V2Fun images shown in world (posters, window views, `unnamed` sky) are graded: desaturate 35 %, then duotone toward N0 (shadows) and the place's dominant Emissive (highlights) at 50 % mix. |
| Exception | Carried things (V2Fun meshes) keep their own colours; they are the foreign words in the sentence. Nothing else may break the triad. |

### Dominant hue per place (the six permutations, plus one undecided)

| Place | Key | Dominant 60 | Secondary 30 | Accent 10 | Where the 60 lives |
|---|---|---|---|---|---|
| home | low | Orange | Violet | Green | Tungsten on plaster and laminate |
| corridor | low | Green | Violet | Orange | Green dado, tube light on N4 walls |
| laundromat | high | Green | Orange | Violet | Tube light on white tile, green chairs |
| platform | mid | Violet | Green | Orange | Dusk sky, board glow on concrete |
| konbini | high | Orange | Green | Violet | Warm ceiling panels, fascia stripe, shelf edges |
| rooftop | low | Violet | Orange | Green | Sky dome and its bounce on tanks |
| unnamed | mid, flat | Neutral 70 | O/G/V 10 each | — | Fog and paving; the triad appears only as three lamps |

Low key: mean frame luminance 18–25 %. Mid: 28–35 %. High: 40–50 %. Same dominant never shares a key (home vs konbini, corridor vs laundromat, platform vs rooftop).

## 3. Human scale

Camera: eye height 1.60 m, vertical FOV 68°, near 0.05, far 200. Player radius 0.25 m. 1 unit = 1 m.

| Element | Size (m) |
|---|---|
| Apartment front door leaf | 0.90 w × 2.05 h, frame 0.06, wall depth 0.20 |
| Transom above front door | 0.90 w × 0.35 h, sill at 2.10, top at 2.45 |
| Interior door (bathroom) | 0.70 × 2.00 |
| Wardrobe opening / fridge door / balcony slider | 0.80 × 1.90 / 0.70 × 1.85 / 0.80 × 2.05 |
| Door handle / peephole / light switch | 1.00 / 1.50 / 1.30 above floor |
| Entry console (玄关台) | 1.20 w × 0.35 d × 0.85 h |
| Seat / table / counter | 0.45 / 0.75 / 0.90 high |
| Skirting / dado line | 0.10 / 1.10 high |
| Stair riser / tread | 0.165 / 0.27 |

| Place | Footprint (m) | Ceiling (m) | Critical widths | Repeat module |
|---|---|---|---|---|
| home | Entry hall 1.2 × 3.2 opening to living/kitchen 3.6 × 4.8 | 2.60 | Hall 1.20 | — |
| corridor | 1.4 × 43 (fog hides the end) | 2.50 | 1.40 | Door + tube every 3.6 |
| laundromat | 6 × 11 | 2.80 | Aisle 1.6 between machines and tables | Machine 0.65 wide |
| platform | 5 × 90, edge 1.1 above track bed | Canopy underside 3.20 | Platform 5.0, track gap 3.4 | Column + tube every 6 |
| konbini | 7 × 10 | 2.70 | Aisle 1.10, shelves 1.35 high (see over them) | Shelf bay 0.9 |
| rooftop | 12 × 16 inside a 1.10 parapet | Open sky; stair hut 2.4 | Hut door 0.8 × 2.0 | Skyline boxes 40–140 away |
| unnamed | Unbounded plaza | Open fog; lamp posts 4.5 | — | Lamp grid 9 × 9; the thing 12–18 tall at about 22 away |

Rule: indoors, a ceiling or canopy is always overhead and within 3.2 m. Nothing is ever built smaller than life to save space.

## 4. Materials

All `MeshStandardMaterial` unless noted. Canvas maps 512 px per 2 m of surface (signs: 512 px per metre).
Bake a contact gradient into every wall and floor map: darken 15 % within 0.15 m of edges (replaces SSAO).

| ID | Material | Colour | Rough | Metal | Canvas pattern |
|---|---|---|---|---|---|
| M1 | Eggshell plaster | N5 or N3 above dado; hue Mid below 1.10 m | 0.90 | 0 | ±3 % value mottle, faint vertical roller streaks, hand-height grime band at 0.9–1.3 m |
| M2 | Small square tile | N4, grout N2 | 0.35 | 0 | 100 mm squares, 3 mm grout, 1 tile in 40 shifted ±6 % value, 1 in 200 missing |
| M3 | Terrazzo (水磨石) | N3 base | 0.55 | 0 | Speckle 2–6 mm: N5 50 %, N2 40 %, triad chips 10 %; brass strips every 0.9 m |
| M4 | Ribbed metal | N4 (stainless) or N2 (painted) | 0.35 | 0.90 | Horizontal ribs 40 mm pitch as light/dark gradient bands, also in roughnessMap; vertical scuffs |
| M5 | Frosted / wired glass | N5 at opacity 0.45, plus emissive when backlit | 0.65 | 0 | 8 mm pressed diamond pattern, or 12 mm wire grid for bathroom door and transom |
| M6 | Concrete / asphalt | N2 or N1 | 0.95 | 0 | Cloudy stains, joints every 3 m, tide marks at wall bases, patch repairs in a darker value |
| M7 | Laminate / veneer | O-D or O-M | 0.60 | 0 | Straight grain 2–5 mm, banding every 0.3 m, pale worn edges in N3 |
| M8 | Enamelled steel / plastic | N5, or hue Mid for branded bodies | 0.30 | 0.10 | Clean, yellowing gradient toward edges, sticker ghosts (paler rectangles) |

Emissive surfaces: colour = Emissive step, `emissiveIntensity` 1.5–4 so they pass the bloom threshold. Lit non-emissive surfaces must stay under the threshold.

## 5. Lighting

Global rules

| Rule | Spec |
|---|---|
| Budget | Max 6 real-time lights per place. Everything else is an emissive surface. Ambient/hemisphere does not count. |
| Shadows | One shadow caster per place (light 1 in each table), PCFSoft, 1024 map. |
| Rel scale | 1.0 = the place's key. Starting values in physical units: Point/Spot ≈ 12 cd × rel; RectArea ≈ 4 × rel ÷ area in m² (clamp 2–30); Directional ≈ 2.5 × rel. Tune by eye to the key target in section 2. |
| Pools | In corridor and platform the repeating tubes are emissive; the real lights jump to the fixtures nearest the player. |
| Portals | A place seen through a door is lit and fogged by its own scene; the budget is per scene. |
| Fog | `FogExp2`; clear colour equals fog colour. Emissive halos (additive sprites) may punch through fog for the far warm light. |
| Sky light | Directional is allowed only where sky is visible (platform, rooftop, unnamed). |

### home — 家，03:47 (fog `#2A1D16` d 0.030; ambient `#573619` × 0.35; exposure 0.90)

| # | Source object | Type | Colour | Rel | Position | Motivates |
|---|---|---|---|---|---|---|
| 1 | Paper-shade lamp on the console | Point | `#FFB370` | 1.0 | On console, 1.15 high, beside the door | This is where the sentence is read; safety |
| 2 | Transom window | RectArea 0.9 × 0.35 | Destination Emissive | 0.6 | 2.275 high, facing into the hall | The door is paying attention |
| 3 | Range-hood bulb | Spot, 50° | `#F09342` | 0.5 | Over the hob, pointing down | Someone was just up |
| 4 | Living-room window behind a thin curtain | RectArea 1.2 × 1.4 | `#A467E9` | 0.35 | Far wall, sill 0.9 | The city is awake without you |
| 5 | CRT TV showing static | Point, flicker ±15 % at 8–12 Hz | `#C999FF` | 0.25 | Low cabinet, 0.6 high | Company without a person |
| 6 | Microwave display and cavity | Point | `#80FFBB` | 0.2, to 0.8 while heating | On top of the fridge, 1.5 high | Where a thought becomes a thing |

Emissive only: all clocks (green 7-segment), router LEDs, fridge door seam, hallway light switch neon, light line under the bathroom door.

### corridor — 没有门牌的楼道 (fog `#1F382B` d 0.045; ambient `#19432D` × 0.45; exposure 0.85)

| # | Source object | Type | Colour | Rel | Position | Motivates |
|---|---|---|---|---|---|---|
| 1 | Nearest ceiling tube | RectArea 1.2 × 0.1 | `#80FFBB` | 1.0 | Ceiling, nearest fixture | Institutional wakefulness |
| 2 | Next tube ahead | RectArea 1.2 × 0.1 | `#80FFBB` | 0.8 | +3.6 m | Rhythm pulling you forward |
| 3 | Tube after that, faulty | RectArea, drops out 80 ms every 2–7 s | `#80FFBB` | 0.7 | +7.2 m | Neglect |
| 4 | Exit sign 安全出口 EXIT over the stair door | Point | `#5CD695` | 0.3 | 2.2 high, behind the player's start | A way out that is always the same distance |
| 5 | Lattice window at the far end | RectArea 1.0 × 1.2 | `#A467E9` | 0.4 | Held 30 m ahead of the player | Outside exists, but not for you yet |
| 6 | Light under one neighbour's door | Point at floor level | `#F09342` | 0.35 | Seventh door ahead, 0.05 high | The one neighbour still awake |

Emissive only: all other tubes, peepholes, lift call button (orange), meter-box LEDs, doorbells.

### laundromat — 凌晨三点的自助洗衣房 (fog `#2D523E` d 0.030; ambient `#388A5E` × 0.50; exposure 1.05)

| # | Source object | Type | Colour | Rel | Position | Motivates |
|---|---|---|---|---|---|---|
| 1 | Ceiling troffer row A | RectArea 4.8 × 0.3 | `#80FFBB` | 1.0 | Over the machine aisle | Nothing is hidden; nobody is here |
| 2 | Ceiling troffer row B | RectArea 4.8 × 0.3 | `#80FFBB` | 0.9 | Over the folding tables | Same |
| 3 | Dryer drum bulbs (wall of dryers) | Point | `#FFB370` | 0.6 | Centre of dryer wall, 1.4 high | Warmth of other people's clothes |
| 4 | Detergent vending machine front | Point | `#F09342` | 0.3 | Back corner, 1.2 high | Small commerce that never sleeps |
| 5 | Reversed neon sign in the shopfront | RectArea 1.6 × 0.4 | `#A467E9` | 0.35 | Front glass, 2.1 high | The street, seen from the wrong side |
| 6 | Wall-bracket CRT TV | Point, flicker | `#C999FF` | 0.2 | Corner, 2.2 high | A programme nobody chose |

Emissive only: every drum window (orange), washer displays (green), change-machine slot, wall clock face.

### platform — 末班车开走以后的站台 (fog `#221630` d 0.028; ambient `#311C4A` × 0.50; exposure 0.90)

| # | Source object | Type | Colour | Rel | Position | Motivates |
|---|---|---|---|---|---|---|
| 1 | Departure board, every row `--:--` | RectArea 1.6 × 0.5 | `#C999FF` | 1.0 | Hung at 2.6, 6 m ahead | Information that is no longer useful |
| 2 | Dusk sky band above the opposite wall | Directional, elevation 12° | `#A467E9` | 0.4 | From across the tracks | Time stopped at the edge of night |
| 3 | Nearest canopy tube | RectArea 1.2 × 0.1 | `#80FFBB` | 0.7 | Canopy, nearest fixture | Public light, indifferent |
| 4 | Next canopy tube | RectArea 1.2 × 0.1 | `#80FFBB` | 0.6 | +6 m | Rhythm to the vanishing point |
| 5 | Exit sign 出口 EXIT over the stairs | Point | `#5CD695` | 0.3 | Near end, 2.4 high | You could leave; you do not |
| 6 | Single sodium lamp at the platform's far end | Spot, 60°, plus halo sprite | `#F09342` | 0.6 | 60 m away, 4 high | Someone might still be waiting there |

Emissive only: remaining tubes, vending machine front (orange), platform clock, blank ad lightboxes on the far wall (V-M), two orange tail lights in the tunnel fog.

### konbini — 不打烊的便利店 (fog `#694D35` d 0.020; ambient `#AE6729` × 0.50; exposure 1.10)

| # | Source object | Type | Colour | Rel | Position | Motivates |
|---|---|---|---|---|---|---|
| 1 | Ceiling light-panel row A | RectArea 6 × 0.6 | `#FFB370` | 1.0 | Over the front aisles | Relentless welcome |
| 2 | Ceiling light-panel row B | RectArea 6 × 0.6 | `#FFB370` | 0.9 | Over the back aisles | Same |
| 3 | Open chiller wall | RectArea 5 × 1.8, vertical | `#80FFBB` | 0.6 | Back wall, facing the shop | Cold abundance |
| 4 | Hot-food cabinet heat lamp | Spot, 40° | `#F09342` | 0.5 | On the counter, pointing down | The only warm thing made for someone |
| 5 | Insect zapper over the entrance | Point | `#A467E9` | 0.3 | Above the sliding door, 2.4 high | Night pressing on the glass |
| 6 | Till display | Point | `#5CD695` | 0.2 | Counter, 1.1 high | A transaction waiting for a person |

Emissive only: fascia stripe (orange), shelf-edge strips, ATM and copier screens (violet), coffee-machine buttons, drinks-fridge door frames.

### rooftop — 水箱天台 (fog `#3F255E` d 0.016; hemisphere sky `#683E98` / ground `#573619` × 0.50; exposure 0.85)

| # | Source object | Type | Colour | Rel | Position | Motivates |
|---|---|---|---|---|---|---|
| 1 | Brightest band of the dusk sky | Directional, elevation 15° | `#A467E9` | 1.0 | From the west | Alone under something very large |
| 2 | City sodium glow rising past the parapet | RectArea 8 × 1, facing up and in | `#F09342` | 0.5 | Outside the east parapet, 0.5 below its top | The city breathing underneath |
| 3 | Bulkhead lamp over the stair-hut door | Point | `#FFB370` | 0.7 | 2.2 high on the hut | The way back down is warm |
| 4 | Pump control box indicator | Point | `#5CD695` | 0.25 | Tank leg, 1.3 high | The building's quiet machinery |
| 5 | Back of a rooftop neon sign on scaffolding | RectArea 4 × 1.2 | `#C999FF` | 0.5 | North edge, 3 high, letters mirrored | Advertising to nobody |
| 6 | Beacon on the antenna mast | Point, 1 s on / 2 s off | `#F09342` | 0.3 | Mast top, 6 high | A slow pulse; time passes here only |

Emissive only: skyline windows (instanced quads: 85 % orange, 10 % green, 5 % violet), A/C unit LEDs, sky dome (unlit gradient V-M at horizon to N0 at zenith).

### unnamed — 还没有名字的地方 (fog `#726867` d 0.040; ambient `#B6C3BC` × 0.60; exposure 1.00)

| # | Source object | Type | Colour | Rel | Position | Motivates |
|---|---|---|---|---|---|---|
| 1 | Lamp post, sodium | Spot, 70° | `#F09342` | 0.8 | Grid post nearest the thing, 4.5 high | The triad not yet mixed |
| 2 | Lamp post, fluorescent head | Spot, 70° | `#5CD695` | 0.8 | Second nearest post | Three coloured shadows from one thing |
| 3 | Lamp post, neon ring head | Spot, 70° | `#A467E9` | 0.8 | Third nearest post | Same |
| 4 | Glow under the thing | Point | Emissive step nearest the thing's average hue | 0.5 | At its base, 0.5 high | It is alive with meaning but unnamed |
| 5 | Sky panel (generated image, graded) | Directional from zenith | `#C999FF` | 0.3 | Straight down | A thought hanging over everything |
| 6 | The free-standing door you came through | RectArea 0.9 × 2.05 | `#FFB370` | 0.6 | At the doorway, facing out | Home is one step behind you |

Emissive only: all other lamp heads (N5 dimmed, they have "not chosen" a hue), bus-stop sign, kiosk shutter seam.

## 6. Place identity: motifs and the one anomaly

| Place | Signature props and architecture | The one anomaly |
|---|---|---|
| home | Entry console with lamp; steel front door with peephole and faded paper 福 (orange); shoe rack with one pair of slippers; fuse box; window with security grille (防盗网) and thin curtain; CRT on a low cabinet; microwave on the fridge; thermos and rice cooker; folding drying rack; numberless wall calendar | Every clock in the flat reads 03:47 with a blinking colon and never advances |
| corridor | Green dado (墙裙) to 1.10 m; identical steel security doors every 3.6 m with blank brass plates; identical doormats; stamped service ads on the wall (same phone number, digits smudged); meter boxes; fire-hose cabinet (orange, not red); exposed conduit; a bicycle and shoe racks outside doors; lift with orange call button; lattice window at the end | Each peephole lights faintly as you pass and goes dark behind you |
| laundromat | Wall of front-loaders with dryers stacked above; folding tables; bolted green bucket chairs; wire laundry carts; detergent vending machine; change machine; M2 tile to 1.5 m; rules board 使用须知; half-lowered roller shutter; lost-and-found basket; slow ceiling fan | Every machine holds the same single sock, turning |
| platform | Tactile strip (orange) and N5 edge line; numbered canopy columns every 6 m; departure board; bolted three-seat benches; vending machine; station nameboard with a blank name and arrows both ways; rails into fog; opposite wall of blank lightboxes; platform clock; convex mirror | The departed train's two tail lights are still visible in the tunnel and never get smaller |
| konbini | Sliding glass door with chime sensor; 1.35 m gondola shelves; open chiller wall; hot-food cabinet and oden pot; counter with till and a wall of blank cigarette packets; magazine rack at the window; ATM and copier; promo danglers 促销; wet-floor sign 小心地滑; umbrella stand and basket stack | Every price tag reads ¥3.47 and every best-before is today, 03:47 |
| rooftop | Two stainless cylindrical water tanks on steel legs; stair hut with steel door and bulkhead lamp; 1.10 m parapet; clothes lines with sheets; solar water-heater tube racks; A/C outdoor units; antenna mast with beacon; back of a neon sign on scaffolding; plastic stool with a jar ashtray; fog-layered box skyline | Every lit window in the city shows the same lamp on the same console: yours |
| unnamed | Unbroken paving; lamp posts on a 9 m grid; free-standing door frame; the thing, building-sized; bus-stop pole with a blank sign; benches all facing the thing; parking bays with empty number boxes; one shuttered kiosk; drain grates; bollards | All paving joints bend to converge under the thing, wherever it stands |

Wear is mandatory: every place has a grime band, one failed fitting (dead tube, dark lightbox segment) and at least one object slightly out of line with its row.

## 7. The transom (the door's reading display)

| Aspect | Spec |
|---|---|
| Build | 0.90 × 0.35 m pane of M5 wired glass in an M7 frame (40 mm), sill at 2.10 m. Emissive plane behind the glass plus home light 2. |
| Colour | Main pane = destination's dominant hue, Emissive step. A 40 mm strip along the bottom edge = destination's secondary hue, Bright step. The pair is unique per place. |
| Live view | Destination rendered to a low-res target (128 × 48), blurred, mixed 30 % image / 70 % hue. It reads as shapes moving behind frosted glass, never as a screen. |
| Empty console | O-M pane at 40 % intensity, no strip, live view of your own hallway. |
| Local guess | Crossfade 250 ms to the guessed hue; breathe ±10 % at 1 Hz until confirmed. |
| Confirmed | Steady; the secondary strip appears (150 ms wipe left to right). |
| Corrected | 120 ms blink to N5, then crossfade to the corrected hue. |
| unnamed | Pane N5, with the three Emissive hues drifting slowly across it (one cycle per 9 s); no strip. |
| Reading text | Dot-matrix strip 0.90 × 0.05 m on the head frame between door and transom, dots in the pane's hue on N0. HUD mirroring is the ux-designer's call. |

Annexed furniture doorways reuse the same language at their own size:

| Furniture | Place | Seam glow (dominant Emissive) | Edge strip (secondary Bright) |
|---|---|---|---|
| Bathroom door (wired glass) | laundromat | `#80FFBB` | `#F09342` |
| Wardrobe | platform | `#C999FF` | `#5CD695` |
| Fridge | konbini | `#FFB370` | `#5CD695` |
| Balcony slider | rooftop | `#C999FF` | `#F09342` |

## 8. Residents (figures of light)

| Aspect | Spec |
|---|---|
| Form | Retrieved motion on a 1.70 m skeleton, drawn as capsule limbs (radius 0.045–0.09) and an ellipsoid head. No face, fingers, clothing or texture. |
| Material | Unlit additive, opacity 0.55, brighter at silhouette edges, 2 % shimmer. Colour = the place's secondary hue, Emissive step, so the figure separates from the dominant light. |
| Light | No real-time light. An additive radial floor decal (1.2 m, 25 % opacity) under the feet; bloom does the rest. |
| Arrival | Fades in over 1.2 s from the nearest light source, as if it had been that light. |
| Staging | Always busy with an everyday motion, facing away or in profile, at least 1.5 m from the camera. Seen first from a distance, framed by a doorway or row. |
| Not | Ghosts, people, mascots. No eyes, no waving at the player, no shadow. |

## 9. Signage and typography (canvas-drawn)

| Rule | Spec |
|---|---|
| Fonts | System stacks only. Printed signs: `"PingFang SC","Noto Sans SC","Microsoft YaHei",sans-serif` at weight 500/700. English: same stack, capitals, letter-spacing 0.08 em. Hand-lettered notices: `"Kaiti SC","STKaiti","KaiTi",serif`. |
| Bilingual | Chinese above or left and large; English below or right at 45 % of the Chinese height. |
| Legibility | Text meant to be read at 3 m: character height ≥ 40 mm. Sign textures 512 px per metre. |
| Colours | Text is N0 or N5 on a hue ground, or an Emissive step on N0. Never red; hazard and fire items are orange. |
| Wayfinding lightbox | G-M ground, N5 text and pictogram, emissive. Exit signs always green. |
| Shop fascia | Ground in the place's dominant Mid, N5 text, one stripe in the secondary Bright. No real brands; names are generic (自助洗衣 LAUNDRY, 便利店 24H). |
| Dot matrix | 5 × 7 dots for Latin, 16 × 16 for Chinese, dot pitch 6 mm, on N0. Platform board violet; transom strip follows the pane. |
| 7-segment | Clocks and appliance displays in G-E. |
| Wish sign | One per place: a 0.60 × 0.40 m lightbox at 1.5 m centre height, N5 face, Kaiti text in N0, frame in the place's accent Bright. When granted, the face turns the dominant Emissive. Emissive only. |
| Wear | 2–3 px print misregistration, sun-faded corner, tape marks; one dead segment in any multi-part lightbox. |
| Blanks | Names and numbers that would locate the place (door numbers, station name, street) are left blank or smudged. |

## 10. Post-processing

Order: render → bloom → chromatic softness → vignette → grain → output (sRGB).

| Pass | Target |
|---|---|
| Tone mapping | ACES Filmic; exposure per place as in section 5 (0.85–1.10) |
| Bloom | Threshold 0.80, radius 0.75; strength 0.70 in low-key places, 0.60 mid, 0.45 high-key |
| Chromatic softness | Radial RGB offset: 0 at centre to 1.5 px at corners (at 1080p). No offset in the central 50 % of the frame. |
| Softness | Device pixel ratio capped at 1.5; no sharpening. Image should feel like a slightly soft photograph. |
| Vignette | Starts at 60 % radius, darkens corners 45 %, tinted N0 (never pure black) |
| Film grain | Luminance only, 7 % amplitude, 1.5 px grain, refreshed 24 times a second |
| Not used | SSAO, depth of field, lens flares, motion blur, colour-grading LUTs outside the triad |

Budget per place: ≤ 150 draw calls (instance every repeated module), canvas maps ≤ 1024 px, ≤ 24 unique canvas maps.
Texture and material names: `[category]_[name]_[variant]_[size]`, e.g. `env_tile_square_green_512`, `ui_sign_exit_green_512`, `vfx_resident_glow_256`.

## 11. Five composition rules for the liminal feeling

| # | Rule | How to build it |
|---|---|---|
| 1 | Repetition to a vanishing point | Each place has one module repeated at least 8 times along the main sight line (doors, machines, columns, shelf bays, lamp posts) until fog removes it. |
| 2 | One warm light far away | From the entry point of every non-orange place, one orange source is visible at the far end and nothing else is orange near it. In orange places the far light is the accent hue instead. |
| 3 | One break in the pattern | Symmetry and rhythm are exact except for a single item: one door ajar, one tube dead, one chair turned. Never two. |
| 4 | Enclosure overhead | Ceiling, canopy or a heavy sky structure fills the top quarter of the frame at rest. The player is inside, never looking at a model. |
| 5 | Hue contrast at thresholds | Any doorway into another place frames that place's dominant hue against the current one. Keep 0.5 m of plain wall around every portal so the colour edge is clean. |

Standing rule: evidence of people (steam, a running machine, a warm seat of light) but never people.

## 12. Never do

- A light with no visible source, or a seventh real-time light.
- Any hue outside the triad's ±8° windows; pure `#FFFFFF` or `#000000`; red warning colours.
- Cartoon treatment: outlines, toon shading, flat unlit geometry, bouncy rounded shapes, faces.
- Stock surrealism: seaside, stone arches, floating islands, staircases to nowhere, checkerboard floors, giant moons or eyes, indoor clouds, classical statues, vaporwave grids.
- Top-down, cutaway or orbit cameras; any view that shows a place as an object.
- Human character models, readable real brands, real addresses or door numbers.
- More than one anomaly per place, or an anomaly that announces itself with light or sound.
- New, clean, unworn surfaces; perfectly even lighting; ambient above the level in section 5.
- Scaling rooms or props away from the dimensions in section 3.
