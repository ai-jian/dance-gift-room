/**
 * Toon rendering helpers: a stepped light ramp, an inverted-hull outline, and a
 * shared vertex-deformation chunk (bend, twist, squash/stretch, wobble) that
 * the main, outline and shadow-depth materials all use, so the outline and
 * the shadow follow the deformed body.
 */
import {
  BackSide, Color, DataTexture, Group, Mesh, MeshBasicMaterial, MeshDepthMaterial,
  MeshToonMaterial, LinearFilter, NearestFilter, RGBADepthPacking, RedFormat, Vector2,
} from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

let gradientMap = null;

/** Returns the shared 4-step toon light ramp. */
export function getGradientMap() {
  if (gradientMap) return gradientMap;
  const data = new Uint8Array([96, 128, 158, 186, 210, 230, 246, 255]);
  gradientMap = new DataTexture(data, data.length, 1, RedFormat);
  gradientMap.minFilter = LinearFilter;
  gradientMap.magFilter = LinearFilter;
  gradientMap.generateMipmaps = false;
  gradientMap.needsUpdate = true;
  return gradientMap;
}

/**
 * Creates the uniforms one deformable body shares across its materials.
 * @param {number} height Body height in its local units (deformation is height-relative).
 */
export function createDeformUniforms(height) {
  return {
    uHeight: { value: height },
    uBend: { value: new Vector2() },
    uTwist: { value: 0 },
    uScaleY: { value: 1 },
    uScaleXZ: { value: 1 },
    uWobble: { value: 0 },
    uWobbleFreq: { value: 10 },
    uTime: { value: 0 },
  };
}

const DEFORM_PARS = /* glsl */`
uniform float uHeight;
uniform vec2 uBend;
uniform float uTwist;
uniform float uScaleY;
uniform float uScaleXZ;
uniform float uWobble;
uniform float uWobbleFreq;
uniform float uTime;
uniform float uOutline;
`;

const DEFORM_MAIN = /* glsl */`
vec3 transformed = vec3( position );
#ifdef DEFORM_OUTLINE
  transformed += normalize( normal ) * uOutline;
#endif
float hN = clamp( transformed.y / uHeight, 0.0, 1.6 );
float tw = uTwist * hN;
float ct = cos( tw ); float st = sin( tw );
transformed.xz = mat2( ct, -st, st, ct ) * transformed.xz;
transformed.y *= uScaleY;
transformed.xz *= uScaleXZ;
transformed.xz += uBend * hN * hN * uHeight;
transformed.x += sin( uTime * uWobbleFreq + hN * 3.0 ) * uWobble * hN * uHeight;
transformed.z += cos( uTime * uWobbleFreq * 0.83 + hN * 2.0 ) * uWobble * 0.6 * hN * uHeight;
`;

function patch(material, uniforms, outline, outlineWidth) {
  const own = { ...uniforms, uOutline: { value: outline ? outlineWidth : 0 } };
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, own);
    shader.vertexShader = DEFORM_PARS + shader.vertexShader.replace(
      '#include <begin_vertex>',
      (outline ? '#define DEFORM_OUTLINE\n' : '') + DEFORM_MAIN,
    );
  };
  material.customProgramCacheKey = () => (outline ? 'deform-outline' : 'deform');
  return material;
}

/** Builds a smooth-normal copy of a geometry for the outline hull (no cracks at hard edges). */
function outlineGeometry(geometry) {
  const g = geometry.clone();
  for (const name of Object.keys(g.attributes)) if (name !== 'position') g.deleteAttribute(name);
  const merged = mergeVertices(g, 1e-4);
  merged.computeVertexNormals();
  return merged;
}

/**
 * Creates a toon-shaded mesh with an outline, both deformed by `uniforms`.
 * @param {import('three').BufferGeometry} geometry
 * @param {object} opts
 * @param {string|number} [opts.color] Base colour; ignored when the geometry has vertex colours.
 * @param {import('three').Texture} [opts.map] Colour texture (the geometry needs uvs).
 * @param {object} [opts.uniforms] From createDeformUniforms; a neutral set is made if absent.
 * @param {number} opts.outlineWidth Outline thickness in local units.
 * @param {string|number} opts.outlineColor
 * @returns {Group} group with `.userData.mesh` and `.userData.outline`.
 */
export function makeToonMesh(geometry, opts) {
  geometry.computeBoundingBox();
  const height = Math.max(1e-3, geometry.boundingBox.max.y);
  const uniforms = opts.uniforms ?? createDeformUniforms(height);
  const hasColors = !!geometry.attributes.color;
  const material = patch(new MeshToonMaterial({
    color: hasColors || opts.map ? 0xffffff : new Color(opts.color ?? 0xffffff),
    vertexColors: hasColors,
    map: opts.map ?? null,
    gradientMap: getGradientMap(),
  }), uniforms, false, 0);
  const mesh = new Mesh(geometry, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.customDepthMaterial = patch(new MeshDepthMaterial({ depthPacking: RGBADepthPacking }), uniforms, false, 0);

  const outline = new Mesh(outlineGeometry(geometry), patch(new MeshBasicMaterial({
    color: new Color(opts.outlineColor), side: BackSide,
  }), uniforms, true, opts.outlineWidth));
  outline.castShadow = false;
  outline.receiveShadow = false;

  const group = new Group();
  group.add(mesh, outline);
  group.userData = { mesh, outline, uniforms };
  return group;
}

/**
 * Frees the GPU resources of everything under `root` (geometries and materials).
 * Shared resources (the gradient map) are kept.
 * @param {import('three').Object3D} root
 */
export function disposeTree(root) {
  root.traverse((o) => {
    if (!o.isMesh) return;
    o.geometry?.dispose();
    for (const m of [o.material, o.customDepthMaterial].flat()) m?.dispose?.();
  });
}
