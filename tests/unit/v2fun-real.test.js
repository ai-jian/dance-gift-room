import { describe, expect, it } from 'vitest';
import { assetUrl, createReal, DEFAULT_PROXY } from '../../src/v2fun/real.js';

const CONFIG = { pollMs: 10, timeoutMs: 60000 };
const done = (result, extra = {}) => ({ status: 'COMPLETED', result, ...extra });

/** A fetch that records every call and answers from a list (one answer per call, the last one repeating). */
function fakeFetch(answers) {
  const calls = [];
  let n = 0;
  const fetch = async (url, init = {}) => {
    calls.push({ url, method: init.method ?? 'GET', body: init.body ? JSON.parse(init.body) : null });
    const a = answers[Math.min(n++, answers.length - 1)];
    return { ok: a.httpStatus === undefined, status: a.httpStatus ?? 200, json: async () => a };
  };
  return { fetch, calls };
}
function real(answers, extra = {}) {
  const f = fakeFetch(answers);
  const slept = [];
  return { api: createReal({ config: CONFIG, fetch: f.fetch, sleep: async (ms) => { slept.push(ms); }, ...extra }), calls: f.calls, slept };
}
const viaProxy = (uri, proxy = DEFAULT_PROXY) => `${proxy}/__asset?uri=${encodeURIComponent(uri)}`;

describe('assetUrl', () => {
  it('points at the proxy and escapes the path', () => {
    expect(assetUrl('out/a b.glb')).toBe('/api/v2fun/__asset?uri=out%2Fa%20b.glb');
    expect(assetUrl('x.png', 'https://p.example/v2')).toBe('https://p.example/v2/__asset?uri=x.png');
  });
});

