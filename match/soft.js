import {shade} from '../royal/expression.js'
// Orthographic fallback for browsers without WebGL2. Same GLBs, skeletons and cameras.
export function software(T,canvas){
 const ctx=canvas.getContext('2d'),maps=new WeakMap(),bufs=new WeakMap()
 const pt=new T.Vector3(),nv=new T.Vector3(),rot=new T.Matrix3(),vp=new T.Matrix4(),mat=new T.Matrix4(),tr=new T.Matrix4()
 let targetRatio=1.35,cache,cacheZ,cacheToken;let pix,depth,ratio=1,cw,ch,X=0,W=0,src
 function size(w,h){cacheToken=undefined;ratio=Math.min(targetRatio,Math.sqrt(1200000/(w*h)));cw=canvas.width=Math.round(w*ratio);ch=canvas.height=Math.round(h*ratio);W=cw;X=0;src=ctx.createImageData(cw,ch);pix=src.data;depth=new Float32Array(cw*ch)}
 function tex(t){
  if(!t)return null
  if(!maps.has(t)){
   const can=document.createElement('canvas'),im=t.image
   can.width=im.width;can.height=im.height
   const c=can.getContext('2d');c.drawImage(im,0,0)
   maps.set(t,c.getImageData(0,0,can.width,can.height))
  }return maps.get(t)
 }
 function draw(o){
  if(!o.isMesh||!o.visible)return
  let g=o.geometry,at=g.attributes,m=o.material,texture=tex(m.map),uv=at.uv
  let v=bufs.get(g)
  if(!v){v=new Float32Array(at.position.count*6);bufs.set(g,v)}
  mat.multiplyMatrices(vp,o.matrixWorld);rot.getNormalMatrix(o.matrixWorld)
  let c=m.color.clone().convertLinearToSRGB(),R=255*c.r,G=255*c.g,B=255*c.b
  const sk=o.isSkinnedMesh
  if(sk)o.skeleton.update()
  const bone=sk?o.skeleton.boneMatrices:null
  for(let i=0,k=0;i<at.position.count;i++,k+=6){
   pt.fromBufferAttribute(at.position,i);nv.fromBufferAttribute(at.normal,i)
   if(sk){
    const t=tr.elements;t.fill(0)
    for(let j=0;j<4;j++){
     let f=at.skinWeight.getComponent(i,j);if(!f)continue
     let offset=at.skinIndex.getComponent(i,j)*16
     for(let l=0;l<16;l++)t[l]+=bone[l+offset]*f
    }
    tr.premultiply(o.bindMatrixInverse).multiply(o.bindMatrix)
    pt.applyMatrix4(tr);nv.transformDirection(tr)
   }
   pt.applyMatrix4(mat);nv.applyNormalMatrix(rot)
   v[k]=X+(pt.x+1)*.5*W;v[k+1]=(1-pt.y)*.5*ch;v[k+2]=pt.z
   v[k+3]=uv?uv.getX(i):0;v[k+4]=uv?uv.getY(i):0
   v[k+5]=m.name==="Sapphire"?Math.max(0,Math.min(1,.08+.64*Math.pow(1-Math.abs(nv.z),2.3)+.58*Math.pow(Math.max(0,-.50*nv.x+.66*nv.y+.55*nv.z),52))):.77+.34*Math.max(0,-.47*nv.x+.65*nv.y+.58*nv.z)+.37*Math.max(0,.39*nv.x+.54*nv.y-.75*nv.z)
  }
  let ix=g.index?.array,limit=ix?ix.length:at.position.count
  for(let j=0;j<limit;j+=3){
   let a=(ix?ix[j]:j)*6,b=(ix?ix[j+1]:j+1)*6,c=(ix?ix[j+2]:j+2)*6
   const ax=v[a],ay=v[a+1],bx=v[b],by=v[b+1],cx=v[c],cy=v[c+1]
   let det=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay)
   if(Math.abs(det)<1e-6)continue
   const xmin=Math.max(X,Math.floor(Math.min(ax,bx,cx))),xmax=Math.min(X+W-1,Math.ceil(Math.max(ax,bx,cx))),ymin=Math.max(0,Math.floor(Math.min(ay,by,cy))),ymax=Math.min(ch-1,Math.ceil(Math.max(ay,by,cy)))
   const flag=g.userData.flags?.[j/3],sides=flag>>3
   const scale=Math.sqrt(Math.abs(det)),d1=flag&&flag&2?Math.abs(det)/(Math.hypot(ax-cx,ay-cy)||1):0,d2=flag&&flag&4?Math.abs(det)/(Math.hypot(bx-ax,by-ay)||1):0,d0=flag&&flag&1?Math.abs(det)/(Math.hypot(cx-bx,cy-by)||1):0
   for(let y=ymin;y<=ymax;y++)for(let x=xmin;x<=xmax;x++){
    let p=((x+.5-ax)*(cy-ay)-(y+.5-ay)*(cx-ax))/det,q=((y+.5-ay)*(bx-ax)-(x+.5-ax)*(by-ay))/det,r=1-p-q
    if(Math.min(p,q,r)<-1e-6)continue
    if(m.wireframe&&Math.min(p,q,r)*scale>.58)continue
    let d=y*cw+x,z=v[a+2]*r+v[b+2]*p+v[c+2]*q
    if(z>depth[d])continue
    let l=v[a+5]*r+v[b+5]*p+v[c+5]*q,off=d*4
    if(m.name==="Sapphire"){
     let a=l;pix[off]=pix[off]*(1-a)+a*(86+162*a);pix[off+1]=pix[off+1]*(1-a)+a*(175+98*a);pix[off+2]=pix[off+2]*(1-a)+a*255;pix[off+3]=255*a+pix[off+3]*(1-a)
    }else if(flag){
     const dist=Math.min(d0?r*d0:9,d1?p*d1:9,d2?q*d2:9),c=Math.min(1,Math.max(0,.92-dist))
     pix[off]=16+c*(sides===4?115:235);pix[off+1]=39+c*(sides===3?126:sides>4?90:186);pix[off+2]=58+c*(sides===3?30:190);pix[off+3]=255
    }else if(texture){
     let u=v[a+3]*r+v[b+3]*p+v[c+3]*q,t=v[a+4]*r+v[b+4]*p+v[c+4]*q
     let tx=Math.floor((u-Math.floor(u))*texture.width),ty=Math.floor((t-Math.floor(t))*texture.height)
     let k=(ty*texture.width+tx)*4,rgba=texture.data
     pix[off]=rgba[k]*l;pix[off+1]=rgba[k+1]*l;pix[off+2]=rgba[k+2]*l;pix[off+3]=rgba[k+3]
     if(o.userData.paint){
      let [role,driver]=o.userData.paint,vd=at.position
      let py=vd.getY(a/6)*r+vd.getY(b/6)*p+vd.getY(c/6)*q
      if(py>.535&&py<.82)shade(role,driver.scale,vd.getX(a/6)*r+vd.getX(b/6)*p+vd.getX(c/6)*q,py,vd.getZ(a/6)*r+vd.getZ(b/6)*p+vd.getZ(c/6)*q,pix,off,l)
     }
    }else{
     let col=at.color;if(col){pix[off]=255*l*Math.pow(col.getX(a/6),.4545);pix[off+1]=255*l*Math.pow(col.getY(a/6),.4545);pix[off+2]=255*l*Math.pow(col.getZ(a/6),.4545)}else{pix[off]=R*l;pix[off+1]=G*l;pix[off+2]=B*l}pix[off+3]=255
    }
    depth[d]=z
   }
  }
 }
 return {visibleAt(p){
  const x=Math.floor((1+p.x)*cw*.5),y=Math.floor((1-p.y)*ch*.5)
  return x>=0&&x<cw&&y>=0&&y<ch&&p.z<=depth[y*cw+x]+.00018
 },setSize:size,setPixelRatio(value){targetRatio=value},setScissorTest(){},setScissor(){},setViewport(x,y,w,h){X=Math.round(x*ratio);W=Math.round((x+w)*ratio)-X},render(s,cam,fixed,key){
  if(!X){pix.fill(0);depth.fill(Infinity)}
  s.updateMatrixWorld(true);cam.updateMatrixWorld();vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
  const pass=group=>{
   group.traverseVisible(o=>{if(o.material?.name!=="Sapphire")draw(o)})
   group.traverseVisible(o=>{if(o.material?.name==="Sapphire")draw(o)})
  }
  if(key!==cacheToken){
   pass(fixed);cache=pix.slice();cacheZ=depth.slice();cacheToken=key
  }else{pix.set(cache);depth.set(cacheZ)}
  pass(s)
  if(s.userData.ghost){
   for(let i=0;i<depth.length;i++)if(depth[i]<cacheZ[i]){
    const j=i*4
    if(cache[j+3])for(let c=0;c<3;c++)pix[j+c]=pix[j+c]*.66+cache[j+c]*.34
    else pix[j+3]*=.66
   }
  }
  ctx.putImageData(src,0,0)
 }}
}
