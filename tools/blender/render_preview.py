"""
render_preview.py -- render one textured 3/4 view of a GLB on a light
background, to check by eye that decimation and the texture survived
optimize_glb.py and that the prop faces the right way.

Usage (headless Blender 4.5 LTS, run from the repo root):

    /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup \
        --python tools/blender/render_preview.py -- <in.glb> <out.png> \
        [--size 512] [--azim 30] [--elev 25] [--wire] [--flat]

The camera sits on the glTF +Z side of the model (the side the game treats as
the front), --azim degrees round towards +X (the viewer's right) and --elev
degrees up, so with the defaults a correctly oriented prop shows its front and
its right-hand side (as seen by the viewer). --azim 0 --elev 0 is a straight
front view; --azim 180 looks at the back.

Rendered with Workbench: studio lighting, base colour texture (or vertex
colours when the model has no texture), no toon shading and no outline -- this
is a mesh/texture check, not a preview of the in-game look. The studio light
darkens colours; --flat renders the texture unlit, for judging colour and
texture seams. --wire overlays the triangle edges to judge the decimation.

Exits with status 1 on any error.
"""

import argparse
import math
import os
import sys
import traceback

import bpy
from mathutils import Vector

BACKGROUND = (0.93, 0.93, 0.93)
LENS_MM = 50.0
SENSOR_MM = 36.0
FRAME_FILL = 1.08   # > 1 leaves a little air around the bounding sphere


def parse_args():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    parser = argparse.ArgumentParser(prog="render_preview.py", description=__doc__.split("\n\n")[0])
    parser.add_argument("input", help="source .glb")
    parser.add_argument("output", help="destination .png")
    parser.add_argument("--size", type=int, default=512, help="square image size in px (default 512)")
    parser.add_argument("--azim", type=float, default=30.0, help="degrees from glTF +Z towards +X (default 30)")
    parser.add_argument("--elev", type=float, default=25.0, help="degrees above the horizon (default 25)")
    parser.add_argument("--wire", action="store_true", help="overlay triangle edges")
    parser.add_argument("--flat", action="store_true", help="unlit: show the texture colours as they are")
    return parser.parse_args(argv)


def has_base_colour_texture(obj):
    for mat in obj.data.materials:
        if mat and mat.use_nodes and any(n.type == "TEX_IMAGE" and n.image for n in mat.node_tree.nodes):
            return True
    return False


def main():
    args = parse_args()
    src = os.path.abspath(args.input)
    dst = os.path.abspath(args.output)
    if not os.path.isfile(src):
        raise RuntimeError("input not found: " + src)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=src)
    scene = bpy.context.scene
    meshes = [o for o in scene.objects if o.type == "MESH"]
    if not meshes:
        raise RuntimeError("no mesh found in " + src)
    for o in list(scene.objects):
        if o.type in {"CAMERA", "LIGHT"}:
            bpy.data.objects.remove(o, do_unlink=True)

    # World-space bounding box of every mesh.
    corners = [o.matrix_world @ Vector(c) for o in meshes for c in o.bound_box]
    lo = Vector(min(c[i] for c in corners) for i in range(3))
    hi = Vector(max(c[i] for c in corners) for i in range(3))
    centre = (lo + hi) / 2
    radius = max((hi - lo).length / 2, 1e-6)

    # glTF (x, y, z) is Blender (x, -z, y): glTF +Z, the front, is Blender -Y.
    azim, elev = math.radians(args.azim), math.radians(args.elev)
    direction = Vector((math.sin(azim) * math.cos(elev), -math.cos(azim) * math.cos(elev), math.sin(elev)))
    half_fov = math.atan(SENSOR_MM / 2 / LENS_MM)
    distance = radius * FRAME_FILL / math.sin(half_fov)

    cam_data = bpy.data.cameras.new("preview")
    cam_data.lens = LENS_MM
    cam_data.sensor_width = SENSOR_MM
    cam_data.clip_start = distance * 0.01
    cam_data.clip_end = distance * 10
    cam = bpy.data.objects.new("preview", cam_data)
    scene.collection.objects.link(cam)
    cam.location = centre + direction * distance
    cam.rotation_euler = direction.to_track_quat("Z", "Y").to_euler()
    scene.camera = cam

    if args.wire:
        for o in meshes:
            mod = o.modifiers.new("wire", "WIREFRAME")
            mod.thickness = radius * 0.004
            mod.use_replace = False
            mod.use_even_offset = False   # even offset shoots spikes out of sliver triangles
            mod.material_offset = 1
            dark = bpy.data.materials.new("wire")
            dark.diffuse_color = (0.05, 0.05, 0.05, 1.0)
            o.data.materials.append(dark)

    world = bpy.data.worlds.new("preview")
    world.color = BACKGROUND
    scene.world = world

    scene.render.engine = "BLENDER_WORKBENCH"
    shading = scene.display.shading
    shading.light = "FLAT" if args.flat else "STUDIO"
    import os as _o
    if _o.environ.get("SL"): shading.studio_light = _o.environ["SL"]
    if all(has_base_colour_texture(o) for o in meshes):
        shading.color_type = "TEXTURE"
    elif any(len(o.data.color_attributes) for o in meshes):
        shading.color_type = "VERTEX"
    else:
        shading.color_type = "MATERIAL"
    shading.show_shadows = False
    shading.show_cavity = False
    shading.show_object_outline = False
    shading.show_specular_highlight = False
    scene.display.render_aa = "8"
    scene.view_settings.view_transform = "Standard"

    scene.render.resolution_x = args.size
    scene.render.resolution_y = args.size
    scene.render.resolution_percentage = 100
    scene.render.film_transparent = False
    scene.render.image_settings.file_format = "PNG"
    scene.render.image_settings.color_mode = "RGB"
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    scene.render.filepath = dst
    scene.render.use_file_extension = False
    bpy.ops.render.render(write_still=True)
    if not os.path.isfile(dst):
        raise RuntimeError("render produced no file: " + dst)
    print("PREVIEW " + dst)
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
