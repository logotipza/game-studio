import * as T from 'three'
export const distance=23.5, tilt=.92
// Project the rim and the outer ranks before choosing the lens, as in the main game.
// HUD space here is reserved only for controls that actually overlay the board.
export function framing(w,h,az,el,portrait,wide){
 const top=portrait?62:14,bottom=portrait?85:18,pad=Math.max(9,w*.022)
 const sa=Math.sin(az),ca=Math.cos(az),se=Math.sin(el),ce=Math.cos(el)
 let left=0,lo=Infinity,hi=-Infinity
 for(const x of [-1,1])for(const z of [-1,1]){
  for(const [r,y] of [[4.4,-.27],[4.4,0],[4.02,1.35]]){
   const f=r*(x*sa+z*ca),d=distance-ce*f-se*(y-.25)
   const v=((y-.25)*ce-f*se)/d
   left=Math.max(left,Math.abs(r*(x*ca-z*sa)/d));lo=Math.min(lo,v);hi=Math.max(hi,v)
  }
 }
 const lens=wide?distance*Math.min(w/21.75,(h-top-bottom)/10.75):Math.min((w-2*pad)/(2*left),(h-top-bottom)/(hi-lo))
 return {lens,offset:(bottom-top-(wide?0:lens*(lo+hi)))/2}
}

// Keep the eye in front of every corner even when panning to the back rank.
// Past this point increase focal length instead of crossing the playing surface.
export function eyeDistance(zoom){
 return Math.max(13,distance/zoom)
}
export function planarMatrix(cam,w,h,n){
 const s=8.8/n
 const plane=new T.Matrix4().set(s,0,0,-4.4,0,0,1,0,0,s,0,-4.4,0,0,0,1)
 const viewport=new T.Matrix4().set(w/2,0,0,w/2,0,-h/2,0,h/2,0,0,1,0,0,0,0,1)
 const p=viewport.multiply(cam.projectionMatrix).multiply(cam.matrixWorldInverse).multiply(plane)
 const a=p.elements
 a[2]=a[6]=a[14]=a[8]=a[9]=a[11]=0;a[10]=1
 return p
}
