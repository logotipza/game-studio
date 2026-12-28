import * as T from 'three'
import {setBoard,sky as starscape} from '../ensemble/orbit.js'
export function create({role,side,g,meta,gl,renderer,fx,sky,lite,geoMap}){
const s=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,.01,60),V=T.Vector3,PI=Math.PI,TAU=PI*2
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),v=side
let W,H,yaw,pitch,panX,panY,zoom,num,N,t,hit,act,ac,skin,sk,trace,show=true,focusID=1
const mix=new T.AnimationMixer(g.scene),focus=()=>focusID
s.add(g.scene)
const keys='guard watch doze ready dismiss grumble march dash side slash cleave sweep thrust frost block brace laugh salute hello honor'.split(' ')
const names=['На страже','Дозор','Дрёма','К бою','Отбой','Недовольство','Шаг','Прыжок','Боковой прыжок','','','','','','Блок','Упор','Смех','Салют','Приветствие','Поклон']
const titles=[['Золотая дуга','Орбитальный молот','Разворот','Таран','Стазис'],['Ножницы','Богомол','Хлыст','Жало','Кокон']],short=[['Дуга','Молот','Разворот','Таран','Стазис'],['Ножницы','Богомол','Хлыст','Жало','Кокон']]
const paths=[['M3 19Q4 6 21 3Q9 9 3 19ZM12 14l6 5m-2-5 5 5','M9 3h6v9h4l-7 6-7-6h4zM3 18q9 6 18 0','M4 13a8 8 0 1 1 4 6M2 9l2 5 5-2m10-4-7 4-2 4','M2 7h8l6 5-6 5H2M14 5l8 7-8 7M3 12h8','M3 7l9-5 9 5v10l-9 5-9-5zM12 6v12M7 9l10 6M7 15l10-6'],['M2 3q2 12 18 18Q6 11 2 3ZM22 3Q20 15 4 21Q18 11 22 3Z','M11 20 4 9 8 3 2 9l3 9M13 20l7-11-4-6 6 6-3 9M12 4v9','M3 5q16-6 17 6T5 18q-5-7 4-9t5 6l-4-1','M2 18 14 4l8-2-3 8L2 18ZM13 7l4 4M8 18l-3 3','M12 2Q-4 12 12 22Q28 12 12 2ZM7 7l10 10M6 13l9-9M9 20l9-9']]

