import categories from './public/groups.js'
import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {DatabaseSync} from 'node:sqlite'
import {randomUUID} from 'node:crypto'
const db=new DatabaseSync(process.env.DB || 'votes.sqlite')
db.exec('CREATE TABLE IF NOT EXISTS votes(visitor TEXT, category INTEGER, project INTEGER, PRIMARY KEY(visitor,category))')
const types={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css',gif:'image/gif',jpg:'image/jpeg',webp:'image/webp',png:'image/png',woff2:'font/woff2',txt:'text/plain'}
createServer(async(req,res)=>{
 try{
  const path=req.url.split('?')[0]
  if(path==='/votes'){
   const cookie=req.headers.cookie?.match(/(?:^|; *)voter=([a-f0-9-]{36})(?:;|$)/)?.[1]
   const id=cookie||randomUUID()
   if(!cookie)res.setHeader('Set-Cookie','voter='+id+'; HttpOnly; SameSite=Strict; Max-Age=31536000; Path=/')
   if(req.method==='POST'){
    const p=req.headers.project
    if(!cookie||(!/^remove[01]$/.test(p) && (!/^(0|[1-9]\d*)$/.test(p)||Number(p)>=categories.length))||req.headers['sec-fetch-site']==='cross-site')return res.writeHead(400).end()
    if(p.startsWith('remove'))db.prepare('DELETE FROM votes WHERE visitor=? AND category=?').run(id,+p.at(-1))
    else db.prepare('INSERT OR REPLACE INTO votes VALUES(?,?,?)').run(id,categories[p],+p)
   }
   res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'})
   return res.end(JSON.stringify({mine:db.prepare('SELECT project FROM votes WHERE visitor=?').all(id).map(x=>x.project),counts:Object.fromEntries(db.prepare('SELECT project,count(*) AS n FROM votes GROUP BY project').all().map(x=>[x.project,x.n]))}))
  }
  const name=path==='/'?'index.html':path.slice(1)
  if(!/^[a-zA-Z0-9]+\.(html|js|css|jpg|gif|webp|png|woff2|txt)$/.test(name))return res.writeHead(404).end()
  const data=await readFile(new URL('./public/'+name,import.meta.url))
  res.writeHead(200,{'Content-Type':types[name.split('.')[1]]}).end(data)
 }catch{res.writeHead(500).end()}
}).listen(Number(process.env.PORT||4285),process.env.HOST||'127.0.0.1')


