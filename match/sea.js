// Painted only on resize and when toggling the scenery. Coordinates and
// silhouettes are deterministic, including during replay and screen rotation.
export function sea(c,w,h,decorated){
 let seed=64
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const span=Math.min(w,h)
 c.save()
 const depth=c.createRadialGradient(w*.38,-h*.13,0,w*.42,-h*.08,Math.max(h,w*.7))
 for(const [offset,color] of [[0,'#4298ac'],[.25,'#105471'],[.63,'#07213d'],[1,'#030d21']])depth.addColorStop(offset,color)
 c.fillStyle=decorated?depth:'#071933'
 c.fillRect(0,0,w,h)
 if(!decorated){c.restore();return}

 // Split shafts of light from the surface.
 const ray=c.createLinearGradient(0,0,0,.72*h)
 ray.addColorStop(0,'#98f8ff22');ray.addColorStop(1,'#6dcaff00')
 c.fillStyle=ray
 for(let i=0;i<34;i++){
  const x=rand()*w,s=(rand()**3*.07+.002)*w,drift=(x-.84*w)*.58
  c.globalAlpha=.2+rand()*.65
  c.beginPath();c.moveTo(x,0);c.lineTo(x+s,0)
  c.lineTo(x+drift+s*1.7,h*.72);c.lineTo(x+drift,h*.72);c.fill()
 }
 // Distant shoals arc out behind the board.
 for(const side of [-1,1]){
  c.save()
  c.translate(side===1?0:w,side===1?h*.23:h*.33)
  c.scale(side,1);c.rotate(-.27)
  for(let i=0;i<28;i++){
   const x=rand()*.36
   c.save();c.translate(w*x,span*((rand()-.5)*.11+.53*x*x))
   const r=(.003+.007*rand())*span
   c.scale(r,r);c.globalAlpha=.12+.26*rand();c.fillStyle='#001832'
   c.beginPath();c.moveTo(-.7,0);c.quadraticCurveTo(.1,-.8,1,0);c.quadraticCurveTo(0,.64,-.7,0)
   c.lineTo(-1.3,-.48);c.lineTo(-1.19,0);c.lineTo(-1.3,.44);c.fill();c.restore()
  }
  c.restore()
 }
 // Kelp fans and drifting particles at the edges of the light.
 for(const side of [-1,1]){
  c.save();c.translate(side===1?0:w,h);c.scale(side,1)
  for(let i=0;i<54;i++){
   const p=rand(),x=p*.36*w,s=span*(1-p)*(.11+.35*rand()),bend=span*(rand()-.44)*.17
   c.globalAlpha=.38+rand()*.46;c.fillStyle=i<32?'#072337':'#031125'
   c.beginPath();c.moveTo(x-s*.05,0)
   c.bezierCurveTo(x-s*.21,-s*.55,x+bend+s*.14,-s*.6,x+bend,-s)
   c.bezierCurveTo(x+bend+s*.26,-s*.62,x-s*.11,-s*.42,x+s*.06,0);c.fill()
  }
  c.restore()
 }
 for(let i=0;i<540;i++){
  const x=rand()*w,y=rand()*h,r=span*(.00045+rand()**6*.0038)
  c.globalAlpha=.05+rand()*.42
  c.fillStyle=i%9===1?'#ffcf80':'#90fffa'
  c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()
  if(r>2){
   c.strokeStyle='#cbf4ff';c.lineWidth=.85
   c.beginPath();c.arc(x,y,r*1.55,3.8,5.6);c.stroke()
  }
 }
 c.restore()
}
