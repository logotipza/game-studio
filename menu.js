(()=>{var x=["village","river","pass"];function ae(e,n=Math.random){let o=x.filter(r=>r!==e);return o[Math.floor(n()*o.length)]}function F(e,n,o,r){if(x.includes(e))return e;let l=o?.land??r;return n&&x.includes(l)?l:ae(o?.land)}function ie(e,n,o,r){let l=()=>(r=r*16807%2147483647)/1073741824-1,d=n==="slide",g=d?.255:.148,c=new Float32Array(Math.ceil(e*g)),a=Math.PI*2,u=(1+.033*l())/Math.pow(o,.34),b=s=>1-Math.exp(-a*s/e),q=b(148),y=b(d?670:1100),w=b(d?1400:1890),f=0,p=0,v=0,E=0,L=0,N=0,Y=[[176,.34,.017],[295*u,.37,.012],[481*u,.24,.009],[788*u,.12,.0055]];for(let s=0;s<c.length;s++){let h=s/e,R=l();E+=(R-E)*w,v+=(E-v)*y,p+=(v-p)*y,f+=(p-f)*q,L+=(Math.abs(R)-L)*.008;let I;if(d)I=Math.sin(Math.PI*h/g)**1.85*(p-f)*(.62+.09*Math.sin(74*h)+.07*Math.sin(139*h)+L);else{let j=1-Math.exp(-h/84e-5),J=0;for(let[ee,te,ne]of Y){let oe=h+39e-5*(1-Math.exp(-h/.004));J+=Math.sin(a*ee*oe)*te*Math.exp(-h/ne)}let _=.72*(v-f)*Math.exp(-h/.006)+.56*(p-f)*Math.exp(-h/.021);I=j*(J+_)}c[s]=I,N=Math.max(N,Math.abs(I))}let Z=(d?.094:.62)/Math.max(.001,N);for(let s=0;s<c.length;s++)c[s]*=Z;return c}function z(){let e,n,o=new Map,r=3,l=65;function d(){if(!(!l||typeof window>"u"))try{e||(e=new(window.AudioContext||window.webkitAudioContext),n=e.createGain(),n.gain.value=l/100,n.connect(e.destination)),e.state!=="running"&&e.resume().catch(()=>{})}catch{}}function g(a){l=a,n&&n.gain.setTargetAtTime(l/100,e.currentTime,.009)}function c(a,u=1,b=.78,q=0){if(!e||!n||!l||document.hidden)return;let y=a+"-"+u+"-"+r++%3;if(!o.has(y)){let p=ie(e.sampleRate,a,u,1271+r*389),v=e.createBuffer(1,p.length,e.sampleRate);v.getChannelData(0).set(p),o.set(y,v)}let w=e.createBufferSource(),f=e.createGain();w.buffer=o.get(y),w.playbackRate.value=.965+Math.random()*.07,f.gain.value=b,w.connect(f),f.connect(n),w.start(e.currentTime+q)}return{unlock:d,volume:g,play:c}}var t=e=>document.getElementById(e),k=window.wood=z(),D,S,M="w",H=65,B=!1,i=window.pref={volume:65,graphics:"1.5",playing:!0,plain:!1},T=window.savePref=()=>{try{localStorage.setItem("living.pref",JSON.stringify(i))}catch{}};try{let e=JSON.parse(localStorage.getItem("living.pref"));if(e)Object.assign(i,e);else i.set="tide";let n=D=JSON.parse(localStorage.getItem("living.match.1"));n&&n.moves?.length>0&&(S=n)}catch{}var K=new URLSearchParams(location.search).get("land");window.touring=x.includes(K);function U(){t("plain").setAttribute("aria-checked",String(i.plain)),t("parkHint").textContent=i.plain?window.lcText("Только доска и фигуры на деревянном столе."):window.lcText("Для каждой новой партии случайно выбирается один из трёх пейзажей.")}
if(new URLSearchParams(location.search).get('world')==='tide')i.set='tide'
const themes=()=>({
 tide:[window.lcText('Лунные медузы против удильщиков бездны.'),window.lcText('Два подводных короля в лучах света')],
 nordic:[window.lcText('Резные герои, три пейзажа и поединки на доске.'),window.lcText('Снежный и лесной короли на фоне северного сияния')],
 classic:[window.lcText('Слоновая кость, оникс и золото. Короткие ходы без боёв.'),window.lcText('Классические короли из слоновой кости и оникса')],
 orbital:[window.lcText('Флот и Рой сражаются над планетой. Кнопка с планетой открывает панораму.'),window.lcText('Короли Флота и Роя среди звёзд')]
});
let active,loadingArt,request=0,coverName
function showCover(name){
 const image=t('worldArt'),src='worlds/'+name+'-cover.webp'
 if(coverName===name)return
 coverName=name
 const ticket=++request
 if(!image.hasAttribute('src')){image.src=src;return}
 const next=new Image()
 next.src=src
 function swap(){
  if(ticket!==request||B)return
  const old=image.cloneNode()
  old.removeAttribute('id');old.alt='';old.setAttribute('aria-hidden','true')
  old.className='outgoing hold'
  image.parentElement.querySelector('.outgoing')?.remove()
  image.after(old);image.src=src
  requestAnimationFrame(()=>requestAnimationFrame(()=>old.classList.remove('hold')))
  setTimeout(()=>old.remove(),410)
 }
 next.decode().then(swap,()=>{if(ticket===request&&!B)image.src=src})
}
window.setAppearance=()=>{
 active=!window.touring&&Object.hasOwn(themes(),i.set)?i.set:'nordic'
 const el=t('pieceSet'),space=active==='orbital'||active==='tide'
 el.value=active;el.disabled=window.touring
 document.body.classList.toggle('palazzo',active==='classic')
 document.body.classList.toggle('orbital',space)
 document.body.classList.toggle('tide',active==='tide')
 for(const b of document.querySelectorAll('[data-world]'))b.setAttribute('aria-pressed',String(b.dataset.world===active))
 t('setHint').textContent=themes()[active][0]
 t('worldArt').alt=themes()[active][1]
 if(!B){
  showCover(active)
  loadingArt=new Image;loadingArt.fetchPriority='low';loadingArt.src='worlds/'+active+(active==='tide'?'-cover.webp':'-load.webp')
 }
 for(const id of ['orbitFX','orbitZoom']){
  const b=t(id)
  b.setAttribute('aria-checked',String(i[id]!==false))
  b.onclick=()=>{i[id]=i[id]===false;T();b.setAttribute('aria-checked',String(i[id]))}
 }
};window.setAppearance()
for(const b of document.querySelectorAll('[data-world]'))b.onclick=()=>{i.set=b.dataset.world;T();window.setAppearance()}
t('pieceSet').onchange=e=>{i.set=e.target.value;T();window.setAppearance()};
t("plain").onclick=()=>{i.plain=!i.plain,U(),T()};U();S&&(t("lobby").classList.add("hasSave"),t("resume").hidden=!1,t("solo").classList.remove("carved"),t("level").selectedIndex=S.level);function P(e,n=!1){i.volume=e,k.volume(e),t("volume").value=e,t("volNow").textContent=e+"%";let o=e>0;o&&(H=e),t("speaker").setAttribute("aria-pressed",String(o)),t("speaker").setAttribute("aria-label",o?window.lcText("Выключить звук"):window.lcText("Включить звук")),t("mute").textContent=o?window.lcText("Выключить"):window.lcText("Включить"),n&&o&&(k.unlock(),k.play("tap")),T()}t("volume").oninput=e=>P(+e.target.value);t("volume").onchange=e=>P(+e.target.value,!0);t("speaker").onclick=t("mute").onclick=()=>P(i.volume?0:H,!0);P(i.volume);document.addEventListener("pointerdown",k.unlock,{passive:!0});document.addEventListener("keydown",k.unlock);if(window.chessProfile.lite&&!i.v21Manual)i.graphics=navigator.deviceMemory<=3?"1":"1.5";t("quality").value=i.graphics;t("quality").onchange=e=>{i.graphics=e.target.value,i.v21Manual=true,T()};function W(){t("anim").textContent=window.lcText("Движения в ожидании ")+(i.playing?"\u2713":window.lcText("выкл."))}W();t("anim").onclick=()=>{i.playing=!i.playing,W(),T()};function G(e,n){for(let o of document.querySelectorAll("article section"))o.hidden=o.id!==e;t("heading").textContent=n,t("shade").hidden=!1,t("lobby").inert=!0,t("heading").parentElement.scrollTop=0,t("close").focus()}function A(){t("shade").hidden=!0,t("lobby").inert=!1}t("close").onclick=A;t("shade").onclick=e=>{e.target===t("shade")&&A()};document.addEventListener("keydown",e=>{!B&&e.key==="Escape"&&A()});function $(e){M=e;for(let n of document.querySelectorAll("[data-side]"))n.setAttribute("aria-pressed",n.dataset.side===M);t("sideTitle").hidden=t("side").hidden=t("levelLabel").hidden=M==="both",t("duet").hidden=M!=="both"}for(let e of document.querySelectorAll("[data-side]"))e.onclick=()=>$(e.dataset.side);function Q(e){$(e),t("replace").hidden=!S,G("setup",e==="both"?window.lcText("Игра вдвоём"):window.lcText("С компьютером"))}t("solo").onclick=()=>Q(S?.mode==="b"?"b":"w");t("pair").onclick=()=>Q("both");t("rules").onclick=()=>G("help",window.lcText("Как играть"));t("tune").onclick=()=>G("settings",window.lcText("Настройки"));t("got").onclick=A;
function re(){
 const art=document.createElement('div')
 art.className='duel visible'
 art.style.setProperty('--art','url("'+loadingArt.src+'")')
 t('duels').replaceChildren(art)
 return ()=>t('duels').replaceChildren()
}
function O(e){if(B)return;B=!0;window.chessProfile.stageAt("starting");let n=F(K,e,D,i.land);window.stopGallery=re(),window.chosen={land:n,resume:e,mode:M,level:t("level").selectedIndex},k.unlock(),A(),t("lobby").hidden=!0,t("match").hidden=!1,t("duet").hidden=!0,t("toMenu").onclick=()=>location.reload();let o=document.createElement("script");o.src="game.js?v=25.1-64",o.onerror=()=>{window.stopGallery(),t("meter").hidden=!0,t("label").textContent=window.lcText("Не удалось открыть доску. Проверь подключение."),t("retry").hidden=!1},document.body.append(o)}if(S?.ended)t("resume").textContent=window.lcText("Повтор последней партии")
window.addEventListener('lc-language',()=>{
 window.setAppearance();P(i.volume);W();U()
 if(S?.ended)t("resume").textContent=window.lcText("Повтор последней партии")
 if(!B&&!t("settings").hidden)t("heading").textContent=window.lcText("Настройки")
})
t("resume").onclick=()=>O(!0);t("start").onclick=()=>O(!1);for(let e=0;e<48;e++){let n=document.createElement("i"),o=1+Math.random()*2.2;n.style.cssText="width:"+o+"px;height:"+o+"px;left:"+Math.random()*96+"%;animation-delay:-"+Math.random()*16+"s;animation-duration:"+(9+Math.random()*11)+"s",parseFloat(n.style.left)<48&&(n.className="cold"),document.querySelector(".sparks").append(n)}if(!window.touring)window.setupNetwork({show:title=>G('network',title),start:game=>{
 window.remoteMatch=game
 M=game.state.side;i.set=game.state.theme;window.setAppearance();O(false)
},theme:()=>active})
else O(false);})();
