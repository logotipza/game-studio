import {createServer} from 'node:http'
import {open} from './db.mjs'
import {rooms} from '../worker/rooms.mjs'
const db=open(process.env.DATA_FILE||'rooms.sqlite')
db.clean();setInterval(()=>db.clean(),3600000).unref()
createServer({requestTimeout:12000},async (req,res)=>{
 res.setHeader('Cache-Control','no-store')
 res.setHeader('Content-Type','application/json')
 if(req.url!=='/api/chess'||req.method!=='POST'||req.headers['content-type']!=='application/json'){
  res.writeHead(400);return res.end('{"error":"invalid"}')
 }
 try{
  let chunks=[],size=0
  for await(const b of req){
   if((size+=b.length)>1024){res.writeHead(413);return res.end('{"error":"invalid"}')}
   chunks.push(b)
  }
  const r=await rooms(new Request('http://localhost/api/chess',{method:'POST',headers:{'content-type':'application/json'},body:Buffer.concat(chunks)}),db)
  res.writeHead(r.status);res.end(await r.text())
 }catch{res.writeHead(503);res.end('{"error":"retry"}')}
}).listen(8080,process.env.HOST||'127.0.0.1')
