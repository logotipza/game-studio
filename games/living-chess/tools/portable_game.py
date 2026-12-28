"""Pack the offline Tide edition for two players and local AI, without a server."""
from pathlib import Path
import base64, json, posixpath, re, sys

root=Path(__file__).resolve().parents[1]/'public'
def read(p):
    return (root/p).read_text()
def url(data,mime='text/javascript'):
    if isinstance(data,str): data=data.encode()
    return 'data:'+mime+';base64,'+base64.b64encode(data).decode()

# Resolve relative module imports before moving modules into data URLs.
modules={}
def module(name):
    if name not in modules:
        modules[name]=None
        def child(match):
            rel=match[2].split('?')[0]
            target=posixpath.normpath(posixpath.join(posixpath.dirname(name),rel))
            return match[1]+"'"+module(target)+"'"
        js=re.sub(r"""(\bfrom\s*|\bimport\(\s*)['"](\.[^'"]+\.js(?:\?[^'"]*)?)['"]""",child,read(name))
        if name=='match/tide.js':
            js=js.replace("await fetch('tide/names.json').then(r=>r.json())",read('tide/names.json').strip())
            js=js.replace("'tide/'+id+(lite?'-lite':'')+'.glb'","window.fleetFiles[id]")
        modules[name]=url(js)
    return name

def build():
    module('match/adapter.js')
    modules['three']=modules[module('lib/three.module.min.js')]
    modules['loader']=modules[module('lib/loaders/GLTFLoader.js')]
    html=read('index.html').replace('href="tide.html"','href="./Tide-Gallery-64.html"')
    html=re.sub('<script type="importmap">.*?</script>','<script type="importmap">'+json.dumps(dict(imports=modules))+'</script>',html)
    css=read('game.css')+'''
    #worlds,#online,#pieceSet,#setStatus{display:none!important}
    #pair{grid-column:1/-1}
    label:has(#pieceSet){display:none}
    '''
    html=re.sub('<link rel="stylesheet" href="game.css[^"]*">',lambda _: '<style>'+css+'</style>',html)
    html=html.replace('href="icon.svg"','href="'+url((root/'icon.svg').read_bytes(),'image/svg+xml')+'"')
    for font in ['m400.ttf','m700.ttf']:
        html=html.replace(font,url((root/font).read_bytes(),'font/ttf'))
    menu=read('menu.js').replace("if(new URLSearchParams(location.search).get('world')==='tide')i.set='tide'","i.set='tide'")
    menu=menu.replace("'worlds/'+name+'-cover.webp'","window.abyssArt")
    menu=re.sub(r"loadingArt.src='worlds/'.*", "loadingArt.src=window.abyssArt", menu)
    game=read('game.js').replace("import('./match/adapter.js?rev=64')","import('match/adapter.js')").replace('"./engine.js?v=26"','window.aiScript')
    menu=menu.replace('"game.js?v=25.1-64"','window.gameScript')
    files={p.stem:url(p.read_bytes(),'model/gltf-binary') for p in (root/'tide').glob('*.glb') if '-lite' not in p.name}
    init=f'''
    window.fleetFiles={json.dumps(files)}
    window.abyssArt="{url((root/'worlds/tide-cover.webp').read_bytes(),'image/webp')}"
    window.gameScript="{url(game)}"
    window.aiScript=URL.createObjectURL(new Blob([new Uint8Array(Array.from(atob("{base64.b64encode(read('engine.js').encode()).decode()}"),c=>c.charCodeAt(0)))],{{type:"text/javascript"}}))
    '''
    html=html[:html.index('<script src="lang.js')]+ '<script>'+init+'</script>'
    html+='<script>'+read('lang.js')+'</script>'
    for title in ['title.svg','title-en.svg']:
        html=html.replace(title+'?v=25',url((root/title).read_bytes(),'image/svg+xml'))
    html+=''.join('<script src="'+url(code)+'"></script>' for code in (read('online.js'),menu))
    for license in root.glob('*LICENSE.txt'):
        html+='<template>'+license.read_text().replace('&','&amp;').replace('<','&lt;')+'</template>'
    return html+'</body></html>'

if __name__=='__main__':
    Path(sys.argv[1]).write_text(build())
