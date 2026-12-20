import {createFileRoute} from '@tanstack/react-router'
import {useRef,useState} from 'react'
import {valid,active,type Settings} from '../lib/settings'
import {names} from '../lib/pantry'
// @ts-ignore Route discovered by the parallel Vite build.
export const Route=createFileRoute('/admin')({component:Admin,head:()=>({meta:[{title:'Store management | MorningEarthFoods'},{name:'robots',content:'noindex,nofollow'}]})})
const example:Settings={version:0,prices:[300,500,1000,229,219,199,219,295],live:false,product:0,title:'',message:'',start:'',end:''}
function Admin(){
 const [s,set]=useState(example),[msg,report]=useState(''),[busy,wait]=useState(false)
 const key=useRef<HTMLInputElement>(null)
 const update=(v:Partial<Settings>)=>{set({...s,...v});report('Unsaved changes')}
 async function submit(action:'load'|'save'){
  wait(true);report('')
  try{
   const res=await fetch('/api/shop',{method:'POST',headers:{'Content-Type':'application/json','X-Store-Key':key.current?.value||''},body:JSON.stringify({action,settings:action==='save'?s:undefined})})
   const result=await res.json()
   if(!res.ok){report(result.error||'Unable to update.');return}
   set(result);report(action==='load'?'Loaded current settings.':'Saved. Prices and promotion settings are updated.')
  }catch{report('Could not reach the store. Changes are unsaved.')}finally{wait(false)}
 }
 return <main className="admin"><a href="/">← MorningEarthFoods</a><h1>Store management</h1>
 <p>{s.version?'Owner settings · version '+s.version:'Preview mode. Changes here stay in this tab. Load owner settings before publishing.'}</p>
 <form onSubmit={e=>{e.preventDefault();submit('load')}}><label>Owner key<input ref={key} type="password" required minLength={32} autoComplete="off"/></label><button className="primary" disabled={busy}>Load settings</button>{s.version>0&&<button type="button" onClick={()=>{if(key.current)key.current.value='';set(example);report('Locked')}}>Lock</button>}</form>
 <div role="status">{msg}</div>
 <fieldset disabled={busy}><legend>Prices in ₹</legend><p>Honey prices include tax. Pantry prices are private planning figures for 100 g packs.</p>
 <div className="fields">{['Honey 250 ml','Honey 500 ml','Honey 1,000 ml',...names.slice(1)].map((label,i)=><label key={i}>{label}<input type="number" min="1" max="100000" step="1" value={s.prices[i]||''} onChange={e=>update({prices:s.prices.map((v,k)=>k===i?Number(e.target.value):v)})}/></label>)}</div></fieldset>
 <fieldset disabled={busy}><legend>Promotion</legend><label><input type="checkbox" checked={s.live} onChange={e=>update({live:e.target.checked})}/> Enable announcement</label>
 <p>Appears once per browser session during the selected dates in India. Announcements do not change prices. Set sale prices above if needed.</p>
 <label>Headline<input maxLength={60} value={s.title} onChange={e=>update({title:e.target.value})}/></label>
 <label>Message<textarea value={s.message} maxLength={240} onChange={e=>update({message:e.target.value})}/></label>
 <div className="fields"><label>From<input type="date" value={s.start} onChange={e=>update({start:e.target.value})}/></label><label>Through<input type="date" value={s.end} onChange={e=>update({end:e.target.value})}/></label>
 <label>Link to<select value={s.product} onChange={e=>update({product:Number(e.target.value)})}>{names.map((n,i)=><option key={i} value={i}>{n}</option>)}</select></label></div>
 {s.title&&<article><small>Preview · {active(s)?'Active dates':'Inactive'}</small><h3>{s.title}</h3><p>{s.message}</p><b>{names[s.product]} →</b></article>}</fieldset>
 {!valid(s)&&<p>Check all prices, dates and announcement text.</p>}
 <button disabled={!valid(s)||!s.version||busy} className="primary" onClick={()=>submit('save')}>Save and publish</button><p role="status">{msg}</p></main>
}
