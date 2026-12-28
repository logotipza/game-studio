import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
export function open(file){
 const sql=new DatabaseSync(file)
 sql.exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000;')
 if(!sql.prepare("SELECT name FROM sqlite_master WHERE name='chess_rooms'").get())
  sql.exec('BEGIN;'+readFileSync(new URL('../drizzle/0000_neat_marvel_apes.sql',import.meta.url),'utf8')+';COMMIT;')
 return {
  close:()=>sql.close(),
  clean:()=>sql.prepare('DELETE FROM chess_rooms WHERE expires<=?').run(Date.now()),
  prepare(stmt){
   const q=sql.prepare(stmt)
   return {bind(...args){return {first:()=>q.get(...args),run:()=>({meta:q.run(...args)})}}}
  }
 }
}
