"""Pack the Tide viewer into one offline HTML file using Python 3.10+.

python3 tools/portable_gallery.py public Tide-Gallery-64.html
Keep Living-Chess-64.html next to it for the optional "Играть" link.
"""
import argparse
from base64 import b64encode
import gzip
import json
from pathlib import Path
import re


def replace(text, original, new):
    if original not in text:
        raise ValueError(f"Viewer changed, expected {original!r}")
    return text.replace(original, new)


def data_url(mime, data):
    return f"data:{mime};base64," + b64encode(data).decode("ascii")


def model_scripts(root):
    # Keep binary data out of module URLs. Inflate only the chosen profile.
    for side in "wb":
        for role in ("pawn", "rook", "knight", "bishop", "queen", "king"):
            for suffix in ("", "-lite"):
                key = side + role + suffix
                glb = (root / "tide" / (key + ".glb")).read_bytes()
                if not glb.startswith(b"glTF"):
                    raise ValueError(f"Invalid GLB: {key}")
                data = b64encode(gzip.compress(glb, mtime=0)).decode("ascii")
                yield f'<script type="application/octet-stream" id="asset-{key}">{data}</script>'


UNPACK = """
async function embeddedModel(loader, key){
 const base64=document.getElementById('asset-'+key).textContent
 const bytes=Uint8Array.from(atob(base64),char=>char.charCodeAt(0))
 const decoded=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
 return loader.parseAsync(await new Response(decoded).arrayBuffer(),'')
}
"""


def modules(root):
    # Modules in data URLs have no relative base. Turn the local imports into
    # bare names resolved by a single import map, preserving Three's identity.
    paths = {
        "three-core": "lib/three.core.min.js",
        "three": "lib/three.module.min.js",
        "geometry-utils": "lib/utils/BufferGeometryUtils.js",
        "loader": "lib/loaders/GLTFLoader.js",
        "catalog": "ensemble/catalog.js",
        "army": "match/army.js",
        "tide-army": "match/tide.js",
    }
    imports = {}
    for key, path in paths.items():
        text = (root / path).read_text(encoding="utf-8")
        if key == "three":
            text = replace(text, "./three.core.min.js", "three-core")
        elif key == "loader":
            text = replace(text, "../utils/BufferGeometryUtils.js", "geometry-utils")
        elif key == "army":
            text = replace(text, "../ensemble/catalog.js", "catalog")
        elif key == "tide-army":
            names = (root / "tide/names.json").read_text(encoding="utf-8")
            text = replace(text, "./army.js?rev=64", "army")
            text = replace(text, "await fetch('tide/names.json').then(r=>r.json())", names)
            text = replace(text, "loader.loadAsync('tide/'+id+(lite?'-lite':'')+'.glb')",
                           "embeddedModel(loader,id+(lite?'-lite':''))")
            text += UNPACK
        imports[key] = data_url("text/javascript", text.encode("utf-8"))
    return json.dumps({"imports": imports})


def build(root):
    def read(name):
        return (root / name).read_text(encoding="utf-8")

    html = replace(read("tide.html"), './?world=tide', './Living-Chess-64.html')
    html = replace(html, 'href="icon.svg"',
                   'href="' + data_url("image/svg+xml", (root / "icon.svg").read_bytes()) + '"')
    css = read("tide.css")
    for path, mime in (("m400.ttf", "font/ttf"), ("m700.ttf", "font/ttf"),
                       ("worlds/tide-cover.webp", "image/webp")):
        css = replace(css, f"url({path})", f"url({data_url(mime, (root / path).read_bytes())})")
    html = replace(html, '<link rel="stylesheet" href="tide.css">', f"<style>{css}</style>")
    licenses = read("THREE-LICENSE.txt") + "\n\n" + read("Manrope-LICENSE.txt")
    old_map = re.search(r'<script type="importmap">.*?</script>', html, re.DOTALL)
    html = replace(html, old_map.group(),
                   f'<script type="text/plain" id="licenses">{licenses}</script>\n'
                   f'<script type="importmap">{modules(root)}</script>')
    viewer = replace(read("tide.js"), "./match/tide.js", "tide-army")
    scripts = "\n".join(model_scripts(root))
    return replace(html, '<script type="module" src="tide.js"></script>',
                   f'{scripts}\n<script type="module">\n{viewer}\n</script>')


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("public", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    args.output.write_text(build(args.public), encoding="utf-8")
