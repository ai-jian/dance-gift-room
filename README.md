# Dance in a Laundromat

**One room everyone shares: an American 24-hour coin laundromat at 3 a.m.**
Draw a little someone, give it a dance in your name, and make friends who bring their worlds in.

**Play:** https://ai-jian.github.io/dance-gift-room/ (project page with the video: https://ai-jian.github.io/dance-gift-room/laundromat/)

**Watch:** [gameplay video, 2:50 with game sound](https://github.com/ai-jian/dance-gift-room/releases/download/v1.0/dance-in-a-laundromat-gameplay.mp4) (from the [v1.0 release](https://github.com/ai-jian/dance-gift-room/releases/tag/v1.0))

V2Fun 2026 3D AI Hackathon entry · theme *One Room, Infinite Worlds*

![The laundromat seen from the night street](docs/screenshots/18-title-dance-in-a-laundromat.jpg)

## What you do

- **Arrive from the street.** You first see the laundromat from the night street outside. *Jump in* pushes the camera through the storefront glass.
- **Make a little someone.** Draw it, photograph it, or build it from shapes. It hatches from an egg and gets a signature dance in your name.
- **Bring your world in.** Every creature carries a world in its heart: sea, night sky, forest, desert, snow or candy. Moving in, yours hangs up a garment made of that world, and the laundromat turns into it.
- **Make friends.** Tap a resident to walk over. Answer with a move that suits it, then tap along to the beat. Get it right and it teaches you its latest dance, so dances travel round the room with their creator's name.
- **Whose world?** The boombox lets you pick a friend's world for the whole room.
- **Dance together.** With three friends everyone dances at once. Record a 10-second clip and share an invite link.

The room is shared through Supabase: everyone who plays sees the same residents and the same dances.

![The V2Fun washers along the left wall](docs/screenshots/14-v2fun-washers.jpg)

## How V2Fun is used

**V2Fun made the room.** Every machine and piece of furniture is a V2Fun model: 8 washers, 12 dryers, the chair row, boombox, laundry cart, TV, plant, mug and milk carton. The laundromat objects were made with V2Fun text-to-image (`POST /images/generations`), then V2Fun image-to-3D, Pro, with texture (`POST /3d_models/meshes`). The plant, mug and carton were made with V2Fun's web Text→3D. Each model was reduced in Blender (`tools/blender/optimize_glb.py`) to run in the browser. Prompts and V2Fun task ids are in [`assets/models/README.md`](assets/models/README.md).

![The six V2Fun text-to-image concepts](docs/screenshots/16-v2fun-concept-images.jpg)

**What we intended for your creature.** You draw. V2Fun image editing redraws the doodle as a clean character. V2Fun image-to-3D turns it into a textured model, and that model hatches from the egg as your dancer. The hatch steps in [`src/game/flow.js`](src/game/flow.js) make exactly these calls, through a server-side proxy that keeps the API key off the page.

**What the public build does instead.** It puffs your drawing up into a soft 3D body in the browser. Those steps are labelled **"V2Fun · stand-in"**. Why:

- image-to-3D took several minutes per model in our runs, and parallel jobs hit rate limits (HTTP 429). That is too long to wait at an egg;
- a static GitHub Pages site cannot hold the API key, and a hosted proxy was not ready in time;
- the edit and 3D steps were not verified end to end in the game before the deadline.

Live V2Fun captioning of your drawing works on the dev server with a key. The next step is to start dancing on the stand-in body, generate the V2Fun model in the background, and swap it in when it arrives.

**Not V2Fun:** the dances are free CMU motion capture. The walls, floor, signs, garments and creatures' bodies are drawn in code.

## Run it locally

```bash
npm install
npm run dev        # http://127.0.0.1:5180
npm test           # Vitest, 292 tests
npm run build      # static site in dist/
```

Optional settings go in `.env.local` (never committed):

| Variable | What it does |
|---|---|
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | The shared room. Without them you get a local room on your device. Setup: [`supabase/SETUP.md`](supabase/SETUP.md) |
| `V2FUN_API_KEY`, `V2FUN_MODE=real` | Live V2Fun calls through the dev server's `/api/v2fun` proxy. The key stays on the server and never reaches the page |

## Built with

three.js · Vite · Web Audio (all music is synthesised live) · Supabase · V2Fun · Blender · CMU Graphics Lab Motion Capture Database · made with Claude Code

## Repository

| Path | What is there |
|---|---|
| `src/` | The game: `game/` flow, `art/` room and camera, `creatures/`, `audio/`, `room/` shared room, `v2fun/` V2Fun adapter, `ui/` |
| `assets/` | V2Fun models (`assets/models/`) and motion capture |
| `tests/unit/` | Vitest tests |
| `tools/blender/` | Scripts that reduce V2Fun models and render previews |
| `supabase/` | Shared-room schema and setup |
| `design/` | Game brief, art bible, audio direction |
| `docs/screenshots/` | Screenshots from development |