names.splice(9,titles[side].length,...titles[side])
let wire=false
const light={value:0}
g.scene.traverse(o=>{if(o.isSkinnedMesh){o.frustumCulled=false;if(o.material.name===(v?'LeaperFinish':'SteedFinish'))skin=o
 if(side&&/Rider|Leaper/.test(o.material.name)){o.material.onBeforeCompile=shader=>{shader.uniforms.radiance=light;shader.fragmentShader='uniform float radiance;\n'+shader.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=vec3(.02,.81,1.)*smoothstep(.07,.38,diffuseColor.g-diffuseColor.r)*radiance;')}}}})
 sk=skin.skeleton
function pose(f){mix.setTime(clamp(f,0,N)/30);g.scene.updateMatrixWorld(true);sk.update()}
function sample(){
 let a=skin.geometry.attributes.position,p=new V(),ids=[]
 for(let k=0;k<4;k++){
 let best=-1e9,index
 for(let j=0;j<a.count;j++){
  p.fromBufferAttribute(a,j);if(p.x*(k%2?-1:1)<.01)continue
  let value=-p.y
  if(!side){if(k<2?p.z<.07:p.z>0)continue;value+=.07*p.z}
  else if(k<2){if(p.z<.30||p.y<-.105||p.y>.13||Math.abs(p.x)<.15)continue;value+=.1*p.z}
  else {if(p.z>-.13||p.y<.02)continue;value=p.z-.25*p.y}
  if(value>best){best=value;index=j}
 }
 ids.push(index??0)
 }
 trace=[]
 for(let f=0;f<=N;f++){
  pose(f);let pts=ids.map(j=>skin.getVertexPosition(j,new V()).applyMatrix4(skin.matrixWorld))
  pts.push(sk.getBoneByName('Face').getWorldPosition(new V()),sk.getBoneByName('Back').getWorldPosition(new V()))
  trace.push(pts)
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
function effects(time){
 const f=clamp(Math.round(time),0,N)
 let c=fx.getContext('2d');c.clearRect(0,0,W,H)
 if(!show||num<9||num>13||focus()>=2&&focus()<=4)return
 const n=num-9,d=f-hit,w=clamp((d+16)/12)*clamp((23-d)/19),u=clamp(d/22),burst=clamp(1-d/17)*(d>=0),col=side?(n===1?'#bd72ff':'#46fff2'):(n===4?'#64dcff':'#ffb535'),hot=side?'#d8fbff':'#fff6d2',sz=clamp(W/(cam.right-cam.left)/215,.35,1.8)
 if(!w)return
 c.save();c.globalCompositeOperation='lighter'
 function ray(pts,a=1,b=1){
  for(let [v,k,r] of [[col,12,.077],[col,6,.22],[col,2.7,.74],[hot,1.1,.94]])line(c,pts,v,k*b*sz,r*a*w)
 }
 let z=trace[hit],center=z[0].clone().lerp(z[1],.5)
 if(n===0&&!side||n===3&&side)center.copy(z[0])
 if(n===2)center.copy(z[2]).lerp(z[3],.5)
 if(n===3&&!side)center.copy(z[5]).add(xyz(0,.026,.34))
 if(n===4)center=xyz(0,.04,.58)
 let lo=project(center),P=trace[f]
 for(let j of [[0],[0,1],[2,3],[],[0]][n].concat(side&&n===0?[1]:side&&n===3?[0]:[])){
  if(side&&n===2&&j===3)continue
  let path=[],band=[]
  for(let a=Math.max(0,f-12);a<=Math.min(hit+3,f);a++){
   let p=trace[a][j],root=trace[a][5]
   path.push(project(p));band.unshift(project(p.clone().lerp(root,.16)))
  }
  if(path.length>1){line(c,path.concat(band),col,1,.15*w,true);ray(path,.91)}
  if(d<3)glow(c,...project(P[j]),sz*18,col,w*.61)
 }
 if(n===3&&!side){
  let p=P[5]
  for(let j of [-1,1])for(let q=0;q<3;q++){
   let v=p.clone().add(xyz(0,.055-q*.043,.366-q*.037))
   ray([project(v),project(v.clone().add(xyz(j*.182,0,-.139))),project(v.clone().add(xyz(j*.218,.008,-.45)))],.72)
  }
 }
 if(n===0&&side){
  for(let j of [0,1]){
   let a=P[j],x=1-2*j
   let r=Array.from({length:26},(_,k)=>{let b=k/25;return project(a.clone().add(xyz(x*.15*Math.sin(PI*b),.29*b,.134*Math.sin(PI*b))))})
   ray(r,clamp((6-d)/8))
  }
 }
 if(n===4){
  const k=clamp((d+17)/19)
  for(let j=0;j<(side?5:3);j++){
   let p=xyz(0,.02+.12*j*k,.60)
   if(side)ray(orbit(p,.239-.094*k+.044*Math.sin(j),j*2,j*2+tau*k,40,.135),.67,.66)
   else ray(orbit(p,.30-.108*k,j*.6,j*.6+tau*k,6),.85,.61)
  }
  if(side)for(let j of [0,1])ray([project(P[j]),project(xyz(.125*(1-2*j),.27,.60))],.53)
 }
 if(d>=0){
  let p=center.clone();p.y=.011
  if(n===1||n===4||n===0&&!side){
   ray(orbit(p,.08+.67*Math.sqrt(u)),burst,1.36)
   ray(orbit(p,.04+.49*Math.sqrt(u)),burst,.61)
  }
  if(n===1&&side){
   for(let j=0;j<9;j++){
    let a=tau*j/9,pts=[]
    for(let b=0;b<=8;b++){
     let r=(.021+Math.sqrt(u)*.079)*b,k=a+Math.sin(j+b*3.7)*.126
     pts.push(project(xyz(p.x+r*Math.sin(k),.015,p.z+r*Math.cos(k))))
    }
    ray(pts,burst,.65)
   }
  }
  if(n===1&&!side)for(let j of [0,1])ray(orbit(z[j],.072+.035*u),burst,1.25)
  if(n===3&&side){ray([project(P[0]),project(center.clone().add(xyz(.012,.002,.22)))],burst)}
  glow(c,...lo,sz*(82-34*u),col,burst*.93);glow(c,...lo,sz*32,hot,burst)
  for(let j=0;j<42;j++){
   let [a,b,m]=stars[j],r=.064+(.21+b*.52)*Math.pow(u,.74),da=a*tau
   let dest=xyz(r*Math.cos(da),m*r*1.04-.18*u*u,r*Math.sin(da))
   let p=center.clone().add(dest),q=p.clone().addScaledVector(dest,-.22*(1-u))
   line(c,[project(p),project(q)],j%3?col:hot,sz*(.7+1.4*m),w*(1-u))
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
