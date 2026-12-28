// Applied in bind coordinates, so the eyelids track the original textured facial surface.
// The animated Focus socket carries closure, mouth and radiance in its scale.
export function expression(o){
 const m=o.material, id=['WkFinish','BkFinish','WpFinish','BpFinish'].indexOf(m.name)
 if(id<0)return
 const marker=o.skeleton.getBoneByName('Focus')
 if(!marker)return
 const state={value:marker.scale}
 m.onBeforeCompile=shader=>{
  shader.uniforms.faceState=state
  shader.vertexShader='varying vec3 facial;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfacial=position;')
  shader.fragmentShader='varying vec3 facial; uniform vec3 faceState;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
  if(facial.z>0.042 && abs(facial.x)<0.135){
    vec3 mood=clamp(faceState-1.0,0.0,1.0);
    float x=abs(facial.x)*1000.0;
    float y=(facial.y-${[.72,.72,.70,.70][id].toFixed(3)})*1000.0;
    vec3 rgb=pow(max(diffuseColor.rgb,vec3(0.0)),vec3(0.454545));
    ${id%2?`
    float glow=smoothstep(.03,.24,min(rgb.g,rgb.b)-rgb.r)*smoothstep(.24,.62,rgb.g);
    float t=(x-${id==1?'53.0':'78.0'})/${id==1?'39.0':'46.0'};
    float edge=abs(y-${id==1?'t*34.0-3.0':'t*30.0-99.0'});
    if(abs(t)<1.80 && edge<61.0){
     vec3 shell=vec3(.143,.079,.218)+rgb*.14;
     float lid=smoothstep(mix(38.,23.,smoothstep(.0,.45,mood.x))*(1.0-mood.x)-2.5,mix(38.,23.,smoothstep(.0,.45,mood.x))*(1.0-mood.x)+1.5,edge);
     rgb=mix(rgb,mix(rgb+vec3(.38,.47,.47)*mood.z,shell,max(lid,smoothstep(.91,1.,mood.x))),glow);
    }`:`
    float t=(x-${id==0?'32.0':'43.0'})/${id==0?'19.0':'44.0'};
    float h=${id==0?'10.0':'25.0'};
    float dist=y+2.0-3.0*t*t;
    float shape=length(vec2(t,dist/h));
    float lid=(1.0-smoothstep(1.0,1.22,shape))*smoothstep(.0,.13,mood.x)*smoothstep(h*1.14*(1.0-mood.x)-2.0,h*1.14*(1.0-mood.x)+1.0,abs(dist));
    vec3 skin=${id==0?'vec3(.72,.474,.34)':'vec3(.98,.70,.47)'}*(1.+.069*t-.095*dist/h);
    if(h>20.)lid*=1.-smoothstep(14.,21.,y)*(1.-smoothstep(17.,31.,x)); rgb=mix(rgb,skin,lid);
    float lash=abs(dist+h*.88*(1.0-mood.x));
    rgb=mix(rgb,vec3(.18,.083,.061),smoothstep(.6,.95,mood.x)*(1.0-smoothstep(.65,2.1,lash))*(1.0-smoothstep(.64,.86,abs(t))));
    float v=(y+${id==0?'45.0':'56.0'})/(1.+8.*mood.y);
    float mouth=length(vec2(x/(12.0+15.0*mood.y),v));
    rgb=mix(rgb,mix(vec3(.18,.041,.046),vec3(.74,.27,.25),1.-smoothstep(-.84,-.36,v)),smoothstep(.02,.24,mood.y)*(1.-smoothstep(.82,1.,mouth)));
    `}
    diffuseColor.rgb=pow(clamp(rgb,0.,1.4),vec3(2.2));
  }`)
 }
 m.customProgramCacheKey=()=> 'face3-'+id
 o.userData.paint=[id,marker]
}
function sat(x){return Math.min(1,Math.max(0,x))}
function smooth(a,b,v){let x=sat((v-a)/(b-a));return x*x*(3-2*x)}
export function shade(i,sc,x,y,z,p,d,l){
 if(z<.042 || Math.abs(x)>.135)return
 x=Math.abs(x)*1000;y=(y-(i<2?.72:.70))*1000
 let c=sat(sc.x-1),j=sat(sc.y-1),a=sat(sc.z-1)
 const blend=(w,R,G,B)=>{p[d]=p[d]*(1-w)+255*l*R*w;p[d+1]=p[d+1]*(1-w)+255*l*G*w;p[d+2]=p[d+2]*(1-w)+255*l*B*w}
 if(i%2){
  let t=(x-(i==1?53:78))/(i==1?39:46),edge=Math.abs(y-(i==1?t*34-3:t*30-99))
  if(Math.abs(t)>1.8||edge>61)return
  let r=p[d]/255/l,g=p[d+1]/255/l,b=p[d+2]/255/l
  let glow=smooth(.03,.24,Math.min(g,b)-r)*smooth(.24,.62,g)
  let lid=Math.max(smooth((38-15*smooth(0,.45,c))*(1-c)-2.5,(38-15*smooth(0,.45,c))*(1-c)+1.5,edge),smooth(.91,1,c))
  blend(glow,(r+.38*a)*(1-lid)+(.143+r*.14)*lid,(g+.47*a)*(1-lid)+(.079+g*.14)*lid,(b+.47*a)*(1-lid)+(.218+b*.14)*lid)
 }else{
  let t=(x-(i?43:32))/(i?44:19),h=i?25:10,dist=y+2-3*t*t
  let lid=(1-smooth(1,1.22,Math.hypot(t,dist/h)))*smooth(0,.13,c)*smooth(h*1.14*(1-c)-2,h*1.14*(1-c)+1,Math.abs(dist))
  if(i==2)lid*=1-smooth(14,21,y)*(1-smooth(17,31,x));let v=1+.069*t-.095*dist/h;blend(lid,v*(i?.98:.72),v*(i?.70:.474),v*(i?.47:.34))
  blend(smooth(.6,.95,c)*(1-smooth(.65,2.1,Math.abs(dist+h*.88*(1-c))))*(1-smooth(.64,.86,Math.abs(t))),.18,.083,.061)
  v=(y+(i?56:45))/(1+8*j);let lipp=1-smooth(-.84,-.36,v)
  blend(smooth(.02,.24,j)*(1-smooth(.82,1,Math.hypot(x/(12+15*j),v))),.18+.56*lipp,.041+.23*lipp,.046+.204*lipp)
 }
}
