import {bindings} from './bindings.server'
import {active,valid,type Settings} from './settings'
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}})
export async function handle(request:Request){
 const {DB,MEF_ADMIN_KEY}=bindings()
 if(!DB)return reply({error:'Storage unavailable'},503)
 const admin=request.method==='POST'
 if(admin){
  if(request.headers.get('origin')!==new URL(request.url).origin||!request.headers.get('content-type')?.startsWith('application/json'))return reply({error:'Origin rejected'},403)
  if(!MEF_ADMIN_KEY||MEF_ADMIN_KEY.length<32)return reply({error:'Owner access is locked. Configure MEF_ADMIN_KEY in hosting secrets.'},503)
  const now=Date.now()
  const ip=request.headers.get('cf-connecting-ip')||'local'
  const bucket=ip+'-'+Math.floor(now/60000)
  await DB.prepare('DELETE FROM shop_attempts WHERE expires < ?').bind(now).run()
  const row=await DB.prepare('INSERT INTO shop_attempts VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET hits=hits+1 RETURNING hits').bind(bucket,now+120000).first<{hits:number}>()
  if(!row||row.hits>15)return reply({error:'Please wait a minute.'},429)
  const hash=async(s:string)=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)))
  const [a,b]=await Promise.all([hash(request.headers.get('x-store-key')||''),hash(MEF_ADMIN_KEY)])
  if(a.reduce((d,v,i)=>d|(v^b[i]),0))return reply({error:'Access denied.'},403)
  if(Number(request.headers.get('content-length'))>6000)return reply({error:'Request too large.'},413)
  const body=await request.json().catch(()=>null) as {action:string;settings:Settings}|null
  if(body?.action==='save'){
   const s=body.settings
   if(!valid(s))return reply({error:'Check prices, dates and promotion text.'},400)
   const {prices,live,title,message,start,end,product}=s
   const r=await DB.prepare('UPDATE shop_settings SET version=version+1,data=? WHERE id=1 AND version=?').bind(JSON.stringify({prices,live,title,message,start,end,product}),s.version).run()
   if(!r.meta.changes)return reply({error:'A newer version exists. Reload before editing.'},409)
  }else if(body?.action!=='load')return reply({error:'Invalid request.'},400)
 }
 const saved=await DB.prepare('SELECT version,data FROM shop_settings WHERE id=1').first<{version:number,data:string}>()
 if(!saved)return reply({error:'Settings unavailable'},503)
 const s:Settings={...JSON.parse(saved.data),version:saved.version}
 if(admin)return reply(s)
 return reply({prices:s.prices.slice(0,3),offer:active(s)?{title:s.title,message:s.message,product:s.product,version:s.version}:null})
}
