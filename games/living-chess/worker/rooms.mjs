import {Chess} from './rules.mjs'
const json=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'private, no-store'}})
const fail=(code,status)=>json({error:code},status)
const digest=async token=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))),b=>b.toString(16).padStart(2,'0')).join('')
const valid=x=>typeof x==='string'&&/^[a-f0-9]{48}$/.test(x)
const hour=3600000
export async function rooms(req,db,now=Date.now()){
 if(req.method!=='POST'||req.headers.get('content-type')!=='application/json'||!req.body)return fail('invalid',400)
 const reader=req.body.getReader()
 let text='',decoder=new TextDecoder()
 for(;;){
  const {done,value}=await reader.read();if(done)break
  if(value.length>1024||(text+=decoder.decode(value)).length>1024){await reader.cancel();return fail('invalid',413)}
 }
 let body
 try{body=JSON.parse(text)}catch{return fail('invalid',400)}
 if(!valid(body?.id)||!valid(body?.key)||body.id===body.key)return fail('invalid',400)
 const {action,theme,move,rev}=body
 // A new room is bound to the creator's secret. Knowing an expired link
 // cannot be used to re-create that room with another player as White.
 const token=action==='create'?(await digest('chess:'+body.key)).slice(0,48):body.id
 const [id,key]=await Promise.all([digest(token),digest(body.key)])
 const query=(sql,...args)=>db.prepare(sql).bind(...args)
 const get=()=>query('SELECT * FROM chess_rooms WHERE id=? AND expires>?',id,now).first()
 if(action==='create'){
  if(!['nordic','classic','orbital','tide'].includes(theme))return fail('invalid',400)
  await query('DELETE FROM chess_rooms WHERE id IN (SELECT id FROM chess_rooms WHERE expires<=? LIMIT 64)',now).run()
  await query("INSERT OR IGNORE INTO chess_rooms (id,white,theme,moves,result,rev,expires) VALUES (?,?,?,'','',0,?)",id,key,theme,now+hour).run()
 }
 let r=await get()
 if(!r)return fail('expired',410)
 if(action==='join'&&!r.black&&r.white!==key){
  await query('UPDATE chess_rooms SET black=?,expires=?,rev=rev+1 WHERE id=? AND black IS NULL AND expires>?',key,now+24*hour,id,now).run()
  r=await get()
  if(!r)return fail('expired',410)
 }
 const side=r.white===key?'w':r.black===key?'b':''
 if(!side)return fail('taken',403)
 if(action==='cancel'){
  if(side!=='w'||r.black)return fail('taken',409)
  // Retire the link immediately. A subsequent create prunes expired records.
  await query("UPDATE chess_rooms SET expires=0 WHERE id=? AND black IS NULL",id).run()
  return (await get())?fail('taken',409):json({closed:true})
 }
 if(action==='move'||action==='resign'){
  if(!r.black||r.result||rev!==r.rev)return fail('stale',409)
  const game=new Chess()
  if(r.moves)for(const lan of r.moves.split(' '))game.move(lan)
  let result=side,moves=r.moves
  if(action==='move'){
   if(game.turn()!==side||typeof move!=='string'||!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(move))return fail('invalid',422)
   try{if(game.move(move).lan!==move)return fail('invalid',422)}catch{return fail('invalid',422)}
   moves=(moves+' '+move).trim()
   result=game.isGameOver()?'over':''
  }
  const changed=await query("UPDATE chess_rooms SET moves=?,result=?,expires=?,rev=rev+1 WHERE id=? AND rev=? AND expires>? AND result=''",moves,result,now+24*hour,id,rev,now).run()
  if(changed.meta.changes!==1)return fail('stale',409)
  r={...r,moves,result,rev:rev+1}
 }else if(!['create','join','state'].includes(action))return fail('invalid',400)
 if(action==='state'&&rev===r.rev)return json({same:true})
 return json({...(action==='create'?{id:token}:{}),side,theme:r.theme,ready:!!r.black,moves:r.moves?r.moves.split(' '):[],result:r.result,rev:r.rev})
}
