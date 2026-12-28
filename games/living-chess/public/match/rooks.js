import * as T from 'three'
import {setBoard,sky as starscape} from '../ensemble/orbit.js'
export function create({role,side,g,meta,gl,renderer,fx,sky,lite,geoMap}){
const s=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,60),V=T.Vector3,PI=Math.PI,TAU=PI*2
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),v=side
let W,H,yaw,pitch,panX,panY,zoom,num,N,t,hit,act,ac,skin,sk,trace,show=true,focusID=1
const mix=new T.AnimationMixer(g.scene),focus=()=>focusID
s.add(g.scene)
const keys='guard watch doze ready dismiss grumble march dash side slash cleave sweep ram frost block brace laugh salute short long'.split(' ')
const names=['На страже','Дозор','Дрёма','К бою','Отбой','Недовольство','Шаг','Рывок','Боковой прыжок','','','','','','Блок','Упор','Смех','Салют','Короткая рокировка','Длинная рокировка']

const titles=[['Перекрёстный огонь','Двойной залп','Огневая дуга','Таран плечом','Орбитальный удар'],['Подсечка клешнёй','Удар с высоты','Разворот косы','Бросок панцирем','Волна шипов']],short=[['Огонь','Залп','Дуга','Таран','Орбита'],['Подсечка','Удар','Коса','Бросок','Шипы']]
const paths=[['M2 7h12l-3-3m3 3-3 3M8 16h14l-4 4m4-4-4-4','M3 7h17M3 17h17M15 3l5 4-5 4m0 2 5 4-5 4','M4 13a8 8 0 1 1 4 6M2 9l2 5 5-2m10-4-7 4-2 4','M2 7h8l6 5-6 5H2M14 5l8 7-8 7M3 12h8','M13 2l-8 12h6l-1 8 9-13h-7zM3 8a10 10 0 0 1 4-4M21 16a10 10 0 0 1-4 4'],['M2 3q2 12 18 18Q6 11 2 3ZM22 3Q20 15 4 21Q18 11 22 3Z','M11 20 4 9 8 3 2 9l3 9M13 20l7-11-4-6 6 6-3 9M12 4v9','M3 5q16-6 17 6T5 18q-5-7 4-9t5 6l-4-1','M2 18 14 4l8-2-3 8L2 18ZM13 7l4 4M8 18l-3 3','M2 7l4 14h12l4-14-7 8-3-13-3 13z']]

names.splice(9,titles[side].length,...titles[side])
const wire=false
const light={value:0}
g.scene.traverse(o=>{if(o.isSkinnedMesh){
 o.frustumCulled=false;skin=o;o.userData.orig=o.material;o.userData.full=o.geometry
 }})

 sk=skin.skeleton
function pose(f){mix.setTime(clamp(f,0,N)/30);if([6,7,8,18,19].includes(num)){let p=sk.getBoneByName('root').position;p.x=p.z=0}g.scene.updateMatrixWorld(true);sk.update()}

