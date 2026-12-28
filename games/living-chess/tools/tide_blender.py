"""Rebuild the editable Moon / Abyss contact sheet from the HD assets.

From games/living-chess, with Blender 4.3:
blender -b --factory-startup --python-exit-code 1 -P tools/tide_blender.py -- /tmp/Tide64.blend
"""
from math import pi
from pathlib import Path
import sys

import bpy
from mathutils import Quaternion

ROLES = ("pawn", "rook", "knight", "bishop", "queen", "king")
ASSETS = Path(__file__).resolve().parents[1] / "public" / "tide"


def import_piece(name, column, row):
    source = ASSETS / f"{name}.glb"
    before = set(bpy.data.objects)
    prior_actions = set(bpy.data.actions)
    # Blender 4.3 resolves EXT_texture_webp.source even without textures[i].source.
    result = bpy.ops.import_scene.gltf(
        filepath=str(source), import_pack_images=True, import_webp_texture=True,
        import_shading="NORMALS", bone_heuristic="BLENDER", disable_bone_shape=True,
    )
    if "FINISHED" not in result:
        raise RuntimeError(f"Import failed: {source}")
    objects = set(bpy.data.objects) - before
    actions = set(bpy.data.actions) - prior_actions
    rigs = [obj for obj in objects if obj.type == "ARMATURE"]
    meshes = [obj for obj in objects if obj.type == "MESH"]
    if not actions or not rigs or not any(m.find_armature() in rigs for m in meshes):
        raise ValueError(f"{name}: missing skinned mesh, rig or clips")

    # Group offsets live on a separate empty. Leave rest matrices, motion curves
    # and relative transforms intact when moving a whole actor back to the origin.
    group = bpy.data.collections.new(name)
    bpy.context.scene.collection.children.link(group)
    root = bpy.data.objects.new(name, None)
    root.empty_display_size = 0.1
    group.objects.link(root)
    for obj in objects:
        for old in list(obj.users_collection):
            old.objects.unlink(obj)
        group.objects.link(obj)
        if obj.parent is None:
            obj.parent = root
    root.location = ((column - 2.5) * 1.18, 0, (1 - row) * 1.60)
    for rig in rigs:
        rig.name = name + ".Rig"
        rig.data.display_type = "STICK"
    for action in actions:
        action.name = name + "." + action.name
        action.use_fake_user = True

    images = {
        node.image for mesh in meshes for material in mesh.data.materials
        if material and material.use_nodes for node in material.node_tree.nodes
        if node.type == "TEX_IMAGE" and node.image
    }
    if not images:
        raise ValueError(f"{name}: no texture nodes")
    for image in images:
        if not image.packed_file:
            image.pack()
        if not image.packed_file or min(image.size) <= 0:
            raise ValueError(f"{name}: invalid texture {image.name}")
    print(f"{name}: {len(rigs)} armatures, {len(actions)} actions, {len(images)} packed maps")


def setup_view(scene):
    # glTF +Z maps to Blender -Y. Frame both lineups in front view.
    front = Quaternion((1, 0, 0), pi / 2)
    for screen in bpy.data.screens:
        for area in screen.areas:
            if area.type != "VIEW_3D":
                continue
            space = area.spaces.active
            space.shading.type = "SOLID"
            space.shading.color_type = "TEXTURE"
            space.overlay.show_overlays = False
            region = space.region_3d
            region.view_perspective = "ORTHO"
            region.view_rotation = front
            region.view_location = (0, 0, 1.45)
            region.view_distance = 5.0
    scene.frame_end = max(1, round(max(action.frame_range[1] for action in bpy.data.actions)))
    scene.frame_set(0)
    bpy.ops.object.select_all(action="DESELECT")


def main():
    if not bpy.app.background or "--" not in sys.argv:
        raise SystemExit(__doc__)
    destination, = sys.argv[sys.argv.index("--") + 1:]
    path = Path(destination).expanduser().resolve()
    if path.suffix.lower() != ".blend":
        raise ValueError("Expected output filename ending in .blend")
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.name = "64 · Лунные медузы и Удильщики бездны"
    scene.render.fps = 30
    scene.frame_start = 0
    for row, color in enumerate("wb"):
        for column, role in enumerate(ROLES):
            import_piece(color + role, column, row)
    setup_view(scene)
    path.parent.mkdir(parents=True, exist_ok=True)
    if "FINISHED" not in bpy.ops.wm.save_as_mainfile(filepath=str(path), compress=True):
        raise RuntimeError(f"Could not save {path}")


if __name__ == "__main__":
    main()
