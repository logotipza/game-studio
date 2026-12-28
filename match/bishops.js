import * as T from 'three'
import {setBoard,sky as starscape} from '../ensemble/orbit.js'
import {flight} from '../bishops/flight.mjs'
export function create({role,side,g,meta,gl,renderer,fx,sky,lite,geoMap}){
const s=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,60),V=T.Vector3,PI=Math.PI,TAU=PI*2
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),v=side
let W,H,yaw,pitch,panX,panY,zoom,num,N,t,hit,act,ac,skin,sk,trace,show=true,focusID=1
const mix=new T.AnimationMixer(g.scene),focus=()=>focusID
s.add(g.scene)
const keys='guard watch doze ready dismiss grumble march dash side slash cleave sweep thrust frost block brace laugh salute hello honor'.split(' ')
const names=['На страже','Дозор','Дрёма','К бою','Отбой','Недовольство','Шаг','Прыжок','Боковой прыжок','','','','','','Блок','Упор','Смех','Салют','Приветствие','Поклон']
const titles=[['Солнечный срез','Зенит','Двойник','Прокол','Полярная ночь'],['Стручок','Споровый дождь','Клещи','Росток','Ловчая сеть']],short=[['Срез','Зенит','Двойник','Прокол','Полюс'],['Стручок','Дождь','Клещи','Росток','Сеть']]
const paths=[['M3 19Q4 6 21 3Q9 9 3 19ZM12 14l6 5m-2-5 5 5','M9 3h6v9h4l-7 6-7-6h4zM3 18q9 6 18 0','M4 13a8 8 0 1 1 4 6M2 9l2 5 5-2m10-4-7 4-2 4','M2 7h8l6 5-6 5H2M14 5l8 7-8 7M3 12h8','M3 7l9-5 9 5v10l-9 5-9-5zM12 6v12M7 9l10 6M7 15l10-6'],['M2 3q2 12 18 18Q6 11 2 3ZM22 3Q20 15 4 21Q18 11 22 3Z','M11 20 4 9 8 3 2 9l3 9M13 20l7-11-4-6 6 6-3 9M12 4v9','M3 5q16-6 17 6T5 18q-5-7 4-9t5 6l-4-1','M2 18 14 4l8-2-3 8L2 18ZM13 7l4 4M8 18l-3 3','M12 2Q-4 12 12 22Q28 12 12 2ZM7 7l10 10M6 13l9-9M9 20l9-9']]