describe('real V2Fun calls', () => {
  it('captions a picture', async () => {
    const { api, calls } = real([done('a cat', { metadata: { description: '一只猫', keywords: ['cat'] } })]);

    const res = await api.captionImage('data:image/png;base64,AAAA');

    expect(calls[0]).toEqual({ url: '/api/v2fun/images/captions', method: 'POST', body: { input_image: 'data:image/png;base64,AAAA', language: 'Chinese' } });
    expect(res).toEqual({ caption: '一只猫', keywords: ['cat'] });
  });

  it('edits pictures and hands back addresses the browser can open', async () => {
    const { api, calls } = real([done(['out/tidy.png'])]);

    const res = await api.editImage(['data:image/png;base64,AAAA'], 'clean it up');

    expect(calls[0].url).toBe('/api/v2fun/images/edits');
    expect(calls[0].body).toEqual({ input_images: ['data:image/png;base64,AAAA'], prompt: 'clean it up', size: '1024x1024', background: 'transparent' });
    expect(res).toEqual({ images: [viaProxy('out/tidy.png')], raw: ['out/tidy.png'] });
  });

  it('generates a picture', async () => {
    const { api, calls } = real([done(['out/new.png'])]);

    const res = await api.generateImage('a star', { model: 'pro' });

    expect(calls[0].url).toBe('/api/v2fun/images/generations');
    expect(calls[0].body).toEqual({ prompt: 'a star', size: '1024x1024', background: 'opaque', model: 'pro' });
    expect(res.images).toEqual([viaProxy('out/new.png')]);
  });

  it('turns a picture into a model, keeping the upstream path next to the browser address', async () => {
    const { api, calls } = real([done(['out/m.glb'], { metadata: [{ t_pose_model: 'out/rig.glb' }] })]);

    const res = await api.imageTo3D('out/tidy.png');

    expect(calls).toHaveLength(1);
    expect(calls[0].body).toEqual({ input_image: 'out/tidy.png', model: 'flash', with_texture: true });
    expect(res).toEqual({ modelUrl: viaProxy('out/m.glb'), riggedUrl: viaProxy('out/rig.glb'), raw: { model: 'out/m.glb', rigged: 'out/rig.glb' } });
  });

  it('converts a model that is not a GLB', async () => {
    const { api, calls } = real([done(['out/m.obj']), done(['out/m.glb'])]);

    const res = await api.imageTo3D('out/tidy.png');

    expect(calls[1]).toMatchObject({ url: '/api/v2fun/3d_models/conversions', body: { input_model: 'out/m.obj', output_format: 'glb' } });
    expect(res.modelUrl).toBe(viaProxy('out/m.glb'));
    expect(res.riggedUrl).toBeNull();
  });

  it('animates a rigged model', async () => {
    const { api, calls } = real([done(['out/dance.glb'])]);

    const res = await api.animateModel('out/rig.glb', 'out/a.bvh');

    expect(calls[0]).toMatchObject({ url: '/api/v2fun/motions/animations', body: { input_model: 'out/rig.glb', input_motion: 'out/a.bvh' } });
    expect(res.modelUrl).toBe(viaProxy('out/dance.glb'));
  });

  it('finds the motion in a video', async () => {
    const { api, calls } = real([done(['out/v.bvh'])]);

    const res = await api.detectMotion('data:video/mp4;base64,AAAA', { start: 2, duration: 5 });

    expect(calls[0]).toMatchObject({ url: '/api/v2fun/videos/motion_detections', body: { input_video: 'data:video/mp4;base64,AAAA', start_time_seconds: 2, duration_seconds: 5 } });
    expect(res.motions).toEqual([{ id: 'out/v.bvh', url: viaProxy('out/v.bvh') }]);
  });

  it('searches the motion library', async () => {
    const { api, calls } = real([done(['out/a.bvh', 'https://cdn.example/b.bvh'])]);

    const res = await api.searchMotions('spin');

    expect(calls[0]).toMatchObject({ url: '/api/v2fun/motions/retrievals', body: { text_prompt: 'spin' } });
    expect(res.motions.map((m) => m.url)).toEqual([viaProxy('out/a.bvh'), viaProxy('https://cdn.example/b.bvh')]);
  });

  it('ranks texts, never asking for more than there are', async () => {
    const { api, calls } = real([done([{ index: 1, score: 0.9 }])]);

    const res = await api.rankTexts('happy', ['a', 'b'], 5);

    expect(calls[0]).toMatchObject({ url: '/api/v2fun/texts/rankings', body: { query: 'happy', candidates: ['a', 'b'], top_n: 2 } });
    expect(res.ranked).toEqual([{ index: 1, score: 0.9 }]);
  });

  it('uses the proxy it is given, for calls and for result addresses', async () => {
    const proxy = 'https://edge.example/v2fun';
    const { api, calls } = real([done(['out/a.bvh'])], { proxy: `${proxy}/` });

    const res = await api.searchMotions('spin');

    expect(calls[0].url).toBe(`${proxy}/motions/retrievals`);
    expect(res.motions[0].url).toBe(viaProxy('out/a.bvh', proxy));
  });

  it('polls a queued task at its own address until it finishes', async () => {
    const { api, calls, slept } = real([{ status: 'QUEUED', task_uuid: 't1' }, { status: 'PROCESSING', task_uuid: 't1' }, done(['out/a.bvh'])]);

    await api.searchMotions('spin');

    expect(calls.slice(1).map((c) => [c.method, c.url])).toEqual([['GET', '/api/v2fun/motions/retrievals/t1'], ['GET', '/api/v2fun/motions/retrievals/t1']]);
    expect(slept).toEqual([CONFIG.pollMs, CONFIG.pollMs]);
  });

  it('throws when the task fails, with the reason the API gave', async () => {
    const { api } = real([{ status: 'FAILED', error: 'no motion found' }]);

    await expect(api.searchMotions('spin')).rejects.toThrow('no motion found');
  });

  it('throws when the request or a poll is refused', async () => {
    await expect(real([{ httpStatus: 402 }]).api.searchMotions('spin')).rejects.toThrow(/HTTP 402/);
    await expect(real([{ status: 'QUEUED', task_uuid: 't1' }, { httpStatus: 500 }]).api.searchMotions('spin')).rejects.toThrow(/poll → HTTP 500/);
  });

  it('throws when a task is still running past the time limit', async () => {
    const { api } = real([{ status: 'QUEUED', task_uuid: 't1' }], { config: { pollMs: 10, timeoutMs: -1 } });

    await expect(api.searchMotions('spin')).rejects.toThrow(/timed out/);
  });
});
