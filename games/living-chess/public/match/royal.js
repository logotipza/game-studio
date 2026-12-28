import * as T from 'three'
import {setBoard,sky as starscape} from '../ensemble/orbit.js'
import {expression} from '../royal/expression.js'
export function create({role,side,g,meta,gl,renderer,fx,sky,lite,geoMap}){
const s=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,60),V=T.Vector3,PI=Math.PI,TAU=PI*2
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),v=side
let W,H,yaw,pitch,panX,panY,zoom,num,N,t,hit,act,ac,skin,sk,trace,show=true,focusID=1
const mix=new T.AnimationMixer(g.scene),focus=()=>focusID
s.add(g.scene)
const king=role==='king',count=king?5:3
const keys=(king?'guard watch doze ready dismiss grumble march dash side slash thrust sweep cleave frost pommel bash plunge shock doubt sweat exhale bluff thanks heart pieces salute laugh cheer short long':'guard watch doze ready dismiss grumble march dash jump slash cleave frost thrust sweep block brace rise salute laugh').split(' ')
const names=['На страже','Дозор','Дрёма','К бою','Отбой','Недовольство','Шаг','Рывок',king?'Боковой прыжок':'Прыжок',...Array(count).fill(''),...(king?['Навершие','Отмашка','Пике','Потрясение','Сомнение','Волнение','Выдох','Блеф','Поклон','Разбитое сердце','Мат','Приветствие','Смех','Победа','Короткая рокировка','Длинная рокировка']:['Выпад','Разворот','Блок','Упор','Превращение','Приветствие','Смех'])]
const titles=king?[['Восходящий разрез','Выпад','Удар с разворота','Обрушение клинка','Солнечный крест'],['Укус клинком','Косой рывок','Вихрь','Раскол клетки','Разлом пустоты']]:[['Удар щитом','Удар кулаком','Импульс щита'],['Подсечка','Двойной укол','Прыжок с захватом']]
const short=king?[['Разрез','Выпад','Разворот','Обвал','Крест'],['Укус','Рывок','Вихрь','Раскол','Разлом']]:[['Щит','Кулак','Импульс'],['Подсечка','Укол','Захват']]
const paths=king?[
['M3 21Q19 17 20 2Q17 12 3 21ZM12 3h8v8','M2 12h19M13 5l8 7-8 7M3 8h5M3 16h5','M3 11a9 9 0 1 1 2 7M2 4l1 7 6-2M9 15l9-8','M12 2v15m-4-4 4 5 4-5M4 13l-2 7h20l-2-7','M12 1v22M1 12h22M4 4l16 16M20 4 4 20M6 12a6 6 0 1 1 12 0 6 6 0 1 1-12 0'],
['M2 4l6 17 2-14m4 0 2 14 6-17M2 4q10 6 20 0','M2 21 17 3 22 2 20 8 2 21ZM4 12l6-8M12 20l8-6','M3 5q16-6 17 6T5 18q-5-7 4-9t5 6l-4-1','M9 3H3v18h6M16 3h5v18h-6M13 2l-4 9 6 2-5 9','M15 1 4 14h7l-2 9 11-13h-7zM3 8l3-4m15 12-4 5']]:[
['M4 5l8-3 8 3v6q0 7-8 11Q4 18 4 11zM12 6v11','M5 8v-3h4v5-7h4v7-6h4v7-5h4v9l-5 6H8L2 12V9h3l4 4','M12 7l5 2q0 6-5 9-5-3-5-9zM3 6q-4 6 0 12M21 6q4 6 0 12'],
['M2 15Q4 22 22 8 5 17 2 7Z','M2 13l10-11-3 9ZM10 21l12-15-3 11Z','M10 19Q-1 14 6 3l2 9 2 1m4 6Q25 14 18 3l-2 9-2 1']]

names.splice(9,titles[side].length,...titles[side])
const wire=false
const light={value:0}
g.scene.traverse(o=>{if(o.isSkinnedMesh){
 expression(o);o.frustumCulled=false;skin=o;o.userData.orig=o.material;o.userData.full=o.geometry
 }})

 sk=skin.skeleton
