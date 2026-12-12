/**
 * Where the camera should stand to show the room at its best. The art does
 * not move the camera (the stage does); these are the numbers for it.
 *
 * The title shot stands well back, so one frame holds the sea windows
 * pouring onto the floor on the left and the floor breaking off into the sky
 * on the right. The entrance ends on the stage's own `wide` shot, so the game
 * carries on from there without a jump.
 *
 * Implements design/art/art-bible.md, "Visual Identity Statement" (P2: the
 * frame is always visible).
 */

/** The title shot at 16:9 and wider. Distance 13.9: just inside the stage's orbit limit of 14. */
/** Out on the night street, looking in through the storefront glass (free: the orbit limits do not apply). */
export const TITLE_SHOT = { pos: [-7.0, 2.3, -18.5], target: [-0.9, 3.0, -1.0], fov: 40, free: true };

/** Where the push-in from the title ends: the stage's `wide` shot. */
export const ENTER_SHOT = { pos: [0, 2.7, 8.6], target: [0, 1.0, 0], fov: 34, sec: 2.6 };

const REF_ASPECT = 16 / 9;
const MAX_FOV = 58;

/**
 * The title shot for a screen shape. Narrower screens keep the same place and
 * open the lens instead, so the whole width of the room stays in frame down
 * to about 4:5. On a tall phone that is no longer possible: the shot then
 * aims at the broken edge, and `sweep` gives two targets to pan between so
 * the waterfall side is seen as well.
 * @param {number} aspect Width / height of the view.
 * @returns {{pos: number[], target: number[], fov: number, sweep: null | number[][]}}
 */
export function titleShot(aspect) {
  const a = Math.max(0.3, aspect || REF_ASPECT);
  if (a >= REF_ASPECT) return { ...TITLE_SHOT, pos: [...TITLE_SHOT.pos], target: [...TITLE_SHOT.target], sweep: null };
  const halfH = Math.tan((TITLE_SHOT.fov * Math.PI) / 360) * REF_ASPECT; // tan of half the horizontal angle at 16:9
  const want = (Math.atan(halfH / a) * 360) / Math.PI;
  const fov = Math.min(MAX_FOV, want);
  const fits = true;
  return {
    pos: [...TITLE_SHOT.pos],
    target: fits ? [...TITLE_SHOT.target] : [1.9, 1.0, -0.2],
    fov: Math.round(fov * 10) / 10,
    sweep: fits ? null : [[1.9, 1.0, -0.2], [-2.6, 1.0, -0.2]],
  };
}

/** How long the look at a newcomer's fragment takes: the move there, the hold, the move back (seconds). */
export const FRAGMENT_SHOT = { sec: 0.9, holdSec: 1.7, backSec: 1.3 };

/**
 * Where to stand to look at one world fragment: close enough that the picture
 * and its tape fill about a third of the frame, far enough that the room
 * around it still shows whose wall it is on.
 * @param {{kind: string, at: number[], rotY?: number}} piece What `addResident` / `fragmentOf` returned.
 * @param {number} aspect Width / height of the view.
 * @returns {{pos: number[], target: number[], fov: number, sec: number, holdSec: number, backSec: number}}
 * `sec` is how long the move there should take; hold for `holdSec`, then go back over `backSec`.
 */
export function fragmentShot(piece, aspect) {
  const widen = Math.max(1, 1.55 / Math.max(0.3, aspect || REF_ASPECT)); // the stage's own rule for narrow screens
  const [x, y, z] = piece.at;
  let pos;
  let target;
  if (piece.kind === 'floor') {
    target = [x, 0.35, z];
    pos = [x * 0.6, 0.35 + 2.3 * widen, z + 5.0 * widen];
  } else if (piece.rotY) {
    // it hangs on a side wall and faces into the room (a garment hangs below its hook)
    const drop = piece.kind === 'garment' ? 0.85 : 0.3;
    target = [x, y - drop, z];
    pos = [x + Math.sign(piece.rotY) * 5.6 * widen, y - drop - 0.1, z + 0.8 * widen];
  } else if (piece.kind === 'garment') {
    target = [x, y - 0.85, z];
    pos = [x * 0.55, y - 1.2, z + 6.0 * widen];
  } else if (piece.kind === 'ceiling') {
    target = [x, y - 0.5, z];
    pos = [x * 0.6, 1.5, z + 6.2 * widen];
  } else {
    // a window on the back wall, with the wall under it where its water or sand runs down
    target = [x, y - 0.55, z];
    pos = [x * 0.55, y - 0.2, z + 6.0 * widen];
  }
  const r = (v) => Math.round(v * 100) / 100;
  return { pos: pos.map(r), target: target.map(r), fov: TITLE_SHOT.fov, ...FRAGMENT_SHOT };
}
