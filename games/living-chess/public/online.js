(()=>{
const $=id=>document.getElementById(id), tr=window.lcText
const store='living.net.1',seat=id=>store+'.'+id
const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),b=>b.toString(16).padStart(2,'0')).join('')
const read=k=>{try{return localStorage.getItem(k)}catch{return null}}
const invite=location.hash.match(/^#invite=([a-f0-9]{48})$/)?.[1]
const url=id=>location.origin+location.pathname+'#invite='+id
async function api(auth,action,options={}){
 const abort=new AbortController(),timeout=setTimeout(()=>abort.abort(),9000)
 try{
  const res=await fetch('./api/chess',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...auth,action,...options}),cache:'no-store',signal:abort.signal})
  const data=await res.json()
  if(!res.ok)throw Object.assign(new Error(data.error),{status:res.status})
  return data
 }finally{clearTimeout(timeout)}
}
function session(auth,state){
 const game={state,busy:false,offline:false,dead:false}
 let poll,update,sequence=0,errors=0
 function queue(ms){
  clearTimeout(poll)
  if(!game.state.result&&!game.dead&&!game.busy&&!document.hidden)poll=setTimeout(()=>send('state'),ms)
 }
 async function send(action,move){
  if(game.busy||game.dead||game.state.result)return
  const serial=++sequence,write=action!=='state'
  clearTimeout(poll)
  if(write){game.busy=true;update()}
  try{
   const data=await api(auth,action,{move,rev:game.state.rev})
   if(serial!==sequence)return
   if(!data.same)game.state=data
   game.offline=false;errors=0
  }catch(e){
   if(serial!==sequence)return
   game.dead=e.status===410||e.status===403
   game.offline=!game.dead;errors++
  }finally{
   if(serial===sequence){
    game.busy=false;update()
    const own=game.state.side===(game.state.moves.length%2?'b':'w')
    queue(errors?Math.min(12000,500*2**errors):own?5000:1450)
   }
  }
 }
 game.send=send
 game.listen=fn=>{
  update=fn;fn();queue(0)
  const wake=()=>queue(0)
  document.addEventListener('visibilitychange',wake);window.addEventListener('online',wake);window.addEventListener('pageshow',wake)
 }
 return game
}
window.setupNetwork=({start,show,theme})=>{
 let generation=0,timer,auth
 const text=$('netText'),action=$('netAction'),other=$('netOther'),panel=$('invitation')
 const visible=()=>!$('shade').hidden&&!$('network').hidden
 function screen(msg,label,run){
  text.textContent=tr(msg);action.hidden=!label;other.hidden=panel.hidden=true
  if(label){action.textContent=tr(label);action.onclick=run}
 }
 function refresh(){
  $('onlineLabel').textContent=tr(read(store)?'Сетевая партия':'Игра по сети')
 }
 function reset(){
  if(read(store)===auth?.id)localStorage.removeItem(store)
  refresh();screen('Ты играешь белыми. Отправь ссылку одному сопернику. Она действует час и закроется после его входа.','Создать ссылку',()=>open(random(),'create'))
 }
 function launch(data){
  generation++;clearTimeout(timer);start(session(auth,data))
 }
 function wait(){
  screen('Ожидаем соперника. Ссылка действует один час с момента создания.')
  panel.hidden=false
  const link=url(auth.id),input=$('inviteUrl')
  input.value=link;$('netShare').hidden=!navigator.share
  $('netCopy').textContent=tr('Скопировать ссылку')
  $('netCopy').onclick=async()=>{
   try{await navigator.clipboard.writeText(link);$('netCopy').textContent=tr('Ссылка скопирована')}
   catch{input.focus();input.select();input.setSelectionRange(0,link.length);text.textContent=tr('Скопируй выделенную ссылку.')}
  }
  $('netShare').onclick=()=>navigator.share({title:tr('Живые шахматы'),url:link}).catch(()=>{})
  $('netCancel').onclick=()=>open(auth.id,'cancel')
  const ticket=generation
  async function check(){
   if(ticket!==generation||!visible())return
   if(!document.hidden)try{
    const data=await api(auth,'state')
    if(ticket!==generation||!visible())return
    if(data.ready)return launch(data)
    text.textContent=tr('Ожидаем соперника. Ссылка действует один час с момента создания.')
   }catch(e){
    if(ticket!==generation)return
    if(e.status===410)return expired(e)
    text.textContent=tr('Восстанавливаем связь…')
   }
   if(ticket===generation)timer=setTimeout(check,2000)
  }
  timer=setTimeout(check,1400)
 }
 function expired(e){
  if(read(store)===auth.id)localStorage.removeItem(store)
  localStorage.removeItem(seat(auth.id));refresh()
  screen(e.status===403?'Место уже занято. Попроси новую ссылку.':'Срок действия ссылки истёк или её отозвали.','Создать новую ссылку',()=>open(random(),'create'))
 }
 async function open(id,op){
  const ticket=++generation;clearTimeout(timer)
  try{
   auth={id,key:read(seat(id))||random()}
   localStorage.setItem(seat(id),auth.key)
  }catch{return screen('Для игры по сети разреши сохранение данных в браузере.')}
  screen('Соединяемся…')
  try{
   const data=await api(auth,op,{theme:theme()})
   if(ticket!==generation)return
   if(data.closed){localStorage.removeItem(seat(id));return reset()}
   if(op==='create'){
    localStorage.setItem(seat(data.id),auth.key)
    if(data.id!==id)localStorage.removeItem(seat(id))
    id=auth.id=data.id
   }
   localStorage.setItem(store,id);refresh()
   if(!visible())return
   if(!data.ready)return wait()
   if(op==='join')return launch(data)
   screen(data.result?'Партия завершена. Повтор доступен в течение суток.':'Партия доступна в этом браузере в течение суток после последнего хода.',data.result?'Открыть партию':'Вернуться в партию',()=>launch(data))
   if(data.result){other.hidden=false;other.textContent=tr('Создать новую партию');other.onclick=()=>open(random(),'create')}
  }catch(e){
   if(ticket!==generation)return
   if(e.status===409)return open(id,'state')
   if(e.status===410||e.status===403)return expired(e)
   screen('Не удалось подключиться. Проверь интернет и повтори попытку.','Повторить',()=>open(id,op))
  }
 }
 function lobby(id){
  clearTimeout(timer);generation++
  show(tr('Игра по сети'))
  if(!id)return reset()
  if(id===read(store))return open(id,'state')
  screen('Соперник приглашает тебя сыграть чёрными. Место закрепится за этим браузером.','Играть чёрными',()=>open(id,'join'))
  if(read(store))text.textContent+=' '+tr('У тебя уже есть партия. При входе по новой ссылке прежняя исчезнет из меню.')
 }
 $('online').onclick=()=>lobby(read(store))
 window.addEventListener('lc-language',refresh);refresh()
 if(invite){history.replaceState(null,'',location.pathname+location.search);lobby(invite)}
}
})()