const pos=n=>sk.getBoneByName(n).getWorldPosition(new V())
function outlet(T){
 const p=pos('Tip'+T)
 return [p,p.clone().sub(pos('Bore'+T)).normalize()]
}
function sample(){
 trace=[];ac.reset().play()
 for(let f=0;f<=N;f++){
  pose(f);trace.push({L:outlet('L'),R:outlet('R'),hip:pos('body'),head:pos('Focus')})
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
function effects(f){
 for(const l of layers)l.clear()
 const c=fx.getContext('2d');c.clearRect(0,0,W,H)
 if(!show||num<9||num>13||wire||[2,3,4,10].includes(focus()))return
 const n=num-9,d=f-hit,col=(side?['#45ffcd','#9d84ff','#55edff','#64ffaf','#d999ff']:['#ffb338','#ff8232','#ffda66','#baf7ff','#73dfff'])[n]
 const sz=clamp(W/(cam.right-cam.left)/290,.5,2.4)
 let id=0
 c.save();c.globalCompositeOperation='lighter'
 function stroke(points,a,b=1,color=col,flash=.7*a,spike=false){
  if(points.length<2||a<=0)return
  let head=points.at(-1),start=points[0]
  if(gl){layers[id++].draw({points,head,energy:a,flash,spike},color,b,sz,start);return}
  let visible=p=>renderer.visibleAt(p.clone().project(cam))
  if(visible(start))glow(c,...project(start),23*sz,color,flash)
  let pp=[]
  function flush(){
   for(let [v,k,r] of [[color,12,.077],[color,6,.22],[color,2.7,.74],['#fffefa',1.1,.94]])line(c,pp,v,sz*k*b,r*a)
   pp=[]
  }
  for(let j=1;j<points.length;j++){
   const k=Math.max(2,Math.ceil(60/points.length))
   for(let h=0;h<=k;h++){
    let p=points[j-1].clone().lerp(points[j],h/k)
    if(visible(p))pp.push(project(p));else flush();if(spike&&pp.length>1){let last=pp.at(-1),save=b;b*=1-(j-1+h/k)/(points.length-1)+.01;flush();b=save;pp=[last]}
   }
  }
  flush()
  if(!spike&&visible(head))glow(c,...project(head),sz*16,color,a)
 }
 const prev=Math.floor(f),point=(k,T)=>trace[clamp(k,0,N)][T][0].clone()
 function ring(p,h,r,a){
  stroke(Array.from({length:29},(_,j)=>xyz(Math.sin(j*tau/28)*r,h,Math.cos(j*tau/28)*r).add(p)),a,.77,col,0)
 }
 if(!side)for(const [m,T] of meta[act].shots){
  let dt=f-m
  const u=n===2?dt+8:dt,life=n===2?18:n===1?10:6
  if(u<0||u>life)continue
  let [p,v]=outlet(T),len=clamp((u+1)/3)*1.31
  stroke([p,p.clone().addScaledVector(v,len)],clamp((life-u)/3),n===1?2.45:n===2?1.12:1)
  if(n===2){
   let trail=[]
   for(let j=Math.max(m-8,prev-7);j<=prev;j++){let [p,v]=trace[j][T];trail.push(p.clone().addScaledVector(v,.71))}
   stroke(trail,clamp((life-u)/4)*.69,.75)
  }
 }
 if(side&&n<3&&d>=-10&&d<9){
  for(let T of n===0?['R']:['L','R']){
   const trail=[]
   for(let j=Math.max(prev-8,hit-11);j<=prev;j++)trail.push(point(j,T))
   trail.push(outlet(T)[0]);stroke(trail,clamp((9-d)/6),1.85)
  }
 }
 let target=trace[hit].hip.clone();target.y=.012
 if(n===3){
  target=trace[hit].head.clone()
  if(!side)target.lerp(trace[hit].L[0],.53)
  target.z+=.044
  if(d>=-9&&d<6)for(let T of ['L','R']){
   const trail=[]
   for(let j=prev-7;j<=prev;j++)trail.push(trace[j].head.clone().add(xyz(T==='L'?.158:-.158,0,0)))
   stroke(trail,clamp((6-d)/4),1.4)
  }
 }
 if(n===4){
  target.z=.61
  if(!side&&d>=-9&&d<12){
   ring(target,.006,.28+clamp(-d/9)*.26,.84*clamp((12-d)/7))
   if(d>=-3)stroke([target.clone().add(xyz(0,1.93,0)),target.clone().add(xyz(0,1.92*clamp(-d/3),0))],clamp((11-d)/8),4.6)
  }
  if(side&&d>=0&&d<=22){
   for(let j=0;j<10;j++){
    const a=tau*j/10,r=.19+.36*(j%2),h=clamp((d-5*(j%2))/14)
    const p=target.clone().add(xyz(r*Math.sin(a),0,r*Math.cos(a)))
    if(h>0&&h<1){const tip=p.clone().add(xyz(.13*Math.sin(a),.55*Math.sqrt(Math.sin(h*PI)),.13*Math.cos(a)));stroke(Array.from({length:10},(_,k)=>p.clone().lerp(tip,k/9)),1-h*h,4.7,col,1-h,true)}
   }
  }
 }
 if(side&&n<3){target=point(hit,'R');if(n===1)target.lerp(point(hit,'L'),.5)}
 if(d>=0&&d<16&&(side||n>=3)){
  const h=d/16
  ring(target,.012,.06+Math.sqrt(h)*.51,1-h)
  if(n===3||n===4)ring(target,.03,.03+h*.58,.75*(1-h))
  for(let j=0;j<22;j++){
   const a=tau*j/22,r=(.18+.34*stars[j][1])*Math.sqrt(h),b=target.clone().add(xyz(Math.cos(a)*r,r*(stars[j][2]*1.7-h*.74),Math.sin(a)*r))
   if(gl||renderer.visibleAt(b.clone().project(cam)))line(c,[project(b.clone().lerp(target,.14)),project(b)],col,1.7*sz,(1-h)*.97)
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