function pose(f){mix.setTime(clamp(f,0,N)/30);if(['march','jump','dash','side','short','long'].includes(act)){let p=sk.getBoneByName('root').position;p.x=p.z=0}g.scene.updateMatrixWorld(true);sk.update()}

const pos=n=>sk.getBoneByName(n).getWorldPosition(new V())
function sample(){
 trace=[];ac.reset().play()
 for(let f=0;f<=N;f++){
  pose(f);trace.push({L:pos('TipL'),R:pos('TipR'),a:pos('GripL'),b:pos('GripR'),hip:pos('body'),head:pos('Focus'),crown:king?pos('Crown'):null})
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
 const c=fx.getContext('2d');c.clearRect(0,0,W,H)
 if(!show||wire)return
 const u=W/(cam.right-cam.left),ix=clamp(Math.round(f),0,N),o=trace[ix],a=num-9,h=f-hit
 const lit=side?'#71fff9':'#fff4bf',hue=side?'#ad54ff':'#ff9930',cold=side?'#55e1ff':'#60dfff'
 c.save();c.globalCompositeOperation='lighter'
 function shine(p,r,col,opacity){glow(c,...project(p),u*r,col,opacity)}
 function ray(ps,col,w,opacity=1){let pts=ps.map(project);for(let [z,v]of [[4,.105],[2,.26],[1,.77],[.36,1]])line(c,pts,z<1?'#ffffff':col,u*w*z,opacity*v)}
 function star(p,r,b,col,alpha){let v=xyz(Math.cos(b),Math.sin(b),-.14).multiplyScalar(r);ray([p.clone().sub(v),p.clone().add(v)],col,.009,alpha)}
 function burst(p,t,n,r,col){
  if(t<0||t>=1)return
  for(let j=0;j<n;j++){
   let x=Math.sin(38.1*j),b=j*2.399,y=Math.cos(j*.85),v=xyz(Math.cos(b),y+.24,Math.sin(b)).multiplyScalar(r*(.7+.3*x))
   let pt=p.clone().addScaledVector(v,1-(1-t)**2);pt.y-=.31*t*t
   ray([pt,pt.clone().addScaledVector(v,-.125*(1-t))],j%3?col:lit,.004*(1.4-t),1-t*t)
  }
 }
 if(act==='doze'){
  for(let j=0;j<3;j++){
   let r=(f/N+j/3)%1,[x,y]=project(o.head);c.globalAlpha=Math.sin(r*PI)**2*Math.sin(PI*f/N);c.fillStyle=cold;c.font='bold '+Math.max(12,u*(.042+.044*r))+'px Manrope,sans-serif';c.fillText('Z',x+u*(.21+.09*r),y-u*r*.27)
  }
 }
 if(king&&act==='heart'){
  let p=o.hip.clone();p.y+=.109;p.z+=.245
  for(let s of [-1,1]){
   let pts=[[0,.05],[.043,.08],[.087,.07],[.1,.033],[.09,0],[0,-.093],[.022,-.026],[-.008,.004],[.013,.018],[0,.05]].map(([x,y])=>p.clone().add(xyz(s*(x+.054*clamp(h/14)),y,0)))
   ray(pts,'#ff3159',.011,Math.sin(f/N*PI));shine(pts[2],.109,'#dd1859',.68*Math.sin(f/N*PI))
  }
 }
 if(act==='pieces'){
  let r=clamp((f/N-.27)/.42),p=o.crown.clone()
  p.y+=.018+.13*r
  if(!side){
   shine(p,.25,hue,1-r);shine(p,.095,lit,1-r)
   for(let j=0;j<4;j++)star(p,(j%2?.099:.154)*(1-r),j*PI/4,lit,1-r)
   line(c,orbit(p,.122*(1-r)),hue,u*.006,1-r)
  }else{
   p.y+=.094
   for(let j=-5;j<=5;j++)for(let axis=0;axis<2;axis++){
    if(axis&&(!j||Math.abs(j)>3))continue
    let a=j*7+axis*37,v=xyz(axis?j*.035:0,axis?0:j*.035-.038,0)
    v.addScaledVector(xyz(Math.sin(a),.8+Math.cos(6*a),Math.sin(j*23)),r*r*.32)
    let pt=p.clone().add(v)
    star(pt,.018*(1-r),axis?r*a:PI/2+r*a,cold,1-r*r)
   }
   shine(p,.24,hue,.56*(1-r));burst(p,r,19,.44,lit)
  }
 }
 if(a>=0&&a<count){
  let pair=!king&&side&&a!==0,tip=king||(!side&&a===1)?'R':'L',pre=clamp((h+22)/17)*clamp((15-h)/12)
  let col=side?[cold,hue,cold,hue,hue][a]:[cold,lit,cold,hue,lit][a]
  if(!king&&a===2)col=side?hue:cold
  for(let end of pair?['R','L']:[tip]){
   let point=pos('Tip'+end),delay=pair&&a===1?(end==='L'?-6:6):0,q=h-delay
   shine(point,.135,col,pre*.73)
   for(let j=1;j<=Math.min(ix,10);j++){
    let from=trace[ix-j],to=trace[ix-j+1],b=end==='L'?'a':'b',alpha=pre*(1-j/11)
    if(king)line(c,[from[end],to[end],to[b].clone().lerp(to[end],.23),from[b].clone().lerp(from[end],.23)].map(project),col,1,.23*alpha,true)
    ray([from[end],j===1?point:to[end]],col,.005+.01*alpha,alpha)
   }
   let anchor=trace[hit+delay][end]
   burst(anchor,q/17,king?34:19,king?.57:.36,col)
   shine(anchor,.24,lit,Math.max(0,1-Math.abs(q)/5))
  }
  let r=clamp(h/23),impact=trace[hit][tip].clone(),base=impact.clone();base.y=.008
  if(king&&a===1&&h>=0){let dir=impact.clone().sub(trace[hit].b).normalize();ray([impact,impact.clone().addScaledVector(dir,.55*r)],col,.014,1-r)}
  if(king&&a===2){
   for(let j=0;j<3;j++){let v=h*.21+j*tau/3;line(c,orbit(o.hip,.59+Math.sin(j)*.04,v,v+1.86,33,.268),j?col:lit,.006*u,pre)}
  }
  if(h>=0&&((king&&a===3)||(!king&&a===2))){
   if(!king&&!side)base=impact
   for(let j=0;j<3;j++){
    let m=clamp(r*1.36-j*.15),radius=.066+.75*(1-(1-m)**3)
    let path=(!king&&!side)?Array.from({length:61},(_,i)=>project(base.clone().add(xyz(radius*Math.cos(i*tau/60),radius*Math.sin(i*tau/60),.62*m)))):orbit(base,radius)
    line(c,path,col,.009*u,Math.sin(Math.sqrt(m)*PI))
   }
   if(king)for(let j=0;j<9;j++){
    let b=j*2.4;ray(Array.from({length:6},(_,i)=>base.clone().add(xyz(Math.sin(b+i%2*.25),0,Math.cos(b+i%2*.25)).multiplyScalar(i*.143*Math.sqrt(r)))),col,.007,1-r)
   }
  }
  if(king&&a===4&&h>=-4){
   let m=clamp((h+4)/25),v=Math.sin(PI*Math.sqrt(m)),pt=impact.clone();pt.y+=.062
   if(side){
    for(let k of [-1,1])ray(Array.from({length:33},(_,j)=>{let b=j/32;return pt.clone().add(xyz(.17*(b-.5)+k*.107*v*Math.sin(b*PI)**2,(b-.5)*v,Math.sin(b*PI)*.04))}),k<0?col:cold,.012,v)
    shine(pt,.32,hue,v)
   }else{
    for(let j=0;j<4;j++)star(pt,(j%2?.29:.56)*v,j*PI/4,lit,v);shine(pt,.32,hue,v)
   }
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
