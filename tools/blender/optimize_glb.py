"""
optimize_glb.py -- shrink a high-poly generated GLB (V2Fun text-to-3D output:
~500k triangles, ~19 MB, 3072px PNG base colour) into a small web-ready prop.

Usage (headless Blender 4.5 LTS, run from the repo root):

    /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
        --python tools/blender/optimize_glb.py -- <in.glb> <out.glb> \
        [--tris 6000] [--tex 512] [--height 1.0] [--yaw 0] [--uv bake|keep]
        [--crop-below 0.25]

What it does, in order:

  1. Imports the GLB, drops everything that is not a mesh (cameras, lights,
     armatures, empties), strips modifiers / shape keys / animation, joins all
     meshes into one object and applies its transform.
  2. Welds duplicate vertices (generated meshes are split along UV seams, and
     Decimate tears a mesh open along unwelded seams), then runs Decimate
     (collapse) down to --tris triangles.
  3. Forces continuous normals: smooth shading everywhere, no sharp edges, no
     custom split normals. The game draws an inverted-hull outline, which
     cracks wherever two copies of a vertex carry different normals.
  4. Base colour, one of four paths (reported as "color_path" in the result):
       bake  (default) new UVs on the low-poly mesh (Smart UV Project), base
             colour baked from the original mesh with Cycles (emission bake,
             CPU, 2x supersampled). Survives a 99 % reduction without smearing
             and always ends with exactly one material and one texture.
       keep  (--uv keep) keeps the source UVs through Decimate and just
             downsizes the source texture. Faster, no bake, but the texture
             drifts along UV seams at strong reductions. Falls back to "bake"
             if the source does not use exactly one base colour texture.
       vcol  the source has no base colour texture but has vertex colours:
             they are kept (Decimate interpolates them) and exported as COLOR_0.
       flat  no texture, no vertex colours, one material: its base colour
             factor is kept.
     Metallic / roughness / normal / emissive / occlusion maps are dropped. The
     material is opaque, single sided, metallic 0, roughness 1.
  5. Normalises placement: rotates --yaw degrees about the vertical axis
     (positive = counter-clockwise seen from above, i.e. about glTF +Y; the
     game expects the front of a prop to face glTF +Z), centres the bounding
     box horizontally, puts its bottom on the ground (glTF Y = 0) and scales
     uniformly so the total height equals --height.
  6. Exports a binary GLB: +Y up, POSITION / NORMAL / TEXCOORD_0 only, JPEG
     (quality 85) texture embedded, no Draco / meshopt (the runtime has no
     decoder), no animation, skins, morph targets, cameras or lights.

The last line the script prints is one JSON object, measured from the written
file: triangle and vertex counts in/out, bounding box, texture size, bytes.
"verts_out" is the glTF vertex count (after the exporter splits vertices along
UV seams); "split_normal_max_deg" is the largest angle between the normals of
two vertices that share a position and must be 0 for the outline to hold.

Exits with status 1 on any error.
"""

import argparse
import json
import math
import os
import struct
import sys
import traceback

import bmesh
import bpy
import numpy as np
from mathutils import Matrix

JPEG_QUALITY = 85
WELD_FRACTION = 1e-6        # weld distance, as a fraction of the bbox diagonal
BAKE_SUPERSAMPLE = 2        # bake at tex * this, then box-filter down
BAKE_SAMPLES = 4
BAKE_CAGE_FRACTION = 0.01   # ray start offset, as a fraction of the bbox diagonal
BAKE_MARGIN_PX = 4          # island bleed in final-texture pixels
UV_ANGLE_LIMIT_DEG = 66.0
UV_ISLAND_MARGIN_PX = 3     # gap between UV islands in final-texture pixels


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    parser = argparse.ArgumentParser(prog="optimize_glb.py", description=__doc__.split("\n\n")[0])
    parser.add_argument("input", help="source .glb")
    parser.add_argument("output", help="destination .glb")
    parser.add_argument("--tris", type=int, default=6000, help="target triangle count (default 6000)")
    parser.add_argument("--tex", type=int, default=512, help="square base colour texture size in px (default 512)")
    parser.add_argument("--height", type=float, default=1.0, help="total height after normalising (default 1.0)")
    parser.add_argument("--yaw", type=float, default=0.0, help="degrees about the vertical axis, CCW from above (default 0)")
    parser.add_argument("--crop-below", type=float, default=0.0, help="cut away everything below this fraction of the source height (0..0.9), e.g. a stand the generator added (default 0 = keep all)")
    parser.add_argument("--uv", choices=("bake", "keep"), default="bake", help="bake = new UVs + baked texture (default); keep = source UVs + resized texture")
    return parser.parse_args(argv)


