/**
 * Stand-in implementations of every V2Fun capability, used until the API
 * credit arrives (and as the fallback when a real call fails). They return
 * the same shapes as real.js, built from local material: the player's own
 * picture, the CMU mocap files in assets/mocap, and keyword matching.
 *
 * `standIns` is injected by the game:
 *   describe(image)      -> {caption, keywords}   local guess about the picture
 *   tidy(image, prompt)  -> dataURL               local canvas clean-up
 *   paint(prompt)        -> dataURL               local canvas picture for a prompt
 *   searchDances(text)   -> string[]              dance ids, best first
 *   danceUrl(id)         -> string                BVH url of a local dance
 *   rank(query, texts)   -> string[]              texts, best first
 */

/**
 * @param {object} deps
 * @param {{mockDelayMs: number}} deps.config
 * @param {object} deps.standIns
 * @param {(ms: number) => Promise<void>} deps.sleep
 */
export function createMock({ config, standIns, sleep }) {
  const wait = (k = 1) => sleep(config.mockDelayMs * k);
  return {
    /** @returns {Promise<{caption: string, keywords: string[]}>} */
    async captionImage(image, opts = {}) {
      await wait(0.8);
      return standIns.describe(image, opts);
    },
    /** @returns {Promise<{images: string[]}>} */
    async editImage(images, prompt) {
      await wait(1);
      return { images: [await standIns.tidy(images[0], prompt)] };
    },
    /** @returns {Promise<{images: string[]}>} */
    async generateImage(prompt) {
      await wait(1);
      return { images: [await standIns.paint(prompt)] };
    },
    /**
     * No model file in mock mode: `modelUrl` is null and the game inflates the
     * picture into a puffy body itself.
     * @returns {Promise<{modelUrl: string|null, riggedUrl: string|null}>}
     */
    async imageTo3D() {
      await wait(1.6);
      return { modelUrl: null, riggedUrl: null };
    },
    /** In mock mode dances play on the shared local skeleton, so nothing is baked. */
    async animateModel() {
      await wait(0.8);
      return { modelUrl: null };
    },
    /** @returns {Promise<{motions: {id: string, url: string}[]}>} */
    async detectMotion() {
      await wait(2);
      const id = standIns.searchDances('转 旋转 自由')[0];
      return { motions: [{ id, url: standIns.danceUrl(id) }] };
    },
    /** @returns {Promise<{motions: {id: string, url: string}[]}>} */
    async searchMotions(text) {
      await wait(0.8);
      return { motions: standIns.searchDances(text).map((id) => ({ id, url: standIns.danceUrl(id) })) };
    },
    /** @returns {Promise<{ranked: string[]}>} */
    async rankTexts(query, candidates, topN = 1) {
      await wait(0.4);
      return { ranked: standIns.rank(query, candidates).slice(0, topN) };
    },
  };
}
