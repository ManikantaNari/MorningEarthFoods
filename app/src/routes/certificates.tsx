import {useLanguage,titles} from '../lib/catalog'
import {createFileRoute} from '@tanstack/react-router'
import {names,whatsapp,powderPhone} from '../lib/pantry'
import {useState} from 'react'
// The build runs tsc alongside route generation, before the new path reaches FileRoutesByPath.
// @ts-ignore The route generator adds this path during the parallel Vite step.
export const Route=createFileRoute('/certificates')({component:Certificates, head:()=>({meta:[{title:'Certificates | MorningEarthFoods'}]})})
// Only published documents belong in this list. Replace this data source with public Supabase records when provisioned.
const documents:{product:string,title:string,href:string}[]=[]
function Certificates(){
 const {l,change}=useLanguage();const t=(a:string,b:string,c:string)=>[a,b,c][l]
 const [name,pick]=useState(names[0])
 const rows=documents.filter(d=>d.product===name)
 const request='Please share the available certificates for '+name+'.'
 return <main className="certificates"><a href="/">← MorningEarthFoods</a>
 <select aria-label="Language" value={l} onChange={e=>change(Number(e.target.value))}><option value="0">English</option><option value="1">తెలుగు</option><option value="2">हिन्दी</option></select><h1>{t('Certificates','ధ్రువపత్రాలు','प्रमाणपत्र')}</h1><label>{t('Choose your product','ఉత్పత్తి ఎంచుకోండి','उत्पाद चुनें')}<select value={name} onChange={e=>pick(e.target.value)}>{names.map((n,i)=><option value={n} key={n}>{titles[l][i]}</option>)}</select></label>
 <div aria-live="polite">{rows.length?rows.map(d=><a key={d.href} href={d.href}>{d.title} ↗</a>):<p>{t('There are no published certificates for this product yet. Ask our team on WhatsApp and include the batch code if available.','ఈ ఉత్పత్తికి ఇంకా ధ్రువపత్రాలు ప్రచురించలేదు. వాట్సాప్‌లో అడగండి. బ్యాచ్ కోడ్ ఉంటే పంపండి.','इस उत्पाद के प्रमाणपत्र अभी प्रकाशित नहीं हुए हैं। WhatsApp पर पूछें और बैच कोड हो तो भेजें।')}</p>}</div>
 <a className="primary" href={name===names[0]?whatsapp(request):'https://wa.me/'+powderPhone+'?text='+encodeURIComponent(request)}>{t('Request certificates','ధ్రువపత్రాలు అడగండి','प्रमाणपत्र माँगें')} ↗</a></main>
}