# --------------------------------------------------------------------------
# Scene helpers


def select_only(objs, active):
    bpy.context.view_layer.update()
    for o in bpy.context.scene.objects:
        o.select_set(False)
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = active


def tri_count(me):
    return sum(len(p.vertices) - 2 for p in me.polygons)


def bbox(me):
    co = np.empty(len(me.vertices) * 3, dtype=np.float64)
    me.vertices.foreach_get("co", co)
    co = co.reshape(-1, 3)
    return co.min(axis=0), co.max(axis=0)


def import_and_join(path):
    """Import the GLB and return one mesh object with an identity transform."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=path)

    meshes = [o for o in bpy.context.scene.objects if o.type == "MESH" and len(o.data.polygons) > 0]
    if not meshes:
        raise RuntimeError("no mesh with faces found in " + path)

    for o in meshes:
        world = o.matrix_world.copy()
        o.hide_set(False)
        o.hide_viewport = False
        o.animation_data_clear()
        o.modifiers.clear()
        o.vertex_groups.clear()
        if o.data.shape_keys:
            o.shape_key_clear()
        if o.data.users > 1:
            o.data = o.data.copy()
        o.parent = None
        # Bake the world transform into the vertices.
        o.data.transform(world)
        if world.determinant() < 0:
            o.data.flip_normals()
        o.matrix_world = Matrix.Identity(4)

    for o in list(bpy.context.scene.objects):
        if o not in meshes:
            bpy.data.objects.remove(o, do_unlink=True)

    obj = meshes[0]
    if len(meshes) > 1:
        select_only(meshes, obj)
        bpy.ops.object.join()
    return obj


def weld(me, dist, clean=False):
    """Triangulate and merge vertices closer than dist (UVs are per corner, so they survive)."""
    bm = bmesh.new()
    bm.from_mesh(me)
    ngons = [f for f in bm.faces if len(f.verts) > 3]
    if ngons:
        bmesh.ops.triangulate(bm, faces=ngons)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=dist)
    if clean:
        bmesh.ops.dissolve_degenerate(bm, edges=bm.edges, dist=dist)
        loose = [v for v in bm.verts if not v.link_faces]
        if loose:
            bmesh.ops.delete(bm, geom=loose, context="VERTS")
    bm.to_mesh(me)
    bm.free()
    me.update()


def decimate(obj, target):
    """Collapse-decimate obj to about `target` triangles."""
    current = tri_count(obj.data)
    if current <= target:
        return
    mod = obj.modifiers.new("decimate", "DECIMATE")
    mod.decimate_type = "COLLAPSE"
    mod.ratio = target / current
    mod.use_collapse_triangulate = True
    depsgraph = bpy.context.evaluated_depsgraph_get()
    reduced = bpy.data.meshes.new_from_object(obj.evaluated_get(depsgraph))
    obj.modifiers.remove(mod)
    old = obj.data
    reduced.name = old.name
    obj.data = reduced
    bpy.data.meshes.remove(old)


def force_continuous_normals(obj):
    """Smooth shading, no sharp edges, no custom split normals."""
    me = obj.data
    for name in ("custom_normal", "sharp_edge", "sharp_face"):
        attr = me.attributes.get(name)
        if attr is not None:
            me.attributes.remove(attr)
    if me.has_custom_normals:
        with bpy.context.temp_override(object=obj, active_object=obj):
            bpy.ops.mesh.customdata_custom_splitnormals_clear()
    me.shade_smooth()
    me.update()


def crop_below(obj, fraction):
    """Cut the mesh with a horizontal plane at `fraction` of its height, keep the upper part, cap the hole."""
    me = obj.data
    lo, hi = bbox(me)
    z = lo[2] + (hi[2] - lo[2]) * fraction
    bm = bmesh.new()
    bm.from_mesh(me)
    geom = bm.verts[:] + bm.edges[:] + bm.faces[:]
    cut = bmesh.ops.bisect_plane(bm, geom=geom, plane_co=(0.0, 0.0, z), plane_no=(0.0, 0.0, 1.0), clear_inner=True, clear_outer=False)
    edges = [e for e in cut["geom_cut"] if isinstance(e, bmesh.types.BMEdge)]
    if edges:
        bmesh.ops.holes_fill(bm, edges=edges, sides=0)
    bm.to_mesh(me)
    bm.free()
    me.update()


def normalise(obj, height, yaw_deg):
    """Yaw, centre horizontally, sit on Z = 0 (glTF Y = 0), scale to `height`."""
    me = obj.data
    if yaw_deg:
        me.transform(Matrix.Rotation(math.radians(yaw_deg), 4, "Z"))
    lo, hi = bbox(me)
    size_z = hi[2] - lo[2]
    scale = height / size_z if size_z > 1e-9 else 1.0
    centre = Matrix.Translation((-(lo[0] + hi[0]) / 2, -(lo[1] + hi[1]) / 2, -lo[2]))
    me.transform(Matrix.Scale(scale, 4) @ centre)
    me.update()


# --------------------------------------------------------------------------
# Base colour


def base_colour_source(mat):
    """Where a material gets its base colour: ('image', Image) | ('vcol', name) | ('flat', rgba)."""
    if mat is None:
        return ("flat", (0.8, 0.8, 0.8, 1.0))
    if not mat.use_nodes or mat.node_tree is None:
        return ("flat", tuple(mat.diffuse_color))
    bsdf = next((n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if bsdf is None:
        return ("flat", tuple(mat.diffuse_color))
    socket = bsdf.inputs["Base Color"]
    queue = [link.from_node for link in socket.links]
    seen = set()
    vcol = None
    while queue:
        node = queue.pop(0)
        if node.name in seen:
            continue
        seen.add(node.name)
        if node.type == "TEX_IMAGE" and node.image is not None:
            return ("image", node.image)
        if node.type == "VERTEX_COLOR" and vcol is None:
            vcol = node.layer_name
        if node.type == "ATTRIBUTE" and vcol is None:
            vcol = node.attribute_name
        for inp in node.inputs:
            queue.extend(link.from_node for link in inp.links)
    if vcol is not None:
        return ("vcol", vcol)
    return ("flat", tuple(socket.default_value))


def make_emissive(mat, source):
    """Rewrite a source material as pure emission of its base colour, so an
    EMIT bake returns the albedo exactly (no lighting, no metallic darkening)."""
    kind, value = source
    mat.use_nodes = True
    tree = mat.node_tree
    tree.nodes.clear()
    out = tree.nodes.new("ShaderNodeOutputMaterial")
    emit = tree.nodes.new("ShaderNodeEmission")
    tree.links.new(emit.outputs["Emission"], out.inputs["Surface"])
    if kind == "image":
        tex = tree.nodes.new("ShaderNodeTexImage")
        tex.image = value
        tree.links.new(tex.outputs["Color"], emit.inputs["Color"])
    elif kind == "vcol":
        col = tree.nodes.new("ShaderNodeVertexColor")
        col.layer_name = value or ""
        tree.links.new(col.outputs["Color"], emit.inputs["Color"])
    else:
        emit.inputs["Color"].default_value = (value[0], value[1], value[2], 1.0)


def unwrap(obj, tex):
    """Replace all UV layers with one Smart UV Project layout."""
    me = obj.data
    while me.uv_layers:
        me.uv_layers.remove(me.uv_layers[0])
    me.uv_layers.new(name="UVMap")
    select_only([obj], obj)
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.uv.smart_project(
        angle_limit=math.radians(UV_ANGLE_LIMIT_DEG),
        margin_method="FRACTION",
        island_margin=UV_ISLAND_MARGIN_PX / tex,
        area_weight=0.0,
        correct_aspect=True,
        scale_to_bounds=False,
    )
    bpy.ops.object.mode_set(mode="OBJECT")


def bake_base_colour(high, low, tex):
    """Bake the base colour of `high` onto the UVs of `low`; returns the baked image."""
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = BAKE_SAMPLES
    scene.cycles.use_adaptive_sampling = False
    scene.cycles.use_denoising = False

    size = tex * BAKE_SUPERSAMPLE
    image = bpy.data.images.new("bake", size, size, alpha=False)

    target = bpy.data.materials.new("bake_target")
    target.use_nodes = True
    node = target.node_tree.nodes.new("ShaderNodeTexImage")
    node.image = image
    target.node_tree.nodes.active = node
    low.data.materials.clear()
    low.data.materials.append(target)

    lo, hi = bbox(high.data)
    diagonal = float(np.linalg.norm(hi - lo))
    select_only([high, low], low)
    bpy.ops.object.bake(
        type="EMIT",
        use_selected_to_active=True,
        cage_extrusion=diagonal * BAKE_CAGE_FRACTION,
        max_ray_distance=0.0,
        margin=BAKE_MARGIN_PX * BAKE_SUPERSAMPLE,
        margin_type="EXTEND",
        target="IMAGE_TEXTURES",
        save_mode="INTERNAL",
        use_clear=True,
    )
    low.data.materials.clear()
    bpy.data.materials.remove(target)
    return image


def resized_copy(src, tex):
    """A fresh tex x tex opaque image holding `src` box-filtered down. A new
    generated image guarantees the exporter re-encodes pixels instead of
    embedding the original file bytes."""
    # Scaled in place: Image.copy() does not carry an unsaved (baked) pixel
    # buffer, and this scene is never saved, so mutating the source is harmless.
    if tuple(src.size) != (tex, tex):
        src.scale(tex, tex)
    pixels = np.empty(tex * tex * 4, dtype=np.float32)
    src.pixels.foreach_get(pixels)
    pixels = pixels.reshape(-1, 4)
    pixels[:, 3] = 1.0
    out = bpy.data.images.new("basecolor", tex, tex, alpha=False)
    out.colorspace_settings.name = src.colorspace_settings.name
    out.pixels.foreach_set(pixels.ravel())
    out.update()
    return out


def final_material(name, image=None, vcol=None, flat=None):
    """Opaque, single sided, metallic 0, roughness 1, base colour only."""
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.use_backface_culling = True
    tree = mat.node_tree
    tree.nodes.clear()
    out = tree.nodes.new("ShaderNodeOutputMaterial")
    bsdf = tree.nodes.new("ShaderNodeBsdfPrincipled")
    tree.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    bsdf.inputs["Metallic"].default_value = 0.0
    bsdf.inputs["Roughness"].default_value = 1.0
    bsdf.inputs["Alpha"].default_value = 1.0
    if image is not None:
        tex = tree.nodes.new("ShaderNodeTexImage")
        tex.image = image
        tree.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    elif vcol is not None:
        col = tree.nodes.new("ShaderNodeVertexColor")
        col.layer_name = vcol
        tree.links.new(col.outputs["Color"], bsdf.inputs["Base Color"])
    elif flat is not None:
        bsdf.inputs["Base Color"].default_value = (flat[0], flat[1], flat[2], 1.0)
    return mat


def keep_only_attributes(me, uv=None, colour=None):
    """Drop every UV layer / colour attribute except the named ones."""
    for layer in [l for l in me.uv_layers if l.name != uv]:
        me.uv_layers.remove(layer)
    for attr in [a for a in me.color_attributes if a.name != colour]:
        me.color_attributes.remove(attr)


# --------------------------------------------------------------------------
# Export + measuring the written file


def export_glb(path, vertex_colours):
    wanted = dict(
        filepath=path,
        check_existing=False,
        export_format="GLB",
        export_yup=True,
        export_apply=False,
        export_texcoords=True,
        export_normals=True,
        export_tangents=False,
        export_materials="EXPORT",
        export_image_format="JPEG",
        export_image_quality=JPEG_QUALITY,
        export_jpeg_quality=JPEG_QUALITY,
        export_vertex_color="ACTIVE" if vertex_colours else "NONE",
        export_all_vertex_colors=False,
        export_active_vertex_color_when_no_material=False,
        export_attributes=False,
        export_draco_mesh_compression_enable=False,
        export_use_gltfpack=False,
        export_animations=False,
        export_skins=False,
        export_morph=False,
        export_cameras=False,
        export_lights=False,
        export_extras=False,
    )
    known = bpy.ops.export_scene.gltf.get_rna_type().properties.keys()
    bpy.ops.export_scene.gltf(**{k: v for k, v in wanted.items() if k in known})


def measure_glb(path):
    """Read the written GLB back and report what the runtime will actually load."""
    with open(path, "rb") as f:
        data = f.read()
    json_len = struct.unpack_from("<I", data, 12)[0]
    gltf = json.loads(data[20:20 + json_len])
    bin_start = 20 + json_len + 8

    def accessor(index, width):
        acc = gltf["accessors"][index]
        view = gltf["bufferViews"][acc["bufferView"]]
        offset = bin_start + view.get("byteOffset", 0) + acc.get("byteOffset", 0)
        stride = view.get("byteStride", width * 4)
        raw = np.frombuffer(data, dtype=np.uint8, count=(acc["count"] - 1) * stride + width * 4, offset=offset)
        if stride == width * 4:
            return raw.view("<f4").reshape(-1, width)
        rows = np.lib.stride_tricks.as_strided(raw, shape=(acc["count"], width * 4), strides=(stride, 1))
        return np.ascontiguousarray(rows).view("<f4").reshape(-1, width)

    tris = verts = 0
    positions, normals = [], []
    attributes = set()
    for mesh in gltf.get("meshes", []):
        for prim in mesh["primitives"]:
            attrs = prim["attributes"]
            attributes.update(attrs)
            count = gltf["accessors"][attrs["POSITION"]]["count"]
            verts += count
            tris += (gltf["accessors"][prim["indices"]]["count"] if "indices" in prim else count) // 3
            positions.append(accessor(attrs["POSITION"], 3))
            if "NORMAL" in attrs:
                normals.append(accessor(attrs["NORMAL"], 3))
    pos = np.concatenate(positions)
    lo, hi = pos.min(axis=0), pos.max(axis=0)

    split_deg = None
    if len(normals) == len(positions):
        _, first, inverse = np.unique(pos, axis=0, return_index=True, return_inverse=True)
        # Angle from the chord length, in float64: arccos of a float32 dot
        # product reports ~0.03 degrees of noise for identical normals.
        nrm = np.concatenate(normals).astype(np.float64)
        chord = np.linalg.norm(nrm - nrm[first[inverse.ravel()]], axis=1).max()
        split_deg = round(float(np.degrees(2 * np.arcsin(min(chord / 2, 1.0)))), 3)

    images = []
    for img in gltf.get("images", []):
        view = gltf["bufferViews"][img["bufferView"]] if "bufferView" in img else None
        images.append({"mime": img.get("mimeType"), "bytes": view["byteLength"] if view else None})

    return {
        "tris": tris,
        "verts": verts,
        "bbox_min": [round(float(v), 4) for v in lo],
        "bbox_size": [round(float(v), 4) for v in (hi - lo)],
        "split_normal_max_deg": split_deg,
        "attributes": sorted(attributes),
        "primitives": sum(len(m["primitives"]) for m in gltf.get("meshes", [])),
        "materials": len(gltf.get("materials", [])),
        "images": images,
        "extensions": gltf.get("extensionsUsed", []),
    }


# --------------------------------------------------------------------------


def main():
    args = parse_args()
    src = os.path.abspath(args.input)
    dst = os.path.abspath(args.output)
    if not os.path.isfile(src):
        raise RuntimeError("input not found: " + src)
    if args.tris < 4 or args.tex < 1 or args.height <= 0:
        raise RuntimeError("--tris, --tex and --height must be positive")

    high = import_and_join(src)
    if args.crop_below:
        if not 0.0 < args.crop_below <= 0.9:
            raise RuntimeError("--crop-below must be between 0 and 0.9")
        crop_below(high, args.crop_below)
    tris_in = tri_count(high.data)
    verts_in = len(high.data.vertices)
    lo, hi = bbox(high.data)
    diagonal = float(np.linalg.norm(hi - lo))

    # Decide how base colour travels to the output.
    slots = list(high.data.materials) or [None]
    sources = {(m.name if m else ""): base_colour_source(m) for m in slots}
    images = {v.name: v for k, v in sources.values() if k == "image"}
    wired_vcols = [v for k, v in sources.values() if k == "vcol"]
    has_vcol = len(high.data.color_attributes) > 0
    if not images and has_vcol:
        path = "vcol"
    elif not images and len(sources) == 1:
        path = "flat"
    elif args.uv == "keep" and len(images) == 1 and all(k == "image" for k, _ in sources.values()) and high.data.uv_layers:
        path = "keep"
    else:
        path = "bake"

    # Low-poly copy; the untouched original stays as the bake source.
    low = high.copy()
    low.data = high.data.copy()
    low.name = os.path.splitext(os.path.basename(dst))[0]
    low.data.name = low.name
    bpy.context.scene.collection.objects.link(low)
    if path == "bake":
        while low.data.uv_layers:
            low.data.uv_layers.remove(low.data.uv_layers[0])

    weld(low.data, diagonal * WELD_FRACTION)
    decimate(low, args.tris)
    weld(low.data, diagonal * WELD_FRACTION, clean=True)
    force_continuous_normals(low)

    image = None
    if path == "bake":
        if not high.data.materials:
            high.data.materials.append(bpy.data.materials.new("untextured"))
        for mat in {m for m in high.data.materials if m is not None}:
            make_emissive(mat, base_colour_source(mat))
        unwrap(low, args.tex)
        baked = bake_base_colour(high, low, args.tex)
        image = resized_copy(baked, args.tex)
        keep_only_attributes(low.data, uv="UVMap")
        material = final_material(low.name, image=image)
    elif path == "keep":
        image = resized_copy(next(iter(images.values())), args.tex)
        uv_name = (low.data.uv_layers.active or low.data.uv_layers[0]).name
        keep_only_attributes(low.data, uv=uv_name)
        material = final_material(low.name, image=image)
    elif path == "vcol":
        attrs = low.data.color_attributes
        colour = attrs.get(wired_vcols[0]) if wired_vcols and wired_vcols[0] else None
        colour = colour or attrs.active_color or attrs[0]
        attrs.active_color = colour
        attrs.render_color_index = list(attrs).index(colour)
        keep_only_attributes(low.data, colour=colour.name)
        material = final_material(low.name, vcol=colour.name)
    else:
        keep_only_attributes(low.data)
        material = final_material(low.name, flat=next(iter(sources.values()))[1])

    low.data.materials.clear()
    low.data.materials.append(material)
    index = low.data.attributes.get("material_index")
    if index is not None:
        low.data.attributes.remove(index)

    bpy.data.objects.remove(high, do_unlink=True)
    normalise(low, args.height, args.yaw)
    force_continuous_normals(low)

    os.makedirs(os.path.dirname(dst), exist_ok=True)
    select_only([low], low)
    export_glb(dst, vertex_colours=(path == "vcol"))

    out = measure_glb(dst)
    result = {
        "input": src,
        "output": dst,
        "tris_in": tris_in,
        "tris_out": out["tris"],
        "verts_in": verts_in,
        "verts_out": out["verts"],
        "verts_out_welded": len(low.data.vertices),
        "bbox_size": out["bbox_size"],
        "bbox_min": out["bbox_min"],
        "split_normal_max_deg": out["split_normal_max_deg"],
        "color_path": path,
        "tex_size": [image.size[0], image.size[1]] if image else None,
        "tex_mime": out["images"][0]["mime"] if out["images"] else None,
        "tex_bytes": out["images"][0]["bytes"] if out["images"] else None,
        "attributes": out["attributes"],
        "primitives": out["primitives"],
        "materials": out["materials"],
        "extensions": out["extensions"],
        "bytes_in": os.path.getsize(src),
        "bytes_out": os.path.getsize(dst),
    }
    sys.stdout.flush()
    print(json.dumps(result, ensure_ascii=False))
    sys.stdout.flush()


if __name__ == "__main__":
    try:
        main()
    except SystemExit:
        raise
    except BaseException:
        traceback.print_exc()
        sys.stderr.flush()
        sys.exit(1)
