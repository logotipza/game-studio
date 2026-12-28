import * as T from 'three'
import {planarMatrix} from './lens.js?rev=5'

// The board shares the camera and depth buffer with the pieces. Only the
// small transparent texture (shadows and square highlights) changes on moves.
export function boardSurface({scene,gl,group,map,overlay,bg}){
 overlay.width=overlay.height=704
 if(gl){
  const tile=group.children[1],paint=tile.material.map
  paint.needsUpdate=true
  tile.material=new T.MeshBasicMaterial({map:paint})
  tile.position.set(0,0,0)
  const marks=new T.CanvasTexture(overlay)
  marks.colorSpace=T.SRGBColorSpace
  marks.generateMipmaps=false
  marks.minFilter=T.LinearFilter
  const layer=new T.Mesh(tile.geometry,new T.MeshBasicMaterial({
   map:marks,transparent:true,depthWrite:false,depthFunc:T.LessEqualDepth
  }))
  layer.rotation.copy(tile.rotation)
  layer.renderOrder=-1
  scene.add(tile,layer)
  return {project(){},paint(){marks.needsUpdate=true},restore(){paint.needsUpdate=marks.needsUpdate=true}}
 }
 // No WebGL. Invert the plane projection once per camera change, cache
 // texture lookups and only composite the changing overlay during animation.
 const board=bg.getContext('2d'),n=map.width,m=overlay.width
 const base=map.getContext('2d').getImageData(0,0,n,n).data
 let frame,source,indices
 function project(cam){
  const w=bg.width,h=bg.height
  const a=planarMatrix(cam,w,h,n).invert().elements
  frame=board.getImageData(0,0,w,h)
  const dst=frame.data
  if(indices?.length!==w*h)indices=new Int32Array(w*h)
  indices.fill(-1)
  for(let y=0,d=0;y<h;y++){
   let u=a[12]+a[4]*(y+.5)+a[0]*.5,v=a[13]+a[5]*(y+.5)+a[1]*.5,t=a[15]+a[7]*(y+.5)+a[3]*.5
   for(let x=0;x<w;x++,u+=a[0],v+=a[1],t+=a[3],d++){
    if(t<=0||u<0||v<0||u>=n*t||v>=n*t)continue
    const px=u/t,py=v/t,j=4*((px|0)+n*(py|0))
    indices[d]=4*(((px*m/n)|0)+m*((py*m/n)|0))
    dst[4*d]=base[j];dst[4*d+1]=base[j+1];dst[4*d+2]=base[j+2];dst[4*d+3]=255
   }
  }
  source=dst.slice()
 }
 function paint(){
  if(!frame)return
  const layer=overlay.getContext('2d').getImageData(0,0,m,m).data,dst=frame.data
  dst.set(source)
  for(let i=0;i<indices.length;i++){
   const j=indices[i];if(j<0||!layer[j+3])continue
   const f=layer[j+3]/255,k=i*4
   for(let l=0;l<3;l++)dst[k+l]+=f*(layer[j+l]-dst[k+l])
  }
  board.putImageData(frame,0,0)
 }
 return {project,paint,restore(){}}
}