names.splice(9,titles[side].length,...titles[side])
const wire=false
const light={value:0}
g.scene.traverse(o=>{if(o.isSkinnedMesh){
 o.frustumCulled=false;skin=o;o.userData.orig=o.material;o.userData.full=o.geometry
 if(o.material.name==='Sapphire'){
  o.renderOrder=2;o.material.side=T.FrontSide;o.material.depthWrite=false;o.material.transparent=true
  o.material.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
  float edge=pow(1.-abs(normal.z),2.3);
  float reflection=pow(max(0.,dot(normal,normalize(vec3(-.50,.66,.55)))),52.);
  diffuseColor.a=.08+.64*edge+.54*reflection;
  outgoingLight=vec3(.13,.47,.86)+edge*.67+reflection*1.6;
  #include <opaque_fragment>
  `)}
 }
 if(side&&/Swarm|Spore/.test(o.material.name)){o.material.onBeforeCompile=shader=>{shader.uniforms.radiance=light;shader.fragmentShader='uniform float radiance;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=vec3(.02,.81,1.)*smoothstep(.07,.38,diffuseColor.g-diffuseColor.r)*radiance;')}}
 }})

 sk=skin.skeleton
function pose(f){mix.setTime(clamp(f,0,N)/30);g.scene.updateMatrixWorld(true);sk.update()}
function sample(){

 trace=[]
 for(let f=0;f<=N;f++){
  pose(f);trace.push({shot:outlet(),hip:sk.getBoneByName('Hip').getWorldPosition(new V())})
 }
}
function select(j){
 num=j;if(!g)return
 act=keys[j];mix.stopAllAction()
 ac=mix.clipAction(g.animations.find(c=>c.name===act)).reset();ac.setLoop(T.LoopOnce);ac.clampWhenFinished=true;ac.play()
 N=meta[act].frames;hit=meta[act].hit;t=0
 if(j>=9&&j<=13||j===24)sample();ac.reset().play();pose(0)
 return {end:N,hit}
}
const project=p=>{let v=p.clone().project(cam);return [(v.x+1)*W/2,(1-v.y)*H/2]},xyz=(x,y,z)=>new V(x,y,z)
let seed=1357;const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
const stars=Array.from({length:235},()=>[rnd(),rnd(),rnd()]),tau=TAU
function glow(c,x,y,r,col,a){
 const gr=c.createRadialGradient(x,y,0,x,y,Math.max(.01,r));gr.addColorStop(0,col);gr.addColorStop(1,col+'00');c.globalAlpha=clamp(a);c.fillStyle=gr;c.fillRect(x-r,y-r,2*r,2*r);c.globalAlpha=1
}
function line(c,points,col,w,a=1,fill=false){
 if(a<=0||!points.length)return
 c.beginPath();for(let [x,y] of points)c.lineTo(x,y)
 c.globalAlpha=clamp(a);c.lineJoin='round';c.lineCap='round'
 if(fill){c.closePath();c.fillStyle=col;c.fill()}else{c.strokeStyle=col;c.lineWidth=w;c.stroke()}
 c.globalAlpha=1
}
function orbit(p,r,start=0,end=tau,n=60,dy=0){return Array.from({length:n+1},(_,j)=>{let a=start+(end-start)*j/n;return project(xyz(p.x+r*Math.sin(a),p.y+dy*j/n,p.z+r*Math.cos(a)))})}
const origin=xyz(0,0,0)
const layer=null,layers=[]
function outlet(){
 const muzzle=sk.getBoneByName('Muzzle').getWorldPosition(new V())
 const bore=sk.getBoneByName('Bore').getWorldPosition(new V())
 return [muzzle,muzzle.clone().sub(bore).normalize()]
}

function effects(f){
 layer?.clear()
 let c=fx.getContext('2d');c.clearRect(0,0,W,H)
 if(!show||num<9||num>13||[2,3,4,6,7,8,10].includes(focus())||wire)return
 const n=num-9,col=(side?['#45ffcd','#9d84ff','#55edff','#64ffaf','#d999ff']:['#ffb338','#ff8232','#ffda66','#b6ecff','#7bdaff'])[n],sz=clamp(W/(cam.right-cam.left)/215,.35,1.8)
 c.save();c.globalCompositeOperation='lighter'
 function ray(pts,a=1,b=1){for(let [v,k,r] of [[col,12,.077],[col,6,.22],[col,2.7,.74],['#fffefa',1.1,.94]])line(c,pts,v,k*b*sz,r*a)}
 for(let [j,m] of meta[act].shots.entries()){
 let d=f-m;if(d< -10||d>23)continue
 const live=outlet(),path=flight(side,n,j,d,live,trace[m].shot,focus()===1)
 const {time,h,end:b,points,energy,flash}=path,thickness=n===3?.65:1.55
 if(layer)layer.draw(path,col,thickness,sz,live[0])
 else{
  // CPU renderer shares the release path and checks its depth against the character.
  const visible=p=>renderer.visibleAt(p.clone().project(cam))
  const flare=live[0].clone().addScaledVector(live[1],.0025)
  if(flash>0&&visible(flare))glow(c,...project(live[0]),23*sz,col,flash)
  if(points.length){
   const pts=side?points:Array.from({length:36},(_,l)=>points[0].clone().lerp(path.head,l/35))
   let segment=[],prev=null,was=false
   for(const p of pts){
    const now=visible(p)
    if(prev&&now!==was){
     let a=prev,b=p
     for(let step=0;step<7;step++){
      const mid=a.clone().lerp(b,.5)
      if(visible(mid)===was)a=mid;else b=mid
     }
     segment.push(project(was?a:b))
    }
    prev=p;was=now
    if(now)segment.push(project(p))
    else if(segment.length){ray(segment,energy,thickness);segment=[]}
   }
   if(segment.length)ray(segment,energy,thickness)
   if(visible(path.head))glow(c,...project(path.head),sz*(side?18:13),col,energy)
  }
 }
 if(d<time)continue
 let l=project(b)
 glow(c,...l,sz*62,col,.76*(1-h));glow(c,...l,sz*24,'#ffffff',1-h)
 if(n!==3)ray(orbit(b,.035+.29*Math.sqrt(h)),1-h)
 for(let r=0;r<(n===4?12:24);r++){
  let theta=tau*r/(n===4?12:24),dir=xyz(Math.cos(theta),Math.sin(theta),.42*Math.sin(r*2))
  if(side&&n===0)dir.y=Math.abs(dir.y)
  let rad=(.2+.22*stars[r][0])*Math.sqrt(h)
  let tip=b.clone().addScaledVector(dir,rad)
  if(n===4){
   let p=b.clone().lerp(tip,.57)
   ray([l,project(p),project(tip)],1-h,.65)
   for(let z of [-1,1])ray([project(p),project(p.clone().add(xyz(rad*.26*Math.cos(theta+z*.87),rad*.26*Math.sin(theta+z*.87),0)))],1-h,.65)
  }else if(side&&n===1)glow(c,...project(tip),sz*8,col,1-h)
  else ray([project(b.clone().lerp(tip,n===3?.24:.73)),project(tip)],1-h,.5)
 }
 }
 c.restore()
}


 return {keys,names,choose:select,frame(f,d){
  t=clamp(f,0,N-.00001);ac.paused=false;pose(t)
  if(num>=6&&num<=8){const r=sk.getBoneByName('root');if(r){r.position.x=r.position.z=0}}
  light.value=.14+(d?1.22*clamp(1-Math.abs(t-hit)/12):0)
  if(!d)return
  W=d.W;H=d.H;cam.copy(d.local);cam.matrixWorldInverse.copy(d.local.matrixWorldInverse)
  effects(t)
 }}
}
